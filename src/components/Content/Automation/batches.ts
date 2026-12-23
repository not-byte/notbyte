import { textFor, type Locale } from "@/lib/i18n";
import type { Example } from "./examples";

export function getBatch(slug: Example["slug"], lang: Locale) {
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  switch (slug) {
    case "order-lookup":
      return {
        size: 12, title: t("Szkice", "Drafts", "Entwürfe"),
        source: ["#2048", "Anna", "14–16", t("Kurier", "Courier", "Kurier")],
        first: ["Anna", "#2048", "14–16"],
        flag: ["Mia", "# —", t("Brak nr", "No ID", "Nr. fehlt")],
        fixed: "Mia · #2059", done: t("Szkice odpowiedzi", "Replies drafted", "Entwürfe"),
      };
    case "invoice-validation":
      return {
        size: 20, title: t("Rejestr", "Register", "Register"),
        source: ["#1042", "Forma", "12.06", "1 440 €"],
        first: ["Forma", "12.06", "1 440 €"],
        flag: ["#1049", "1 490 €", "+50 €"], fixed: "#1049 ✓",
        done: t("W rejestrze", "In the register", "Im Register"),
      };
    case "sales-reporting":
      return {
        size: 3, title: t("Sklepy", "Stores", "Filialen"),
        source: ["Online", "Zabrze", "Gliwice", "2 400 €"],
        first: ["Online", "", "2 400 €"],
        flag: ["Gliwice", "—", "Offline"], fixed: "Gliwice",
        done: t("Połączone sklepy", "Stores synced", "Verbunden"),
      };
    case "crm":
      return {
        size: 8, title: "CRM",
        source: [t("Wycena", "Quote", "Angebot"), "Forma", "#482", "Anna"],
        first: ["Forma", "#482", "Anna"],
        flag: ["ID 716", "Alto × 2", t("Wybierz", "Choose", "Wählen")],
        fixed: "Alto PL", done: t("Zapisane zapytania", "Requests saved", "Gespeichert"),
      };
    case "payment-reminders":
      return {
        size: 10, title: t("Rozliczono", "Checked", "Geprüft"),
        source: ["#1042", "12.06", "15.06", "1 440 €"],
        first: ["#1042", "+3 d", "1 440 €"],
        flag: [t("Wpłata", "Payment", "Zahlung"), "850 €", "# —"],
        fixed: "#1046 ✓", done: t("Sprawdzone salda", "Balances checked", "Salden geprüft"),
      };
    case "match-recap":
      return {
        size: 6, title: t("Relacje", "Recaps", "Berichte"),
        source: ["FT", "Atlas", "Orion", "84 : 79"],
        first: ["Atlas", "84:79", "Orion"],
        flag: ["AI", "79 : 84", "≠ 84 : 79"],
        fixed: "84 : 79 ✓", done: t("Sprawdzone relacje", "Recaps verified", "Geprüft"),
      };
  }
}
