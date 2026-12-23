import { modified } from "../publication";
import type { Locale } from "../i18n";

// Editorial revisions, not build timestamps. Supply the actual first release date
// per translation only once confirmed. A commit date is not a publication date.
interface Revision { modified: string; published?: string }
const decemberUpdate: Revision = { modified: "2026-12-22" };
const shared = {
  "/": decemberUpdate,
  "/agenci-ai": decemberUpdate,
  "/automatyzacja-procesow": decemberUpdate,
  "/integracje-systemow": decemberUpdate,
  "/tworzenie-stron": decemberUpdate,
  "/mvp-prototypy": decemberUpdate,
  "/tworzenie-aplikacji": decemberUpdate,
  "/projects/tournament": decemberUpdate,
  "/automatyzacja-obiegu-faktur": decemberUpdate,
  "/agent-ai-do-obslugi-maili": decemberUpdate,
  "/integracja-crm-z-erp": decemberUpdate,
  "/kalkulator-roi-automatyzacji": decemberUpdate,
  "/poradniki/ile-kosztuje-strona-internetowa": decemberUpdate,
  "/poradniki/automatyzacja-w-malej-firmie": decemberUpdate,
  "/poradniki/proof-of-concept-a-mvp": decemberUpdate,
};

const revisions: Record<Locale, Record<string, Revision>> = {
  pl: {
    ...shared,
    "/poradniki/ile-kosztuje-agent-ai": decemberUpdate,
    "/automatyzacja-raportow-excel": decemberUpdate,
  },
  en: {
    ...shared,
    "/poradniki/mvp-development-cost-poland": decemberUpdate,
    "/excel-to-web-app": decemberUpdate,
  },
  de: {
    "/poradniki/automatyzacja-w-malej-firmie": decemberUpdate,
  },
};

export function revision(lang: Locale, path: string): Revision | undefined {
  const legacy = modified(path);
  return revisions[lang]?.[path] ?? (legacy ? { modified: legacy } : undefined);
}
