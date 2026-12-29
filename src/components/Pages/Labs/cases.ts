import type { LabId } from "@/lib/data/labs";
import { textFor, type Locale } from "@/lib/i18n";
import { money } from "@/lib/data/servicePricing";
import { checkInvoice, readOrder, routeLead, summariseSales } from "./rules";

type Field = {
  label: string;
  type: "text" | "amount" | "lines" | "select";
  options?: [string, string][];
};
type Result = { ready: boolean; title: string; detail: string };
type Demo = {
  fields: Field[];
  hint: string;
  presets: [label: string, values: string[]][];
  inspect: (values: string[]) => Result;
};

const hold = (title: string, detail: string) => ({ ready: false, title, detail });
const ready = (title: string, detail: string) => ({ ready: true, title, detail });

export function demoCase(lang: Locale, id: LabId): Demo {
  const t = textFor.bind(null, lang);
  const price = (amount: number) => money(lang, amount);
  const invalid = t("Sprawdź dane", "Check the input", "Eingaben prüfen");
  const amounts = t("Kwoty w PLN, maksymalnie dwie cyfry po przecinku.", "Amounts in PLN, up to two decimal places.", "Beträge in PLN mit bis zu zwei Nachkommastellen.");
  switch (id) {
  case "inbox": {
    const order = t("Zamawiam ", "Please send ", "Ich bestelle ");
    const destination = t("Dostawa", "Deliver to", "Lieferort") + " · Zabrze";
    return {
      fields: [{ type: "lines", label: t("Treść maila", "Email body", "Nachricht") }],
      hint: t("Spróbuj B-14 x 8 albo zmień numer przesyłki na #2059.", "Try B-14 x 8 or change the order reference to #2059.", "Testen Sie B-14 x 8 oder ändern Sie die Bestellnummer auf #2059."),
      presets: [
        [t("Brak ilości", "Missing quantity", "Menge fehlt"), [order + "K-27.\n" + destination]],
        [t("Zamówienie", "Order", "Bestellung"), [order + "K-27 x 24.\n" + destination]],
        [t("Status paczki", "Delivery status", "Lieferstatus"), [t("Kiedy dotrze zamówienie #2048?", "When will order #2048 arrive?", "Wann kommt Bestellung #2048 an?")]],
      ],
      inspect([mail]) {
        const order = readOrder(mail);
        if (order.state === "unknown") return hold(
          t("Nieznany numer", "Unknown reference", "Nummer unbekannt"),
          t("Przekaż pytanie obsłudze. W rejestrze są tylko #2048 i #2059.", "Send the question to support. Only #2048 and #2059 are on file.", "Anfrage an den Service geben. Nur #2048 und #2059 sind hinterlegt."),
        );
        if (order.state === "tracking") return ready(
          t("Dostawa · szkic odpowiedzi", "Delivery · draft reply", "Lieferung · Antwortentwurf"),
          t("Kurier planuje dostarczyć zamówienie #", "The courier expects to deliver order #", "Geplante Lieferung für Bestellung #") + order.ref +
          t(" dziś w godzinach ", " today, ", " heute zwischen ") + order.time + ".",
        );
        if (order.state === "review") return hold(
          t("Przekaż do sprzedaży", "Send to sales", "An Vertrieb übergeben"),
          t("Sprawdź format, kod i liczbę pozycji. Do CRM nie trafi niepełne zamówienie.", "Check the format, code and number of items. The CRM draft is on hold.", "Format, Artikelnummer und Anzahl der Positionen prüfen. Der CRM-Entwurf wartet."),
        );
        if (order.state === "incomplete") return hold(
          t("Zapytaj o brakujące dane", "Ask for details", "Angaben erfragen"),
          order.city ? t("Szkic odpowiedzi · Ile sztuk mamy wysłać? Miejsce dostawy to " + order.city + ".", "Draft reply · How many units should we send to " + order.city + "?", "Antwortentwurf · Wie viele Stück sollen wir nach " + order.city + " senden?")
            : order.quantity ? t("Szkic odpowiedzi · Do jakiego miasta wysłać zamówienie?", "Draft reply · Which city should we ship to?", "Antwortentwurf · In welche Stadt sollen wir liefern?")
            : t("Proszę potwierdzić liczbę sztuk i miasto dostawy.", "Please confirm the quantity and delivery city.", "Bitte bestätigen Sie Stückzahl und Lieferort."),
        );
        return ready(t("Szkic w CRM", "CRM draft ready", "CRM-Entwurf bereit"),
          order.code + " × " + order.quantity + " → " + order.city + ". " + t("Sprawdź zamówienie przed zatwierdzeniem.", "Review the order before approval.", "Bestellung vor der Freigabe prüfen."));
      },
    };
  }
  case "invoices":
    return {
      fields: [
        { type: "text", label: t("Numer faktury", "Invoice number", "Rechnungsnummer") },
        { type: "amount", label: t("Netto", "Subtotal", "Netto") },
        { type: "amount", label: t("Kwota VAT", "VAT amount", "MwSt.") },
        { type: "amount", label: t("Brutto", "Total", "Brutto") },
      ],
      hint: amounts,
      presets: [
        [t("Błędna suma", "Wrong total", "Falsche Summe"), ["FV-1049", "1200", "276", "1526"]],
        [t("Po korekcie", "Corrected", "Korrigiert"), ["FV-1049", "1200", "276", "1476"]],
        [t("Duplikat", "Duplicate", "Duplikat"), ["FV-1048", "1200", "276", "1476"]],
      ],
      inspect([number, net, tax, gross]) {
        const check = checkInvoice(number, net, tax, gross);
        switch (check.state) {
        case "number": return hold(invalid, t("Wpisz numer w formacie FV-1234.", "Use the format FV-1234.", "Format FV-1234 verwenden."));
        case "invalid": return hold(invalid, amounts + " " + t("Netto musi być dodatnie.", "Subtotal must be positive.", "Der Nettobetrag muss positiv sein."));
        case "duplicate": return hold(
          t("Duplikat", "Duplicate invoice", "Doppelte Rechnung"),
          check.id + " " + t("jest już w rejestrze tego dostawcy. Poproś księgowość o sprawdzenie.", "is already in this supplier’s register. Ask accounts to check.", "ist für diesen Lieferanten bereits erfasst. Bitte die Buchhaltung um Prüfung bitten."),
        );
        case "mismatch": return hold(
          t("Różnica", "Difference", "Differenz") + " " + (check.difference > 0 ? "+" : "−") + price(Math.abs(check.difference)),
          t("Netto i VAT dają ", "Subtotal plus VAT comes to ", "Netto und Steuer ergeben ") + price(check.expected) + ". " +
          t("Wstrzymaj wpis do czasu korekty.", "Hold the entry until corrected.", "Erfassung bis zur Korrektur anhalten."),
        );
        case "ready": return ready(
          t("Do zatwierdzenia", "Ready for review", "Zur Freigabe"),
          check.id + " · " + price(check.total) + ". " + t("Kwoty się zgadzają. Brak duplikatu.", "The figures match. No duplicate found.", "Die Beträge stimmen. Kein Duplikat gefunden."),
        );
        }
      },
    };
  case "reports": {
    const rows = "Zabrze;A-11;3250;0\nGliwice;A-12;4150;250";
    return {
      fields: [{ type: "lines", label: t("Sklep;ID;sprzedaż;zwroty (PLN)", "Store;ID;sales;returns (PLN)", "Filiale;ID;Umsatz;Retouren (PLN)") }],
      hint: t("Użyj nazw Zabrze i Gliwice. Jeden wiersz na zamówienie w eksporcie.", "Use the store names Zabrze and Gliwice. One row per order in each export.", "Filialnamen Zabrze und Gliwice verwenden. Eine Zeile je Bestellung im Export."),
      presets: [
        [t("Konflikt", "Conflict", "Konflikt"), [rows + "\nGliwice;A-12;4250;250"]],
        [t("Po korekcie", "Corrected", "Korrigiert"), [rows + "\nGliwice;A-12;4150;250"]],
        [t("Brak sklepu", "Store missing", "Filiale fehlt"), ["Zabrze;A-11;3250;0"]],
      ],
      inspect([input]) {
        const result = summariseSales(input);
        switch (result.state) {
        case "invalid": return hold(t("Sprawdź wiersz ", "Check row ", "Zeile prüfen · ") + result.row,
          t("Sprawdź cztery pola i kwoty. Zwrot nie może przekraczać sprzedaży.", "Check the four fields and amounts. Returns cannot exceed sales.", "Vier Felder und Beträge prüfen. Retouren dürfen den Umsatz nicht übersteigen."));
        case "missing": return hold(t("Niepełny raport", "Incomplete report", "Bericht unvollständig"),
          t("Potrzebujemy obu sklepów. Brak danych nie oznacza zerowej sprzedaży.", "Both stores are required. Missing data could hide sales.", "Beide Filialen werden benötigt. Bei fehlenden Daten ist der Umsatz unbekannt."));
        case "conflict": return hold(t("Sprawdź ", "Check ", "Bitte prüfen · ") + result.id,
          t("To samo ID ma różne kwoty lub sklepy. Sprawdź dane źródłowe przed wysyłką raportu.", "The same ID has different amounts or stores. Check the source before sharing the report.", "Die Beträge oder Filialen zur selben ID weichen ab. Vor dem Versand die Quelle prüfen."));
        case "ready": return ready(price(result.net), price(result.gross) + " − " + price(result.returns) + " " +
          t("zwrotów. Zamówienia", "in returns. Orders", "Retouren. Bestellungen") + " · " + result.orders +
          t(" · Pominięte kopie ", " · Copies skipped ", " · Übersprungene Kopien ") + result.duplicates);
        }
      },
    };
  }
  case "leads":
    return {
      fields: [
        { type: "select", label: t("Firma w CRM", "CRM account", "CRM-Konto"), options: [
          ["new", t("Nowa", "New", "Neu")], ["existing", t("Ma opiekuna", "Has an owner", "Mit Betreuung")],
        ] },
        { type: "select", label: t("Projekt", "Project", "Projekt"), options: [
          ["automation", t("Automatyzacja", "Automation", "Automatisierung")], ["systems", t("Integracja", "Integration", "Integration")],
        ] },
        { type: "amount", label: t("Budżet w PLN", "Budget in PLN", "Budget in PLN") },
      ],
      hint: t("Próg dla nowych firm · 10 000 zł", "New account threshold · PLN 10,000", "Grenze für Neukunden · 10.000 PLN"),
      presets: [
        [t("Brak budżetu", "No budget", "Budget offen"), ["new", "automation", ""]],
        [t("Nowa firma", "New account", "Neukunde"), ["new", "systems", "12000"]],
        [t("Stały klient", "Existing client", "Bestand"), ["existing", "automation", "12000"]],
      ],
      inspect([company, project, budget]) {
        switch (routeLead(company, project, budget)) {
        case "invalid": return hold(invalid, t("Podaj dodatnią kwotę lub pozostaw puste pole.", "Enter a positive amount or leave the field blank.", "Positiven Betrag eingeben oder Feld leer lassen."));
        case "owner": return ready(t("Opiekun klienta", "Account owner", "Kundenbetreuung"),
          t("Dopisz sprawę do istniejącej firmy. Opiekun zobaczy historię rozmów.", "Add the enquiry to the existing account. Its owner can see the conversation history.", "Anfrage zum bestehenden Konto hinzufügen. Die bisherigen Gespräche sind dort sichtbar."));
        case "ask": return hold(t("Uzupełnij zapytanie", "Request more details", "Angaben ergänzen"),
          t("Zapisz kontakt. Szkic pytania · Jaki budżet przewidują Państwo na pierwszy etap?", "Save the contact. Draft reply · What budget do you have in mind for the first stage?", "Kontakt anlegen. Entwurf · Welches Budget planen Sie für die erste Phase ein?"));
        case "pilot": return ready(t("Zespół pilotażu", "Pilot team", "Pilotteam"),
          t("Zaproponuj próbę na jednym zadaniu i sprawdź, co zmieści się w budżecie.", "Suggest a single-task trial and check what fits the budget.", "Eine einzelne Aufgabe testen und den Umfang im Budget prüfen."));
        case "integrations": return ready(t("Zespół integracji", "Integrations team", "Integrationsteam"),
          t("Ustal, które systemy mają wymieniać dane i czy mają API.", "Ask which systems need to exchange data and whether they have APIs.", "Klären, welche Systeme Daten austauschen und ob sie APIs haben."));
        case "automation": return ready(t("Zespół automatyzacji", "Automation team", "Automatisierungsteam"),
          t("Umów przegląd procesu. Poproś o przykład typowej sprawy i wyjątku.", "Arrange a workflow review. Ask for a routine case and an exception.", "Prozessbesprechung vereinbaren. Um ein Beispiel und eine Ausnahme bitten."));
        }
      },
    };
  }
}
