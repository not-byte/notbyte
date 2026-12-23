import { textFor, type Locale } from "@/lib/i18n";
import { previewPost, testBuild } from "@/lib/scoreCheck";

const { score: final } = previewPost(false);
const firstRun = testBuild(true);
const rerun = testBuild(false);
const [homeError, awayError] = rerun.invalidScores;
const waiting = previewPost(false, false);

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
  const roles = getDeliveryRoles(lang);
  return [
    {
      slug: "brief",
      title: t("Analiza", "Analysis", "Analyse"),
      scene: t(
        "Ustalamy zasady sprawdzania wyniku. Na szkicu pojawiają się kolejne części modułu.",
        "We agree how to check the score. The parts of the module appear in the sketch.",
        "Wir legen fest, wie wir den Spielstand prüfen. Die Teile des Moduls erscheinen in der Skizze.",
      ),
      steps: [
        {
          heading: t(
            "Jak powstaje nowa funkcja aplikacji?",
            "How do we build a new feature?",
            "Wie entsteht eine neue Funktion?",
          ),
          body: t(
            `Na turniej Knury Knurów stworzyliśmy aplikację do zapisywania wyników. Wyobraź sobie jej rozbudowę. Falcons wygrywają ${final}, ale we wpisie rywale mają dwa punkty za dużo. Jak to wychwycić przed publikacją?`,
            `We built a scorekeeping app for the Knury Knurów tournament. Imagine adding a feature to it. The Falcons win ${final}, but a post gives their opponents two extra points. How can we catch that before publication?`,
            `Für das Turnier Knury Knurów haben wir eine App zur Ergebniserfassung entwickelt. Stellen Sie sich eine Erweiterung vor. Die Falcons gewinnen ${final}, doch im Beitrag hat der Gegner zwei Punkte zu viel. Wie erkennen wir das vor der Veröffentlichung?`,
          ),
        },
        {
          heading: t(
            "Co sprawdzić przed publikacją?",
            "What should we check before publication?",
            "Was prüfen wir vor der Freigabe?",
          ),
          body: t(
            "Z organizatorem przeglądamy relację z meczu. Proponujemy porównanie punktów obu drużyn z protokołem. Redaktor nadal decyduje o publikacji. Na tej podstawie wyceniamy prototyp i ustalamy termin.",
            "We go through a match report with the organiser. We suggest checking both teams’ scores against the official record. The editor still decides whether to publish. With that scope agreed, we quote for the prototype and set a date.",
            "Wir gehen mit dem Veranstalter einen Spielbericht durch. Unser Vorschlag ist, beide Punktzahlen mit dem offiziellen Protokoll abzugleichen. Die Freigabe bleibt bei der Redaktion. Darauf aufbauend kalkulieren wir den Prototyp und vereinbaren einen Termin.",
          ),
          score: final,
          label: t("Wynik z protokołu", "Official score", "Offizielles Ergebnis"),
        },
      ],
    },
    {
      slug: "build",
      team: "development",
      title: t("Prototyp", "Prototype", "Prototyp"),
      role: roles.development,
      scene: t(
        "Dane meczu, kod porównujący wyniki i widok redaktora łączą się w prototyp.",
        "The match data, the code that checks the score and the editor’s screen come together in a prototype.",
        "Spieldaten, Prüfcode und die Ansicht für die Redaktion bilden zusammen den Prototyp.",
      ),
      steps: [
        {
          heading: t("Od protokołu do prototypu", "From score sheet to prototype", "Vom Spielbericht zum Prototyp"),
          body: t(
            "Łączymy wpis z protokołem po numerze meczu. Programista przygotowuje przykłady i testy. Do napisania pierwszej wersji kodu może użyć agenta AI z dostępem tylko do wybranych plików.",
            "We link each post to the official record by game ID. A developer prepares examples and tests. They can use an AI agent with access to selected files to draft the first version of the code.",
            "Wir verknüpfen Beitrag und Protokoll über die Spielnummer. Ein Entwickler erstellt Beispiele und Tests. Für den ersten Codeentwurf kann er einen KI-Agenten einsetzen, der nur auf ausgewählte Dateien zugreifen darf.",
          ),
        },
        {
          heading: t("Pierwsza próba", "The first trial", "Der erste Versuch"),
          body: t(
            `Prototyp przepuszcza poprawny wynik ${final} i zatrzymuje wpis z literówką w punktach gospodarzy. A jeśli pomylimy tylko wynik gości?`,
            `The prototype accepts the correct score of ${final} and blocks a typo in the home team’s points. What happens if only the away team’s score is wrong?`,
            `Der Prototyp akzeptiert das korrekte Ergebnis ${final} und stoppt den Beitrag bei einem Tippfehler in der Punktzahl der Gastgeber. Was passiert, wenn nur die Punkte der Gäste falsch sind?`,
          ),
          score: homeError,
          label: t("Wpis wstrzymany", "Post blocked", "Beitrag gesperrt"),
        },
      ],
    },
    {
      slug: "test",
      title: t("Testy", "Testing", "Tests"),
      scene: t(
        "Dwa testy przechodzą pomyślnie. Trzeci ujawnia błąd w sprawdzaniu punktów gości i zatrzymuje wdrożenie.",
        "Two tests pass. The third exposes a bug in the away score check and stops the release.",
        "Zwei Tests sind erfolgreich. Der dritte deckt einen Fehler bei der Prüfung der Gästepunkte auf und stoppt die Freigabe.",
      ),
      steps: [
        {
          heading: t("Trzeci test wykrywa błąd", "The third test catches a bug", "Der dritte Test findet einen Fehler"),
          body: t(
            "Odtwarzamy pomyłkę z początku historii. Zwycięzca się zgadza, punkty Falcons też. Wolves mają dwa punkty za dużo. Mimo to aplikacja przekazuje wpis do akceptacji.",
            "We recreate the original mistake. The winner and the Falcons’ points are correct. The Wolves have two extra points, yet the app still sends the post for approval.",
            "Wir spielen den ursprünglichen Fehler nach. Der Sieger stimmt, die Punkte der Falcons auch. Die Wolves haben zwei Punkte zu viel. Trotzdem legt die App der Redaktion den Beitrag zur Freigabe vor.",
          ),
          score: firstRun.failedScore,
          label: t("Przeoczony błąd", "Missed error", "Fehler übersehen"),
        },
        {
          heading: t("Dlaczego wpis przeszedł?", "Why did the post get through?", "Warum kam der Beitrag durch?"),
          body: t(
            "Test zatrzymuje włączenie zmiany do aplikacji. Programista sprawdza dane z próby i znajduje przyczynę. Kod porównuje tylko punkty gospodarzy.",
            "The failed test keeps the change out of the app. A developer checks the test data and finds the cause. The code only compares the home team’s points.",
            "Der fehlgeschlagene Test verhindert, dass die Änderung in die App gelangt. Ein Entwickler prüft die Testdaten und findet die Ursache. Der Code vergleicht nur die Punkte der Gastgeber.",
          ),
        },
      ],
    },
    {
      slug: "fix",
      title: t("Poprawka", "Fix", "Korrektur"),
      scene: t(
        "Moduł otwiera się, wadliwa część ustępuje miejsca nowej. Wszystkie trzy testy kończą się pomyślnie.",
        "The module opens and we replace the faulty part. All three tests pass.",
        "Das Modul öffnet sich und wir tauschen das fehlerhafte Teil aus. Alle drei Tests sind erfolgreich.",
      ),
      steps: [
        {
          heading: t("Liczą się obie drużyny", "Both teams count", "Beide Teams zählen"),
          body: t(
            "Dodajemy do kodu porównanie punktów gości. Zostawiamy te same przykłady i oczekiwane wyniki, żeby sprawdzić poprawkę w dokładnie takich samych warunkach.",
            "We add a check for the away team’s points. We keep the original examples and expected results so we can test the fix under the same conditions.",
            "Wir ergänzen die Prüfung der Gästepunkte. Die Beispiele und erwarteten Ergebnisse bleiben gleich. So können wir die Korrektur unter denselben Bedingungen testen.",
          ),
        },
        {
          heading: t("Co z poprawnym wpisem?", "What about a correct post?", "Was passiert bei einem korrekten Beitrag?"),
          body: t(
            `Aplikacja blokuje teraz ${homeError} i ${awayError}. Powtarzamy też próbę z wynikiem z protokołu. Musimy mieć pewność, że poprawka nie blokuje wszystkich wpisów.`,
            `The app now blocks ${homeError} and ${awayError}. We also try the official score again to make sure the fix hasn’t blocked every post.`,
            `Die App blockiert jetzt ${homeError} und ${awayError}. Wir testen auch noch einmal das offizielle Ergebnis. So stellen wir sicher, dass die App richtige Beiträge weiterhin durchlässt.`,
          ),
          score: final,
          label: t(
            `Udane testy ${rerun.total}/${rerun.total}`,
            `Tests passed ${rerun.total}/${rerun.total}`,
            `Tests bestanden ${rerun.total}/${rerun.total}`,
          ),
        },
      ],
    },
    {
      slug: "review",
      team: "testing",
      title: t("Odbiór", "Review", "Abnahme"),
      role: roles.testing,
      scene: t(
        "Redaktor poprawia wynik gości w podglądzie. Ostrzeżenie znika, a wpis czeka na akceptację.",
        "An editor corrects the away score in the preview. The warning clears and the post awaits approval.",
        "Ein Redakteur korrigiert die Gästepunkte in der Vorschau. Die Warnung verschwindet und der Beitrag wartet auf Freigabe.",
      ),
      steps: [
        {
          heading: t("Teraz próbuje redaktor", "The editor tries it out", "Die Redaktion testet mit"),
          body: t(
            "Po przeglądzie kodu i testów udostępniamy organizatorowi wersję próbną. Prosimy redaktora, żeby poprawił wpis w podglądzie. W tym widoku publikacja jest wyłączona.",
            "After reviewing the code and tests, we share a trial version with the organiser. We ask an editor to correct a post in the preview. Publishing is disabled in this view.",
            "Nach der Prüfung von Code und Tests stellen wir dem Veranstalter eine Testversion bereit. Ein Redakteur korrigiert darin einen Beitrag in der Vorschau. Die Veröffentlichung ist in dieser Ansicht gesperrt.",
          ),
        },
        {
          heading: t("Co zostaje po poprawce?", "What changes after the edit?", "Was ändert sich nach der Korrektur?"),
          body: t(
            `Redaktor zmienia ${awayError} na ${final}. Sprawdzamy, czy ostrzeżenie znika, reszta tekstu zostaje bez zmian, a wpis czeka na akceptację. To dobry moment na uwagi do obsługi aplikacji.`,
            `The editor changes ${awayError} to ${final}. We check that the warning disappears, the rest of the text stays intact and the post still needs approval. This is a good time to tell us how the app feels to use.`,
            `Der Redakteur ändert ${awayError} in ${final}. Wir prüfen, ob die Warnung verschwindet, der übrige Text unverändert bleibt und der Beitrag weiterhin eine Freigabe braucht. Jetzt ist ein guter Zeitpunkt für Rückmeldungen zur Bedienung.`,
          ),
        },
      ],
    },
    {
      slug: "deploy",
      team: "release",
      title: t("Wdrożenie", "Launch", "Start"),
      role: roles.release,
      scene: t(
        "Zatwierdzony moduł trafia do aplikacji. Na początek podłączamy jednego redaktora.",
        "We add the approved module to the app. One editor gets access first.",
        "Das freigegebene Modul wird Teil der App. Zunächst erhält ein Redakteur Zugriff.",
      ),
      steps: [
        {
          heading: t("Zaczynamy od jednej osoby", "We start with one person", "Eine Person macht den Anfang"),
          body: t(
            "Po akceptacji organizatora wdrażamy sprawdzoną wersję z wyłączoną funkcją. Na kolejnym meczu włączamy ją tylko jednemu redaktorowi.",
            "Once the organiser approves the release, we deploy it with the feature switched off. At the next game, we enable it for one editor.",
            "Nach der Abnahme durch den Veranstalter spielen wir die neue Version ein. Die Funktion bleibt zunächst ausgeschaltet. Beim nächsten Spiel schalten wir sie für einen Redakteur frei.",
          ),
        },
        {
          heading: t("Plan na dzień meczu", "The plan for game day", "Der Plan für den Spieltag"),
          body: t(
            "Robimy próbę bez publikowania wpisu. Jeśli nowa funkcja utrudni pracę, możemy ją wyłączyć. Redaktor wróci wtedy do ręcznego porównywania wyników.",
            "We run a trial without publishing any posts. If the feature gets in the way, we can switch it off and the editor can check scores manually again.",
            "Wir machen einen Probelauf ohne Veröffentlichung. Falls die Funktion die Arbeit erschwert, schalten wir sie ab. Der Redakteur kann die Ergebnisse dann wieder von Hand vergleichen.",
          ),
        },
      ],
    },
    {
      slug: "monitor",
      title: t("Opieka", "Support", "Betreuung"),
      scene: t(
        "Opóźniony wynik wstrzymuje pilotaż. Po dodatkowym teście i kolejnej próbie dołączają pozostali redaktorzy.",
        "A delayed score puts the pilot on hold. After an extra test and another trial, the rest of the editors join.",
        "Ein verspätetes Ergebnis unterbricht den Pilotbetrieb. Nach einem zusätzlichen Test und einem weiteren Versuch kommt der Rest der Redaktion dazu.",
      ),
      steps: [
        {
          heading: t("Skąd fałszywy alarm?", "What caused the false alarm?", "Was löst den Fehlalarm aus?"),
          body: t(
            "Redaktor zgłasza blokadę poprawnego wpisu. Porównujemy godziny. Wpis powstał przed oficjalnym potwierdzeniem wyniku. Wstrzymujemy pilotaż i wracamy do ręcznej kontroli.",
            "The editor reports that the app blocked a correct post. We compare timestamps. The post came in before the official score was confirmed. We pause the pilot and return to manual checks.",
            "Der Redakteur meldet, dass ein korrekter Beitrag gesperrt wurde. Wir vergleichen die Uhrzeiten. Der Beitrag lag vor, bevor das Ergebnis offiziell bestätigt war. Wir unterbrechen den Pilotbetrieb und kehren zur manuellen Kontrolle zurück.",
          ),
        },
        {
          heading: t("Nowy przypadek do testów", "A new test case", "Ein neuer Testfall"),
          body: t(
            "Sprawdzamy ten sam wpis dwukrotnie. Gdy brakuje potwierdzenia, aplikacja ma poczekać. Po zatwierdzeniu protokołu porównuje oba wyniki i przekazuje poprawny wpis redaktorowi.",
            "We check the same post twice. Until the score is confirmed, the app should wait. Once the record is official, it should compare both scores and pass the correct post to the editor.",
            "Wir prüfen denselben Beitrag zweimal. Solange die Bestätigung fehlt, soll die App warten. Nach Freigabe des Protokolls gleicht sie beide Punktzahlen ab und leitet den korrekten Beitrag an den Redakteur weiter.",
          ),
          score: waiting.score,
          label: waiting.status === "pending"
            ? t("Czekamy na wynik", "Waiting for the score", "Warten auf das Ergebnis")
            : t("Błąd kontroli", "Check failed", "Prüfung fehlgeschlagen"),
        },
        {
          heading: t("Jeszcze jeden mecz", "One more game", "Noch ein Spiel"),
          body: t(
            "Wznawiamy pilotaż. Mierzymy czas oczekiwania na wynik i pytamy redaktora o fałszywe alarmy. Dopiero gdy wpisy przechodzą kontrolę na czas i bez pomyłek, włączamy funkcję całemu zespołowi.",
            "We restart the pilot, measure how long it takes to get the score and ask the editor about false alarms. Once the checks are timely and accurate, we enable the feature for the whole team.",
            "Wir setzen den Pilotbetrieb fort, messen die Wartezeit auf das Ergebnis und fragen den Redakteur nach Fehlalarmen. Erst wenn die Prüfung rechtzeitig und fehlerfrei klappt, schalten wir die Funktion für das gesamte Team frei.",
          ),
        },
      ],
    },
  ] as const;
}

export const delivery = getDelivery("pl");

export type Stage = typeof delivery[number]["slug"];
