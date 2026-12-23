import { regionalLocale, textFor, type Locale } from "../i18n";
import type { ServiceDictionary } from "./services";

export type ServiceKey = keyof ServiceDictionary;
export const serviceOrder = [
  "/agenci-ai", "/automatyzacja-procesow", "/integracje-systemow",
  "/tworzenie-aplikacji", "/mvp-prototypy", "/tworzenie-stron",
] as const satisfies readonly ServiceKey[];

export const solutions = {
  "/agent-ai-do-obslugi-maili": { parent: "/agenci-ai", pl: "Obsługa maili z AI", en: "AI email automation" },
  "/automatyzacja-obiegu-faktur": { parent: "/automatyzacja-procesow", pl: "Automatyzacja faktur", en: "Invoice automation" },
  "/integracja-crm-z-erp": { parent: "/integracje-systemow", pl: "Integracja CRM z ERP", en: "CRM and ERP integration" },
  "/automatyzacja-raportow-excel": { parent: "/automatyzacja-procesow", pl: "Raporty z Excela" },
  "/excel-to-web-app": { parent: "/tworzenie-aplikacji", en: "Excel to web app" },
} as const;
export type SolutionKey = keyof typeof solutions;
export type OfferKey = ServiceKey | SolutionKey;

export function solutionList(lang: Locale) {
  // German has no translated solution pages yet. Mark the destination language explicitly.
  const locale = lang === "pl" ? "pl" : "en";
  return (Object.keys(solutions) as SolutionKey[]).flatMap(path => {
    const item = solutions[path];
    const label = locale === "pl" ? ("pl" in item && item.pl) : ("en" in item && item.en);
    return label ? [{ path, name: label, locale, parent: item.parent } as const] : [];
  });
}

export function isSolution(path: string): path is SolutionKey {
  return Object.prototype.hasOwnProperty.call(solutions, path);
}

// Planning figures in PLN, net, single implementation. A pilot is scoped separately from a full rollout.
export const startingPrices = {
  "/agenci-ai": 7500,
  "/automatyzacja-procesow": 3000,
  "/integracje-systemow": 5000,
  "/tworzenie-aplikacji": 12000,
  "/mvp-prototypy": 4500,
  "/tworzenie-stron": 4900,
  "/agent-ai-do-obslugi-maili": 7500,
  "/automatyzacja-obiegu-faktur": 5000,
  "/integracja-crm-z-erp": 6500,
  "/automatyzacja-raportow-excel": 3000,
  "/excel-to-web-app": 12000,
} satisfies Record<OfferKey, number>;

export function money(lang: Locale, price: number) {
  const amount = new Intl.NumberFormat(regionalLocale[lang], { useGrouping: true }).format(price);
  return textFor(lang, amount + " zł", "PLN " + amount, amount + " PLN");
}

export function startingPrice(lang: Locale, path: OfferKey) {
  return textFor(lang, "od ", "from ", "ab ") + money(lang, startingPrices[path]);
}

export function priceTerms(lang: Locale) {
  return textFor(lang, "Orientacyjnie, jednorazowo netto", "Indicative one-off fee, excl. VAT", "Einmaliger Richtpreis, netto");
}

export function roiPath(lang: Locale) {
  return lang === "de" ? "/poradniki/automatyzacja-w-malej-firmie#roi" : "/kalkulator-roi-automatyzacji";
}

