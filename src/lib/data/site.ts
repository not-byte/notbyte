import type { Locale } from "../i18n";

export const origin = "https://notbyte.com";

export const company = {
  name: "notByte",
  email: "info@notbyte.com",
  phone: "+48 797 477 825",
  address: {
    streetAddress: "Roberta Miki 2",
    postalCode: "41-811",
    addressLocality: "Zabrze",
    addressCountry: "PL",
  },
  socials: {
    Instagram: "https://www.instagram.com/not_byte/",
    Facebook: "https://www.facebook.com/profile.php?id=61556349384920",
    LinkedIn: "https://www.linkedin.com/company/notbyte/",
    YouTube: "https://www.youtube.com/channel/UCNLeJesJFyJ4efbRfTWhwaw",
  },
};

export const homepage = {
  path: "/",
  title: "Oprogramowanie na zamówienie i automatyzacja",
  description: "Projektujemy dedykowane aplikacje, strony internetowe i automatyzacje procesów biznesowych. Poznaj rozwiązania notByte i omów swój projekt.",
};

export const processPage = {
  path: "/how-we-build",
  title: "Jak tworzymy oprogramowanie krok po kroku",
  description: "Przejdź przez siedem etapów pracy z notByte na przykładzie sprawdzania wyników meczu. Zobacz, jak ustalamy zasady, wykrywamy błędy i testujemy rozwiązanie.",
};

export const portfolioPage = {
  path: "/realizacje",
  title: "Realizacje oprogramowania i prototypy",
  description: "Wypróbuj aplikację dla organizatorów turnieju Knury Knurów i edytor Post Manager. Zapisz wynik meczu i przygotuj wpis na Facebooka i LinkedIn.",
};

export const guidesPage = {
  path: "/poradniki",
  title: "Poradniki o aplikacjach, automatyzacji i stronach WWW",
  description: "Jak ocenić koszt strony firmowej, wybrać proces do automatyzacji i zdecydować, czy zacząć od prototypu? Praktyczne poradniki zespołu notByte.",
};

const pages = {
  pl: { homepage, processPage, portfolioPage, guidesPage },
  en: {
    homepage: {
      path: homepage.path,
      title: "Custom software and business process automation",
      description: "We build custom applications and websites and automate everyday work across your tools. Explore notByte projects and tell us what you need.",
    },
    processPage: {
      path: processPage.path,
      title: "How we build software, step by step",
      description: "Follow a match score checker through seven stages. See how the notByte team defines the rules, catches mistakes and tests the result.",
    },
    portfolioPage: {
      path: portfolioPage.path,
      title: "Software projects and prototypes",
      description: "Explore the app we built for the Knury Knurów basketball tournament. Try interactive demos and see which notByte projects are live or in development.",
    },
    guidesPage: {
      path: guidesPage.path,
      title: "Guides to applications, automation and websites",
      description: "Compare website quotes, choose a task to automate and decide when to build a prototype. Practical guides from the notByte team.",
    },
  },
  de: {
    homepage: {
      path: homepage.path,
      title: "Individuelle Software und Prozessautomatisierung",
      description: "Wir entwickeln Anwendungen und Websites für Unternehmen und automatisieren Geschäftsprozesse. Entdecken Sie Projekte von notByte und besprechen Sie Ihre Idee mit uns.",
    },
    processPage: {
      path: processPage.path,
      title: "So entwickeln wir Software Schritt für Schritt",
      description: "Verfolgen Sie in sieben Schritten, wie wir eine Funktion zur Prüfung von Spielergebnissen entwickeln, Fehler erkennen und die Lösung testen.",
    },
    portfolioPage: {
      path: portfolioPage.path,
      title: "Softwareprojekte und Prototypen",
      description: "Lernen Sie die App für das Basketballturnier Knury Knurów kennen. Testen Sie interaktive Beispiele und sehen Sie, welche Projekte bereits im Einsatz sind.",
    },
    guidesPage: {
      path: guidesPage.path,
      title: "Ratgeber zu Software, Automatisierung und Websites",
      description: "Wie vergleichen Sie Angebote für eine Website? Welche Abläufe lassen sich automatisieren? Wann lohnt sich ein Prototyp? Praxistipps vom notByte-Team.",
    },
  },
};

export function getSite(lang: Locale) {
  return pages[lang];
}
