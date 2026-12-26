import { stressTest, type RoiInput } from "../automationRoi";
import { localize, type Locale } from "../i18n";
import { roiPath, startingPrices, type OfferKey } from "./servicePricing";

export type WorkflowKey = Exclude<OfferKey, "/mvp-prototypy" | "/tworzenie-stron">;

// Fictional batches for the demos. Only the setup estimate comes from the service catalogue.
// "after" is work done on EVERY item. "minutes" is additional work on exceptions only.
export const scenarios = {
  "/agenci-ai": {
    id: "support", cases: 800, before: 6, after: 1.5, exceptions: 20, minutes: 5, oversight: 4, fees: 240, unitCost: .15,
  },
  "/agent-ai-do-obslugi-maili": {
    id: "mail", cases: 500, before: 10, after: 2, exceptions: 20, minutes: 8, oversight: 3, fees: 250, unitCost: .35,
  },
  "/automatyzacja-obiegu-faktur": {
    id: "invoice", cases: 300, before: 8, after: 2.5, exceptions: 20, minutes: 5, oversight: 2, fees: 180, unitCost: .2,
  },
  "/automatyzacja-procesow": {
    id: "reports", cases: 20, before: 60, after: 7, exceptions: 15, minutes: 20, oversight: 1, fees: 120, unitCost: 0,
  },
  "/automatyzacja-raportow-excel": {
    id: "excel", cases: 20, before: 75, after: 10, exceptions: 20, minutes: 15, oversight: 1, fees: 150, unitCost: 0,
  },
  "/integracje-systemow": {
    id: "shipping", cases: 600, before: 4, after: .5, exceptions: 10, minutes: 5, oversight: 2, fees: 200, unitCost: .05,
  },
  "/integracja-crm-z-erp": {
    id: "crm", cases: 800, before: 4, after: .5, exceptions: 10, minutes: 6, oversight: 3, fees: 250, unitCost: .1,
  },
  "/tworzenie-aplikacji": {
    id: "jobs", cases: 400, before: 10, after: 2, exceptions: 10, minutes: 6, oversight: 2, fees: 180, unitCost: 0,
  },
  "/excel-to-web-app": {
    id: "workbook", cases: 500, before: 8, after: 2, exceptions: 10, minutes: 5, oversight: 2, fees: 180, unitCost: 0,
  },
} as const satisfies Record<WorkflowKey, Omit<RoiInput, "rate" | "setup" | "cashShare"> & { id: string }>;

export function workload(path: WorkflowKey, cautious = false): RoiInput {
  const { cases, before, after, exceptions, minutes, oversight, fees, unitCost } = scenarios[path];
  const base = { cases, before, after, exceptions, minutes, oversight, fees, unitCost, setup: startingPrices[path], rate: 80, cashShare: 50 };
  return cautious ? stressTest(base) : base;
}

function exampleUrl(lang: Locale, id: string) {
  const [base, anchor] = roiPath(lang).split("#");
  return localize(lang, base) + "?example=" + id + "#" + (anchor ?? "demo");
}

export function estimateHref(lang: Locale, path: WorkflowKey, cautious = false) {
  return exampleUrl(lang, scenarios[path].id + (cautious ? "-low" : ""));
}

const reportExample = "guide-reports";
export const reportExampleHref = (lang: Locale) => exampleUrl(lang, reportExample);

export function presetFromName(name: string | null, lang: Locale) {
  if (!name) return;
  if (name === reportExample) {
    // The article includes corrections in the five-minute average. Do not count them twice.
    const pl = lang === "pl";
    const input: RoiInput = {
      cases: 20, before: 20, after: 5, rate: pl ? 100 : 40, setup: pl ? 3600 : 1440, fees: pl ? 200 : 80,
      unitCost: 0, oversight: 0, exceptions: 0, minutes: 0, cashShare: 100,
    };
    return { input, currency: pl ? "PLN" : "EUR", reports: true, cautious: false };
  }
  const cautious = name.endsWith("-low");
  const id = cautious ? name.slice(0, -4) : name;
  const path = (Object.keys(scenarios) as WorkflowKey[]).find(path => scenarios[path].id === id);
  if (path) return { input: workload(path, cautious), currency: "PLN", reports: false, cautious };
}
