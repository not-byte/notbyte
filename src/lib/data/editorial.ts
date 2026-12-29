import { modified } from "../publication";
import type { Locale } from "../i18n";

// Editorial revisions, not build timestamps. Supply the actual first release date
// per translation only once confirmed. A commit date is not a publication date.
interface Revision { modified: string; published?: string }
const decemberUpdate: Revision = { modified: "2026-12-22" };
const offerUpdate = { modified: "2026-12-26" };
const labsUpdate = { modified: "2026-12-29" };
const shared = {
  "/uslugi": { modified: "2026-12-23" },
  "/realizacje": labsUpdate,
  "/labs": labsUpdate,
  "/poradniki": offerUpdate,
  "/": labsUpdate,
  "/agenci-ai": offerUpdate,
  "/automatyzacja-procesow": offerUpdate,
  "/integracje-systemow": offerUpdate,
  "/tworzenie-stron": offerUpdate,
  "/mvp-prototypy": offerUpdate,
  "/tworzenie-aplikacji": offerUpdate,
  "/projects/eureka": offerUpdate,
  "/projects/tournament": decemberUpdate,
  "/automatyzacja-obiegu-faktur": offerUpdate,
  "/agent-ai-do-obslugi-maili": offerUpdate,
  "/integracja-crm-z-erp": offerUpdate,
  "/kalkulator-roi-automatyzacji": offerUpdate,
  "/how-we-build": labsUpdate,
  "/poradniki/koszt-obslugi-faktury": offerUpdate,
  "/poradniki/ile-kosztuje-strona-internetowa": offerUpdate,
  "/poradniki/automatyzacja-w-malej-firmie": offerUpdate,
  "/poradniki/proof-of-concept-a-mvp": offerUpdate,
  "/poradniki/zwrot-z-automatyzacji": offerUpdate,
  "/poradniki/ocena-agenta-ai": offerUpdate,
  "/poradniki/synchronizacja-erp-crm": offerUpdate,
  "/poradniki/api-czy-robot": offerUpdate,
  "/poradniki/kontrola-kodu-ai": offerUpdate,
  "/poradniki/harness-testowy": offerUpdate,
};

const revisions: Record<Locale, Record<string, Revision>> = {
  pl: {
    ...shared,
    "/poradniki/ile-kosztuje-agent-ai": offerUpdate,
    "/automatyzacja-raportow-excel": offerUpdate,
  },
  en: {
    ...shared,
    "/poradniki/mvp-development-cost-poland": offerUpdate,
    "/excel-to-web-app": offerUpdate,
  },
  de: shared,
};

export function revision(lang: Locale, path: string): Revision | undefined {
  const legacy = modified(path);
  return revisions[lang]?.[path] ?? (legacy ? { modified: legacy } : undefined);
}
