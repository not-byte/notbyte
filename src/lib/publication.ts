export function figures(path: string) {
    return ["wide", "standard", "square"].map(
        (size) =>
            "/cards/figure-" +
            path.slice(1).replaceAll("/", "--") +
            "-" +
            size +
            ".png",
    );
}
import type { Locale } from "./i18n";
import { localize } from "./i18n";

export function assetsFor(lang: Locale, path: string) {
    const key = localize(lang, path).slice(1).replaceAll("/", "--");
    return {
        image: "/cards/" + key + ".png",
        markdown: "/markdown/" + key + ".md",
    };
}

// Record editorial changes only. Do not infer publication dates from builds.
const revisions = new Map([
    ["/poradniki/ile-kosztuje-strona-internetowa", "2026-12-19"],
    ["/poradniki/zwrot-z-automatyzacji", "2026-12-20"],
    ["/poradniki/ocena-agenta-ai", "2026-12-20"],
    ["/poradniki/synchronizacja-erp-crm", "2026-12-20"],
    ["/poradniki/api-czy-robot", "2026-12-20"],
    ["/poradniki/kontrola-kodu-ai", "2026-12-20"],
    ["/poradniki/harness-testowy", "2026-12-20"],
]);

export function modified(path: string) {
    return revisions.get(path);
}
