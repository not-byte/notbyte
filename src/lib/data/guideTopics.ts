import type { Locale } from "../i18n";
import type { GuideDictionary } from "./guides";

type GuidePath = keyof GuideDictionary;
type Labels = [string, string] | [string, string, string];

interface Topic {
  diagram: Record<Locale, Labels>;
  related: GuidePath[];
}

function shared(labels: Labels) {
  return { pl: labels, en: labels, de: labels };
}

// Keep the article, generated images and Markdown in sync across translations.
const topics: Record<GuidePath, Topic> = {
  "/poradniki/ile-kosztuje-strona-internetowa": {
    diagram: shared(["A · 6000 + 350 × 12", "B · 8000 + 150 × 12"]),
    related: ["/poradniki/proof-of-concept-a-mvp", "/poradniki/zwrot-z-automatyzacji"],
  },
  "/poradniki/automatyzacja-w-malej-firmie": {
    diagram: {
      pl: ["Sklep", "Kontrola", "Raport"],
      en: ["Shop", "Check", "Report"],
      de: ["Shop", "Prüfung", "Bericht"],
    },
    related: ["/poradniki/zwrot-z-automatyzacji", "/poradniki/api-czy-robot", "/poradniki/ocena-agenta-ai"],
  },
  "/poradniki/proof-of-concept-a-mvp": {
    diagram: {
      pl: ["Hipoteza", "PoC", "MVP"],
      en: ["Hypothesis", "PoC", "MVP"],
      de: ["Hypothese", "PoC", "MVP"],
    },
    related: ["/poradniki/ile-kosztuje-strona-internetowa", "/poradniki/harness-testowy"],
  },
  "/poradniki/zwrot-z-automatyzacji": {
    diagram: shared(["20 min", "5 min", "−15 min"]),
    related: ["/poradniki/automatyzacja-w-malej-firmie", "/poradniki/api-czy-robot"],
  },
  "/poradniki/ocena-agenta-ai": {
    diagram: {
      pl: ["20 prób", "18 trafień", "90%"],
      en: ["20 cases", "18 correct", "90%"],
      de: ["20 Fälle", "18 richtig", "90%"],
    },
    related: ["/poradniki/harness-testowy", "/poradniki/kontrola-kodu-ai", "/poradniki/zwrot-z-automatyzacji"],
  },
  "/poradniki/synchronizacja-erp-crm": {
    diagram: {
      pl: ["Sklep", "CRM", "ERP"],
      en: ["Shop", "CRM", "ERP"],
      de: ["Shop", "CRM", "ERP"],
    },
    related: ["/poradniki/api-czy-robot", "/poradniki/zwrot-z-automatyzacji"],
  },
  "/poradniki/api-czy-robot": {
    diagram: {
      pl: ["Portal", "API / CSV", "Faktury"],
      en: ["Portal", "API / CSV", "Invoices"],
      de: ["Portal", "API / CSV", "Rechnungen"],
    },
    related: ["/poradniki/synchronizacja-erp-crm", "/poradniki/automatyzacja-w-malej-firmie"],
  },
  "/poradniki/kontrola-kodu-ai": {
    diagram: shared(["82 : 76", "82 : 78", "+2"]),
    related: ["/poradniki/harness-testowy", "/poradniki/ocena-agenta-ai"],
  },
  "/poradniki/harness-testowy": {
    diagram: {
      pl: ["Szkic", "Test", "Wysyłka"],
      en: ["Draft", "Test", "Send"],
      de: ["Entwurf", "Test", "Versand"],
    },
    related: ["/poradniki/kontrola-kodu-ai", "/poradniki/ocena-agenta-ai", "/poradniki/proof-of-concept-a-mvp"],
  },
};

export function guideDiagram(path: GuidePath, lang: Locale) {
  const steps = topics[path].diagram[lang];
  return { steps, alt: steps.join(steps.length === 2 ? " / " : " → ") };
}

export function relatedGuides<T extends { path: GuidePath }>(path: GuidePath, guides: T[]) {
  return topics[path].related.map(target => {
    const guide = guides.find(item => item.path === target);
    if (!guide) throw new Error(`Missing guide ${target} referenced by ${path}`);
    return guide;
  });
}
