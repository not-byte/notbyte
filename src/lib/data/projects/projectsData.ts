import type { Locale } from "@/lib/i18n";
import type { ProjectData, SmallProject } from "@/lib/model/project";
import { getSmallProjects, tournamentPhoto } from "./smallProjectsData";
import { getTournamentCollaborators } from "./tournamentCollaborators";

type ProjectDetails = Omit<ProjectData, keyof SmallProject>;

function tournamentDetails(lang: Locale): ProjectDetails {
  const copy = {
    pl: {
      pageTitle: "Tournament – aplikacja do obsługi turnieju koszykówki",
      sectionTitle: "Dwa boiska, jedna historia meczów",
      description: "Dla organizatorów turnieju Knury Knurów stworzyliśmy aplikację do rejestracji drużyn i zapisywania wyników z dwóch boisk.",
      challenge: "Na obu boiskach mecze toczą się równocześnie. Gdy kończy się jeden z nich, organizatorzy muszą zapisać wynik i móc szybko wrócić do wcześniejszych spotkań.",
      solution: "Przed pierwszym gwizdkiem obsługa wpisuje drużyny do aplikacji. Po meczu podaje wynik w panelu zbudowanym w Nuxt. Serwer napisany w Go zapisuje go we wspólnej historii turnieju.",
      outcome: "Organizatorzy mogą odszukać wynik niezależnie od tego, na którym boisku padł. Później w Software Factory przygotowaliśmy osobne demo, które wykrywa pomyłki przy przepisywaniu wyniku do relacji z meczu.",
      demoHint: "Organizatorzy turnieju w Knurowie mają wspólną historię spotkań z dwóch boisk. Zapisz w niej wynik przykładowego meczu.",
      linkLabel: "Jak działa aplikacja turniejowa",
      question: "Zbierasz dane z kilku miejsc?",
      bannerAlt: "Dwa boiska podczas turnieju Knury Knurów z lotu ptaka",
    },
    en: {
      pageTitle: "Tournament – basketball tournament management app",
      sectionTitle: "Two courts, one game log",
      description: "We built an app for the organisers of the Knury Knurów basketball tournament to register teams and record scores from two courts.",
      challenge: "Games take place on both courts at the same time. As each game ends, the organisers need to record the score and quickly look up earlier results.",
      solution: "Before tip-off, staff register the teams in the app. After each game, they enter the score in a Nuxt dashboard. A server written in Go saves the result in a shared game log.",
      outcome: "Organisers can look up a result regardless of which court the teams played on. Later, we built a separate Software Factory demo that catches mistakes when a score is copied into a game report.",
      demoHint: "The organisers in Knurów keep a single game log for both courts. Try adding a sample score to the log.",
      linkLabel: "Explore the tournament app",
      question: "Do you collect data from several sources?",
      bannerAlt: "Aerial view of both basketball courts during the Knury Knurów tournament",
    },
    de: {
      pageTitle: "Tournament – eine App für Basketballturniere",
      sectionTitle: "Zwei Spielfelder, eine Ergebnisliste",
      description: "Für das Basketballturnier Knury Knurów haben wir eine App entwickelt, mit der das Organisationsteam Mannschaften anmeldet und Ergebnisse von zwei Spielfeldern erfasst.",
      challenge: "Auf beiden Feldern laufen die Spiele parallel. Nach jedem Abpfiff muss das Team den Endstand eintragen und frühere Ergebnisse schnell nachschlagen können.",
      solution: "Vor dem ersten Spiel registriert das Team die Mannschaften in der App. Nach dem Spiel trägt es den Endstand über eine mit Nuxt entwickelte Oberfläche ein. Ein in Go geschriebener Server speichert das Ergebnis in der gemeinsamen Liste.",
      outcome: "Die Veranstalter können jedes Ergebnis unabhängig vom Spielfeld nachschlagen. Später haben wir in unserer Software Factory eine separate Demo entwickelt, die Übertragungsfehler im Spielbericht erkennt.",
      demoHint: "Beim Turnier in Knurów gibt es eine gemeinsame Ergebnisliste für beide Spielfelder. Tragen Sie probeweise einen Spielstand ein.",
      linkLabel: "So funktioniert die Turnier-App",
      question: "Erfassen Sie Daten aus verschiedenen Quellen?",
      bannerAlt: "Luftaufnahme beider Spielfelder beim Turnier Knury Knurów",
    },
  }[lang];

  return {
    ...copy,
    technologies: "Nuxt, Go",
    related: [
      { href: "/tworzenie-aplikacji", label: { pl: "Aplikacje dedykowane", en: "Custom applications", de: "Individuelle Anwendungen" }[lang] },
      { href: "/realizacje#demo", label: { pl: "Wypróbuj kontrolę wyniku", en: "Try the score checker", de: "Ergebnisprüfung testen" }[lang] },
      { href: "/how-we-build", label: { pl: "Jak powstał prototyp", en: "How we built the prototype", de: "So entstand der Prototyp" }[lang] },
    ],
    bannerUrl: tournamentPhoto,
    milestones: [
      { name: projectStart[lang], date: "2024-03-01" },
      { name: { pl: "Przekazanie aplikacji organizatorom", en: "App handed over to the organisers", de: "Übergabe der App an die Veranstalter" }[lang], date: "2024-05-25" },
    ],
    collaborators: getTournamentCollaborators(lang),
    gallery: [
      { src: tournamentPhoto, alt: copy.bannerAlt },
      {
        src: "/knury_z_gory_2.jpg",
        alt: {
          pl: "Zawodnicy i kibice przy niebieskim namiocie na skraju boiska",
          en: "Players and spectators next to a blue tent at the edge of the court",
          de: "Spieler und Fans am blauen Zelt neben dem Spielfeld",
        }[lang],
      },
      {
        src: "/dziekujemy_tournament.png",
        alt: {
          pl: "Podziękowania dla notByte za wsparcie turnieju koszykówki ulicznej",
          en: "A thank-you to notByte for supporting the street basketball tournament",
          de: "Dank an notByte für die Unterstützung des Streetballturniers",
        }[lang],
      },
      {
        src: "/knury.jpg",
        alt: {
          pl: "Baner Knury Knurów z czerwonym dzikiem i hasłem „Cała naprzód”",
          en: "Knury Knurów banner with a red boar and the slogan “Full steam ahead”",
          de: "Banner von Knury Knurów mit einem roten Wildschwein und dem Motto „Volle Kraft voraus“",
        }[lang],
      },
    ],
  };
}

