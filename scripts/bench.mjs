import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const dir = "benchmarks/results";
const origin = new URL(process.env.BENCH_ORIGIN || "http://127.0.0.1:4250");
const compressed = process.env.BENCH_COMPRESSED === "1";
const count = Number(process.env.BENCH_RUNS || 3);
if (!["127.0.0.1", "localhost", "[::1]"].includes(origin.hostname))
    throw Error("Local benchmark only");
if (!Number.isSafeInteger(count) || count < 1)
    throw Error("BENCH_RUNS must be a positive integer");

// One budget per template. Other languages and the scroll demo are diagnostic.
const lcpBudgets = {
    "/pl": 2500,
    "/pl/agenci-ai": 2500,
    "/pl/projects/tournament": 2500,
    "/pl/poradniki/harness-testowy": 2500,
};
const routes = [
    "/pl",
    "/en",
    "/de",
    "/pl/projects/tournament",
    "/pl/poradniki/harness-testowy",
    "/pl/agenci-ai",
    "/pl/jak-pracujemy",
];
const summary = {
    origin: origin.origin,
    compressed,
    count,
    pages: {},
    errors: [],
};

function median(numbers) {
    numbers.sort((a, b) => a - b);
    const mid = Math.floor(numbers.length / 2);
    return numbers.length % 2
        ? numbers[mid]
        : (numbers[mid - 1] + numbers[mid]) / 2;
}

async function readJson(path) {
    return JSON.parse(await readFile(path, "utf8"));
}

// Transfer size alone can't prove compression. Inspect the response headers
// of every local document, JS and CSS file in the recorded mobile navigation.
async function checkCompression(base, fail) {
    const log = await readJson(base + "-0.devtoolslog.json");
    const required = new Set(["Document", "Script", "Stylesheet"]);
    for (const { method, params } of log) {
        if (method !== "Network.responseReceived") continue;
        const { response, type } = params;
        if (
            response.status !== 200 ||
            !response.url.startsWith(origin.origin + "/")
        )
            continue;
        if (
            !/^(?:text\/(?:html|css|javascript)|application\/javascript)$/i.test(
                response.mimeType,
            )
        )
            continue;
        required.delete(type);
        const encoding = Object.entries(response.headers).find(
            ([key]) => key.toLowerCase() === "content-encoding",
        )?.[1];
        if (!/^(gzip|br|zstd|deflate)$/i.test(encoding || ""))
            fail("Missing compression for " + response.url);
    }
    if (required.size)
        fail("Missing response headers for " + [...required].join(", "));
}

async function measure(path, index) {
    const base = dir + "/" + path.slice(1).replaceAll("/", "--") + "-" + index;
    const url = origin.origin + path;
    const fail = (message) =>
        summary.errors.push(path + " #" + index + " — " + message);
    execFileSync(
        process.execPath,
        [
            "node_modules/lighthouse/cli/index.js",
            url,
            "--chrome-flags=--headless",
            "--output=json",
            "--output-path=" + base + ".json",
            "--save-assets",
            "--quiet",
        ],
        { stdio: "inherit", windowsHide: true },
    );
    const report = await readJson(base + ".json");
    if (report.runtimeError) throw Error(report.runtimeError.message);
    if (report.finalDisplayedUrl !== url)
        fail("Unexpected final URL " + report.finalDisplayedUrl);
    const {
        userAgent,
        lighthouseVersion,
        configSettings: { formFactor, throttlingMethod, throttling },
    } = report;
    summary.environment ??= {
        userAgent,
        lighthouseVersion,
        formFactor,
        throttlingMethod,
        throttling,
    };
    if (formFactor !== "mobile" || throttlingMethod !== "simulate")
        fail("Unexpected Lighthouse settings");
    const { audits, categories } = report;
    for (const request of audits["network-requests"].details.items) {
        if (!/^https?:/.test(request.url)) continue;
        if (
            !request.statusCode ||
            request.statusCode >= 400 ||
            !request.finished
        )
            fail(
                "Incomplete request or HTTP error " +
                    request.statusCode +
                    " " +
                    request.url,
            );
    }
    if (compressed) await checkCompression(base, fail);

    const resources = audits["resource-summary"].details.items;
    const metrics = {
        ...Object.fromEntries(
            Object.entries(categories).map(([name, value]) => [
                name,
                value.score * 100,
            ]),
        ),
        lcpMs: audits["largest-contentful-paint"].numericValue,
        tbtMs: audits["total-blocking-time"].numericValue,
        cls: audits["cumulative-layout-shift"].numericValue,
        scriptBytes: resources.find((item) => item.resourceType === "script")
            ?.transferSize,
        totalBytes: resources.find((item) => item.resourceType === "total")
            ?.transferSize,
    };
    if (
        !Object.values(metrics).every(Number.isFinite) ||
        !(metrics.scriptBytes > 0) ||
        !(metrics.totalBytes > 0)
    )
        throw Error("Incomplete Lighthouse metrics");
    return metrics;
}

await mkdir(dir, { recursive: true });
// Rotate routes to spread any startup or thermal cost across templates.
for (let i = 1; i <= count; i++) {
    for (let j = 0; j < routes.length; j++) {
        const path = routes[(j + (i - 1) * 3) % routes.length];
        const page = (summary.pages[path] ??= { runs: [] });
        console.log("Lighthouse", path, i + "/" + count);
        try {
            page.runs.push(await measure(path, i));
        } catch (error) {
            summary.errors.push(path + " #" + i + " — " + error.message);
            console.error(path, error.message);
        }
    }
}
for (const [path, result] of Object.entries(summary.pages)) {
    const { runs } = result;
    if (runs.length !== count) continue;
    const metrics = Object.fromEntries(
        Object.keys(runs[0]).map((key) => [
            key,
            median(runs.map((run) => run[key])),
        ]),
    );
    result.median = metrics;
    console.log(path, metrics);
    if (!compressed || !lcpBudgets[path]) continue;
    result.max = {
        lcpMs: lcpBudgets[path],
        tbtMs: 300,
        cls: 0.1,
        scriptBytes: 260000,
        totalBytes: 500000,
    };
    for (const [key, max] of Object.entries(result.max)) {
        if (metrics[key] > max)
            summary.errors.push(
                path + " — " + key + ": " + metrics[key] + " > " + max,
            );
    }
    if (metrics.seo !== 100)
        summary.errors.push(path + " — SEO: " + metrics.seo + " < 100");
}
await writeFile(dir + "/summary.json", JSON.stringify(summary, null, 2));
if (summary.errors.length) {
    console.error(summary.errors.slice(0, 20).join("\n"));
    process.exitCode = 1;
}
