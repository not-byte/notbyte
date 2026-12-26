import { textFor, type Locale } from "@/lib/i18n";

export function getDeliveryRoles(lang: Locale) {
  const t = textFor.bind(null, lang);
  return {
    development: t("Projektowanie i programowanie", "Design and development", "Konzeption und Entwicklung"),
    testing: t("Testy i kontrola jakości", "Testing and quality assurance", "Tests und Qualitätssicherung"),
    release: t("Infrastruktura i wdrożenia", "Infrastructure and releases", "Infrastruktur und Betrieb"),
  };
}

export function getDelivery(lang: Locale) {
  const t = textFor.bind(null, lang);
  return [
    {
      slug: "brief", phase: "brief",
      title: t("Rozmowa", "First call", "Erstgespräch"),
      heading: t("Co ostatnio zajęło Ci za dużo czasu?", "What took too long this week?", "Was hat Sie diese Woche zu viel Zeit gekostet?"),
      body: t(
        "Na pierwszej rozmowie pokaż nam, jak to dziś robisz. Wystarczy pusty formularz albo zrzut ekranu bez danych klientów. Zapytamy, kto czeka na wynik i w którym miejscu praca staje.",
        "On our first call, show us how you do it today. A blank form or a screenshot without customer details is plenty. We’ll ask where you get stuck and who ends up waiting.",
        "Zeigen Sie uns im ersten Gespräch, wie Sie heute arbeiten. Ein leeres Formular oder ein Bildschirmfoto ohne Kundendaten reicht. Wir fragen, wo es hakt und wer dann warten muss.",
      ),
      decision: t(
        "Jeśli wystarczy zmienić ustawienie w obecnym narzędziu, pokażemy Ci które. Jeśli trzeba coś zbudować, dostaniesz zakres, cenę i termin pierwszej wersji.",
        "If a setting in your current software solves it, we’ll show you which one. If it needs new work, you’ll get a price, a scope and a date for the first version.",
        "Reicht eine Einstellung in Ihrer Software, zeigen wir Ihnen welche. Andernfalls bekommen Sie ein Angebot mit Umfang, Preis und Termin für die erste Version.",
      ),
      scene: t("Z luźnych elementów powstaje plan rozwiązania.", "Separate pieces come together in a plan.", "Aus einzelnen Teilen entsteht ein Plan."),
    },
    {
      slug: "build", phase: "build",
      title: t("Pierwsza wersja", "First version", "Erste Version"),
      heading: t("Od czego chcesz zacząć?", "Which part should we build first?", "Womit sollen wir anfangen?"),
      body: t(
        "Razem wybieramy jeden fragment, który warto sprawdzić najwcześniej. Po akceptacji wyceny budujemy go tak, żeby można było od razu coś wpisać, kliknąć i zobaczyć wynik.",
        "We agree on the part you most need to try. Once you approve the quote, we build just enough for you to enter something, click through and see what comes out.",
        "Wir wählen gemeinsam den Teil aus, den Sie zuerst ausprobieren möchten. Sobald Sie das Angebot annehmen, bauen wir eine erste Version, in der Sie selbst etwas eingeben und das Ergebnis sehen können.",
      ),
      decision: t(
        "Dostajesz dostęp do wersji testowej. Umawiamy się, kiedy pokażesz nam, co działa, a co przeszkadza.",
        "You get a test version and we book time to go through what worked and what got in the way.",
        "Sie bekommen Zugang zur Testversion. Wir vereinbaren gleich einen Termin, um Ihre Erfahrungen zu besprechen.",
      ),
      scene: t("Zespół składa pierwszy działający moduł.", "The team assembles the first working part.", "Das erste funktionsfähige Modul wird zusammengesetzt."),
    },
    {
      slug: "test", phase: "test",
      title: t("Wspólny test", "Try it together", "Praxistest"),
      heading: t("Teraz kolej na osobę, która robi to codziennie.", "Let’s watch someone use it.", "Jetzt ist Ihr Team dran."),
      body: t(
        "Poproś kogoś z zespołu o przejście przez zwykłą sprawę i jedną nietypową. Patrzymy, gdzie trzeba się zatrzymać, dopytać kogoś albo wrócić do arkusza.",
        "Ask a colleague who does this every day to try a routine case, then one that usually causes trouble. We look for the moment they pause, ask for help or open their old spreadsheet.",
        "Bitten Sie jemanden, der die Aufgabe täglich erledigt, einen normalen Fall und einen kniffligen durchzuspielen. Wir schauen, wo die Person stockt, nachfragen muss oder wieder zur alten Tabelle greift.",
      ),
      decision: t(
        "Nie musisz pisać specyfikacji. Wystarczy pokazać nam miejsce, w którym wciąż masz podwójną pracę.",
        "You can point to the exact step where you still have to do the same work twice. We’ll take notes.",
        "Zeigen Sie uns einfach, an welcher Stelle Sie noch doppelt arbeiten. Wir halten die Details fest.",
      ),
      scene: t("Test wskazuje jeden element do poprawy.", "A check highlights a part that needs attention.", "Bei der Prüfung fällt ein Teil auf, das noch angepasst werden muss."),
    },
    {
      slug: "fix", phase: "test",
      title: t("Poprawki", "Changes", "Änderungen"),
      heading: t("Wracamy do tego samego przypadku.", "We try the same tricky case again.", "Wir prüfen denselben Fall noch einmal."),
      body: t(
        "Ustalamy, co zmienić. Pokazujemy Ci poprawioną wersję i wspólnie sprawdzamy, czy problem zniknął. Czasem najlepszą poprawką jest usunięcie jednego kroku.",
        "We agree on a change and bring the new version back to the person who spotted the problem. Sometimes the best fix is to remove a step.",
        "Wir stimmen die Änderung mit Ihnen ab. Danach probiert die Person, der das Problem aufgefallen ist, die neue Version aus. Manchmal können wir einen Schritt ganz streichen.",
      ),
      decision: t(
        "Jeśli pomysł wykracza poza wycenę, najpierw podajemy dodatkowy koszt i wpływ na termin. Ty decydujesz, czy go włączamy.",
        "If an idea falls outside the quote, we tell you how much it would cost and what it would do to the date. You decide whether to add it.",
        "Geht ein Wunsch über das Angebot hinaus, nennen wir vorab den Aufpreis und die Auswirkung auf den Termin. Sie entscheiden, ob wir ihn aufnehmen.",
      ),
      scene: t("Wymieniony element przechodzi ponowny test.", "The replacement passes the same check.", "Das geänderte Teil besteht die erneute Prüfung."),
    },
    {
      slug: "review", phase: "review",
      title: t("Wdrożenie", "Go live", "Einführung"),
      heading: t("Czy jest już łatwiej?", "Is the work actually easier?", "Ist die Arbeit jetzt leichter?"),
      body: t(
        "Porównujemy tę samą czynność przed zmianą i po niej. Wliczamy czas na sprawdzanie odpowiedzi, poprawki i trudniejsze sprawy. Pytamy zespół, czy chce jutro pracować w ten sposób.",
        "We time the same task both ways, including checks, corrections and awkward cases. Then we ask the team if they’d choose to work this way tomorrow.",
        "Wir messen, wie lange dieselbe Aufgabe vorher und nachher dauert. Auch Kontrollen, Korrekturen und Sonderfälle zählen mit. Dann fragen wir Ihr Team, ob es morgen so weiterarbeiten möchte.",
      ),
      decision: t(
        "Możesz dać zgodę na start, wrócić z nami do poprawek albo na tym zakończyć prace.",
        "You can go ahead, ask us to revisit a step or stop here.",
        "Sie entscheiden, ob wir starten, etwas überarbeiten oder es dabei belassen.",
      ),
      scene: t("Na panelu widać wynik próby i decyzję o starcie.", "The panel shows the review and the launch decision.", "Das Bedienfeld zeigt die Prüfung und die Entscheidung über den Start."),
    },
    {
      slug: "deploy", phase: "review",
      title: t("Pierwsze dni", "First few days", "Die ersten Tage"),
      heading: t("Kto zacznie korzystać z nowej wersji?", "Who should get access first?", "Wer fängt an?"),
      body: t(
        "Ustalamy termin z osobami, których dotyczy zmiana. Przechodzimy z nimi przez pierwsze sprawy i pokazujemy, jak wrócić do poprzedniego sposobu pracy, gdy coś pójdzie nie tak.",
        "We pick a date with the people affected, sit with them through their first few cases and show them how to switch back if something goes wrong.",
        "Wir vereinbaren den Starttermin mit den Beteiligten, begleiten sie bei den ersten Vorgängen und zeigen, wie sie bei Bedarf zur bisherigen Arbeitsweise zurückkehren können.",
      ),
      decision: t(
        "Zanim włączymy resztę zespołu, sprawdzamy razem, czy można już to zrobić.",
        "We check in with you before opening it up to everyone else.",
        "Bevor das ganze Team wechselt, holen wir Ihre Rückmeldung ein.",
      ),
      scene: t("Pierwsze stanowisko łączy się z modułem.", "The first workstation connects to the module.", "Der erste Arbeitsplatz wird mit dem Modul verbunden."),
    },
    {
      slug: "monitor", phase: "monitor",
      title: t("Opieka", "Support", "Betreuung"),
      heading: t("A jeśli coś się zmieni za miesiąc?", "What if something changes next month?", "Was passiert, wenn sich nächsten Monat etwas ändert?"),
      body: t(
        "Zostawiamy krótką instrukcję i kontakt do osoby, która zna wdrożenie. Ustalamy, kto reaguje na błędy. Jeśli chcesz, żebyśmy nadal czuwali nad działaniem systemu, uzgadniamy zakres opieki i koszt.",
        "You get a short handover guide and a contact who knows the work. We agree who deals with issues. If you’d like us to keep an eye on things, we’ll set out what support covers and what it costs.",
        "Sie bekommen eine kurze Anleitung und eine Ansprechperson, die Ihr Projekt kennt. Wir klären, wer sich um Störungen kümmert. Auf Wunsch vereinbaren wir Umfang und Kosten der laufenden Betreuung.",
      ),
      decision: t(
        "Do kolejnych zmian wracamy z listą uwag od ludzi, którzy już korzystają z rozwiązania.",
        "The people using it can tell us what still takes too long. That’s where we start the next conversation.",
        "Was im Alltag noch Zeit kostet, sammeln wir mit Ihrem Team für das nächste Gespräch.",
      ),
      scene: t("Po zgłoszeniu i ponownej próbie dołączają kolejne osoby.", "After feedback and a recheck, more people join.", "Nach Rückmeldung und erneutem Test kommen weitere Personen hinzu."),
    },
  ] as const;
}

export const delivery = getDelivery("pl");
export type Stage = typeof delivery[number]["slug"];
