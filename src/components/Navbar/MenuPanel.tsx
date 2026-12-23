import Link from "next/link";
import { ArrowUpRight, Layers, Box, Cable, PanelsTopLeft, Play, Users, type LucideIcon } from "lucide-react";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { navigation } from "./copy";
import dynamic from "next/dynamic";
import styles from "./menu.module.css";

const ProjectPreview = dynamic(() => import("./ProjectPreview").then(m => m.ProjectPreview));
const AgentPreview = dynamic(() => import("./ServicePreview").then(m => m.AgentPreview));
const WorkflowPreview = dynamic(() => import("./ServicePreview").then(m => m.WorkflowPreview));

export type Panel = "services" | "projects";

type Item = { href: string; label: string; description: string };
type Content = {
  overview: { href?: string; label: string };
  cards: (Item & { visual: React.ReactNode })[];
  links: (Item & { icon: LucideIcon })[];
};

function getContent(panel: Panel, lang: Locale): Content {
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  if (panel === "services") {
    return {
      overview: { href: "/#pricing", label: t("Ceny automatyzacji", "Automation pricing", "Preise für Automatisierung") },
      cards: [
        {
          href: "/agenci-ai",
          label: t("Agenci AI dla firm", "AI agents for business", "KI-Agenten für Firmen"),
          description: t("Analiza dokumentów i e-maili", "Process documents and emails", "Belege und E-Mails prüfen"),
          visual: <AgentPreview lang={lang} />,
        },
        {
          href: "/automatyzacja-procesow",
          label: t("Automatyzacja procesów", "Process automation", "Prozessautomatisierung"),
          description: t("Z e-maila prosto do CRM", "From your inbox straight to your CRM", "Vom Posteingang direkt ins CRM"),
          visual: <WorkflowPreview lang={lang} />,
        },
      ],
      links: [
        {
          href: "/tworzenie-stron",
          label: t("Strony internetowe", "Business websites", "Websites für Firmen"),
          description: t("Oferta, formularze i rezerwacje", "Services, forms and bookings", "Angebote und Buchungen"),
          icon: PanelsTopLeft,
        },
        {
          href: "/integracje-systemow",
          label: t("Integracje systemów", "System integrations", "Systemintegration"),
          description: t("Synchronizacja danych", "Keep data in sync across tools", "Daten synchronisieren"),
          icon: Cable,
        },
        {
          href: "/mvp-prototypy",
          label: t("MVP i prototypy", "MVPs and prototypes", "MVPs und Prototypen"),
          description: t("Pierwsza wersja do testów", "Test an idea with real users", "Ideen früh testen"),
          icon: Box,
        },
        {
          href: "/tworzenie-aplikacji",
          label: t("Aplikacje dedykowane", "Custom applications", "Individuelle Software"),
          description: t("Zlecenia i rezerwacje w jednym miejscu", "Orders and bookings in one place", "Aufträge und Buchungen zentral verwalten"),
          icon: Layers,
        },
      ],
    };
  }
  return {
    overview: { href: "/realizacje", label: t("Wszystkie realizacje", "All projects", "Alle Projekte") },
    cards: [
      {
        href: "/projects/tournament",
        label: "Tournament",
        description: t("Wyniki z dwóch boisk w Knurowie", "Scores from two courts in Knurów", "Ergebnisse von zwei Feldern in Knurów"),
        visual: <ProjectPreview project="tournament" lang={lang} />,
      },
      {
        href: "/projects/post_manager",
        label: "Post Manager",
        description: t("Jeden szkic na Facebooka i LinkedIn", "One draft for Facebook and LinkedIn", "Ein Entwurf für Facebook und LinkedIn"),
        visual: <ProjectPreview project="post_manager" lang={lang} />,
      },
    ],
    links: [
      {
        href: "/#automation",
        label: navigation[lang].demo,
        description: t("Automatyzacja codziennych zadań", "Automate everyday tasks", "Alltagsaufgaben automatisieren"),
        icon: Play,
      },
      {
        href: "/#team",
        label: t("Nasz zespół", "Our team", "Unser Team"),
        description: t("Kto odpowiada za kolejne etapy", "Meet the people behind the work", "Wer die Projekte umsetzt"),
        icon: Users,
      },
    ],
  };
}

export default function MenuPanel({ panel, lang, open, onSelect }: {
  panel: Panel;
  lang: Locale;
  open: boolean;
  onSelect: () => void;
}) {
  const { overview, cards, links } = getContent(panel, lang);
  const target = (href: string) => ({ href: localize(lang, href), onClick: onSelect, prefetch: false as const });

  return (
    <div id={`nav-${panel}`} hidden={!open} className={styles.panel}>
      <div className={styles.cards}>
        {cards.map(({ href, label, description, visual }) => (
          <Link key={href} {...target(href)} className={styles.card}>
            <span className={styles.title}>{label}</span>
            <span className={styles.description}>{description}</span>
            {open && <span aria-hidden="true" className={styles.visual}>{visual}</span>}
          </Link>
        ))}
      </div>
      <div className={styles.more}>
        {overview.href ? (
          <Link {...target(overview.href)} className={styles.overview}>
            {overview.label}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        ) : (
          <span className={styles.overview}>{overview.label}</span>
        )}
        {links.map(({ href, label, description, icon: Icon }) => (
          <Link key={href} {...target(href)} className={styles.item}>
            <span className={styles.icon}><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
            <span>
              <span className={styles.title}>{label}</span>
              <span className={styles.description}>{description}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
