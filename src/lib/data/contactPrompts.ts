import { logicalPath, textFor, type Locale } from "../i18n";

// Keep the dialog useful even when it opens from the global navigation.
export function contactPrompt(pathname: string, lang: Locale) {
  const t = textFor.bind(null, lang);
  switch (logicalPath(pathname)) {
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
    return t("Ile faktur miesięcznie sprawdzacie, w jakim programie i kto zatwierdza wyjątki?",
      "How many invoices do you check each month, in which system and who reviews exceptions?",
      "Wie viele Rechnungen prüfen Sie monatlich, in welchem System und wer klärt Ausnahmen?");
  case "/automatyzacja-raportow-excel":
    return "Jakie pliki łączycie, jak często i jaka niezgodność powinna zatrzymać raport?";
  case "/kalkulator-roi-automatyzacji":
    return t("Które założenie mamy sprawdzić? Opisz zadanie i skalę. Wynik kalkulatora pozostaje u Ciebie, dopóki sam go tu nie wkleisz.",
      "Which assumption should we review? Describe the task and volume. Results stay on your device unless you paste them here.",
      "Welche Annahme sollen wir prüfen? Nennen Sie Aufgabe und Umfang. Ergebnisse werden nur übermittelt, wenn Sie sie hier einfügen.");
  case "/":
  case "/automatyzacja-procesow":
  case "/poradniki/automatyzacja-w-malej-firmie":
    return t("Podaj jedno zadanie, narzędzia i liczbę spraw w tygodniu. Wystarczy przykład bez danych klientów.",
      "Describe one task, the tools involved and how often it happens. Please leave out customer data.",
      "Nennen Sie eine Aufgabe, die beteiligten Tools und die Häufigkeit. Bitte ohne Kundendaten.");
  }
}
