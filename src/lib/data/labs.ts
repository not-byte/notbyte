import { regionalLocale, textFor, type Locale } from "../i18n";
import { automationRoi } from "../automationRoi";
import { estimateHref, workload, type WorkflowKey } from "./roiScenarios";
import { money } from "./servicePricing";

export const labIds = ["inbox", "invoices", "reports", "leads"] as const;
export type LabId = (typeof labIds)[number];

export const labModels = {
  inbox: "/agent-ai-do-obslugi-maili",
  invoices: "/automatyzacja-obiegu-faktur",
  reports: "/automatyzacja-procesow",
  leads: "/agenci-ai",
} as const satisfies Record<LabId, WorkflowKey>;

// Model an independent month, never extrapolate from a single edited record.
export function labEstimate(lang: Locale, id: LabId, volume: string) {
  const t = textFor.bind(null, lang);
  const path = labModels[id];
  const input = workload(path);
  const result = automationRoi(input)!;
  const manual = input.cases * input.before / 60;
  const num = (n: number) => n.toLocaleString(regionalLocale[lang], { maximumFractionDigits: 2 });
  const amount = (n: number) => money(lang, Number(n.toFixed(2)));
  const hours = (n: number) => num(n) + " h";
  return {
    title: input.cases + " " + volume + t(" miesięcznie", " a month", " pro Monat"),
    setup: t("Wdrożenie", "Setup", "Einrichtung") + " · " + amount(input.setup),
    metrics: [
      [t("Czas pracy", "Team time", "Arbeitszeit"), hours(manual) + " → " + hours(manual - result.hours)],
      [t("Odzyskany czas", "Time freed", "Zeitgewinn"), hours(result.hours)],
      [t("Opłaty miesięczne", "Monthly fees", "Monatskosten"), amount(result.recurring)],
      [t("Bilans po roku", "Year-one cash balance", "Bilanz nach einem Jahr"), amount(result.cashBalance)],
    ],
    assumptions: [
      t("Na sprawę", "Per item", "Je Vorgang") + " · " + num(input.before) + " → " + num(input.after) + " min",
      t("Wyjątki", "Exceptions", "Ausnahmen") + " · " + input.exceptions + "% (+" + input.minutes + " min)",
      t("Nadzór", "Oversight", "Kontrolle") + " · " + hours(input.oversight),
      t("Opłaty", "Fees", "Kosten") + " · " + amount(input.fees) + " + " + input.cases + " × " + amount(input.unitCost),
    ].join("   /   "),
    note: t(
      "Osobna symulacja miesiąca. Zakładamy, że " + input.cashShare + "% odzyskanego czasu zmniejsza wydatki przy stawce " + amount(input.rate) + "/h. Bilans roku uwzględnia wdrożenie i opłaty. Zmiany w pojedynczej sprawie powyżej nie wpływają na ten model.",
      "Separate monthly model. We assume " + input.cashShare + "% of freed time cuts spending at " + amount(input.rate) + "/h. Year one includes setup and fees. Editing the single case above does not change this model.",
      "Eigenständiges Monatsmodell. Wir nehmen an, dass " + input.cashShare + "% der freien Zeit Ausgaben von " + amount(input.rate) + "/h ersparen. Das erste Jahr enthält Einrichtung und Gebühren. Änderungen am Einzelfall oben haben hier keinen Einfluss.",
    ),
    url: estimateHref(lang, path),
  };
}

export function labForService(path: string): LabId | undefined {
  switch (path) {
  case "/agenci-ai": return "leads";
  case "/agent-ai-do-obslugi-maili": return "inbox";
  case "/automatyzacja-obiegu-faktur": return "invoices";
  case "/automatyzacja-raportow-excel":
  case "/automatyzacja-procesow": return "reports";
  case "/integracje-systemow":
  case "/integracja-crm-z-erp": return "leads";
  }
}

