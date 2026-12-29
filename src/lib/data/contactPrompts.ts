import { logicalPath, textFor, type Locale } from "../i18n";

// Keep the dialog useful even when it opens from the global navigation.
export function contactPrompt(pathname: string, lang: Locale) {
  const t = textFor.bind(null, lang);
  switch (logicalPath(pathname)) {
  case "/labs":
    return t("Co robicie ręcznie i ile razy w tygodniu? Podaj nazwy narzędzi. Pomiń dane klientów i treść wiadomości.",
      "Which task do you repeat and how often? Name the tools involved. Leave out client details and actual messages.",
      "Welche Aufgabe wiederholt sich wie oft? Nennen Sie die Tools. Bitte keine Kundendaten oder Nachrichteninhalte angeben.");
  case "/agent-ai-do-obslugi-maili":
    return t("W jakim języku przychodzą zapytania i jakich danych zwykle brakuje? Wystarczy fikcyjny przykład bez treści korespondencji.",
      "Which languages arrive in the inbox and what information is usually missing? Use an invented example. Leave out actual emails.",
      "In welchen Sprachen kommen Anfragen an und was fehlt häufig? Bitte nur ein fiktives Beispiel angeben.");
  case "/agenci-ai":
  case "/poradniki/ile-kosztuje-agent-ai":
    return t("O co najczęściej pytają klienci? Skąd agent ma wziąć odpowiedź i kto ją zatwierdzi?",
      "What do customers ask most often? Where should the agent look and who approves the draft?",
      "Was fragen Ihre Kunden häufig? Woher soll der Agent die Antwort beziehen und wer prüft den Entwurf?");
  case "/integracje-systemow":
  case "/integracja-crm-z-erp":
    return t("Jakie dwa systemy chcesz połączyć? Które dane mają się zmieniać i jak często?",
      "Which two systems should exchange data? What should change and how often?",
      "Welche Systeme möchten Sie verbinden? Was soll sich wie oft ändern?");
  case "/projects/eureka":
  case "/tworzenie-stron":
  case "/poradniki/ile-kosztuje-strona-internetowa":
    return t("Co ma zrobić odwiedzający? Podaj języki strony i miejsce, do którego powinny trafić zapytania.",
      "What should visitors do? Which languages do you need and where should enquiries go?",
      "Was sollen Besucher tun? Welche Sprachen brauchen Sie und wohin sollen Anfragen gehen?");
  case "/mvp-prototypy":
  case "/poradniki/proof-of-concept-a-mvp":
  case "/poradniki/mvp-development-cost-poland":
    return t("Kto wypróbuje pierwszą wersję i jaką jedną czynność powinien móc wykonać?",
      "Who will try the first version and what is the one thing they need to do?",
      "Wer testet die erste Version und welche Aufgabe soll damit gelingen?");
  case "/excel-to-web-app":
    return "Which roles edit the sheet, who should see each field and what should the app record? Please leave out customer data.";
  case "/tworzenie-aplikacji":
  case "/projects/tournament":
    return t("Kto wprowadza dane, kto je sprawdza i w czym przeszkadza obecne narzędzie?",
      "Who enters the data, who checks it and where does your current tool get in the way?",
      "Wer erfasst und prüft die Daten? Wo stößt Ihr aktuelles Werkzeug an Grenzen?");
  case "/automatyzacja-obiegu-faktur":
    return t("Skąd trafiają faktury, w jakim programie je sprawdzacie i kto zatwierdza wyjątki?",
      "Where do invoices come from, which tool do you use and who reviews exceptions?",
      "Wie viele Rechnungen prüfen Sie monatlich, in welchem System und wer klärt Ausnahmen?");
  case "/automatyzacja-raportow-excel":
    return "Jakie pliki łączycie, jak często i jaka niezgodność powinna zatrzymać raport?";
  case "/kalkulator-roi-automatyzacji":
    return t("Które założenie mamy sprawdzić? Opisz zadanie i skalę. Możesz dołączyć wynik poniżej.",
      "Which assumption should we review? Describe the task and volume. You can include your result below.",
      "Welche Annahme sollen wir prüfen? Nennen Sie Aufgabe und Umfang. Sie können Ihr Ergebnis unten anfügen.");
  case "/":
  case "/automatyzacja-procesow":
  case "/poradniki/automatyzacja-w-malej-firmie":
    return t("Podaj jedno zadanie, narzędzia i liczbę spraw w tygodniu. Wystarczy przykład bez danych klientów.",
      "Describe one task, the tools involved and how often it happens. Please leave out customer data.",
      "Nennen Sie eine Aufgabe, die beteiligten Tools und die Häufigkeit. Bitte ohne Kundendaten.");
  }
}

