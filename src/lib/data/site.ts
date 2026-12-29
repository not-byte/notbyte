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
  title: "Jak pracujemy z Twoim zespołem",
  description: "Zobacz, jak ustalamy wycenę, co sprawdzisz w pierwszej wersji i jak Twoje uwagi wpływają na wdrożenie. Poznaj też zasady opieki po starcie.",
};

export const portfolioPage = {
  path: "/realizacje",
  title: "Realizacje – aplikacje i strony internetowe",
  description: "Zobacz stronę Eureki w Gliwicach, aplikację na turniej Knury Knurów i rozwijany przez notByte edytor wpisów na Facebooka i LinkedIn.",
};

export const guidesPage = {
  path: "/poradniki",
  title: "Poradniki o aplikacjach, automatyzacji i stronach WWW",
  description: "Jak ocenić koszt strony firmowej, wybrać proces do automatyzacji i zdecydować, czy zacząć od prototypu? Praktyczne poradniki zespołu notByte.",
};

const pages = {
  pl: { homepage, processPage, portfolioPage, guidesPage, labsPage: {
    path: "/labs",
    title: "Labs – interaktywne przykłady automatyzacji",
    description: "Przetestuj obsługę maili, faktur, raportów i zapytań w przeglądarce. Zmień fikcyjne dane, sprawdź reakcję na błędy i oszacuj koszty pilotażu.",
  }, servicesPage: {
    path: "/uslugi",
    title: "Usługi IT dla firm – automatyzacja, AI i aplikacje",
    description: "Porównaj zakres i ceny automatyzacji procesów, agentów AI, integracji, aplikacji, MVP i stron internetowych. Sprawdź przykłady oraz koszt pierwszego wdrożenia.",
  } },
  en: {
    labsPage: {
      path: "/labs",
      title: "Labs – interactive business automation demos",
      description: "Try email, invoice, sales report and lead routing demos in your browser. Edit fictional data, test exceptions and explore the costs of a pilot.",
    },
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
      title: "How we work with your team",
      description: "See what to bring to our first call, when you get a quote, how to try the first version and what happens if you want changes before or after launch.",
    },
    portfolioPage: {
      path: portfolioPage.path,
      title: "Websites and software projects",
      description: "Explore the Eureka tutoring website, try the scoring app built for Knury Knurów and preview our in-house publishing tool for Facebook and LinkedIn.",
    },
    guidesPage: {
      path: guidesPage.path,
      title: "Guides to applications, automation and websites",
      description: "Compare website quotes, choose a task to automate and decide when to build a prototype. Practical guides from the notByte team.",
    },
  },
  de: {
    labsPage: {
      path: "/labs",
      title: "Labs – Automatisierung im Browser testen",
      description: "Testen Sie E-Mails, Rechnungen, Umsatzberichte und Anfragen im Browser. Ändern Sie fiktive Daten, prüfen Sie Ausnahmen und kalkulieren Sie den Pilotbetrieb.",
    },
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
      title: "So arbeiten wir mit Ihrem Team",
      description: "Vom ersten Gespräch über das Angebot bis zum Praxistest. Erfahren Sie, wann Sie Änderungen anstoßen können und wie wir Sie nach dem Start betreuen.",
    },
    portfolioPage: {
      path: portfolioPage.path,
      title: "Websites und Softwareprojekte",
      description: "Lernen Sie die Website der Nachhilfeschule Eureka, die Turnier-App für Knury Knurów und unseren Beitragseditor für Facebook und LinkedIn kennen.",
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
      lead: "Połączymy pocztę z CRM, żeby zamówienia trafiały do systemu bez przepisywania. Twój zespół zdecyduje, które sprawy wymagają kontroli.",
    },
    en: {
      heading: "A software team in Poland for everyday automation",
      lead: "We connect your inbox to your CRM so orders arrive without retyping. Your team decides what needs a human check.",
    },
    de: {
      heading: "Wir entwickeln Software und automatisieren Prozesse",
      lead: "Wir verbinden Ihr Postfach mit dem CRM, damit Bestellungen direkt im System landen. Ihr Team entscheidet, wann eine Prüfung nötig ist.",
    },
  }[lang];
}