type Scope = { weeks: string; scope: string; extra: string; connections: string[] };
export function offerScope(lang: Locale, path: OfferKey): Scope {
  const t = textFor.bind(null, lang);
  const scopes: Record<OfferKey, Scope> = {
    "/agenci-ai": {
      weeks: "2–4",
      scope: t("Pilotaż na jednej skrzynce. Agent przygotowuje odpowiedź na jeden rodzaj pytań. Zespół zatwierdza wysyłkę.", "Pilot one type of enquiry in one inbox. The agent drafts an answer and your team decides what to send.", "Pilot für eine Anfrageart in einem Postfach. Der Agent erstellt einen Entwurf, Ihr Team gibt die Antwort frei."),
      extra: t("Użycie modelu, kolejne źródła wiedzy i zapis w CRM.", "Model usage, extra knowledge sources and writing to your CRM.", "Modellnutzung, zusätzliche Wissensquellen und Schreibzugriff auf das CRM."),
      connections: ["Gmail", "Outlook", "CRM"],
    },
    "/automatyzacja-procesow": {
      weeks: "1–2",
      scope: t("Jeden proces między dwoma narzędziami, reguła dla brakujących danych i test na Twoich przykładach.", "One workflow between two tools, a rule for missing data and a test using your examples.", "Ein Ablauf zwischen zwei Tools, eine Regel für fehlende Daten und ein Test mit Ihren Beispielen."),
      extra: t("Kolejne systemy, licencje i bieżący monitoring.", "Additional systems, software subscriptions and ongoing monitoring.", "Weitere Systeme, Lizenzen und laufende Überwachung."),
      connections: ["Excel", "Google Sheets", "CRM"],
    },
    "/integracje-systemow": {
      weeks: "2–3",
      scope: t("Jeden rodzaj danych przesyłany w jedną stronę między dwoma dostępnymi API. Uzgadniamy mapę pól i sposób ponawiania.", "Sync one record type in one direction between two available APIs. Includes field mapping and retry rules.", "Ein Datensatztyp in eine Richtung zwischen zwei verfügbaren APIs. Inklusive Feldzuordnung und Regeln für Wiederholungen."),
      extra: t("Opłaty dostawców API, migracja historii i drugi kierunek synchronizacji.", "API fees, historical imports and two-way sync.", "API-Gebühren, Übernahme von Altdaten und Rücksynchronisation."),
      connections: ["REST API", "Webhooks", "CRM / ERP"],
    },
    "/tworzenie-aplikacji": {
      weeks: "3–6",
      scope: t("Pierwszy moduł dla zespołu. Logowanie, rejestr spraw, formularz i widok statusów dla jednej roli.", "A first team module with sign-in, a work queue, an entry form and a status view for one role.", "Ein erstes Modul mit Anmeldung, Aufgabenliste, Eingabeformular und Statusansicht für eine Benutzerrolle."),
      extra: t("Import historycznych danych, nowe role, hosting i dalszy rozwój.", "Historical data, more roles, hosting and further development.", "Altdatenimport, zusätzliche Rollen, Hosting und Weiterentwicklung."),
      connections: ["CSV", "SQL", "REST API"],
    },
    "/mvp-prototypy": {
      weeks: "1–2",
      scope: t("Klikalny prototyp jednej ścieżki, np. rezerwacji wizyty. Po teście ustalamy, czy budować działające MVP.", "A clickable prototype of one journey, such as booking an appointment. User feedback informs the decision to build an MVP.", "Klickbarer Prototyp eines Ablaufs, etwa einer Terminbuchung. Nach dem Test entscheiden Sie über das MVP."),
      extra: t("Działający backend, płatności i publikacja produktu.", "A working backend, payments and a production release.", "Funktionsfähiges Backend, Zahlungen und Produktivbetrieb."),
      connections: ["Figma", "API", t("Kalendarz", "Calendar", "Kalender")],
    },
    "/tworzenie-stron": {
      weeks: "2–4",
      scope: t("Do pięciu podstron w jednym języku, formularz kontaktowy, wersja mobilna i techniczne SEO. Dostarczasz tekst i zdjęcia.", "Up to five pages in one language, an enquiry form, mobile layouts and technical SEO. You provide copy and images.", "Bis zu fünf Seiten in einer Sprache, Kontaktformular, mobile Ansichten und technisches SEO. Sie liefern Text und Bilder."),
      extra: t("Domena, hosting, dodatkowe języki i integracje.", "Domain, hosting, extra languages and integrations.", "Domain, Hosting, weitere Sprachen und Schnittstellen."),
      connections: ["CMS", "CRM", t("Rezerwacje", "Bookings", "Buchungen")],
    },
    "/agent-ai-do-obslugi-maili": {
      weeks: "2–4",
      scope: t("Jedna skrzynka, jeden rodzaj zapytań i szkic odpowiedzi z kontrolą brakujących pól. Wysyłkę zatwierdza handlowiec.", "One shared inbox and one enquiry type. Check missing fields and draft a reply for a sales rep to approve.", ""),
      extra: t("Użycie modelu, kolejne typy załączników i zapis w CRM.", "Model usage, extra attachment formats and CRM writes.", ""),
      connections: ["Outlook", "Gmail", "PDF", "CRM"],
    },
    "/automatyzacja-obiegu-faktur": {
      weeks: "2–3",
      scope: t("Jedno źródło dokumentów i jeden format faktury. Sprawdzenie z zamówieniem, duplikaty oraz rejestr spraw do zatwierdzenia.", "One document source and one invoice format. Match purchase orders, catch duplicates and prepare a review queue.", ""),
      extra: t("OCR, kolejne formaty, licencje i automatyczny zapis do ERP.", "OCR, more layouts, licences and automatic posting to your ERP.", ""),
      connections: ["PDF", "CSV", "Excel", "ERP"],
    },
    "/integracja-crm-z-erp": {
      weeks: "2–4",
      scope: t("Jednokierunkowa synchronizacja zamówień przez dwa dostępne API z kontrolą duplikatów i obsługą błędów.", "One-way order sync across two available APIs, including duplicate detection and error handling.", ""),
      extra: t("Dwukierunkowa synchronizacja, opłaty za API i migracja danych.", "Two-way sync, API fees and a historical data migration.", ""),
      connections: ["CRM", "ERP", "Webhooks"],
    },
    "/automatyzacja-raportow-excel": {
      weeks: "1–2",
      scope: "Dwa uzgodnione eksporty, wspólny klucz i jeden cykliczny raport z listą wierszy wymagających korekty.",
      extra: "Dodatkowe źródła, licencje i dostęp do danych na żywo.",
      connections: ["Excel", "CSV", "Google Sheets"],
    },
    "/excel-to-web-app": {
      weeks: "3–6",
      scope: "One shared spreadsheet becomes a web register with a form, a status view and a test import of sample rows.",
      extra: "Complex macros, additional roles, hosting and migration of historical data.",
      connections: ["Excel", "CSV", "SQL"],
    },
  };
  return scopes[path];
}

