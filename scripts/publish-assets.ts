import {
    copyFileSync,
    readdirSync,
    unlinkSync,
    mkdirSync,
    writeFileSync,
} from "node:fs";
import { tournamentPhoto } from "../src/lib/data/projects/media";
import { heroVariants } from "../src/lib/heroImages";
import { createCanvas, GlobalFonts, Path2D, loadImage } from "@napi-rs/canvas";
import { getExamples } from "../src/components/Content/Automation/examples";
import { logoPath } from "../src/lib/constants/brand";
import { getDelivery } from "../src/lib/data/delivery";
import { getFaqs } from "../src/lib/data/FAQ";
import { getGuides } from "../src/lib/data/guides";
import { guideDiagram, relatedGuides } from "../src/lib/data/guideTopics";
import { getProjects } from "../src/lib/data/projects/projectsData";
import { getServices } from "../src/lib/data/services";
import { getSite, origin, company } from "../src/lib/data/site";
import { locales, localize, textFor, type Locale } from "../src/lib/i18n";
import type { PageInfo } from "../src/lib/metadata";
import { assetsFor, figures } from "../src/lib/publication";

for (const part of ["latin", "latin-ext"]) {
    const font =
        "node_modules/@fontsource-variable/inter/files/inter-" +
        part +
        "-wght-normal.woff2";
    if (!GlobalFonts.registerFromPath(font, "Inter"))
        throw Error("Font unavailable " + font);
}
function maskableIcon() {
    const canvas = createCanvas(512, 512);
    const c = canvas.getContext("2d");
    c.fillStyle = "#14151a";
    c.fillRect(0, 0, 512, 512);
    // The 280px square logo fits inside the 80% diameter safe circle.
    c.translate(116, 116);
    c.scale(56, 56);
    c.fillStyle = "#ffffff";
    c.fill(new Path2D(logoPath), "evenodd");
    return canvas.toBuffer("image/png");
}

function diagram(steps: readonly string[], w: number, h: number) {
    const canvas = createCanvas(w, h),
        c = canvas.getContext("2d");
    c.fillStyle = "#15151c";
    c.fillRect(0, 0, w, h);
    c.translate(0, h / 2);
    c.textAlign = "center";
    c.font = "bold 44px Inter";
    const colors = ["#bc82ef", "#fe8966", "#a1baf4"];
    if (steps.length === 2) {
        steps.forEach((s, i) => {
            const y = i * 230 - 145;
            c.fillStyle = colors[i];
            c.fillText(s, 600, y);
            c.fillRect(120, y + 36, i ? 922 : 960, 46);
        });
    } else {
        steps.forEach((s, i) => {
            const x = 210 + i * 390;
            c.strokeStyle = colors[i];
            c.lineWidth = 7;
            c.beginPath();
            c.arc(x, 0, 151, 0, 2 * Math.PI);
            c.stroke();
            c.fillStyle = "#ffffff";
            c.fillText(s, x, 14, 257);
            if (i < 2) {
                c.strokeStyle = "#aaa2b5";
                c.beginPath();
                c.moveTo(x + 162, 0);
                c.lineTo(x + 223, 0);
                c.lineTo(x + 203, -20);
                c.moveTo(x + 223, 0);
                c.lineTo(x + 203, 20);
                c.stroke();
            }
        });
    }
    return canvas.toBuffer("image/png");
}
function card(title: string, label: string, lang: Locale, path: string) {
    // Keep each page's artwork stable when pages are reordered or added.
    let index = 0;
    for (const char of path) index = (index * 31 + char.charCodeAt(0)) >>> 0;
    const canvas = createCanvas(1200, 630);
    const c = canvas.getContext("2d");
    c.fillStyle = "#14151a";
    c.fillRect(0, 0, 1200, 630);
    const glow = c.createRadialGradient(960, 620, 0, 960, 620, 790);
    glow.addColorStop(0, ["#e16c52", "#bd5798", "#9362ca"][index % 3]);
    glow.addColorStop(0.52, "#532660");
    glow.addColorStop(1, "#14151a");
    c.fillStyle = glow;
    c.fillRect(0, 0, 1200, 630);
    for (let x = 730; x < 1200; x += 16)
        for (let y = 0; y < 630; y += 16) {
            c.fillStyle =
                "rgba(255,255,255," +
                (0.12 + 0.1 * Math.sin(x / 90 + y / 47 + index)) +
                ")";
            c.fillRect(x - 2, y, 5, 1);
            c.fillRect(x, y - 2, 1, 5);
        }
    c.save();
    c.translate(74, 64);
    c.scale(11, 11);
    c.fillStyle = "white";
    c.fill(new Path2D(logoPath), "evenodd");
    c.restore();
    c.fillStyle = "white";
    c.font = "bold 35px Inter";
    c.fillText("notByte", 148, 105);
    c.textAlign = "right";
    c.font = "25px Inter";
    c.fillText(lang.toUpperCase(), 1126, 102);
    c.textAlign = "left";
    let lines: string[] = [];
    for (let size = 74; size >= 40; size -= 2) {
        c.font = "bold " + size + "px Inter";
        lines = [""];
        for (const word of title.split(/\s+/)) {
            const phrase = (lines[lines.length - 1] + " " + word).trim();
            if (c.measureText(phrase).width > 1000) lines.push(word);
            else lines[lines.length - 1] = phrase;
        }
        if (
            lines.length <= 3 &&
            lines.every((l) => c.measureText(l).width <= 1000)
        )
            break;
    }
    lines.forEach((line, i) =>
        c.fillText(line, 72, 352 + (i - (lines.length - 1) / 2) * 84),
    );
    c.fillStyle = "#e1b4ff";
    c.fillRect(76, 542, 14, 14);
    c.font = "27px Inter";
    c.fillText(label, 108, 559);
    c.fillStyle = "white";
    c.textAlign = "right";
    c.fillText("notbyte.com", 1126, 559);
    return canvas.toBuffer("image/png");
}

