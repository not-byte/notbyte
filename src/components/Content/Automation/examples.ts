import type { Locale } from "@/lib/i18n";

export const examples = [
  {
    slug: "order-lookup",
    area: "Pytania o dostawę",
    input: "E-mail",
    process: "Zamówienie",
    output: "Odpowiedź",
    reviewer: "Konsultant",
    start: "mail",
    end: "message",
    result: "Klient pyta o termin dostawy. System znajduje zamówienie i przygotowuje odpowiedź z aktualnym statusem przesyłki.",
    issue: "Usuń numer zamówienia",
    exception: "Bez numeru zamówienia trudno wskazać właściwą paczkę. Konsultant dostaje wiadomość z prośbą o potwierdzenie danych klienta.",
    reset: "Przywróć numer zamówienia",
    measure: "czas do pierwszej odpowiedzi",
  },
  {
    slug: "invoice-validation",
    area: "Przepisywanie faktur",
    input: "Faktura",
    process: "Kontrola kwot",
    output: "Wpis w ERP",
    reviewer: "Księgowość",
    start: "file",
    end: "table",
    result: "System odczytuje pozycje z faktury, sprawdza sumę z podatkiem i przygotowuje wpis w programie księgowym.",
    issue: "Zmień kwotę do zapłaty",
    exception: "Suma pozycji z podatkiem różni się od kwoty do zapłaty. Księgowość dostaje dokument z zaznaczoną rozbieżnością.",
    reset: "Popraw kwotę",
    measure: "liczba faktur wprowadzanych ręcznie",
  },
  {
    slug: "sales-reporting",
    area: "Raporty z kilku sklepów",
    input: "Sprzedaż",
    process: "Łączenie danych",
    output: "Raport",
    reviewer: "Analityk",
    start: "table",
    end: "chart",
    result: "W poniedziałek rano system zbiera wyniki sklepów stacjonarnych i internetowych, odejmuje zwroty i przygotowuje raport dla zespołu.",
    issue: "Odłącz jeden sklep",
    exception: "Brakuje danych z jednego sklepu. System wstrzymuje wysyłkę raportu i pokazuje analitykowi, które dane trzeba uzupełnić.",
    reset: "Podłącz sklep ponownie",
    measure: "czas przygotowania raportu",
  },
  {
    slug: "crm",
    area: "Duplikaty w CRM",
    input: "Formularz",
    process: "Wyszukiwanie",
    output: "Wpis w CRM",
    reviewer: "Handlowiec",
    start: "file",
    end: "table",
    result: "Klient prosi o wycenę przez formularz. System rozpoznaje firmę po numerze NIP i dopisuje zapytanie do jej historii w CRM.",
    issue: "Powiel wpis w CRM",
    exception: "Dwa wpisy mają ten sam NIP. Handlowiec wybiera właściwą firmę, zanim zapytanie trafi do historii kontaktu.",
    reset: "Usuń duplikat",
    measure: "liczba ręcznych korekt w CRM",
  },
  {
    slug: "match-recap",
    area: "Błędy w publikacjach",
    input: "Wynik meczu",
    process: "Kontrola treści",
    output: "Szkic wpisu",
    reviewer: "Redaktor",
    start: "chart",
    end: "message",
    result: "AI przygotowuje relację z meczu. Przed akceptacją tekstu przez redaktora system porównuje punkty obu drużyn z oficjalnym wynikiem.",
    issue: "Zamień wyniki drużyn",
    exception: "W szkicu wygrywa niewłaściwa drużyna. System zaznacza błędne liczby i oddaje tekst redaktorowi do poprawy.",
    reset: "Popraw wynik",
    measure: "liczba poprawek przed publikacją",
  },
] as const;

type Diagram = (typeof examples)[number];
type Caption = Record<Exclude<keyof Diagram, "start" | "end" | "slug">, string>;
export type Example = Pick<Diagram, "start" | "end" | "slug"> & Caption;