export function labCopy(lang: Locale) {
  const t = textFor.bind(null, lang);
  return {
    heading: t("Przetestuj automatyzację", "Test a workflow", "Automatisierung testen"),
    lead: t(
      "Zmień dane i sprawdź, kiedy sprawa trafia do człowieka. Dema działają w przeglądarce według prostych reguł. Używaj wyłącznie fikcyjnych danych.",
      "Change the input and see when a person takes over. These demos run simple rules in your browser. Use fictional data only.",
      "Ändern Sie die Eingaben und sehen Sie, wann ein Mensch übernimmt. Die Demos nutzen einfache Regeln im Browser. Bitte nur fiktive Daten eingeben.",
    ),
    disclaimer: t(
      "Przykłady i obliczenia są fikcyjne. Nie pochodzą z wdrożeń u klientów.",
      "All scenarios and figures are fictional. They do not describe client results.",
      "Alle Szenarien und Zahlen sind fiktiv. Sie stammen aus keinem Kundenprojekt.",
    ),
    own: t("Jak automatyzujemy pracę w notByte", "How we automate our own work", "Automatisierung bei notByte"),
    ownLead: t(
      "Pomysły do przetestowania. Podane czasy to założenia do pomiaru.",
      "Ideas to test. The timings are assumptions for a future trial.",
      "Ideen für den nächsten Test. Die Zeitangaben sind Annahmen für die Messung.",
    ),
    pilot: t("Pilotaż pierwszej automatyzacji", "Your first automation pilot", "Ihr erstes Pilotprojekt"),
    pilotLead: t(
      "Wybierz zadanie, które powtarzasz co tydzień. Z inżynierem ustalisz, co mierzyć i kiedy zatrzymać proces do kontroli. Po próbie dostaniesz porównanie czasu, błędów i kosztów oraz wycenę dalszych prac.",
      "Bring a task your team repeats every week. Agree with an engineer what to measure and when a person should step in. After the trial, compare time, errors and costs and get a quote for the next step.",
      "Wählen Sie eine wöchentliche Aufgabe. Direkt mit der Entwicklung klären Sie Messwerte und manuelle Prüfungen. Nach dem Test erhalten Sie einen Vergleich von Zeit, Fehlern und Kosten sowie ein Angebot für den nächsten Schritt.",
    ),
    pilotTerms: t(
      "Przykładowe warunki programu dla 3 firm. Jeden proces, dwa narzędzia i 10 dni roboczych na próbę. Możliwa obniżka o 15% za udział w pomiarze i zgodę na anonimowy opis wdrożenia. Treść zatwierdzasz przed publikacją.",
      "Illustrative terms for 3 teams. One workflow, two tools and a trial lasting 10 working days. A 15% discount could apply for measuring results together and agreeing to an anonymous case study. You approve the text before publication.",
      "Beispielkonditionen für 3 Unternehmen. Ein Prozess, zwei Tools und 10 Arbeitstage für den Test. Für gemeinsame Messungen und die Zustimmung zu einer anonymen Fallstudie wären 15 % Rabatt möglich. Sie geben den Text vor der Veröffentlichung frei.",
    ),
    pilotNote: t(
      "Warunki i cenę uzgadniamy przed startem. Możesz zamówić pilotaż bez publikacji. Decyzję o pełnym wdrożeniu podejmujesz po teście.",
      "We agree on price and terms before starting. You can run a private pilot and decide on a rollout after the test.",
      "Preis und Bedingungen klären wir vorab. Ein Pilot ohne Veröffentlichung ist möglich. Über die Einführung entscheiden Sie nach dem Test.",
    ),
    pilotCta: t("Omów pilotaż", "Discuss a pilot", "Pilotprojekt besprechen"),
  };
}

