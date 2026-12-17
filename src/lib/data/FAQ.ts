import type { Locale } from "../i18n";
import type { Faq } from "../model/FAQ";

const faqs = [
  {
    id: "faq-cost-and-delivery",
    question: "Ile kosztuje wykonanie projektu?",
    answer: "Koszt zależy od liczby funkcji, integracji i wyjątków, które trzeba obsłużyć. Po rozmowie rozpisujemy zakres pierwszej wersji. Osobno pokazujemy opcje rozbudowy i koszty stałe, takie jak hosting i licencje.",
    example: { href: "/poradniki/ile-kosztuje-strona-internetowa", label: "Jak porównać wyceny stron internetowych?" },
  },
  {
    id: "faq-time",
    question: "Kiedy będzie można zobaczyć pierwszą wersję?",
    answer: "Przy wycenie ustalamy termin pierwszej prezentacji i osobno datę uruchomienia. Dla strony punktem wyjścia będzie układ treści, dla aplikacji działający fragment, a dla integracji próbny przepływ danych.",
  },
  {
    id: "faq-brief",
    question: "Co przygotować do pierwszej rozmowy?",
    answer: "Opowiedz, kto będzie korzystać z rozwiązania i co ma móc zrobić. Przyda się zanonimizowany przykład dokumentu, opis obecnego procesu lub adres strony, którą chcesz zmienić.",
  },
  {
    id: "faq-existing-software",
    question: "Czy możemy zostać przy obecnych narzędziach?",
    answer: "Sprawdzimy, czy CRM, sklep lub system magazynowy pozwala pobierać i zapisywać dane. Jeżeli wystarczy konfiguracja albo połączenie obecnych narzędzi, uwzględnimy to w propozycji.",
    example: { href: "/integracje-systemow", label: "Jak łączymy systemy w firmie?" },
  },
  {
    id: "faq-technology",
    question: "Jak dobieracie technologię?",
    answer: "Bierzemy pod uwagę sposób pracy użytkowników, istniejące systemy i to, kto będzie utrzymywać kod. W Tournament połączyliśmy Nuxt i Go, a tę stronę zbudowaliśmy w Next.js.",
    example: { href: "/realizacje", label: "Zobacz przykłady i technologie" },
  },
  {
    id: "faq-code-ownership",
    question: "Kto będzie miał dostęp do kodu i danych?",
    answer: "Przed rozpoczęciem prac uzgadniamy prawa do kodu, sposób jego przekazania i poziomy dostępu. Do testów w pierwszej kolejności wykorzystujemy przykładowe dane.",
  },
  {
    id: "faq-support-after-launch",
    question: "Co po wdrożeniu?",
    answer: "Ustalamy, kto reaguje na błędy i gdzie je zgłaszać. Możemy objąć system opieką albo przekazać Twojemu zespołowi instrukcję uruchamiania i testowania zmian. Zakres wsparcia wyceniamy oddzielnie.",
  },
] as const satisfies readonly Faq[];

type Questions = Record<(typeof faqs)[number]["id"], [question: string, answer: string, link?: string]>;

const en: Questions = {
  "faq-cost-and-delivery": [
    "How much will the project cost?",
    "The main factors are the features, integrations and exceptions we need to handle. After our first conversation we outline the first release. We list optional additions and recurring costs such as hosting and licences separately.",
    "How to compare website quotes",
  ],
  "faq-time": [
    "When can we see a first version?",
    "Our estimate includes separate dates for the first demonstration and launch. For a website we start with a content layout, for an app a working feature and for an integration a trial data transfer.",
  ],
  "faq-brief": [
    "What should we bring to the first conversation?",
    "Tell us who will use the software and what they need to do. An anonymised sample document, a description of your current process or a link to the website you want to change will help.",
  ],
  "faq-existing-software": [
    "Can we keep our current tools?",
    "We check whether your CRM, online shop or warehouse system can share and receive data. If a change to the settings or a connection between tools is enough, we’ll include that option in our proposal.",
    "How we connect your systems",
  ],
  "faq-technology": [
    "How do you choose the technology?",
    "We look at how people work, the tools you already use and who will maintain the code. We used Nuxt and Go for Tournament and built this site with Next.js.",
    "Explore projects and technologies",
  ],
  "faq-code-ownership": [
    "Who will have access to our code and data?",
    "Before work begins, we agree on ownership of the code, how to hand it over and who has access. We start testing with sample data wherever possible.",
  ],
  "faq-support-after-launch": [
    "What happens after launch?",
    "We agree on who handles issues and how to report them. We can maintain the system or give your team instructions for running it and testing changes. We quote for ongoing support separately.",
  ],
};

const de: Questions = {
  "faq-cost-and-delivery": [
    "Was kostet ein Projekt?",
    "Der Preis hängt von den Funktionen, Schnittstellen und Sonderfällen ab. Nach unserem Gespräch beschreiben wir den Umfang der ersten Version. Erweiterungen und laufende Kosten für Hosting und Lizenzen weisen wir gesondert aus.",
    "Angebote für Websites vergleichen",
  ],
  "faq-time": [
    "Wann können wir die erste Version sehen?",
    "Im Angebot nennen wir getrennte Termine für die erste Präsentation und den Start. Bei einer Website zeigen wir zunächst die Seitenstruktur, bei einer Anwendung eine funktionierende Teilaufgabe und bei einer Schnittstelle einen ersten Datenaustausch.",
  ],
  "faq-brief": [
    "Was brauchen wir für das erste Gespräch?",
    "Erzählen Sie uns, wer die Lösung nutzen wird und welche Aufgabe sie erfüllen soll. Ein anonymisiertes Beispieldokument, der heutige Ablauf oder ein Link zu Ihrer bisherigen Website helfen uns dabei.",
  ],
  "faq-existing-software": [
    "Können wir unsere bisherigen Programme behalten?",
    "Wir prüfen, ob Ihr CRM, Ihr Shop oder Ihre Lagerverwaltung Daten bereitstellen und empfangen kann. Wenn eine andere Einstellung oder eine Verbindung zwischen den Programmen ausreicht, nehmen wir diese Möglichkeit ins Angebot auf.",
    "So verbinden wir Ihre Systeme",
  ],
  "faq-technology": [
    "Wie wählen Sie die Technologie aus?",
    "Wir berücksichtigen die Arbeitsweise Ihres Teams, Ihre Systeme und die spätere Wartung. Für Tournament haben wir Nuxt und Go kombiniert. Diese Website läuft mit Next.js.",
    "Projekte und Technologien ansehen",
  ],
  "faq-code-ownership": [
    "Wer hat Zugang zum Quellcode und zu unseren Daten?",
    "Vor Projektbeginn vereinbaren wir die Rechte am Code, die Übergabe und die Zugriffsrechte. Für erste Tests verwenden wir nach Möglichkeit Beispieldaten.",
  ],
  "faq-support-after-launch": [
    "Was passiert nach dem Start?",
    "Gemeinsam legen wir fest, wer auf Störungen reagiert und wie Sie diese melden. Wir können das System betreuen oder Ihrem Team eine Anleitung für Betrieb und Tests übergeben. Die laufende Betreuung kalkulieren wir gesondert.",
  ],
};

export function getFaqs(lang: Locale): readonly Faq[] {
  if (lang === "pl") return faqs;
  const translations = lang === "en" ? en : de;
  return faqs.map(item => {
    const [question, answer, label] = translations[item.id];
    const example = "example" in item && label ? { ...item.example, label } : undefined;
    return { id: item.id, question, answer, example };
  });
}