export function projectOptions(lang: Locale, path: "/mvp-prototypy" | "/tworzenie-stron") {
  const t = textFor.bind(null, lang);
  const mvp = path === "/mvp-prototypy";
  const choices: [string, number, string][] = mvp ? [
    [t("Klikalny prototyp", "Clickable prototype", "Klickbarer Prototyp"), startingPrices[path], t("Czy klient potrafi sam wybrać termin? Obserwuj, gdzie się zatrzyma.", "Can customers pick a time on their own? Watch where they get stuck.", "Können Kunden selbst einen Termin auswählen? Beobachten Sie, wo sie stocken.")],
    [t("Test techniczny", "Proof of concept", "Machbarkeitstest"), 6000, t("Czy kalendarz odrzuci drugą rezerwację tego samego terminu? Sprawdzamy to w środowisku testowym.", "Will the calendar reject two requests for the same slot? We test this in a sandbox.", "Blockiert der Kalender die zweite Buchung eines Termins? Wir testen das in einer Testumgebung.")],
    [t("Pierwsze MVP", "First live MVP", "Erstes MVP"), 36000, t("Czy użytkownicy wrócą? Uruchom rezerwacje dla jednej placówki i potwierdzaj terminy ręcznie.", "Will customers book again? Launch for one location with manual confirmation.", "Buchen Kunden ein zweites Mal? Starten Sie an einem Standort mit manueller Bestätigung.")],
  ] : [
    [t("Strona firmowa", "Business website", "Firmenwebsite"), startingPrices[path], t("Do 5 podstron. Sprawdź, z której usługi klienci wysyłają zapytania.", "Up to 5 pages. See which service generates enquiries.", "Bis zu 5 Seiten. Prüfen Sie, welche Leistung Anfragen auslöst.")],
    [t("Drugi język", "Second language", "Zweite Sprache"), 7000, t("Dwie wersje oferty, osobne adresy i formularze. Dostarczasz tłumaczenia.", "Two versions of your offer with separate URLs and forms. You supply translations.", "Zwei Angebotsversionen mit eigenen URLs und Formularen. Sie liefern die Übersetzungen.")],
    [t("Strona z CRM", "Website with CRM", "Website mit CRM"), 8900, t("Zgłoszenie trafia do opiekuna w CRM. Mierz czas od wysłania formularza do odpowiedzi.", "Send the enquiry to its owner in your CRM. Track the time to first reply.", "Anfragen landen beim zuständigen Team im CRM. Messen Sie die Zeit bis zur ersten Antwort.")],
  ];
  return choices;
}
