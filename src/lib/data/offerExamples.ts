import { textFor, type Locale } from "../i18n";
import type { OfferKey } from "./servicePricing";

type Change = {
  before: string;
  after: string;
  volumeLabel: string;
  volume: number;
  minutes: number;
};

export function sampleChange(lang: Locale, path: Exclude<OfferKey, "/mvp-prototypy" | "/tworzenie-stron">): Change {
  const t = textFor.bind(null, lang);
  const emails = t("Maile w miesiącu", "Emails per month", "E-Mails pro Monat");
  const orders = t("Zamówienia w miesiącu", "Orders per month", "Bestellungen pro Monat");
  const jobs = t("Zlecenia w miesiącu", "Jobs per month", "Aufträge pro Monat");
  switch (path) {
  case "/agenci-ai":
    return {
      volumeLabel: emails, volume: 400, minutes: 3,
      before: t("Konsultant szuka terminu dostawy w systemie i pisze kolejną podobną odpowiedź.", "An agent looks up the delivery date and types the same update again.", "Der Support sucht den Liefertermin und tippt erneut eine ähnliche Antwort."),
      after: t("Otwiera szkic z terminem i linkiem do zamówienia. Sprawdza źródło przed wysyłką.", "They open a draft with the date and a link to the order. They check the source before sending.", "Der Entwurf enthält Datum und Link zur Bestellung. Vor dem Versand prüft der Support die Quelle."),
    };
  case "/automatyzacja-procesow":
    return {
      volumeLabel: t("Raporty w miesiącu", "Reports per month", "Berichte pro Monat"), volume: 20, minutes: 30,
      before: t("Kierownik skleja eksporty sklepów i szuka brakującego pliku tuż przed spotkaniem.", "A manager merges store exports and chases a missing file just before a meeting.", "Kurz vor dem Meeting führt die Leitung Exporte zusammen und sucht die fehlende Datei."),
      after: t("Gotowy raport czeka rano. Jeśli brakuje pliku, prośba o niego trafia do właściwego sklepu.", "The report is ready in the morning. If a file is missing, the right store gets a request for it.", "Morgens liegt der Bericht vor. Fehlt eine Datei, erhält die zuständige Filiale eine Anfrage."),
    };
  case "/integracje-systemow":
    return {
      volumeLabel: orders, volume: 600, minutes: 2,
      before: t("Sprzedawca przepisuje zmiany adresu i dzwoni do magazynu, żeby potwierdzić wysyłkę.", "Sales copies address changes and calls the warehouse to check dispatch.", "Der Vertrieb überträgt Adressen und fragt telefonisch im Lager nach."),
      after: t("System aktualizuje adres przed wysyłką. Po nadaniu paczki zespół dostaje prośbę o decyzję.", "The address updates before dispatch. Once a parcel has shipped, the team decides how to reroute it.", "Vor dem Versand wird die Adresse abgeglichen. Danach entscheidet das Team über die Umleitung."),
    };
  case "/tworzenie-aplikacji":
    return {
      volumeLabel: jobs, volume: 150, minutes: 8,
      before: t("Biuro zbiera SMS-y od techników i uzupełnia kartę każdego zlecenia.", "The office pieces together text messages to update each job sheet.", "Das Büro überträgt die SMS der Techniker in einzelne Auftragsblätter."),
      after: t("Technik zamyka zlecenie w telefonie. Biuro widzi opis naprawy i godzinę zakończenia.", "The technician closes the job on a phone. The office sees what was fixed and when.", "Der Techniker schließt den Auftrag am Handy ab. Das Büro sieht sofort, was wann erledigt wurde."),
    };
  case "/automatyzacja-obiegu-faktur":
    return {
      volumeLabel: lang === "pl" ? "Faktury w miesiącu" : "Invoices per month", volume: 300, minutes: 4,
      before: lang === "pl" ? "Księgowa otwiera każdy PDF, szuka zamówienia i ustala, do kogo wysłać pytanie." : "Finance opens every PDF, looks up the purchase order and works out who to ask about a mismatch.",
      after: lang === "pl" ? "Zgodne faktury czekają na zatwierdzenie. Zakupy dostają listę brakujących zamówień, a księgowość widzi różnice kwot i walut." : "Matched invoices wait for approval. Purchasing sees missing orders. Finance sees amount and currency differences.",
    };
  case "/agent-ai-do-obslugi-maili":
    return {
      volumeLabel: emails, volume: 200, minutes: 6,
      before: lang === "pl" ? "Handlowiec czyta wątek od początku, otwiera PDF i ręcznie spisuje braki w zapytaniu." : "A sales rep rereads the thread and checks the PDF for missing details before they can quote.",
      after: lang === "pl" ? "W szkicu czeka pytanie o brakującą liczbę sztuk. Po odpowiedzi klienta handlowiec potwierdza zmianę w jednej sprawie." : "The draft asks for the missing quantity. When the customer replies, the rep confirms one update in the same enquiry.",
    };
  case "/integracja-crm-z-erp":
    return {
      volumeLabel: orders, volume: 800, minutes: 2,
      before: lang === "pl" ? "Zespół ponownie wpisuje dane klienta w ERP i sprawdza, czy sprzedaż nie zmieniła ich w CRM." : "Staff retype customer details in the ERP and check if sales has made changes in the CRM.",
      after: lang === "pl" ? "Każde pole ma jedno źródło. Do sprawdzenia trafiają tylko konflikty i zamówienia bez identyfikatora." : "Each field has one source. Only conflicts and orders without a matching ID need attention.",
    };
  case "/automatyzacja-raportow-excel":
    return { volumeLabel: "Raporty w miesiącu", volume: 20, minutes: 45, before: "Analityk co rano kopiuje sprzedaż i zwroty, przeciąga formuły i porównuje sumy.", after: "Pliki łączą się po numerze zamówienia. Analityk widzi dokładnie, które zwroty wymagają sprawdzenia." };
  case "/excel-to-web-app":
    return { volumeLabel: jobs, volume: 240, minutes: 5, before: "Dispatch checks three versions of the workbook to see which jobs are still open.", after: "Each job has one status. Technicians update their own work while rates stay visible only to finance." };
  }
}