// The build checks these exact sitemap URLs with scripts/check-seo.py.
export function siteCheck(lang: Locale, total: number) {
  const t = textFor.bind(null, lang);
  return {
    title: t("W użyciu · kontrola strony notByte", "In use · checking the notByte site", "Im Einsatz · Prüfung der notByte-Website"),
    detail: t(
      "Po zmianie adresu łatwo przeoczyć link w innym języku. Nasz skrypt sprawdza " + total + " adresów z mapy strony. Wskazuje uszkodzone linki, brakujące opisy i niespójne wersje językowe. Programista dostaje listę miejsc do poprawy.",
      "A URL change can break a link in another language. Our script checks all " + total + " URLs in the sitemap for broken links, missing descriptions and inconsistent language links. The developer gets a list of pages to fix.",
      "Eine geänderte URL kann Links in anderen Sprachen unterbrechen. Unser Skript prüft alle " + total + " Adressen der Sitemap auf defekte Links, fehlende Beschreibungen und Sprachverweise. Das Team erhält eine Liste der betroffenen Seiten.",
    ),
    link: t("Zobacz sprawdzane adresy", "View the URLs we check", "Geprüfte Adressen ansehen"),
  };
}

export function experiments(lang: Locale) {
  const t = textFor.bind(null, lang);
  return {
    inbox: {
      name: t("Skrzynka AI", "AI inbox", "KI-Postfach"),
      title: t("Co zrobić z mailem od klienta?", "What should happen to this email?", "Was passiert mit der E-Mail?"),
      project: t(
        "W hurtowni części zamówienia i pytania o dostawę trafiają na ten sam adres. System przygotowuje wpis w CRM lub odpowiedź dla kupca.",
        "A parts wholesaler gets orders and delivery questions in one inbox. The system drafts a CRM entry or a reply for the buyer.",
        "Im Teilegroßhandel landen Bestellungen und Lieferfragen im selben Postfach. Das System bereitet einen CRM-Eintrag oder eine Antwort vor.",
      ),
      scenario: t(
        "Dopisz liczbę sztuk do zamówienia z hurtowni albo wybierz pytanie o przesyłkę.",
        "Add the quantity to a wholesale order or try a delivery question.",
        "Ergänzen Sie die Bestellmenge im Großhandel oder testen Sie eine Lieferfrage.",
      ),
      source: t("Mail od kupca", "Customer email", "E-Mail vom Einkauf"),
      route: ["E-mail", t("Klasyfikacja", "Classify", "Zuordnung"), t("Szkic", "Draft", "Entwurf")],
      rule: t(
        "W pilotażu można przetestować AI na różnych formatach wiadomości. Tutaj reguły rozróżniają szablon pytania o dostawę i zamówienie K-27 lub B-14. Termin pochodzi z fikcyjnego rejestru. Człowiek zatwierdza szkic.",
        "A pilot can test AI on different email formats. Here, rules recognise a delivery question template or a single order line for K-27 or B-14. Delivery times come from a fictional register. A person approves the draft.",
        "Im Pilotprojekt lässt sich KI mit unterschiedlichen Formaten testen. Hier erkennen Regeln eine Frage zum Liefertermin oder eine Bestellung für K-27 oder B-14. Lieferzeiten stammen aus einem fiktiven Register. Ein Mensch gibt den Entwurf frei.",
      ),
      volume: t("maili", "emails", "E-Mails"),
    },
    invoices: {
      name: t("Faktury", "Invoices", "Rechnungen"),
      title: t("Która faktura wymaga sprawdzenia?", "Which invoice needs a second look?", "Welche Rechnung muss zur Prüfung?"),
      project: t(
        "Firma transportowa dostaje faktury za paliwo. Przed przekazaniem do księgowości system sprawdza sumy i wyłapuje ponownie wysłane dokumenty.",
        "A haulage company receives fuel invoices by email. The system checks totals and catches duplicate files before accounts reviews them.",
        "Eine Spedition erhält Tankrechnungen per E-Mail. Das System prüft die Summen und erkennt doppelte Belege vor der Übergabe an die Buchhaltung.",
      ),
      scenario: t(
        "Popraw kwotę brutto na fakturze za paliwo albo wpisz duplikat FV-1048.",
        "Correct the fuel invoice total or try the duplicate number FV-1048.",
        "Korrigieren Sie die Tankrechnung oder testen Sie die doppelte Nummer FV-1048.",
      ),
      source: t("Dane z faktury", "Invoice fields", "Rechnungsdaten"),
      route: ["PDF", t("Kontrola kwot", "Check totals", "Summen prüfen"), t("Rejestr", "Register", "Register")],
      rule: t(
        "Zaczynamy od pól odczytanych z dokumentu jednego dostawcy. Demo porównuje kwoty w groszach i sprawdza numer w rejestrze tego dostawcy. Duplikat trafia do księgowości. Żaden dokument nie jest księgowany.",
        "We start with fields already extracted from a single supplier’s invoice. The demo checks the amounts in hundredths of a zloty and looks for the number in that supplier’s register. Accounts reviews duplicates. Nothing is posted.",
        "Wir starten mit den ausgelesenen Feldern eines Lieferanten. Die Demo prüft die Beträge auf den Grosz genau und die Nummer im Register des Lieferanten. Doppelte Belege gehen zur Prüfung. Es wird nichts gebucht.",
      ),
      volume: t("faktur", "invoices", "Rechnungen"),
    },
    reports: {
      name: t("Raporty sprzedaży", "Sales reports", "Berichte"),
      title: t("Czy można już wysłać raport?", "Is the sales report ready?", "Ist der Umsatzbericht vollständig?"),
      project: t(
        "Sklepy w Zabrzu i Gliwicach przesyłają osobne pliki. System łączy sprzedaż, odejmuje zwroty i zatrzymuje raport, jeśli dane są sprzeczne.",
        "Two shops in Zabrze and Gliwice send separate files. The system combines sales, deducts returns and flags conflicting orders before the report goes out.",
        "Die Filialen in Zabrze und Gliwice senden getrennte Dateien. Das System fasst Umsätze zusammen, zieht Retouren ab und stoppt den Bericht bei Widersprüchen.",
      ),
      scenario: t(
        "Uzgodnij kwoty zamówienia A-12 i sprawdź łączną sprzedaż obu sklepów.",
        "Fix the discrepancy in order A-12 and check sales across both shops.",
        "Korrigieren Sie die Bestellung A-12 und prüfen Sie den Umsatz beider Filialen.",
      ),
      source: t("Eksporty sklepów", "Store exports", "Filialexporte"),
      route: ["CSV", t("Porównanie ID", "Match IDs", "ID-Abgleich"), t("Raport", "Report", "Bericht")],
      rule: t(
        "Każdy wiersz to migawka całego zamówienia. Identyczne kopie liczymy raz. Różne kwoty pod tym samym ID wstrzymują raport do wyjaśnienia. Po uzgodnieniu danych odejmujemy zwroty od sprzedaży.",
        "Each row is a complete order snapshot. Identical copies count once. Conflicting amounts for the same ID put the report on hold. Once the figures match, we subtract returns from sales.",
        "Jede Zeile enthält eine vollständige Bestellung. Identische Kopien zählen einmal. Unterschiedliche Beträge zur selben ID stoppen den Bericht. Nach der Klärung ziehen wir Retouren vom Umsatz ab.",
      ),
      volume: t("raportów", "reports", "Berichte"),
    },
    leads: {
      name: t("Zapytania ofertowe", "Sales leads", "Anfragen"),
      title: t("Kto powinien dostać to zapytanie?", "Who should handle this enquiry?", "Wer übernimmt die Anfrage?"),
      project: t(
        "W firmie wdrożeniowej handlowcy ręcznie dzielą zapytania z formularza. System sprawdza opiekuna w CRM i kieruje sprawę do właściwej osoby.",
        "A software firm assigns website enquiries by hand. The system checks who owns the account in the CRM before routing the enquiry.",
        "Bei einem IT-Dienstleister verteilt der Vertrieb Webanfragen von Hand. Das System prüft die Zuständigkeit im CRM und leitet die Anfrage weiter.",
      ),
      scenario: t(
        "Wybierz stałego klienta lub usuń kwotę budżetu.",
        "Try an existing account or leave the budget blank.",
        "Wählen Sie einen Bestandskunden oder lassen Sie das Budget offen.",
      ),
      source: t("Formularz ze strony", "Website form", "Website-Formular"),
      route: [t("Formularz", "Form", "Formular"), "CRM", t("Opiekun", "Owner", "Zuständigkeit")],
      rule: t(
        "Najpierw szukamy opiekuna w CRM. Dla nowej firmy brak budżetu oznacza pytanie uzupełniające. Pozostałe zapytania dzielimy według rodzaju projektu i progu 10 000 zł. Decyzja o ofercie należy do handlowca.",
        "Check the CRM for an account owner first. Ask new customers for a missing budget. Otherwise route by project type and a PLN 10,000 threshold. A salesperson decides whether to quote.",
        "Zuerst prüfen wir die Zuständigkeit im CRM. Bei Neukunden fragen wir ein fehlendes Budget nach. Sonst entscheiden Projektart und die Schwelle von 10.000 PLN über die Zuweisung. Der Vertrieb entscheidet über das Angebot.",
      ),
      volume: t("zapytań", "enquiries", "Anfragen"),
    },
  } satisfies Record<LabId, { name: string; title: string; project: string; scenario: string; source: string; route: string[]; rule: string; volume: string }>;
}

