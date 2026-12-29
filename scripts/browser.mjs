import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import puppeteer from "puppeteer-core";

const origin = new URL(process.env.BENCH_ORIGIN || "http://127.0.0.1:4250");
assert(
    ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname),
    "Local browser test only",
);
const executablePath = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find((path) => path && existsSync(path));
assert(executablePath, "Set CHROME_PATH to the local Chrome executable");
const browser = await puppeteer.launch({ executablePath, headless: true });
try {
    const page = await browser.newPage();
    const errors = [];
    const metrics = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.setRequestInterception(true);
    page.on("request", (req) => {
        if (
            req.method() === "POST" &&
            req.url() === origin.origin + "/api/vitals"
        ) {
            metrics.push(JSON.parse(req.postData()));
        } else if (req.method() !== "GET" && req.method() !== "HEAD") {
            errors.push("Unexpected write " + req.url());
            void req.abort();
            return;
        }
        void req.continue();
    });
    await page.setViewport({
        width: 390,
        height: 844,
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 2,
    });
    const session = await page.createCDPSession();
    await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await page.evaluateOnNewDocument(() => {
        // Exercise the WebMCP contract in browsers without a native tool consumer.
        Object.defineProperty(document, "modelContext", {
            value: {
                registerTool(tool, { signal }) {
                    window.reader = tool;
                    signal.addEventListener("abort", () => {
                        if (window.reader === tool) delete window.reader;
                    });
                },
            },
        });
        window.timings = {};
        for (const type of ["event", "long-animation-frame", "longtask"]) {
            if (!PerformanceObserver.supportedEntryTypes.includes(type))
                continue;
            window.timings[type] = [];
            new PerformanceObserver((list) => {
                for (const entry of list.getEntries())
                    window.timings[type].push(entry.duration);
            }).observe({
                type,
                ...(type === "event" ? { durationThreshold: 16 } : {}),
            });
        }
    });
    const go = async (path, status = 200) => {
        const response = await page.goto(new URL(path, origin).href, {
            waitUntil: "networkidle0",
        });
        assert.equal(response.status(), status, path);
    };
    const centre = async (selector) => {
        await page.$eval(selector, (el) =>
            el.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await wait(400);
    };
    const timing = async (label) => {
        const report = await page.evaluate(() =>
            Object.fromEntries(
                Object.entries(window.timings).map(([key, values]) => {
                    const durations = values.splice(0);
                    return [
                        key,
                        {
                            count: durations.length,
                            maxMs: Math.round(Math.max(0, ...durations)),
                        },
                    ];
                }),
            ),
        );
        console.log(label, JSON.stringify(report));
    };
    const read = async (path) => {
        await page.waitForFunction(
            () => window.reader?.name === "read_notbyte_page",
        );
        const result = await page.evaluate(
            async () => (await window.reader.execute()).content[0].text,
        );
        const file = await page.$eval(
            'head link[type="text/markdown"]',
            (el) => new URL(el.href).pathname,
        );
        assert.equal(result, await (await fetch(new URL(file, origin))).text());
        assert(result.includes("https://notbyte.com" + path), path);
    };
    await browser.setCookie({
        url: origin.origin,
        name: "notbyte_preferences",
        value: "essential",
    });
    console.log(
        await browser.version(),
        "390x844 DPR 2, CPU 4x, simulated WebMCP host",
    );
    await go("/pl");
    await read("/pl");
    await timing("startup");
    const menu = 'summary[aria-controls="primary-links"]';
    await page.tap(menu);
    await page.waitForSelector("#primary-links", { visible: true });
    await page.tap(menu);
    await page.waitForSelector("#primary-links", { hidden: true });
    await wait(400);
    await timing("menu");
    // The top banner must scroll away without moving the first anchor
    // underneath the sticky navigation during a smooth scroll.
    await page.tap('main a[href="#automation"]');
    await page.waitForFunction(() => {
        const demo = document.getElementById("automation").getBoundingClientRect();
        const header = document.querySelector("body > header").getBoundingClientRect();
        return location.hash === "#automation" && Math.abs(demo.top - header.bottom) < 2;
    }, { timeout: 5000 });
    await wait(350);
    assert(await page.evaluate(() =>
        Math.abs(document.getElementById("automation").getBoundingClientRect().top -
            document.querySelector("body > header").getBoundingClientRect().bottom) < 2
    ), "Automation example obscured by navigation");
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.tap('main a[href="/pl#kontakt"]');
    await page.waitForFunction(() =>
        location.hash === "#kontakt" &&
        document.querySelector("#projectForm").getBoundingClientRect().top < innerHeight
    );
    await wait(450);
    await page.tap("body > header a[aria-haspopup=dialog]");
    await page.waitForSelector("dialog[open],[role=dialog]", { visible: true });
    await page.keyboard.press("Escape");
    await wait(450);
    await timing("contact");
    await centre("#automation select");
    await page.select("#automation select", "1");
    await centre("#automation button:not([aria-label])");
    await page.tap("#automation button:not([aria-label])");
    await page.waitForFunction(
        () =>
            location.hash === "#invoice-validation" &&
            document
                .querySelector("#automation button:not([aria-label])")
                .textContent.includes("Przywróć błędną kwotę"),
    );
    await wait(450);
    await timing("demo");
    await centre("#projectForm button");
    await page.tap("#projectForm button");
    await page.waitForSelector("#projectForm [role=alert]", { visible: true });
    await wait(400);
    await timing("validation");
    await page.evaluate(() => {
        window.beforeNavigation = window.reader;
        document.querySelector('main a[href="/pl/realizacje"]').click();
    });
    await page.waitForFunction(
        () =>
            location.pathname === "/pl/realizacje" &&
            window.reader &&
            window.reader !== window.beforeNavigation,
    );
    assert(
        await page.evaluate(() => !!window.beforeNavigation),
        "Expected client navigation",
    );
    await read("/pl/realizacje");
    await go("/de/fehlend/kein/artikel", 404);
    assert.equal(
        await page.evaluate(
            () => document.documentElement.lang === "de" && !window.reader,
        ),
        true,
    );
    await go("/pl/jak-pracujemy");
    assert(await page.$("canvas[aria-describedby=rotate-hint]"));
    await timing("process startup");
    await page.evaluate(
        () =>
            new Promise((resolve) => {
                const start = performance.now();
                const scroll = (now) => {
                    const t = Math.min(1, (now - start) / 4800);
                    window.scrollTo({
                        top:
                            (document.documentElement.scrollHeight -
                                innerHeight) *
                            t,
                        behavior: "instant",
                    });
                    if (t < 1) requestAnimationFrame(scroll);
                    else resolve();
                };
                requestAnimationFrame(scroll);
            }),
    );
    await wait(350);
    await timing("process scroll");
    assert.equal(
        await page.$eval("nav a[aria-current=location]", (el) => el.hash),
        "#monitor",
    );
    assert.equal(metrics.length, 0, "Measurements must be off by default");
    // Grant and withdraw via the actual dialog. A change of theme alone is not consent.
    const metricsToggle = 'input[aria-describedby="metrics-description"]';
    async function toggleMetrics(expected) {
        await page.evaluate(() => {
            [...document.querySelectorAll("footer button")]
                .find((button) =>
                    button.textContent.includes("Ustawienia cookies"),
                )
                .click();
        });
        await page.waitForSelector(metricsToggle, { visible: true });
        assert.equal(
            await page.$eval(metricsToggle, (input) => input.checked),
            !expected,
        );
        await page.click(metricsToggle);
        await page.evaluate(() => {
            [...document.querySelectorAll("dialog[open] button")]
                .find((button) => button.textContent.includes("Zapisz wybór"))
                .click();
        });
        await page.waitForFunction(
            (expected) =>
                document.cookie.includes("notbyte_metrics=yes") === expected,
            {},
            expected,
        );
    }
    await toggleMetrics(true);
    const delivery = page.waitForResponse(
        (r) =>
            r.url() === origin.origin + "/api/vitals" &&
            r.request().method() === "POST",
        { timeout: 12000 },
    );
    await go("/pl");
    assert.equal((await delivery).status(), 204);
    assert(
        metrics.some(
            (m) =>
                m.language === "pl" &&
                m.device === "small" &&
                m.template === "home",
        ),
    );
    await toggleMetrics(false);
    const previousSamples = metrics.length;
    await go("/pl");
    assert.equal(
        metrics.length,
        previousSamples,
        "No samples may be sent after opting out",
    );
    await page.setJavaScriptEnabled(false);
    await go("/pl");
    // Both levels must work before the React bundle is available.
    await page.tap(menu);
    await page.waitForSelector("#primary-links", { visible: true });
    await page.tap('summary[aria-controls="nav-services"]');
    await page.waitForSelector("#nav-services a", { visible: true });
    await page.tap(menu);
    await page.waitForSelector("#primary-links", { hidden: true });
    assert(
        await page.waitForSelector('#projectForm a[href^="mailto:"]', {
            visible: true,
        }),
    );
    assert.equal(
        await page.$eval(
            "#projectForm button",
            (b) => b.getClientRects().length,
        ),
        0,
    );
    assert.deepEqual(errors, []);
    console.log(
        "Mobile interactions, WebMCP contract, consent, no-script contact OK",
    );
} finally {
    await browser.close();
}

// Opt in on Chrome versions that expose the WebMCP protocol. Keep the default
// mobile run on normal browser settings, independently of experimental flags.
if (process.env.WEBMCP_NATIVE === "1") {
    const chrome = await puppeteer.launch({
        executablePath,
        headless: true,
        args: [
            "--enable-experimental-web-platform-features",
            "--enable-features=WebMCP",
        ],
    });
    try {
        const tab = await chrome.newPage();
        const cdp = await tab.createCDPSession();
        const tools = new Map(),
            replies = new Map();
        cdp.on("WebMCP.toolsAdded", (event) => {
            for (const tool of event.tools) tools.set(tool.toolId, tool);
        });
        cdp.on("WebMCP.toolsRemoved", (event) => {
            for (const tool of event.tools) tools.delete(tool.toolId);
        });
        cdp.on("WebMCP.toolResponded", (reply) =>
            replies.set(reply.invocationId, reply),
        );
        await cdp.send("WebMCP.enable");
        async function readPage(path) {
            assert.equal(tools.size, 1, path);
            const [tool] = tools.values();
            assert.equal(tool.name, "read_notbyte_page");
            const { toolId, frameId } = tool;
            const { invocationId } = await cdp.send("WebMCP.invokeTool", {
                toolId,
                frameId,
                input: {},
            });
            for (let i = 0; i < 100 && !replies.has(invocationId); i++)
                await wait(50);
            const reply = replies.get(invocationId);
            assert.equal(reply?.status, "Completed");
            const endpoint =
                "/markdown/" + path.slice(1).replaceAll("/", "--") + ".md";
            assert.equal(
                reply.output.content[0].text,
                await (await fetch(new URL(endpoint, origin))).text(),
            );
            return toolId;
        }
        await tab.goto(new URL("/pl", origin).href, {
            waitUntil: "networkidle0",
        });
        const old = await readPage("/pl");
        await tab.evaluate(() =>
            document.querySelector('main a[href="/pl/realizacje"]').click(),
        );
        await tab.waitForFunction(() => location.pathname === "/pl/realizacje");
        await tab.waitForNetworkIdle();
        assert.notEqual(await readPage("/pl/realizacje"), old);
        const missing = await tab.goto(
            new URL("/pl/unknown-page", origin).href,
            { waitUntil: "networkidle0" },
        );
        assert.equal(missing.status(), 404);
        // A hard navigation destroys the old document. Query the new one afresh.
        await cdp.send("WebMCP.disable");
        tools.clear();
        await cdp.send("WebMCP.enable");
        await tab.waitForNetworkIdle();
        assert.equal(tools.size, 0);
        console.log(
            "Native Chrome WebMCP registration, navigation, Markdown and 404 OK",
        );
    } finally {
        await chrome.close();
    }
}
