export const locales = ["pl", "en", "de"] as const;
export type Locale = (typeof locales)[number];
export const localeCookie = "notbyte_locale";
export const defaultLocale: Locale = "en";
export const regionalLocale = { pl: "pl-PL", en: "en-GB", de: "de-DE" };

export function isLocale(value: unknown): value is Locale {
  return locales.some(locale => locale === value);
}

// Keys are the original paths used by content, bookmarks and existing inbound links.
const paths: Record<string, Partial<Record<Locale, string>>> = {
  "/agent-ai-do-obslugi-maili": { pl: "/agent-ai-do-obslugi-maili", en: "/ai-email-automation" },
  "/automatyzacja-obiegu-faktur": { pl: "/automatyzacja-obiegu-faktur", en: "/invoice-processing-automation" },
  "/integracja-crm-z-erp": { pl: "/integracja-crm-z-erp", en: "/crm-erp-integration" },
  "/kalkulator-roi-automatyzacji": { pl: "/kalkulator-roi-automatyzacji", en: "/automation-roi-calculator" },
  "/automatyzacja-raportow-excel": { pl: "/automatyzacja-raportow-excel" },
  "/excel-to-web-app": { en: "/excel-to-web-app" },
  "/poradniki/koszt-obslugi-faktury": {
    pl: "/poradniki/koszt-obslugi-faktury",
    en: "/guides/cost-per-invoice",
    de: "/ratgeber/kosten-pro-rechnung",
  },
  "/poradniki/ile-kosztuje-agent-ai": { pl: "/poradniki/ile-kosztuje-agent-ai" },
  "/poradniki/mvp-development-cost-poland": { en: "/guides/mvp-development-cost-poland" },
    "/poradniki/zwrot-z-automatyzacji": {
        pl: "/poradniki/zwrot-z-automatyzacji",
        en: "/guides/automation-roi",
        de: "/ratgeber/automatisierung-rentabilitaet",
    },
    "/poradniki/ocena-agenta-ai": {
        pl: "/poradniki/ocena-agenta-ai",
        en: "/guides/ai-agent-evaluation",
        de: "/ratgeber/ki-agenten-testen",
    },
    "/poradniki/synchronizacja-erp-crm": {
        pl: "/poradniki/synchronizacja-erp-crm",
        en: "/guides/erp-crm-sync",
        de: "/ratgeber/erp-crm-abgleich",
    },
    "/poradniki/api-czy-robot": {
        pl: "/poradniki/api-czy-robot",
        en: "/guides/api-vs-browser-automation",
        de: "/ratgeber/api-oder-browser",
    },
    "/poradniki/kontrola-kodu-ai": {
        pl: "/poradniki/kontrola-kodu-ai",
        en: "/guides/ai-code-review",
        de: "/ratgeber/ki-code-pruefung",
    },
    "/poradniki/harness-testowy": {
        pl: "/poradniki/harness-testowy",
        en: "/guides/test-harness",
        de: "/ratgeber/test-harness",
    },
  "/uslugi": { pl: "/uslugi", en: "/services", de: "/leistungen" },
  "/labs": { pl: "/labs", en: "/labs", de: "/labs" },
  "/how-we-build": { pl: "/jak-pracujemy", en: "/how-we-build", de: "/zusammenarbeit" },
  "/realizacje": { pl: "/realizacje", en: "/work", de: "/referenzen" },
  "/tworzenie-aplikacji": { pl: "/tworzenie-aplikacji", en: "/custom-applications", de: "/individuelle-software" },
  "/automatyzacja-procesow": { pl: "/automatyzacja-procesow", en: "/process-automation", de: "/prozessautomatisierung" },
  "/tworzenie-stron": { pl: "/tworzenie-stron", en: "/web-development", de: "/webentwicklung" },
  "/integracje-systemow": { pl: "/integracje-systemow", en: "/system-integration", de: "/systemintegration" },
  "/mvp-prototypy": { pl: "/mvp-prototypy", en: "/mvp-prototypes", de: "/mvp-prototypen" },
  "/agenci-ai": { pl: "/agenci-ai", en: "/ai-agents", de: "/ki-agenten" },
  "/poradniki": { pl: "/poradniki", en: "/guides", de: "/ratgeber" },
  "/poradniki/ile-kosztuje-strona-internetowa": {
    pl: "/poradniki/ile-kosztuje-strona-internetowa",
    en: "/guides/business-website-cost",
    de: "/ratgeber/kosten-firmenwebsite",
  },
  "/poradniki/automatyzacja-w-malej-firmie": {
    pl: "/poradniki/automatyzacja-w-malej-firmie",
    en: "/guides/small-business-automation",
    de: "/ratgeber/automatisierung-in-kleinen-unternehmen",
  },
  "/poradniki/proof-of-concept-a-mvp": {
    pl: "/poradniki/proof-of-concept-a-mvp",
    en: "/guides/proof-of-concept-vs-mvp",
    de: "/ratgeber/proof-of-concept-oder-mvp",
  },
};

const originals = new Map(Object.entries(paths).flatMap(([key, variants]) =>
  Object.values(variants).map(path => [path, key] as const)
));

export function logicalPath(pathname: string) {
  const segment = pathname.split("/")[1];
  const path = isLocale(segment) ? pathname.slice(segment.length + 1) || "/" : pathname;
  return originals.get(path) ?? path;
}

export function translations(path: string) {
  const variants = paths[logicalPath(path)];
  return variants ? locales.filter(lang => variants[lang]) : locales;
}

// A language switch can lead to the parent when there is no equivalent article.
const parents: Record<string, string> = {
  "/agent-ai-do-obslugi-maili": "/agenci-ai",
  "/automatyzacja-obiegu-faktur": "/automatyzacja-procesow",
  "/integracja-crm-z-erp": "/integracje-systemow",
  "/kalkulator-roi-automatyzacji": "/poradniki/automatyzacja-w-malej-firmie",
  "/automatyzacja-raportow-excel": "/automatyzacja-procesow",
  "/excel-to-web-app": "/tworzenie-aplikacji",
};

export function localize(lang: Locale, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const path = href.split(/[?#]/, 1)[0];
  const key = logicalPath(path);
  if (paths[key] && !paths[key][lang]) return localize(lang, parents[key] ?? "/poradniki");
  const target = paths[key]?.[lang] ?? key;
  return "/" + lang + (target === "/" ? "" : target) + href.slice(path.length);
}

export function hasTranslation(pathname: string) {
    const key = logicalPath(pathname);
    return (
        key === "/" ||
        Object.hasOwn(paths, key) ||
        /^\/projects\/(post_manager|tournament|eureka)$/.test(key)
    );
}

export function preferredLocale(saved: unknown, country: string | null): Locale {
  if (isLocale(saved)) return saved;
  switch (country?.trim().toUpperCase()) {
  case "PL": return "pl";
  case "DE": case "AT": case "CH": case "LI": return "de";
  default: return defaultLocale;
  }
}

export function textFor(lang: Locale, pl: string, en: string, de: string) {
  return { pl, en, de }[lang];
}
