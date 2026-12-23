import { regionalLocale, textFor, type Locale } from "@/lib/i18n";
import type { ServiceDictionary } from "./services";

export const startingPrices: Partial<Record<keyof ServiceDictionary, number>> = {
  "/agenci-ai": 7500,
  "/automatyzacja-procesow": 3000,
};

export function startingPrice(lang: Locale, path: keyof ServiceDictionary) {
  const price = startingPrices[path];
  if (!price) return null;
  const amount = new Intl.NumberFormat(regionalLocale[lang], { useGrouping: true }).format(price);
  return textFor(lang, `od ${amount} zł`, `from PLN ${amount}`, `ab ${amount} PLN`);
}