const en: Record<Diagram["slug"], Caption> = {
  "order-lookup": {
    area: "Delivery enquiries", input: "Email", process: "Order lookup", output: "Reply draft", reviewer: "Support",
    result: "A customer asks about delivery. The system finds their order and drafts a reply with the latest tracking update.",
    issue: "Remove order number",
    exception: "Without an order number, the system asks a support agent to confirm which parcel the customer means.",
    reset: "Restore order number", measure: "time to first reply",
  },
  "invoice-validation": {
    area: "Entering invoices", input: "Invoice", process: "Check totals", output: "ERP entry", reviewer: "Accounts",
    result: "The system reads an invoice, checks the total including tax and prepares an entry in your accounting software.",
    issue: "Change the total",
    exception: "The line items plus tax no longer match the amount due. The accounts team gets the invoice with the discrepancy highlighted.",
    reset: "Correct the total", measure: "invoices entered manually",
  },
  "sales-reporting": {
    area: "Multi-store reports", input: "Sales", process: "Merge data", output: "Report", reviewer: "Analyst",
    result: "Every Monday morning, the system combines online and in-store sales, subtracts returns and prepares a report for the team.",
    issue: "Disconnect one store",
    exception: "One store hasn’t sent its figures. The system pauses delivery and shows the analyst which records are missing.",
    reset: "Reconnect store", measure: "time spent preparing reports",
  },
  crm: {
    area: "Duplicate CRM records", input: "Enquiry", process: "Find company", output: "CRM entry", reviewer: "Sales",
    result: "A customer requests a quote. The system finds the company by its tax ID and adds the enquiry to its CRM history.",
    issue: "Duplicate the CRM record",
    exception: "Two records share the same tax ID. A member of the sales team picks the right company before the enquiry is saved.",
    reset: "Remove duplicate", measure: "manual CRM corrections",
  },
  "match-recap": {
    area: "Publishing mistakes", input: "Score", process: "Check text", output: "Draft post", reviewer: "Editor",
    result: "AI drafts a match report. The system compares both teams’ scores with the official result before asking an editor to approve it.",
    issue: "Swap the scores",
    exception: "The draft names the wrong winner. The system flags both scores and returns the post to the editor for correction.",
    reset: "Correct the score", measure: "edits before publication",
  },
};

const de: Record<Diagram["slug"], Caption> = {
  "order-lookup": {
    area: "Fragen zur Lieferung", input: "E-Mail", process: "Bestellung", output: "Entwurf", reviewer: "Service",
    result: "Ein Kunde fragt nach dem Liefertermin. Das System findet die Bestellung und entwirft eine Antwort mit dem aktuellen Versandstatus.",
    issue: "Bestellnummer entfernen",
    exception: "Ohne Bestellnummer ist die Sendung nicht eindeutig. Der Kundenservice erhält die Anfrage und klärt, um welches Paket es geht.",
    reset: "Nummer wieder einfügen", measure: "Zeit bis zur ersten Antwort",
  },
  "invoice-validation": {
    area: "Rechnungen erfassen", input: "Rechnung", process: "Prüfung", output: "ERP-Eintrag", reviewer: "Buchhaltung",
    result: "Das System liest die Rechnungspositionen aus, prüft die Summe einschließlich Steuern und bereitet die Buchung vor.",
    issue: "Betrag ändern",
    exception: "Die Positionen und die Steuer ergeben eine andere Summe als den Rechnungsbetrag. Die Buchhaltung erhält den Beleg mit der markierten Abweichung.",
    reset: "Betrag korrigieren", measure: "manuell erfasste Rechnungen",
  },
  "sales-reporting": {
    area: "Berichte aus Filialen", input: "Umsatz", process: "Abgleich", output: "Bericht", reviewer: "Analyse",
    result: "Jeden Montagmorgen fasst das System die Umsätze der Filialen und des Onlineshops zusammen, zieht Retouren ab und erstellt den Bericht für das Team.",
    issue: "Eine Filiale trennen",
    exception: "Die Daten einer Filiale fehlen. Das System stoppt den Versand und zeigt dem Analyseteam, welche Zahlen noch benötigt werden.",
    reset: "Filiale wieder verbinden", measure: "Zeitaufwand für den Bericht",
  },
  crm: {
    area: "Doppelte CRM-Einträge", input: "Anfrage", process: "Firmensuche", output: "CRM-Eintrag", reviewer: "Vertrieb",
    result: "Ein Kunde fragt über das Formular ein Angebot an. Das System erkennt die Firma an der Steuernummer und speichert die Anfrage in der Kundenhistorie.",
    issue: "CRM-Eintrag duplizieren",
    exception: "Zwei Einträge haben dieselbe Steuernummer. Der Vertrieb wählt die richtige Firma aus, bevor das System die Anfrage speichert.",
    reset: "Duplikat entfernen", measure: "manuelle Korrekturen im CRM",
  },
  "match-recap": {
    area: "Fehler in Beiträgen", input: "Ergebnis", process: "Textprüfung", output: "Entwurf", reviewer: "Redaktion",
    result: "Eine KI verfasst einen Spielbericht. Vor der Freigabe durch die Redaktion vergleicht das System die Punkte beider Teams mit dem offiziellen Ergebnis.",
    issue: "Spielstände vertauschen",
    exception: "Im Entwurf gewinnt die falsche Mannschaft. Das System markiert die falschen Zahlen und gibt den Text zur Korrektur an die Redaktion zurück.",
    reset: "Ergebnis korrigieren", measure: "Korrekturen vor der Veröffentlichung",
  },
};

export function getExamples(lang: Locale): readonly Example[] {
  if (lang === "pl") return examples;
  const translations = lang === "en" ? en : de;
  return examples.map(item => ({ ...item, ...translations[item.slug] }));
}
