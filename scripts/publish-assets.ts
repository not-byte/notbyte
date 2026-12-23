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
import { logoPath } from "../src/lib/constants/brand";
import { guideDiagram } from "../src/lib/data/guideTopics";
import { origin } from "../src/lib/data/site";
import { type Locale } from "../src/lib/i18n";
import { asMarkdown, llmsIndex } from "../src/lib/markdown";
import { publicPages } from "../src/lib/publicPages";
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
const full: string[] = [];
const urls = new Set<string>();
for (const entry of publicPages) {
    const { lang, page, pathname } = entry;
    const { image, markdown } = assetsFor(lang, page.path);
    if (urls.has(image)) throw Error("Duplicate asset " + image);
    urls.add(image);
    files.add(image);
    files.add(markdown);
    headers.push(markdown, "  Link: <" + origin + pathname + '>; rel="canonical"', '  X-Robots-Tag: noindex');
    const text = asMarkdown(entry);
    const label = "topic" in page ? page.topic : "name" in page ? page.name : "notByte";
    writeFileSync("public" + image, card(page.title, String(label), lang, page.path));
    writeFileSync("public" + markdown, text);
    full.push(text.trimEnd());
    if (page.path.startsWith("/poradniki/")) {
        const steps = entry.kind === "guide" ? guideDiagram(entry.page.path as Parameters<typeof guideDiagram>[0], lang).steps
          : entry.kind === "topic" ? entry.page.sections.map(([, label]) => label) : [];
        const sizes = [[1200, 675], [1200,900], [1200,1200]];
        figures(pathname).forEach((path, i) => {
            files.add(path);
            writeFileSync("public" + path, diagram(steps, sizes[i][0], sizes[i][1]));
        });
    }
}
writeFileSync("public/llms.txt", llmsIndex());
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
