import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import HarnessDemo from "@/components/Content/HarnessDemo";
import { Banner } from "@/components/Pages/Project/components/Banner";
import styles from "@/components/Pages/Project/project.module.css";
import ContactLink from "@/components/shared/ContactLink";
import { getProjects } from "@/lib/data/projects/projectsData";
import { localize, textFor, type Locale } from "@/lib/i18n";

export default function PortfolioPage({ lang }: { lang: Locale }) {
  const projects = getProjects(lang);
  const factoryLinks = [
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
          <h1>
            {textFor(lang, "Nasze aplikacje", "Software we’ve built", "Unsere Softwareprojekte")}
            <span aria-hidden="true" className="text-coral">_</span>
          </h1>
          <div>
            <p className={styles.description}>
              {textFor(lang,
                "Zapisz wynik meczu w aplikacji Tournament, a potem przygotuj wpis na Facebooka i LinkedIn w edytorze Post Manager. Oba przykłady korzystają z danych testowych.",
                "Record a game score in Tournament, then draft a post for Facebook and LinkedIn in Post Manager. Both demos use sample data.",
                "Erfassen Sie ein Spielergebnis in Tournament und entwerfen Sie anschließend mit Post Manager einen Beitrag für Facebook und LinkedIn. Beide Demos verwenden Beispieldaten."
              )}
            </p>
            <div className={styles.links}>
              <a href="#demo">
                {textFor(lang, "Wypróbuj demo Software Factory", "Try the Software Factory demo", "Demo der Software Factory testen")}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {projects.map((project) => (
        <section
          key={project.id}
          id={project.id}
          aria-labelledby={`name-${project.id}`}
          className={`site-frame ${styles.intro} ${styles.portfolioItem}`}
        >
          <div>
            <p className={styles.label}>{project.kind} · {project.status}</p>
            <h2 id={`name-${project.id}`} className={`${styles.heading} my-4`}>{project.title}</h2>
            <p className={styles.description}>{project.demoHint}</p>
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--muted)]">{project.technologies}</p>
            <div className={styles.links}>
              <Link prefetch={false} href={localize(lang, `/projects/${project.id}`)}>
                {project.linkLabel} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Banner id={project.id} />
        </section>
      ))}

      <HarnessDemo />

      <section className="site-glow" aria-labelledby="factory-title">
        <div className={`site-frame ${styles.handoff}`}>
          <div>
            <h2 id="factory-title" className={styles.heading}>
              {textFor(lang, "Co Twój zespół sprawdza ręcznie?", "What does your team check by hand?", "Was prüft Ihr Team noch von Hand?")}
            </h2>
            <p className={`${styles.description} mt-5`}>
              {textFor(lang,
                "W Software Factory tworzymy własne prototypy i testujemy je na przykładowych danych. Podobnie jak wynik meczu możemy sprawdzić kwotę na fakturze lub numer zamówienia w e-mailu do klienta.",
                "In our Software Factory, we build prototypes and test them on sample data. The same approach we used to check a game score can verify an invoice total or an order number in an email to a customer.",
                "In unserer Software Factory entwickeln wir eigene Prototypen und testen sie mit Beispieldaten. So wie ein Spielergebnis können wir auch einen Rechnungsbetrag oder eine Bestellnummer in einer Kundenmail prüfen."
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
