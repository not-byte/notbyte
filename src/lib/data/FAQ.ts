import type { Locale } from "../i18n";
import type { Faq } from "../model/FAQ";

const faqs = [
  {
    id: "faq-cost-and-delivery",
    question: "Jak sprawdzić, czy automatyzacja się opłaci?",
    answer: "Porównamy czas pracy nad tymi samymi sprawami przed próbą i po niej. Doliczymy kontrolę wyjątków, utrzymanie i opłaty. Sprawdzimy, czy odzyskany czas zmniejszy wydatki, czy pozwoli obsłużyć więcej klientów.",
    example: { href: "/labs#pilot", label: "Jak wygląda pilotaż?" },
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
    question: "Co, jeśli zabraknie danych albo system przestanie działać?",
    answer: "Ustalamy, które operacje trzeba zatrzymać i kto dostanie powiadomienie. Na próbie sprawdzamy ręczne przejęcie zadania i wznowienie pracy bez powielania wpisów.",
    example: { href: "/labs#reports", label: "Sprawdź sprzeczne dane w raporcie" },
  },
  {
    id: "faq-code-ownership",
    question: "Kto będzie miał dostęp do kodu i danych?",
    answer: "Na pierwszą rozmowę wystarczy fikcyjny przykład. Zanim podłączymy systemy, uzgodnimy dostęp do odczytu i zapisu, zakres danych wysyłanych do usług zewnętrznych oraz zasady przekazania kodu.",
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
    "How can we tell if automation will pay off?",
    "We time the same cases before and after the trial, including manual checks, then factor in support and fees. We separate savings that reduce your bills from time you can use to serve more customers.",
    "How a pilot works",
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
    "What happens if data is missing or a system goes offline?",
    "We agree on which steps must stop and who gets the alert. During the pilot we test taking over manually and restarting without creating duplicates.",
    "Try conflicting records in a sales report",
  ],
  "faq-code-ownership": [
    "Who will have access to our code and data?",
    "A fictional example is enough for our first call. Before connecting any tools, we agree on read and write permissions, what data external services can see and how we hand over the code.",
  ],
  "faq-support-after-launch": [
    "What happens after launch?",
    "We agree on who handles issues and how to report them. We can maintain the system or give your team instructions for running it and testing changes. We quote for ongoing support separately.",
  ],
};

const de: Questions = {
  "faq-cost-and-delivery": [
    "Wie prüfen wir, ob sich die Automatisierung lohnt?",
    "Wir messen dieselben Fälle vor und nach dem Test, einschließlich manueller Kontrollen. Wir berücksichtigen Betreuung und Gebühren und unterscheiden zwischen geringeren Ausgaben und Zeit für zusätzliche Kunden.",
    "Ablauf eines Pilotprojekts",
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
    "Was passiert, wenn Daten fehlen oder ein System ausfällt?",
    "Wir legen fest, welche Schritte stoppen und wer informiert wird. Im Pilotprojekt testen wir die manuelle Übernahme und den Neustart ohne doppelte Einträge.",
    "Widersprüchliche Daten im Bericht testen",
  ],
  "faq-code-ownership": [
    "Wer hat Zugang zum Quellcode und zu unseren Daten?",
    "Für das erste Gespräch reicht ein fiktives Beispiel. Vor der Anbindung klären wir Lese- und Schreibrechte, Daten für externe Dienste und die Übergabe des Codes.",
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
