import type { Locale } from "../i18n";

// Editorial revisions, not build timestamps. Supply the actual first release date
// per translation only once confirmed. A commit date is not a publication date.
interface Revision { modified: string; published?: string }
const decemberUpdate: Revision = { modified: "2026-12-22" };
const offerUpdate = { modified: "2026-12-23" };
const shared = {
  "/uslugi": offerUpdate,
  "/realizacje": offerUpdate,
  "/poradniki": offerUpdate,
  "/": offerUpdate,
  "/agenci-ai": offerUpdate,
  "/automatyzacja-procesow": offerUpdate,
  "/integracje-systemow": offerUpdate,
  "/tworzenie-stron": offerUpdate,
  "/mvp-prototypy": offerUpdate,
  "/tworzenie-aplikacji": offerUpdate,
  "/projects/tournament": decemberUpdate,
  "/automatyzacja-obiegu-faktur": offerUpdate,
  "/agent-ai-do-obslugi-maili": offerUpdate,
  "/integracja-crm-z-erp": offerUpdate,
  "/kalkulator-roi-automatyzacji": decemberUpdate,
  "/poradniki/ile-kosztuje-strona-internetowa": decemberUpdate,
  "/poradniki/automatyzacja-w-malej-firmie": decemberUpdate,
  "/poradniki/proof-of-concept-a-mvp": offerUpdate,
};

const guideRevisions = new Map([
    ["/poradniki/ile-kosztuje-strona-internetowa", "2026-12-19"],
    ["/poradniki/zwrot-z-automatyzacji", "2026-12-20"],
    ["/poradniki/ocena-agenta-ai", "2026-12-20"],
    ["/poradniki/synchronizacja-erp-crm", "2026-12-20"],
    ["/poradniki/api-czy-robot", "2026-12-20"],
    ["/poradniki/kontrola-kodu-ai", "2026-12-20"],
    ["/poradniki/harness-testowy", "2026-12-20"],
]);

const revisions: Record<Locale, Record<string, Revision>> = {
  pl: {
    ...shared,
    "/poradniki/ile-kosztuje-agent-ai": decemberUpdate,
    "/automatyzacja-raportow-excel": offerUpdate,
  },
  en: {
    ...shared,
    "/poradniki/mvp-development-cost-poland": decemberUpdate,
    "/excel-to-web-app": offerUpdate,
  },
  de: {
    ...shared,
    "/poradniki/automatyzacja-w-malej-firmie": decemberUpdate,
  },
};

export function revision(lang: Locale, path: string): Revision | undefined {
  const guideDate = guideRevisions.get(path);
  return revisions[lang]?.[path] ?? (guideDate ? { modified: guideDate } : undefined);
}
