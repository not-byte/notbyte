export const metrics = ["LCP", "INP", "CLS", "FCP", "TTFB"] as const;
export const templates = [
    "home",
    "service",
    "project",
    "portfolio",
    "guide",
    "guides",
    "process",
] as const;

export function parseVital(input: unknown) {
    if (!input || typeof input !== "object") return null;
    const { name, value, template, language, device } = input as Record<
        string,
        unknown
    >;
    if (
        !metrics.some((x) => x === name) ||
        !templates.some((x) => x === template) ||
        (language !== "pl" && language !== "en" && language !== "de") ||
        (device !== "small" && device !== "large") ||
        typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0 ||
        value > (name === "CLS" ? 100 : 600000)
    )
        return null;
    return { name, value, template, language, device };
}
