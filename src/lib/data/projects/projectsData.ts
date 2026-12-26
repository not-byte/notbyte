import { textFor, type Locale } from "@/lib/i18n";
import type { ProjectData, SmallProject } from "@/lib/model/project";
import { getSmallProjects, tournamentPhoto } from "./smallProjectsData";
import { getTournamentCollaborators } from "./tournamentCollaborators";

type ProjectDetails = Omit<ProjectData, keyof SmallProject>;

function eurekaDetails(lang: Locale): ProjectDetails {
  const t = textFor.bind(null, lang);
  return {
    pageTitle: t("Strona internetowa dla Eureki w Gliwicach", "A website for Eureka tutoring in Gliwice", "Website für die Nachhilfeschule Eureka in Gliwice"),
    heading: t("Eureka. Od wyboru zajęć do zapisu", "Eureka. Finding the right class", "Eureka. Den passenden Kurs finden"),
    description: t(
      "Dla Eureki w Gliwicach stworzyliśmy stronę, na której rodzic może porównać zajęcia, sprawdzić, jak wygląda nauka, i skontaktować się ze szkołą.",
      "We built a website for Eureka in Gliwice where parents can compare tutoring and exam preparation, see how classes work and contact the school.",
      "Für Eureka in Gliwice haben wir eine Website entwickelt, auf der Eltern Nachhilfe und Prüfungskurse vergleichen und die Schule direkt erreichen können.",
    ),
    storyHeadings: [
      [t("Czego szuka rodzic?", "What brings a parent to the site?", "Was suchen Eltern?"), t("Wybór zajęć", "Choosing a class", "Kurswahl")],
      [t("Jak pokazaliśmy ofertę?", "How did we organise the courses?", "Wie sind die Kurse aufgebaut?"), t("Trzy osobne ścieżki", "Three routes through the site", "Drei Wege zum Kurs")],
      [t("Co dzieje się po wyborze?", "What happens after a choice?", "Wie geht es weiter?"), t("Bezpośredni kontakt z Eureką", "A conversation with Eureka", "Direkter Kontakt zu Eureka")],
    ],
    sectionTitle: "Eureka",
    challenge: t(
      "Rodzic szukający pomocy z bieżącym materiałem ma inne pytania niż maturzysta. Pierwszy chce wiedzieć, czy można uczyć się indywidualnie. Drugi sprawdza, jak duża będzie grupa i do jakiego egzaminu przygotowuje kurs.",
      "A parent looking for help with this week’s homework wants to know if one-to-one tutoring is available. A student preparing for an exam needs to check which exam a course covers and how many people will be in the group.",
      "Wer Hilfe beim aktuellen Schulstoff sucht, möchte wissen, ob Einzelunterricht möglich ist. Vor einer Prüfung zählen dagegen die Gruppengröße und die Frage, auf welche Prüfung der Kurs vorbereitet.",
    ),
    solution: t(
      "Już na stronie głównej można wybrać korepetycje, egzamin ósmoklasisty albo maturę. Każdy rodzaj zajęć ma własną stronę z opisem dla ucznia. Na telefonie te same trzy opcje są też w menu.",
      "The homepage separates regular tutoring, the Polish eighth-grade exam and the Matura school-leaving exam. Each has a dedicated page that families can share. The same three choices appear in the mobile menu.",
      "Von der Startseite geht es direkt zur Nachhilfe, zur polnischen Achtklässlerprüfung oder zur Matura. Für jedes Angebot gibt es eine eigene Seite. Dieselben drei Möglichkeiten finden Eltern im mobilen Menü.",
    ),
    outcome: t(
      "Każda z trzech ofert prowadzi do jednej strony kontaktowej. Z telefonu można od razu zadzwonić, otworzyć trasę albo wybrać pocztę do napisania wiadomości. Termin rodzina ustala bezpośrednio ze szkołą.",
      "All three pages lead to the same contact screen. On a phone, parents can call, open directions or choose an email app. The school and the family agree on a time together.",
      "Alle drei Angebote führen zur gleichen Kontaktseite. Am Smartphone können Eltern anrufen, die Route öffnen oder ein E-Mail-Programm wählen. Den Termin vereinbaren sie direkt mit der Schule.",
    ),
    technologies: "Next.js, React, CSS, Docker",
    bannerUrl: "/projects/eureka/home.jpg",
    bannerAlt: t("Strona główna Eureki w Gliwicach", "Eureka tutoring homepage", "Startseite der Nachhilfeschule Eureka"),
    demoHint: t("Podgląd polskiej strony na telefonie i komputerze.", "Desktop and mobile views of the Polish website.", "Ansicht der polnischen Website am Computer und Smartphone."),
    linkLabel: t("Zobacz stronę Eureki", "Explore the Eureka website", "Eurekas Website ansehen"),
    question: t("Jak klienci wybierają usługę w Twojej firmie?", "How do customers choose a service on your site?", "Wie finden Ihre Kunden das passende Angebot?"),
    estimate: { href: "/tworzenie-stron#wycena", label: t("Wyceń podobną stronę", "Price a similar website", "Ähnliche Website anfragen") },
    related: [
      { href: "/tworzenie-stron", label: t("Strony internetowe dla firm", "Business websites", "Firmenwebsites") },
      { href: "/poradniki/ile-kosztuje-strona-internetowa", label: t("Ile kosztuje strona firmowa?", "What does a website cost?", "Was kostet eine Website?") },
    ],
    collaborators: [],
    gallery: [],
  };
}

