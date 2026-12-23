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
  title: "Automatyzacja dla firm – software house na Śląsku",
  description: "notByte z Zabrza łączy systemy, automatyzuje pracę zespołów i tworzy aplikacje. Zobacz przykłady procesów i wybierz, co chcesz usprawnić w firmie.",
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
  pl: { homepage, processPage, portfolioPage, guidesPage, servicesPage: {
    path: "/uslugi",
    title: "Usługi IT dla firm – automatyzacja, AI i aplikacje",
    description: "Porównaj zakres i ceny automatyzacji procesów, agentów AI, integracji, aplikacji, MVP i stron internetowych. Sprawdź przykłady oraz koszt pierwszego wdrożenia.",
  } },
  en: {
    servicesPage: {
      path: "/uslugi",
      title: "Automation, AI and software development services",
      description: "Compare workflow automation, AI agents, integrations, custom apps, MVPs and websites. Explore examples and indicative prices in PLN for teams in Poland and the EU.",
    },
    homepage: {
      path: homepage.path,
      title: "Automation and software development in Poland",
      description: "Work with notByte in Zabrze, Poland. Explore automation, AI pilots and custom software for EU teams, see a delivered project and discuss your workflow.",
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
    servicesPage: {
      path: "/uslugi",
      title: "IT-Leistungen für Firmen – Automatisierung, KI und Apps",
      description: "Vergleichen Sie Beispiele, Umfang und Richtpreise für Prozessautomatisierung, KI-Agenten, Schnittstellen, individuelle Software, MVPs und Websites.",
    },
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

export function getIntro(lang: Locale) {
  return {
    pl: {
      heading: "Automatyzujemy codzienną pracę zespołów w całej Polsce",
      lead: "Łączymy pocztę, CRM i księgowość, żeby zamówienia trafiały do systemu bez przepisywania. W Zabrzu tworzymy też aplikacje i strony dla firm.",
    },
    en: {
      heading: "A software team in Poland for everyday automation",
      lead: "Stop copying orders between your inbox, CRM and accounting tools. We automate the handoffs and build apps and websites for businesses across the EU.",
    },
    de: {
      heading: "Wir entwickeln Software und automatisieren Prozesse",
      lead: "Wir automatisieren wiederkehrende Aufgaben in den Tools, die Ihr Team bereits nutzt, entwickeln Apps und gestalten Websites.",
    },
  }[lang];
}