export function enquiryOptions(pathname: string, lang: Locale) {
  const t = textFor.bind(null, lang);
  const monthly = t("Faktury w miesiącu", "Monthly invoices", "Rechnungen im Monat");
  const area = t("Obszar", "Area", "Bereich");
  switch (logicalPath(pathname)) {
  case "/labs":
    return {
      heading: t("Co chcesz sprawdzić w pilotażu?", "What would you like to pilot?", "Was möchten Sie im Pilotprojekt testen?"),
      legend: t("Pilotaż", "Pilot", "Pilotprojekt"),
      options: [t("Poczta", "Inbox", "E-Mail"), t("Faktury", "Invoices", "Rechnungen"), t("Raporty", "Reports", "Berichte"), t("Zapytania", "Leads", "Anfragen")],
    };
  case "/automatyzacja-obiegu-faktur":
    return {
      heading: t("Usprawnij obieg faktur", "Simplify invoice processing", "Rechnungen schneller bearbeiten"),
      legend: monthly,
      options: ["1–100", "101–500", "501–2 000", "2 001+"],
    };
  case "/agent-ai-do-obslugi-maili":
  case "/agenci-ai":
  case "/poradniki/ile-kosztuje-agent-ai":
  case "/poradniki/ocena-agenta-ai":
    return {
      heading: t("Jakie zadanie ma przejąć AI?", "What should AI help with?", "Wobei soll KI helfen?"),
      legend: t("Zadanie", "Task", "Aufgabe"),
      options: [t("Odpowiedzi", "Draft replies", "Antworten"), t("Analiza plików", "Read files", "Dateien lesen"), t("Wpis do CRM", "Update the CRM", "CRM aktualisieren")],
    };
  case "/integracje-systemow":
  case "/integracja-crm-z-erp":
  case "/poradniki/synchronizacja-erp-crm":
    return {
      heading: t("Jakie systemy chcesz połączyć?", "Which tools need to talk?", "Welche Systeme sollen wir verbinden?"),
      legend: t("Dane do synchronizacji", "Data to sync", "Daten für den Abgleich"),
      options: [t("Zamówienia", "Orders", "Aufträge"), t("Kontakty", "Contacts", "Kontakte"), t("Stany magazynowe", "Stock levels", "Bestände")],
    };
  case "/mvp-prototypy":
  case "/poradniki/proof-of-concept-a-mvp":
  case "/poradniki/mvp-development-cost-poland":
    return {
      heading: t("Co chcesz przetestować?", "What would you like to test?", "Was möchten Sie testen?"),
      legend: t("Etap", "Stage", "Phase"),
      options: [t("Prototyp", "Prototype", "Prototyp"), "Proof of concept", "MVP"],
    };
  case "/projects/eureka":
  case "/tworzenie-stron":
  case "/poradniki/ile-kosztuje-strona-internetowa":
    return {
      heading: t("Jakiej strony potrzebujesz?", "What kind of site do you need?", "Welche Website benötigen Sie?"),
      legend: t("Zakres", "Scope", "Umfang"),
      options: [t("Firmowa", "Business website", "Firmenwebsite"), t("Wielojęzyczna", "Multilingual", "Mehrsprachig"), t("Z CRM", "With CRM", "Mit CRM")],
    };
  case "/tworzenie-aplikacji":
  case "/excel-to-web-app":
  case "/projects/tournament":
  case "/projects/post_manager":
    return {
      heading: t("Kto będzie używać aplikacji?", "Who will use the app?", "Wer wird die App nutzen?"),
      legend: t("Użytkownicy", "Users", "Nutzer"),
      options: [t("Zespół", "Our team", "Unser Team"), t("Klienci", "Customers", "Kunden"), t("Obie grupy", "Both", "Beide Gruppen")],
    };
  case "/automatyzacja-procesow":
  case "/kalkulator-roi-automatyzacji":
  case "/automatyzacja-raportow-excel":
  case "/poradniki/automatyzacja-w-malej-firmie":
  case "/poradniki/zwrot-z-automatyzacji":
    return {
      heading: t("Co zajmuje zbyt dużo czasu?", "What takes too much time?", "Was kostet zu viel Zeit?"),
      legend: area,
      options: [t("Raporty", "Reports", "Berichte"), t("Faktury", "Invoices", "Rechnungen"), t("Poczta", "Emails", "E-Mails"), t("Dane", "Data entry", "Datenpflege")],
    };
  default:
    return {
      heading: t("Co możemy dla Ciebie zrobić?", "How can we help?", "Wie können wir Ihnen helfen?"),
      legend: area,
      options: [t("Automatyzacja", "Automation", "Automatisierung"), t("Agent AI", "AI agent", "KI-Agent"), t("Aplikacja", "App", "App"), t("Strona", "Website", "Website")],
    };
  }
}
