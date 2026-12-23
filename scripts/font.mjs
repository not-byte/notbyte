import { readFile, writeFile } from "node:fs/promises";
import subsetFont from "subset-font";

// Keep the full Latin-1 range (including German), typographic punctuation
// and the continuous weight range used by the site. Polish uses a second face.
const latin = Array.from({ length: 224 }, (_, i) => String.fromCodePoint(i + 32)).join("")
    + "ŒœŠšŽžŸẞ–—−→←↗↑↓↔✓×©€…’‘„“”•′″™›‹   ";
for (const [source, target, glyphs] of [
    ["latin", "latin", latin],
    ["latin-ext", "pl", "ĄąĆćĘęŁłŃńŚśŹźŻż"],
]) {
    const original = await readFile(
        `node_modules/@fontsource-variable/inter/files/inter-${source}-wght-normal.woff2`,
    );
    const subset = await subsetFont(original, glyphs, {
        targetFormat: "woff2",
        variationAxes: { wght: { min: 400, max: 700 } },
    });
    await writeFile(`public/inter-${target}.woff2`, subset);
}
