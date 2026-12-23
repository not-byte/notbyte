import type { Locale } from "../i18n";

// Plain-text equivalents of the interactive examples, also used in Markdown.
const notes: Record<string, Partial<Record<Locale, string>>> = {
  "/automatyzacja-procesow": {
    pl: "Wiadomość o 24 sztukach K-27 czeka na numer zamówienia. Po potwierdzeniu #2059 powstaje jeden wpis. Ponowny odbiór tego maila nie dodaje drugiego wpisu. W przykładzie raportu brak danych z Gliwic blokuje wysyłkę do czasu uzupełnienia pliku.",
    en: "A request for 24 K-27 brackets waits for an order reference. Confirming #2059 creates one record. Replaying the email leaves the count at one. In the reporting example, a missing store blocks delivery until its data returns.",
    de: "Fehlen die Daten aus Gliwice, wartet der Bericht auf die fehlende Datei. Bei der Bestellung über 24 Stück K-27 fehlt die Nummer. Nach Bestätigung von #2059 entsteht auch bei erneutem Empfang nur ein Eintrag.",
  },
  "/agenci-ai": {
    pl: "Anna pyta o #2048. Reguła znajduje numer i link do śledzenia. Agent dodatkowo proponuje odpowiedź z terminem 14:00–16:00. Pracownik sprawdza termin u kuriera i zatwierdza szkic. W przykładzie nic nie jest wysyłane.",
    en: "Anna asks about #2048. A rule retrieves the tracking link. The agent drafts a reply with the 2–4 pm delivery window. A person checks the carrier record and approves the draft. The demo sends nothing.",
    de: "Anna fragt nach #2048. Eine Regel liefert den Trackinglink. Der Agent schlägt eine Antwort mit Lieferzeit 14–16 Uhr vor. Ein Mitarbeiter prüft die Quelle und gibt den Entwurf frei. Die Demo versendet nichts.",
  },
  "/integracje-systemow": {
    pl: "Sklep zmienia adres z Leśnej 8 na Leśną 12. Przed wysyłką nowy adres trafia do magazynu i kuriera. Po nadaniu paczki przekierowanie wymaga decyzji pracownika. Po awarii API system sprawdza #318 i ponawia zapis bez dodawania zamówienia.",
    en: "The shop updates 8 Oak Rd to 12 Oak Rd. Before dispatch, the warehouse and courier receive the change. After dispatch, support handles rerouting. If the warehouse API fails, a retry checks order #318 before updating the single record.",
    de: "Vor dem Versand übernehmen Lager und Kurier die Änderung von Waldstr. 8 auf Waldstr. 12. Danach organisiert der Support die Umleitung. Bei einem API-Ausfall wird die Bestellung #318 vor dem erneuten Speichern abgeglichen.",
  },
  "/tworzenie-stron": {
    pl: "Na stronie pracowni Forma klient wybiera kontakt z telefonu, tabletu lub komputera. Formularz przekazuje prośbę o wycenę pomiaru do CRM. Zgłoszenie po polsku przejmuje zespół lokalny, po angielsku dział międzynarodowy.",
    en: "On the sample Forma site, a visitor requests a site visit from a phone, tablet or computer. The CRM routes a Polish request to the local team and an English one to the international team.",
    de: "Auf der Beispielseite von Forma öffnet der Kunde das Formular. Im CRM gehen polnische Anfragen an das lokale Team und englische an das internationale Team.",
  },
  "/tworzenie-aplikacji": {
    pl: "Dla jednej listy wystarczy arkusz. Przy standardowym obiegu sprawdź licencję gotowego narzędzia. W naszej symulacji aplikacji biuro zleca wizytę #318, a po wymianie filtra technik odsyła raport do biura.",
    en: "A sheet can handle one list. A standard tool may cover common job types. In the sample app, the office assigns job #318 and the technician returns a report after replacing the filter.",
    de: "Eine Liste passt in eine Tabelle. Standardaufträge können mit vorhandener Software funktionieren. In der Beispiel-App vergibt das Büro Auftrag #318. Nach dem Filterwechsel meldet der Techniker den Abschluss.",
  },
  "/mvp-prototypy": {
    pl: "Szkic i makieta pokazują układ ekranu. W prototypie wybierasz jeden z trzech terminów. Przy ręcznej obsłudze wizyta czeka na akceptację pracownika. Synchronizacja od razu blokuje wybrany termin.",
    en: "A sketch and a wireframe show the layout. In the prototype, choose one of three times. Manual requests wait for staff approval. Calendar sync reserves the chosen time immediately.",
    de: "Skizze und Drahtmodell zeigen die Oberfläche. Im Prototyp wählen Sie einen von drei Terminen. Bei manueller Bestätigung prüft das Team die Anfrage. Der Kalender kann den Termin direkt reservieren.",
  },
  "/agent-ai-do-obslugi-maili": {
    pl: "W PDF Z-041 brakuje ilości. Odpowiedź kupca podaje 24 sztuki K-27. Handlowiec zatwierdza proponowaną zmianę. Powtórzenie maila nie tworzy drugiej sprawy. Osobne zapytanie Z-042 o K-27 nadal nie ma podanej ilości.",
    en: "Z-041 has no quantity in the PDF. The buyer replies with 24 units of K-27. A sales rep reviews the suggested update. Replaying the reply creates no duplicate. A separate Z-042 request for K-27 still has no quantity.",
  },
  "/automatyzacja-obiegu-faktur": {
    pl: "Faktura INV-041 na 820 zł pasuje do PO-14 i trafia do akceptacji. Duplikat wymaga sprawdzenia oryginału, brak numeru trafia do kupca, a 820 EUR zamiast 820 PLN do księgowości. Żaden przypadek nie uruchamia automatycznego księgowania.",
    en: "INV-041 for PLN 820 matches PO-14 and moves to approval. A duplicate needs an original document check. A missing order goes to the buyer. EUR 820 instead of PLN 820 goes to finance. No scenario posts an invoice automatically.",
  },
  "/integracja-crm-z-erp": {
    pl: "CRM identyfikuje klienta C-274 i zamówienie SO-071. ERP dostarcza nazwę rozliczeniową Forma EU i status płatności. Przed wysyłką opiekun potwierdza Gliwice zamiast Zabrza. Po awarii synchronizacja wznawia się dla tego samego zamówienia.",
    en: "The CRM identifies customer C-274 and order SO-071. The ERP supplies the billing name Forma EU and payment status. The rep confirms Gliwice instead of Zabrze before dispatch. Recovery updates the same order.",
  },
  "/automatyzacja-raportow-excel": {
    pl: "Eksport zamówień zawiera 500 i 300 zł. W eksporcie zwrotów z CRM występuje nieznany numer A-12. Wysyłka jest wstrzymana. Po potwierdzeniu A-11 system odejmuje 50 zł zwrotu. Wynik wynosi 750 zł.",
  },
  "/excel-to-web-app": {
    en: "The workbook exposes the rate on job #041. In the app, Sam marks the job as done without seeing pay details. Finance verifies three hours at PLN 80 against the original record and sees a cost of PLN 240.",
  },
};

export function demoNotes(lang: Locale, path: string) {
  return notes[path]?.[lang];
}