function tournamentDetails(lang: Locale): ProjectDetails {
  const copy = {
    pl: {
      pageTitle: "Aplikacja na turniej Knury Knurów",
      heading: "Aplikacja do obsługi turnieju koszykówki w Knurowie",
      storyHeadings: [
        ["Co działo się na dwóch boiskach?", "Równoległe mecze i wspólna historia wyników"],
        ["Jak wprowadzano wyniki?", "Od zapisu meczu do wyszukania wyniku"],
        ["Co przekazaliśmy organizatorom?", "Zakres dostarczonej aplikacji i oddzielna demonstracja"],
      ] as const,
      estimate: { label: "Omów podobny system", href: "/tworzenie-aplikacji#wycena" },
      sectionTitle: "Dwa boiska, jedna historia meczów",
      description: "Aplikacja na turniej Knury Knurów pomogła prowadzić mecze na dwóch boiskach. Zobacz, jak organizatorzy zapisywali i odnajdywali wyniki spotkań.",
      challenge: "Na turnieju Knury Knurów dwa mecze mogą kończyć się w tej samej chwili. Obsługa potrzebowała historii wyników dostępnej przy obu boiskach. Dlatego punktem odniesienia stał się mecz i jego drużyny, a nie osobna lista na każdym boisku.",
      solution: "Przed pierwszym gwizdkiem obsługa rejestruje drużyny. Po meczu wpisuje wynik w panelu Nuxt. Serwer w Go zapisuje go we wspólnej historii. Organizatorzy mogą potem wrócić do spotkania bez szukania osoby, która zapisała punkty.",
      outcome: "Przekazaliśmy aplikację do rejestracji drużyn i zapisu wyników. Widoczny na tej stronie mecz jest symulacją z fikcyjnymi zespołami. Późniejsze sprawdzanie tekstu relacji z protokołem pokazujemy jako osobny przykład automatyzacji.",
      demoHint: "Organizatorzy turnieju w Knurowie mają wspólną historię spotkań z dwóch boisk. Zapisz w niej wynik przykładowego meczu.",
      linkLabel: "Jak działa aplikacja turniejowa",
      question: "Zbierasz dane z kilku miejsc?",
      bannerAlt: "Dwa boiska podczas turnieju Knury Knurów z lotu ptaka",
    },
    en: {
      pageTitle: "Custom tournament software for Knury Knurów",
      heading: "Custom tournament management software for two courts",
      storyHeadings: [
        ["What did the organisers need?", "Two courts and a shared view of results"],
        ["How did organisers find a score?", "From a courtside entry to the shared game log"],
        ["What did we deliver?", "The tournament app and a separate demo"],
      ] as const,
      estimate: { label: "Discuss a similar application", href: "/tworzenie-aplikacji#wycena" },
      sectionTitle: "Two courts, one game log",
      description: "See how a Polish basketball event used a custom app to manage games on two courts. Explore the organiser workflow and what the team delivered.",
      challenge: "Knury Knurów is a street basketball tournament in southern Poland. Two games can finish at once. The organisers needed one record of results they could check from either court.",
      solution: "Before tip-off, staff register the teams in the app. After each game, they enter the score in a Nuxt dashboard. A server written in Go saves the result in a shared game log.",
      outcome: "We delivered the team registration and scoring application to the organisers. The match on this page is a simulation with fictional teams. We built the separate score-checking demonstration later to show how a report can be checked against a recorded result.",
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
      { href: "/tworzenie-aplikacji", label: { pl: "Oprogramowanie na zamówienie", en: "Custom software development", de: "Individuelle Anwendungen" }[lang] },
      { href: "/mvp-prototypy", label: { pl: "Wycena MVP", en: "MVP development in Poland", de: "Vom Prototyp zum MVP" }[lang] },
      { href: "/#o-nas", label: { pl: "Zespół notByte w Zabrzu", en: "Our team in Poland", de: "Unser Team in Polen" }[lang] },
      { href: "/#match-recap", label: { pl: "Wypróbuj kontrolę wyniku", en: "Try the score checker", de: "Ergebnisprüfung testen" }[lang] },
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
const details = { tournament: tournamentDetails, eureka: eurekaDetails, post_manager: postManagerDetails };

export function getProjects(lang: Locale): ProjectData[] {
  return getSmallProjects(lang).map(card => ({ ...card, ...details[card.id](lang) }));
}

export const projects = getProjects("pl");
