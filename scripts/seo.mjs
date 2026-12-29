import { readdirSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { load } from "cheerio";
import robotsParser from "robots-parser";

const preview = createCanvas(140, 120).getContext("2d");
const assets = new Map();
const documents = new Map();
const assetTypes = {
    image: /^image\//i,
    script: /^(?:application|text)\/(?:java|ecma)script(?:;|$)/i,
    style: /^text\/css(?:;|$)/i,
    font: /^(?:font\/|application\/(?:font-woff|vnd.ms-fontobject))/i,
};
const origin = new URL(process.env.BENCH_ORIGIN || "http://127.0.0.1:4250");
const titles = new Set(),
    descriptions = new Set();
const production = "https://notbyte.com";
const locales = ["pl", "en", "de"];
const errors = [];
const pages = new Map();
const links = new Map();
const responses = new Map();

// Keep production URLs in assertions, but only fetch paths from the local build.
async function request(path, { fresh = false } = {}) {
    if (fresh || !responses.has(path)) {
        const response = await fetch(origin.origin + path, {
            redirect: "manual",
            signal: AbortSignal.timeout(15000),
        });
        const text = await response.text();
        responses.set(path, {
            status: response.status,
            headers: response.headers,
            text,
        });
    }
    return responses.get(path);
}

function collectAssets($, url) {
    function add(raw, kind) {
        if (!raw || !Object.hasOwn(assetTypes, kind)) return;
        const target = new URL(raw, url);
        if (![production, origin.origin].includes(target.origin)) return;
        const path = target.pathname + target.search;
        if (assets.has(path) && assets.get(path) !== kind)
            errors.push("Conflicting asset types for " + path);
        assets.set(path, kind);
    }
    $(
        "img[src],img[srcset],source[srcset],script[src],link[href],link[imagesrcset]",
    ).each((_, el) => {
        const { src, href, srcset, imagesrcset, rel, as } = el.attribs;
        if (el.name === "img") add(src, "image");
        if (el.name === "script") add(src, "script");
        if (rel === "stylesheet") add(href, "style");
        if (rel === "modulepreload") add(href, "script");
        if (rel === "preload") add(href, as);
        if (rel === "icon" || rel === "apple-touch-icon") add(href, "image");
        for (const candidate of (srcset || imagesrcset || "").split(
            /,\s+|,(?=\/)/,
        )) {
            add(candidate.trim().split(/\s+/)[0], "image");
        }
    });
}

async function checkAsset(src, kind) {
    const response = await fetch(origin.origin + src, {
        redirect: "manual",
        signal: AbortSignal.timeout(15000),
    });
    const mime = response.headers.get("content-type") || "";
    const data = Buffer.from(await response.arrayBuffer());
    if (response.status !== 200 || !assetTypes[kind].test(mime) || !data.length)
        throw Error(
            `Invalid ${kind} (HTTP ${response.status}, ${mime}, ${data.length} bytes)`,
        );
    const cache = response.headers.get("cache-control") || "";
    if (src.startsWith("/_next/static/")) {
        if (
            !/\bimmutable\b/i.test(cache) ||
            !/\bmax-age=31536000\b/i.test(cache)
        )
            throw Error("Missing long-lived cache for hashed asset");
    } else if (src.startsWith("/cards/") && /\bimmutable\b/i.test(cache)) {
        throw Error("Mutable editorial asset marked immutable");
    }
    if (src.startsWith("/cards/hero-")) {
        const format = src.endsWith(".avif") ? "image/avif" : "image/webp";
        if (!mime.startsWith(format)) throw Error("Incorrect hero image type");
    }
    if (src.startsWith("/cards/figure-")) {
        const height = src.endsWith("-wide.png")
            ? 675
            : src.endsWith("-standard.png")
              ? 900
              : 1200;
        if (
            data.toString("ascii", 1, 4) !== "PNG" ||
            data.readUInt32BE(16) !== 1200 ||
            data.readUInt32BE(20) !== height
        )
            throw Error("Invalid diagram size");
    }
}

const directories = { pl: "uslugi", en: "services", de: "leistungen" };
const labIds = ["inbox", "invoices", "reports", "leads"];
function pageType(path) {
    if (/^\/(pl|en|de)\/(labs|automation-roi-calculator|kalkulator-roi-automatyzacji)$/.test(path))
        return "WebApplication";
    if (/^\/(pl|en|de)\/(poradniki|guides|ratgeber)\//.test(path))
        return "Article";
    if (path.includes("/projects/")) return "CreativeWork";
    if (/\/(work|realizacje|referenzen|poradniki|guides|ratgeber|uslugi|services|leistungen)$/.test(path))
        return "ItemList";
    if (path.split("/").length === 3 && !/\/(jak-pracujemy|how-we-build|zusammenarbeit)$/.test(path))
        return "Service";
    return null;
}

function inspect(url, response, entry, expected) {
    const path = new URL(url).pathname;
    const locale = path.split("/")[1];
    const $ = load(response.text);
    const fail = (message) => errors.push(`${path} — ${message}`);
    if (!locales.includes(locale) || $("html").attr("lang") !== locale)
        fail("Incorrect html lang");
    if ($("head title").length !== 1 || !$("head title").text().trim())
        fail("Missing or duplicate title");
    if (
        $('meta[name="description"]').length !== 1 ||
        !$('head meta[name="description"]').attr("content")?.trim()
    ) {
        fail("Expected one non-empty meta description in head");
    }
    const title = $("head title").text();
    const description = $('meta[name="description"]').attr("content");
    if (titles.has(title) || descriptions.has(description))
        fail("Duplicate title or description");
    titles.add(title);
    descriptions.add(description);
    if ($("h1").length !== 1 || $("main").length !== 1)
        fail("Expected one H1 and one main");
    if (
        path.endsWith("/projects/tournament") ||
        $("main header picture, main header img").length
    ) {
        const primary = $("main header picture").first();
        const source = primary.find("source");
        const img = primary.find("img");
        const preload = $(
            'head link[rel="preload"][as="image"][fetchpriority="high"]',
        );
        if (
            preload.length !== 1 ||
            !source.attr("srcset") ||
            source.attr("srcset") !== preload.attr("imagesrcset") ||
            source.attr("sizes") !== preload.attr("imagesizes") ||
            img.attr("loading") !== "eager" ||
            img.attr("fetchpriority") !== "high"
        )
            fail("Missing or conflicting LCP image hints");
    }
    const key = path.slice(1).replaceAll("/", "--");
    for (const selector of [
        'meta[property="og:image"]',
        'meta[name="twitter:image"]',
    ]) {
        if (
            $(selector).attr("content") !==
            production + "/cards/" + key + ".png"
        )
            fail(selector);
    }
    if (
        $('link[rel="alternate"][type="text/markdown"]').attr("href") !==
        production + "/markdown/" + key + ".md"
    )
        fail("Markdown alternate");
    const graphs = $('script[type="application/ld+json"]')
        .toArray()
        .map((el) => JSON.parse($(el).text()));
    const nodes = graphs.flatMap((graph) => graph["@graph"] || []);
    if (
        graphs.some((g) => g["@context"] !== "https://schema.org") ||
        new Set(nodes.map((n) => n["@id"])).size !== nodes.length
    )
        fail("Invalid or duplicate Schema.org node");
    const page = nodes.find((n) => n["@id"] === url + "#webpage");
    const company = nodes.find(
        (n) => n["@id"] === production + "/#organization",
    );
    const site = nodes.find((n) => n["@id"] === production + "/#website");
    if (
        company?.["@type"] !== "Organization" ||
        !company.name ||
        site?.["@type"] !== "WebSite" ||
        site.publisher?.["@id"] !== company["@id"] ||
        page?.publisher?.["@id"] !== company["@id"] ||
        page?.isPartOf?.["@id"] !== site["@id"]
    )
        fail("Missing or unresolved Organization / WebSite reference");
    const type = pageType(path);
    if (path === "/" + locale + "/labs") {
        for (const id of labIds) {
            const panel = $("#experiments #" + id + " article");
            if (!panel.find("h2 + [data-nosnippet]").text().trimStart().startsWith("[EXAMPLE]"))
                fail("Missing Labs example or disclosure for " + id);
        }
    }
    const directory = production + "/" + locale + "/" + directories[locale];
    const article = type === "Article";
    if (article && !$("main header svg, main header picture, main header #demo").length)
        fail("Missing guide visualization");
    if (
        !page ||
        page.url !== url ||
        !page.inLanguage?.startsWith(locale + "-") ||
        (path === "/" + locale &&
            page.mainEntity?.["@id"] !== company?.["@id"]) ||
        (type && page.mainEntity?.["@type"] !== type)
    )
        fail("Wrong main entity");
    if (
        type === "Service" &&
        (page?.mainEntity?.provider?.["@id"] !== company?.["@id"] ||
            page?.mainEntity?.url !== url)
    )
        fail("Missing provider or service URL");
    if (type === "Service") {
        const offer = page?.mainEntity?.offers;
        const price = offer?.priceSpecification;
        const amount = new Intl.NumberFormat(locale, { useGrouping: true })
            .format(price?.minPrice).replace(/\s/g, "");
        if (
            offer?.["@type"] !== "Offer" || offer.url !== url + "#wycena" ||
            price?.priceCurrency !== "PLN" || price.valueAddedTaxIncluded !== false ||
            !(price.minPrice > 0) || !$("main #wycena").length ||
            !$("main").text().replace(/\s/g, "").includes(amount)
        ) fail("Missing or inconsistent visible service price");
    }
    if (
        type === "CreativeWork" &&
        (page?.mainEntity?.creator?.["@id"] !== company?.["@id"] ||
            page?.mainEntity?.url !== url)
    )
        fail("Missing creator or project URL");
    if (type === "ItemList") {
        const items = page?.mainEntity?.itemListElement ?? [];
        const prefix = /\/(work|realizacje|referenzen)$/.test(path)
            ? production + "/" + locale + "/projects/"
            : url + "/";
        const targets = [...expected].filter((link) => {
            if (url !== directory) return link.startsWith(prefix);
            const target = new URL(link).pathname;
            return target.startsWith("/" + locale + "/") && pageType(target) === "Service";
        });
        const visible = new Set(
            $("main a[href]")
                .toArray()
                .map((a) => new URL(a.attribs.href, url).href),
        );
        if (
            page?.["@type"] !== "CollectionPage" ||
            !items.length ||
            items.length !== targets.length ||
            new Set(items.map((item) => item.url)).size !== targets.length ||
            items.some(
                (item, index) =>
                    item["@type"] !== "ListItem" ||
                    item.position !== index + 1 ||
                    !item.name ||
                    !targets.includes(item.url) ||
                    !visible.has(item.url),
            )
        )
            fail("Missing, duplicate or unlinked collection item");
    }
    if (path.split("/").length > 2) {
        const crumbs = page?.breadcrumb?.itemListElement || [];
        if (
            crumbs.length !== path.split("/").length - 1 + Number(type === "Service") ||
            (type === "Service" && crumbs[1]?.item !== directory) ||
            crumbs[0]?.item !== production + "/" + locale ||
            crumbs.at(-1)?.item !== url ||
            crumbs.some((c, i) => c.position !== i + 1 || !expected.has(c.item))
        )
            fail("Breadcrumbs");
    }
    if (article) {
        const a = page?.mainEntity;
        const citations = a?.citation;
        const sources = new Set($("main a[href]").toArray().map((el) => $(el).attr("href")));
        if (!Array.isArray(citations) || !citations.length || !citations.every((source) => sources.has(source)))
            fail("Article references are missing from the HTML");
        const updated = entry.find("lastmod").text().slice(0, 10) || undefined;
        if (
            a?.dateModified !== updated ||
            $('meta[property="article:modified_time"]')
                .attr("content")
                ?.slice(0, 10) !== updated
        )
            fail("Inconsistent article modification date");
        if (
            a?.headline !== $("h1").text() ||
            !Array.isArray(a?.image) ||
            a.image.length !== 3 ||
            !["wide", "standard", "square"].every((size) =>
                a.image.includes(
                    production + "/cards/figure-" + key + "-" + size + ".png",
                ),
            ) ||
            a.author?.["@id"] !== production + "/#organization" ||
            a.publisher?.["@id"] !== production + "/#organization" ||
            a.mainEntityOfPage?.["@id"] !== page["@id"]
        )
            fail("Article fields");
        for (const src of a?.image || [])
            assets.set(new URL(src).pathname, "image");
    }
    const langSet = /^\/(en|pl)\/(ai-email-automation|agent-ai-do-obslugi-maili|invoice-processing-automation|automatyzacja-obiegu-faktur|crm-erp-integration|integracja-crm-z-erp|automation-roi-calculator|kalkulator-roi-automatyzacji)$/.test(path)
        ? ["pl", "en"] : /\/(excel-to-web-app|automatyzacja-raportow-excel|mvp-development-cost-poland|ile-kosztuje-agent-ai)$/.test(path)
        ? [locale] : locales;
    const fallback = langSet.includes("en") ? "en" : locale;
    const og = (k) => $('head meta[property="og:' + k + '"]').attr("content");
    if (
        og("url") !== url ||
        og("type") !== (article ? "article" : "website") ||
        !og("image:alt") ||
        !og("locale")?.startsWith(locale + "_") ||
        $('meta[property="og:locale:alternate"]').length !== langSet.length - 1 ||
        $('meta[name="twitter:card"]').attr("content") !==
            "summary_large_image" ||
        !$('meta[name="twitter:image:alt"]').attr("content")
    )
        fail("Social metadata");
    collectAssets($, url);
    const canonical = $('link[rel="canonical"]');
    if (canonical.length !== 1 || canonical.attr("href") !== url)
        fail(`Expected one canonical for ${url}`);
    const directives = [response.headers.get("x-robots-tag")];
    $('meta[name="robots"], meta[name="googlebot"]').each((_, tag) => {
        directives.push($(tag).attr("content"));
    });
    if (/\b(noindex|none)\b/i.test(directives.join(",")))
        fail("Indexing prohibited");

    const alternates = {};
    for (const lang of [...locales, "x-default"]) {
        const selector = `[rel="alternate"][hreflang="${lang}"]`;
        const html = $("link" + selector);
        const xml = entry.find(selector);
        const href = html.attr("href");
        if (lang !== "x-default" && !langSet.includes(lang)) {
            if (html.length || xml.length) fail("Untranslated alternate " + lang);
            continue;
        }
        const expected = lang === "x-default" ? fallback : lang;
        if (
            html.length !== 1 ||
            xml.length !== 1 ||
            xml.attr("href") !== href ||
            !href?.startsWith(production + "/") ||
            href.split("/")[3] !== expected
        ) {
            fail(
                `Missing or inconsistent ${lang} hreflang in HTML and sitemap`,
            );
        }
        alternates[lang] = href;
    }
    if (alternates[locale] !== url) fail("Missing self-referencing hreflang");
    if (alternates["x-default"] !== alternates[fallback])
        fail("Incorrect x-default");
    const entity = page?.mainEntity;
    const tool = article ? entity?.hasPart : entity;
    if (tool?.["@type"] === "WebApplication") {
        const target = new URL(tool.url);
        if (!target.hash || target.pathname !== path || !$(target.hash).length)
            fail("Web application anchor is missing from the page");
    }
    pages.set(url, alternates);

    $("a[href]").each((_, a) => {
        const href = $(a).attr("href");
        const target = URL.parse(href, url);
        if (!target) return fail(`Invalid href ${href}`);
        if (target.origin === production || target.origin === origin.origin) {
            links.set(target.pathname + target.search + target.hash, path);
        }
    });
    return article && Array.isArray(entity?.citation) ? entity.citation : [];
}

async function checkLink(href) {
    let url = new URL(production + href);
    for (let hop = 0; hop <= 10; hop++) {
        const { status, headers, text } = await request(
            url.pathname + url.search,
        );
        if (
            [301, 302, 303, 307, 308].includes(status) &&
            headers.has("location")
        ) {
            const next = new URL(headers.get("location"), url);
            if (next.origin !== production && next.origin !== origin.origin)
                throw Error("Redirect outside site");
            if (!next.hash) next.hash = url.hash;
            url = next;
            continue;
        }
        if (status !== 200) throw Error(`HTTP ${status}`);
        if (url.hash) {
            const id = decodeURIComponent(url.hash.slice(1));
            const $ = load(text);
            if (
                !$("[id]")
                    .toArray()
                    .some((el) => el.attribs.id === id)
            )
                throw Error(`Missing anchor #${id}`);
        }
        return;
    }
    throw Error("Too many redirects");
}

async function audit() {
    if (!["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname))
        throw Error("BENCH_ORIGIN must be local");
    const cacheIndex = await request("/_vinext/static-cache/index.json");
    if (cacheIndex.status !== 404)
        errors.push("Prerender cache artifacts must not be public");
    const sitemap = await request("/sitemap.xml");
    if (
        sitemap.status !== 200 ||
        !/^(application|text)\/xml\b/i.test(sitemap.headers.get("content-type"))
    )
        throw Error(
            "Invalid sitemap response " +
                sitemap.status +
                " " +
                sitemap.headers.get("content-type"),
        );
    const xml = load(sitemap.text, { xml: true });
    const entries = xml("urlset > url");
    const policy = await request("/robots.txt");
    const robots = robotsParser(production + "/robots.txt", policy.text);
    if (
        !policy.headers.get("content-type")?.startsWith("text/plain") ||
        !/^User-agent:\s*\*\s*$/im.test(policy.text) ||
        !robots.getSitemaps().includes(production + "/sitemap.xml")
    )
        errors.push("Invalid robots.txt or sitemap reference");
    function checkCrawl(url) {
        for (const agent of [
            "Googlebot",
            "Googlebot-Image",
            "Bingbot",
            "OAI-SearchBot",
            "NotByteAudit",
        ]) {
            if (!robots.isAllowed(url, agent))
                errors.push(agent + " blocked by robots.txt: " + url);
        }
    }
    checkCrawl(production + "/");
    checkCrawl(production + "/sitemap.xml");
    checkCrawl(production + "/llms.txt");
    checkCrawl(production + "/llms-full.txt");
    if (robots.isAllowed(production + "/private/", "NotByteAudit"))
        errors.push("Expected Disallow: /private/");
    const files = readdirSync("public/markdown").filter((f) =>
        f.endsWith(".md"),
    );
    const expected = new Set(
        files.map(
            (f) => production + "/" + f.slice(0, -3).replaceAll("--", "/"),
        ),
    );
    if (!expected.size || entries.length !== expected.size)
        errors.push("Incomplete sitemap");
    for (const node of entries) {
        const entry = xml(node);
        const url = entry.find("loc").text().trim();
        try {
            if (!url.startsWith(production + "/") || pages.has(url))
                throw Error("Invalid or duplicate sitemap URL");
            if (!expected.has(url)) errors.push("Unknown route " + url);
            const response = await request(url.slice(production.length));
            if (
                response.status !== 200 ||
                !response.headers.get("content-type")?.startsWith("text/html")
            )
                throw Error(
                    `HTTP ${response.status}, ${response.headers.get("content-type")} for sitemap URL`,
                );
            checkCrawl(url);
            const sources = inspect(url, response, entry, expected);
            const key = new URL(url).pathname.slice(1).replaceAll("/", "--");
            const mdPath = "/markdown/" + key + ".md";
            checkCrawl(production + mdPath);
            const doc = await request(mdPath);
            documents.set(production + mdPath, doc.text.trim());
            if (!sources.every((source) => doc.text.includes(source)))
                throw Error("Article references are missing from Markdown");
            if (key.endsWith("--labs")) {
                for (const id of labIds) {
                    if (!doc.text.includes(url + "#" + id + ")\n\n[EXAMPLE]"))
                        throw Error("Missing Labs disclosure in Markdown for " + id);
                }
            }
            if (
                doc.status !== 200 ||
                !doc.headers.get("content-type")?.startsWith("text/markdown") ||
                !doc.text.startsWith("# ") ||
                !doc.text.includes(url) ||
                doc.text.includes("[object Object]")
            )
                throw Error("Invalid Markdown");
            if (
                !doc.headers
                    .get("link")
                    ?.includes("<" + url + '>; rel="canonical"')
            )
                throw Error("Markdown canonical");
            if (
                key === new URL(url).pathname.slice(1, 3) &&
                doc.text.split("## ").length < 13
            )
                throw Error("Missing homepage FAQ or automation examples");
            checkCrawl(production + "/cards/" + key + ".png");
            const image = await fetch(
                origin.origin + "/cards/" + key + ".png",
                { redirect: "error", signal: AbortSignal.timeout(15000) },
            );
            const bytes = Buffer.from(await image.arrayBuffer());
            if (
                !image.ok ||
                !image.headers.get("content-type")?.startsWith("image/png") ||
                bytes.toString("ascii", 1, 4) !== "PNG" ||
                bytes.readUInt32BE(16) !== 1200 ||
                bytes.readUInt32BE(20) !== 630
            )
                throw Error("Invalid OG card");
            preview.drawImage(await loadImage(bytes), 0, 0);
            const red = (x, y) => preview.getImageData(x, y, 1, 1).data[0];
            if (red(101, 80) < 220 || red(112, 80) > 90 || red(112, 102) > 90)
                throw Error("Invalid logo cutouts");
        } catch (error) {
            errors.push(`${url} — ${error.message}`);
        }
    }

    const index = await request("/llms.txt");
    const full = await request("/llms-full.txt");
    const indexed = [
        ...index.text.matchAll(/\]\((https:\/\/[^)]+\/markdown\/[^)]+\.md)\)/g),
    ].map((match) => match[1]);
    const sections = full.text.trim().split(/\r?\n\r?\n---\r?\n\r?\n/);
    const indexedUrls = new Set(indexed);
    const aggregate = new Set(sections);
    if (
        indexed.length !== documents.size ||
        sections.length !== documents.size ||
        ![index, full].every((r) =>
            r.headers.get("content-type")?.startsWith("text/plain"),
        ) ||
        !/\bnoindex\b/i.test(full.headers.get("x-robots-tag") || "")
    )
        errors.push("Incorrect llms index size or aggregate metadata");
    for (const [url, text] of documents) {
        if (!indexedUrls.has(url) || !aggregate.has(text))
            errors.push("Missing or stale llms document " + url);
    }
    const manifest = await request("/site.webmanifest");
    if (
        !/^application\/(?:manifest\+)?json\b/i.test(
            manifest.headers.get("content-type"),
        )
    )
        errors.push("Invalid web manifest MIME type");
    for (const icon of JSON.parse(manifest.text).icons) {
        const url = new URL(icon.src, production);
        if (url.origin !== production)
            errors.push("External manifest icon: " + icon.src);
        else assets.set(url.pathname + url.search, "image");
    }
    assets.set("/favicon.ico", "image");
    const queue = assets.entries();
    async function worker() {
        for (const [src, kind] of queue) {
            checkCrawl(production + src);
            try {
                await checkAsset(src, kind);
            } catch (error) {
                errors.push(src + " — " + error.message);
            }
        }
    }
    await Promise.all([worker(), worker(), worker()]);

    for (const lang of locales) {
        const guides = { en: "guides", pl: "poradniki", de: "ratgeber" };
        for (const dir of [
            "",
            guides[lang] + "/",
            "projects/",
            "unknown/deep/",
        ]) {
            const path = "/" + lang + "/" + dir + "unknown-page";
            // Bypass the test cache twice to exercise both cold and warm responses.
            for (const attempt of [1, 2]) {
                const missing = await request(path, { fresh: true });
                const errorPage = load(missing.text);
                const cache = missing.headers.get("cache-control") || "";
                if (
                    missing.status !== 404 ||
                    !/\bno-store\b/i.test(cache) ||
                    /\bs-maxage\s*=\s*[1-9]/i.test(cache) ||
                    errorPage("title").length !== 1 ||
                    titles.has(errorPage("title").text()) ||
                    errorPage("html").attr("lang") !== lang ||
                    !/\bnoindex\b/i.test(
                        errorPage('meta[name="robots"]').attr("content") || "",
                    ) ||
                    errorPage("a[hreflang]")
                        .toArray()
                        .some((el) => el.attribs.href.includes("unknown-page"))
                )
                    errors.push(
                        `Incorrect 404 ${path}, attempt ${attempt}, HTTP ${missing.status}, Cache-Control ${cache}`,
                    );
            }
        }
        for (const slug of [
            "brief",
            "build",
            "test",
            "fix",
            "verify",
            "review",
            "deploy",
            "monitor",
            "Pawel_Linek",
            "Lukasz_Ganczaryk",
            "Przemyslaw_Szymanski",
        ]) {
            const res = await request(
                "/" +
                    lang +
                    (/^[A-Z]/.test(slug) ? "/profiles/" : "/how-we-build/") +
                    slug +
                    "?ref=test",
            );
            const loc = new URL(res.headers.get("location"), origin);
            if (res.status !== 308 || !loc.hash || loc.search !== "?ref=test")
                errors.push("Bad redirect " + slug);
            await checkLink(loc.pathname + loc.search + loc.hash);
        }
    }
    for (const asset of [
        "/robots.txt",
        "/llms.txt",
        "/llms-full.txt",
        "/site.webmanifest",
    ]) {
        const res = await request(asset);
        if (res.status !== 200 || !res.text || res.text.startsWith("<"))
            errors.push(asset);
    }
    for (const locale of locales) {
        for (const id of ["tournament", "post_manager", "eureka"]) {
            const old = await request(
                "/" + locale + "/projects/" + id + "/opengraph-image",
            );
            if (
                old.status !== 308 ||
                new URL(old.headers.get("location"), origin).pathname !==
                    "/cards/" + locale + "--projects--" + id + ".png"
            )
                errors.push("Legacy image " + locale + " " + id);
        }
    }
    const redirect = await request("/en/how-we-build/verify?utm_source=audit");
    if (
        redirect.status !== 308 ||
        new URL(redirect.headers.get("location"), origin).href !==
            origin.origin + "/en/how-we-build?utm_source=audit#review"
    )
        errors.push("Legacy stage redirect");
    for (const [url, languages] of pages) {
        const locale = new URL(url).pathname.split("/")[1];
        for (const lang of locales) {
            if (languages[lang] && pages.get(languages[lang])?.[locale] !== url)
                errors.push(
                    `${url} — missing return link from ${languages[lang]}`,
                );
        }
    }
    for (const [href, source] of links) {
        try {
            await checkLink(href);
        } catch (error) {
            errors.push(`${source} → ${href} — ${error.message}`);
        }
    }
}

await audit().catch((error) => errors.push(error.message));
const results = new URL("../benchmarks/results/", import.meta.url);
await mkdir(results, { recursive: true });
await writeFile(
    new URL("paths.json", results),
    JSON.stringify([...pages.keys()].map((url) => new URL(url).pathname)),
);
await writeFile(
    new URL("seo.json", results),
    JSON.stringify(
        {
            pages: pages.size,
            internalLinks: links.size,
            assets: assets.size,
            documents: documents.size,
            errors,
        },
        null,
        2,
    ),
);
console.log(
    `SEO: ${pages.size} sitemap pages, ${links.size} unique internal links, ${assets.size} resources, ${documents.size} documents, ${errors.length} errors`,
);
if (errors.length) {
    console.error(errors.slice(0, 10).join("\n"));
    process.exitCode = 1;
}