function postManagerDetails(lang: Locale): ProjectDetails {
  return {
    ...{
      pl: {
        pageTitle: "Post Manager – edytor wpisów na Facebooka i LinkedIn",
        sectionTitle: "Co się stanie, gdy zmieni się godzina meczu?",
        description: "W notByte rozwijamy edytor do mediów społecznościowych. Przygotuj jeden szkic i sprawdź, jak będzie wyglądał na Facebooku i LinkedIn.",
        challenge: "Gdy zapowiedź wydarzenia jest już w dwóch edytorach, łatwo poprawić godzinę tylko w jednym z nich. Taka pomyłka może wyjść na jaw dopiero po publikacji.",
        solution: "W Post Managerze autor wybiera kanały i pisze jeden tekst. Może porównać obie wersje obok siebie, wrócić do edycji i poprawić godzinę w jednym miejscu.",
        outcome: "Demo działa w przeglądarce i nie publikuje wpisów. Do wysyłania gotowych postów potrzebna będzie jeszcze integracja z API Facebooka i LinkedIn.",
        technologies: "React i TypeScript w wersji demonstracyjnej",
        demoHint: "Jeden szkic wystarczy, żeby przygotować dwa wpisy. Zmień godzinę meczu i porównaj podglądy na Facebooku i LinkedIn.",
        linkLabel: "Jak działa Post Manager",
        question: "Wpisujesz te same dane do kilku narzędzi?",
        bannerAlt: "Ekran logowania do panelu deweloperskiego notByte",
        archiveLabel: "Zobacz ekran logowania",
      },
      en: {
        pageTitle: "Post Manager – a post editor for Facebook and LinkedIn",
        sectionTitle: "What if the game starts at a different time?",
        description: "We’re building a social media editor at notByte. Write one draft and see how it will look on Facebook and LinkedIn.",
        challenge: "When two separate editors contain the same announcement, it’s easy to update the start time in just one of them. The mistake can go unnoticed until both posts are live.",
        solution: "In Post Manager, the author selects the channels and writes one draft. They can compare both previews side by side, return to the editor and change the time in one place.",
        outcome: "The demo runs in your browser and doesn’t publish anything. Publishing will require integrations with the Facebook and LinkedIn APIs.",
        technologies: "React and TypeScript for the demo",
        demoHint: "Turn one draft into two posts. Change the start time and compare the Facebook and LinkedIn previews.",
        linkLabel: "See how Post Manager works",
        question: "Entering the same data in several tools?",
        bannerAlt: "Sign-in screen for the notByte developer dashboard",
        archiveLabel: "View the sign-in screen",
      },
      de: {
        pageTitle: "Post Manager – ein Editor für Facebook und LinkedIn",
        sectionTitle: "Was passiert, wenn sich der Spielbeginn verschiebt?",
        description: "Bei notByte entwickeln wir einen Editor für soziale Medien. Schreiben Sie einen Entwurf und sehen Sie, wie er auf Facebook und LinkedIn wirkt.",
        challenge: "Steht die Ankündigung in zwei verschiedenen Editoren, wird die Uhrzeit leicht nur in einem davon geändert. Der Fehler fällt womöglich erst nach der Veröffentlichung auf.",
        solution: "Im Post Manager wählen Sie die Kanäle aus und schreiben einen einzigen Text. Sie können beide Vorschauen vergleichen, zum Entwurf zurückkehren und die Uhrzeit an einer Stelle ändern.",
        outcome: "Die Demo läuft im Browser und veröffentlicht keine Beiträge. Für die Veröffentlichung müssen wir noch die Schnittstellen von Facebook und LinkedIn anbinden.",
        technologies: "React und TypeScript für die Demo",
        demoHint: "Ein Entwurf für zwei Beiträge. Ändern Sie die Uhrzeit und vergleichen Sie die Vorschauen für Facebook und LinkedIn.",
        linkLabel: "So funktioniert Post Manager",
        question: "Geben Sie dieselben Daten in mehrere Systeme ein?",
        bannerAlt: "Anmeldeseite für den Entwicklerbereich von notByte",
        archiveLabel: "Anmeldeseite ansehen",
      },
    }[lang],
    related: [
      { href: "/automatyzacja-procesow", label: { pl: "Automatyzacja procesów", en: "Process automation", de: "Prozessautomatisierung" }[lang] },
      { href: "/integracje-systemow", label: { pl: "Integracje systemów", en: "System integration", de: "Systemintegration" }[lang] },
      { href: "/poradniki/automatyzacja-w-malej-firmie", label: { pl: "Co zautomatyzować w małej firmie?", en: "What can a small business automate?", de: "Was können kleine Unternehmen automatisieren?" }[lang] },
    ],
    bannerUrl: "/notbyte_dev.jpg",
    milestones: [{ name: projectStart[lang], date: "2024-04-10" }],
    collaborators: [
      {
        name: "Adam Kołt",
        description: {
          pl: "Adam prowadził projekt i przygotował interfejs edytora oraz część serwerową.",
          en: "Adam led the project and built the editor’s interface and server-side functionality.",
          de: "Adam leitete das Projekt und entwickelte die Oberfläche sowie die Serverlogik des Editors.",
        }[lang],
        roles: [
          { name: { pl: "Kierownik projektu", en: "Project manager", de: "Projektleiter" }[lang], color: "blue" },
          { name: { pl: "Główny programista", en: "Lead developer", de: "Leitender Entwickler" }[lang], color: "red" },
        ],
      },
    ],
    gallery: [],
  };
}

const projectStart = { pl: "Początek prac", en: "Work started", de: "Projektstart" };
const details = { tournament: tournamentDetails, post_manager: postManagerDetails };

export function getProjects(lang: Locale): ProjectData[] {
  return getSmallProjects(lang).map(card => ({ ...card, ...details[card.id](lang) }));
}

export const projects = getProjects("pl");