for (const dir of ["public/cards", "public/markdown"])
    mkdirSync(dir, { recursive: true });
const headers = [
    "/_next/static/*",
    "  Cache-Control: public, max-age=31536000, immutable",
    "/llms-full.txt",
    "  X-Robots-Tag: noindex",
];
const files = new Set<string>();
async function publishHero(source: string) {
    const original = await loadImage("public" + source);
    if (original.width !== 1200 || original.height !== 900)
        throw Error("Unexpected hero aspect ratio " + source);
    for (const {width, src: path} of heroVariants(source)) {
        const canvas = createCanvas(width, width * 3 / 4);
        const context = canvas.getContext("2d");
        context.imageSmoothingQuality = "high";
        context.drawImage(original, 0, 0, width, canvas.height);
        files.add(path);
        writeFileSync("public" + path, source === tournamentPhoto
            ? canvas.encodeSync("avif", {quality: 39, speed: 6})
            : canvas.encodeSync("webp", 88));
    }
}
await publishHero(tournamentPhoto);
copyFileSync("public/dark/favicon.ico", "public/favicon.ico");
writeFileSync("public/maskable-512.png", maskableIcon());
const index = ["# notByte", "> " + company.email + " · " + company.phone];
const full: string[] = [];
const urls = new Set<string>();
for (const lang of locales) {
    const site = getSite(lang),
        services = getServices(lang),
        guides = getGuides(lang),
        projects = getProjects(lang);
    index.push("## " + lang.toUpperCase());
    const link = (p: Pick<PageInfo, "title" | "path">) =>
        "- [" + p.title + "](" + origin + localize(lang, p.path) + ")";
    const reference = ({ href, label }: { href: string; label: string }) =>
        link({ path: href.startsWith("#") ? "/" + href : href, title: label });
    const projectLink = (project: (typeof projects)[number]) =>
        link({ path: "/projects/" + project.id, title: project.title });
    const demo = link({
        path: site.portfolioPage.path + "#demo",
        title: textFor(
            lang,
            "Wypróbuj kontrolę wyniku",
            "Try the score checker",
            "Ergebnisprüfung testen",
        ),
    });
    const related = "## " + textFor(lang, "Powiązane tematy", "Related topics", "Weitere Themen");
    const { streetAddress, postalCode, addressLocality, addressCountry } = company.address;
    function publish(p: PageInfo, label: string, content: string[]) {
        const { image, markdown } = assetsFor(lang, p.path);
        if (urls.has(image)) throw Error("Duplicate asset " + image);
        urls.add(image);
        files.add(image);
        files.add(markdown);
        const url = origin + localize(lang, p.path);
        headers.push(markdown, "  Link: <" + url + '>; rel="canonical"');
        const text = [
            "# " + p.title,
            url,
            p.description,
            ...content,
            company.email + " · " + company.phone,
        ].join("\n\n");
        writeFileSync("public" + image, card(p.title, label, lang, p.path));
        writeFileSync("public" + markdown, text + "\n");
        index.push("- [" + p.title + "](" + origin + markdown + ")");
        full.push(text);
    }
    publish(site.homepage, "notByte", [
        ...services.map(link),
        link(site.portfolioPage),
        ...projects.map(projectLink),
        demo,
        link(site.processPage),
        link(site.guidesPage),
        ...getExamples(lang).map(
            (e) => "## " + e.area + "\n\n" + e.result + "\n\n" + e.exception,
        ),
        ...getFaqs(lang).flatMap((q) => [
            "## " + q.question + "\n\n" + q.answer,
            ...(q.example ? [reference(q.example)] : []),
        ]),
        "## " + textFor(lang, "Kontakt", "Contact", "Kontakt"),
        `${company.name} · ${streetAddress}, ${postalCode} ${addressLocality}, ${addressCountry}`,
        textFor(
            lang,
            "Obsługujemy Zabrze, Gliwice i cały Śląsk. Z firmami z innych regionów Polski pracujemy zdalnie.",
            "We work with businesses in Zabrze, Gliwice and across Silesia. We also work remotely with clients throughout Poland.",
            "Wir betreuen Unternehmen in Zabrze, Gliwice und ganz Schlesien. In anderen Regionen Polens arbeiten wir online mit Ihnen zusammen.",
        ),
    ]);
    publish(site.guidesPage, site.guidesPage.title, guides.map(link));
    publish(site.portfolioPage, site.portfolioPage.title, [
        ...projects.map(projectLink),
        demo,
        link(site.processPage),
    ]);
    publish(site.processPage, "notByte", [
        ...getDelivery(lang).map(
            (s) =>
                "## " +
                s.title +
                "\n\n" +
                s.scene +
                "\n\n" +
                s.steps
                    .map((step) => "### " + step.heading + "\n\n" + step.body)
                    .join("\n\n"),
        ),
        related,
        ...projects.filter((p) => p.id === "tournament").map(projectLink),
        demo,
    ]);
    for (const s of services)
        publish(s, s.name, [
            s.lead,
            s.problem,
            s.solution,
            ...s.uses.flat(),
            s.scope,
            s.options,
            s.technology,
            s.estimate,
            s.launch,
            ...s.questions.flatMap(([q, a]) => ["## " + q, a]),
            related,
            s.proof.detail,
            reference(s.proof),
            ...projects
                .filter((p) =>
                    s.proof.href !== "/projects/" + p.id &&
                    (p.related.some((r) => r.href === s.path) ||
                        (s.path === "/mvp-prototypy" && p.id === "tournament")),
                )
                .map(projectLink),
            ...guides.filter((g) => g.services.includes(s.path)).map(link),
            ...services.filter((other) => other.path === s.related).map(link),
        ]);
    for (const g of guides) {
        const { steps, alt } = guideDiagram(g.path, lang);
        figures(localize(lang, g.path)).forEach((path, i) => {
            files.add(path);
            writeFileSync(
                "public" + path,
                diagram(steps, 1200, [675, 900, 1200][i]),
            );
        });
        await publishHero(figures(localize(lang, g.path))[1]);
        publish(g, g.topic, [
            g.lead,
            alt,
            ...g.sections.flatMap((s) => ["## " + s.heading, ...s.paragraphs]),
            "## " + g.takeaway,
            ...g.checklist.map((x) => "- " + x),
            link({ title: g.example.name, path: g.example.path }),
            related,
            ...services.filter((s) => g.services.includes(s.path)).map(link),
            ...relatedGuides(g.path, guides).map(link),
        ]);
    }
    for (const p of projects)
        publish(
            {
                path: "/projects/" + p.id,
                title: p.pageTitle,
                description: p.description,
            },
            p.kind,
            [
                p.status,
                p.challenge,
                p.solution,
                p.outcome,
                p.technologies,
                p.demoHint,
                related,
                ...p.related.map(reference),
                ...guides
                    .filter((g) =>
                        p.id === "tournament"
                            ? g.example.path === "/projects/tournament"
                            : g.path === "/poradniki/automatyzacja-w-malej-firmie",
                    )
                    .map(link),
            ],
        );
}
writeFileSync("public/llms.txt", index.join("\n") + "\n");
writeFileSync("public/llms-full.txt", full.join("\n\n---\n\n") + "\n");
writeFileSync("public/_headers", headers.join("\n") + "\n");
for (const dir of ["cards", "markdown"])
    for (const name of readdirSync("public/" + dir)) {
        const path = "/" + dir + "/" + name;
        if (
            /^(?:hero-|figure-|pl\b|en\b|de\b)[a-z0-9_-]*\.(png|md|avif|webp)$/.test(name) &&
            !files.has(path)
        )
            unlinkSync("public" + path);
    }
console.log("Generated", urls.size, "social cards and Markdown documents");
