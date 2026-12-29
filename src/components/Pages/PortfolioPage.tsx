import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import { ProjectCover, ProjectFigures } from "./Project/ProjectCover";
import styles from "@/components/Pages/Project/project.module.css";
import ContactLink from "@/components/shared/ContactLink";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import { experiments, labCopy, labIds } from "@/lib/data/labs";
import { getProjects } from "@/lib/data/projects/projectsData";
import { localize, textFor, type Locale } from "@/lib/i18n";

export default function PortfolioPage({ lang }: { lang: Locale }) {
  const projects = getProjects(lang);
  const trials = experiments(lang);
  const labs = labCopy(lang);
  const t = textFor.bind(null, lang);
  const factoryLinks = [
    { href: "/labs#pilot", label: labs.pilot },
    { href: "/#match-recap", label: textFor(lang, "Jak wykryć pomyłkę w relacji", "Spot an error in a game report", "Fehler im Spielbericht erkennen") },
    { href: "/how-we-build", label: textFor(lang, "Od pomysłu do wdrożenia", "From idea to launch", "Von der Idee bis zum Einsatz") },
    { href: "/mvp-prototypy", label: textFor(lang, "Tworzenie MVP i prototypów", "Building MVPs and prototypes", "MVPs und Prototypen entwickeln") },
    { href: "/poradniki/proof-of-concept-a-mvp", label: textFor(lang, "Czym różni się proof of concept od MVP?", "How does a proof of concept differ from an MVP?", "Was unterscheidet einen Proof of Concept von einem MVP?") },
  ];
  return (
    <main id="main">
      <header className={`site-hero isolate ${styles.hero}`} data-kind="portfolio">
        <Header ambient />
        <div className={`site-frame ${styles.intro} ${styles.portfolioIntro}`}>
          <Breadcrumbs lang={lang} current={textFor(lang, "Realizacje", "Projects", "Projekte")} className={styles.back} />
          <h1>
            {textFor(lang, "Nasze realizacje", "Projects we’ve built", "Unsere Projekte")}
          </h1>
          <div>
            <p className={styles.description}>
              {textFor(lang,
                "Zobacz, jak organizatorzy turnieju zapisują wyniki, a rodzice w Gliwicach wybierają zajęcia. Możesz też wypróbować nasz edytor wpisów.",
                "See how tournament staff record scores and how families in Gliwice find a class. You can also try our in-house publishing tool.",
                "So erfassen Helfer Spielergebnisse und so finden Familien in Gliwice passende Kurse. Sie können auch unseren eigenen Beitragseditor ausprobieren."
              )}
            </p>
            <div className={styles.links}>
              {projects.map(project => <a key={project.id} href={`#${project.id}`}>{project.title} ↓</a>)}
              <Link href={localize(lang, "/labs")} prefetch={false}>notByte Labs · {t("symulacje", "simulations", "Simulationen")} ↗</Link>
            </div>
          </div>
        </div>
      </header>

      {projects.map((project) => (
        <section
          key={project.id}
          id={project.id}
          aria-labelledby={`name-${project.id}`}
          className={`site-frame ${styles.portfolioItem}`}
        >
          <Link className={styles.intro} href={localize(lang, `/projects/${project.id}`)} prefetch={false}>
            <div className={styles.coverLink}><ProjectCover project={project} lang={lang} /></div>
            <div>
              <p className={styles.label}>{project.kind} · {project.status}</p>
              <h2 id={`name-${project.id}`} className={`${styles.heading} my-4`}>{project.title}</h2>
              <p className={styles.description}>{project.id === "tournament"
                ? t("Dwa mecze mogą skończyć się jednocześnie. Obsługa wpisuje wyniki przy boisku, a organizatorzy widzą je w jednej historii.", "Two games can finish at the same time. Staff enter the scores courtside and organisers find both results in a single log.", "Zwei Spiele können gleichzeitig enden. Die Helfer tragen die Ergebnisse am Spielfeld ein und die Veranstalter sehen beide in einer Liste.")
                : project.id === "eureka"
                ? t("Korepetycje czy kurs przed egzaminem? Zobacz, jak rodzic wybiera zajęcia i kontaktuje się ze szkołą z telefonu.", "Tutoring or exam prep? See how parents choose a class and reach the school from a phone.", "Nachhilfe oder Prüfungskurs? So wählen Eltern am Smartphone einen Kurs und erreichen die Schule.")
                : t("Godzina wydarzenia się zmieniła? Popraw ją raz i sprawdź oba wpisy obok siebie przed publikacją.", "Start time changed? Edit it once and check how the update looks on Facebook and LinkedIn side by side.", "Die Veranstaltung beginnt später? Ändern Sie die Uhrzeit einmal und prüfen Sie die Vorschau für Facebook und LinkedIn.")}</p>
              <ProjectFigures project={project} lang={lang} />
              <span className={styles.projectLink}>
                {project.linkLabel} <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </section>
      ))}

      <section className={`site-frame ${styles.examples}`} aria-labelledby="examples-title" data-nosnippet>
        <div>
          <p className={styles.label}>notByte Labs</p>
          <h2 id="examples-title" className={`${styles.heading} mt-4`}>{labs.heading}</h2>
        </div>
        <p className={styles.description}>{labs.disclaimer}</p>
        {labIds.map(id => (
          <Link key={id} href={localize(lang, "/labs#" + id)} prefetch={false}>
            <h3>{trials[id].name} <ArrowUpRight size={18} aria-hidden /></h3>
            <p><ExampleLabel />{trials[id].project}</p>
          </Link>
        ))}
      </section>

      <section className="site-glow" aria-labelledby="factory-title">
        <div className={`site-frame ${styles.handoff}`}>
          <div>
            <h2 id="factory-title" className={styles.heading}>
              {textFor(lang, "Co Twój zespół sprawdza ręcznie?", "What does your team check by hand?", "Was prüft Ihr Team noch von Hand?")}
            </h2>
            <p className={`${styles.description} mt-5`}>
              {textFor(lang,
                "Pokaż nam wiadomość od klienta i to, co robisz z nią dalej. Wspólnie sprawdzimy, czy pomoże lepsza strona, połączenie narzędzi czy mała zmiana w obecnej aplikacji.",
                "Show us what happens when an enquiry comes in. We’ll look at where customers get stuck and whether a clearer page, a link between tools or a small change to your app would help.",
                "Zeigen Sie uns, wie eine Anfrage bei Ihnen bearbeitet wird. Wir schauen gemeinsam, ob eine klarere Website, eine Schnittstelle oder eine kleine Anpassung Ihrer Anwendung hilft."
              )}
            </p>
            <ContactLink className="mt-6 h-11 px-5 text-sm" />
          </div>
          <nav aria-label={textFor(lang, "Więcej o prototypach", "More about prototypes", "Mehr über Prototypen")} className={styles.links}>
            {factoryLinks.map(({ href, label }) => (
              <Link key={href} href={localize(lang, href)}>{label} <ArrowUpRight size={16} aria-hidden="true" /></Link>
            ))}
          </nav>
        </div>
      </section>
    </main>
  );
}