export function internalWork(lang: Locale) {
  const t = textFor.bind(null, lang);
  return [
    {
      title: t("Pierwsza odpowiedź", "First reply", "Erste Antwort"),
      detail: t("Formularz zakłada sprawę i wskazuje brakujące informacje. Inżynier uzupełnia szkic odpowiedzi przed wysłaniem.",
        "A form opens a ticket and flags missing details. An engineer edits the draft before sending it.",
        "Das Formular erstellt einen Vorgang und markiert Lücken. Ein Entwickler ergänzt die Antwort vor dem Versand."),
      before: 12, after: 5, unit: t("na zapytanie", "per enquiry", "pro Anfrage"),
    },
    {
      title: t("Przygotowanie wyceny", "Preparing a quote", "Angebot erstellen"),
      detail: t("Z notatek ze spotkania powstaje lista integracji i pytań. Zespół potwierdza zakres i sam wycenia pracę.",
        "Meeting notes become a list of integrations and open questions. The team checks scope and prices the work.",
        "Aus Gesprächsnotizen entstehen eine Schnittstellenliste und offene Fragen. Das Team prüft den Umfang und legt den Preis fest."),
      before: 45, after: 25, unit: t("na wycenę", "per quote", "pro Angebot"),
    },
    {
      title: t("Programowanie i testy", "Writing and testing code", "Entwicklung und Tests"),
      detail: t("Po zgłoszeniu błędu skrypt odtwarza przypadek na danych testowych. Programista sprawdza poprawkę na tym samym zestawie.",
        "A script reproduces a reported bug on a test dataset. The developer runs the same cases against the fix.",
        "Ein Skript stellt den Fehler mit Testdaten nach. Der Entwickler prüft die Korrektur mit denselben Fällen."),
      before: 30, after: 12, unit: t("na poprawkę", "per fix", "pro Korrektur"),
    },
    {
      title: t("Przegląd kodu i publikacja", "Code review and release", "Codeprüfung und Freigabe"),
      detail: t("Testy wskazują różnice względem poprzedniej wersji. Druga osoba przegląda kod i zatwierdza wydanie albo prosi o poprawkę.",
        "Tests flag changes since the last version. A second engineer reviews the code and approves the release or asks for a fix.",
        "Tests markieren Änderungen zur letzten Version. Eine zweite Person prüft den Code und entscheidet über die Freigabe."),
      before: 35, after: 20, unit: t("na wydanie", "per release", "pro Version"),
    },
    {
      title: t("Wykrywanie awarii", "Incident triage", "Störungen erkennen"),
      detail: t("Monitor łączy powtarzające się błędy w jedno zgłoszenie z ostatnią działającą wersją. Dyżurny decyduje, czy wycofać zmianę.",
        "Monitoring groups repeated errors into one alert with the last working version. The engineer on call decides whether to roll back.",
        "Das Monitoring bündelt wiederholte Fehler in einer Meldung mit der letzten stabilen Version. Der Bereitschaftsdienst entscheidet über die Rücknahme."),
      before: 18, after: 6, unit: t("na zgłoszenie", "per incident", "pro Störung"),
    },
  ];
}
