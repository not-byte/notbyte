import { readFile, writeFile } from "node:fs/promises";
import subsetFont from "subset-font";
const original = await readFile(
    "node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2",
);
const subset = await subsetFont(original, "ĄąĆćĘęŁłŃńŚśŹźŻż", {
    targetFormat: "woff2",
});
await writeFile("public/inter-pl.woff2", subset);
