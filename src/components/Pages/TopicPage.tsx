import { ResearchNote } from "./ResearchNote";
import { DemoNotes } from "./DemoNotes";
import { ExampleLabel, ExampleText } from "@/components/shared/ExampleLabel";
import { Workbook } from "./Workbook";
import { Byline } from "./Byline";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import Header from "@/components/Header";
import ContactLink from "@/components/shared/ContactLink";
import type { Topic } from "@/lib/data/topics";
import { localize } from "@/lib/i18n";
import { isSolution } from "@/lib/data/servicePricing";
import { Impact, PriceLink, Scope } from "./Services/OfferSections";
import { BriefBuilder } from "./Services/BriefBuilder";
import RelatedContent from "./RelatedContent";
import AutomationCalculator from "./AutomationCalculator";
import CostComparison from "./Services/CostComparison";
import Scenario from "./Services/Scenario";
import styles from "./Services/service.module.css";

export default function TopicPage({ page }: { page: Topic }) {
  const { lang, kind } = page;
  const article = page.path.startsWith("/poradniki/");
  const pl = lang === "pl";
  const estimate = article ? localize(lang, kind === "agentCost" ? "/agenci-ai#wycena" : "/mvp-prototypy#wycena") : undefined;
  const action = <ContactLink className="min-h-12 px-4 text-sm" href={estimate} label={page.cta} />;
  return (
    <main id="main" className={styles.page}>
      <header className="site-hero isolate" data-kind={kind}>
        <Header ambient />
        <div className={`site-frame ${styles.hero}`}>
          <div className={styles.intro}>
            <Breadcrumbs lang={lang} parent={article ? "guides" : isSolution(page.path) ? "services" : undefined} current={page.topic} className={styles.trail} />
            <h1>{page.heading}</h1>
            {article && <Byline lang={lang} path={page.path} />}
            <p className={styles.lead}>{page.lead}</p>
            <div className={styles.actions}>
              {action}
              {isSolution(page.path) && <PriceLink lang={lang} path={page.path} />}
              {kind === "roi" && <Workbook lang={lang} />}
            </div>
          </div>
          <div className={styles.column}>
            {isSolution(page.path) && <p className="mb-2 text-[13px] text-[color:var(--muted)]"><ExampleLabel />{pl ? "Dane fikcyjne" : "Fictional data"}</p>}
            <section id="demo" className={styles.preview} aria-label={pl ? "Interaktywny przykład" : "Interactive example"}>
              {kind === "roi" ? <AutomationCalculator lang={lang} />
                : kind === "agentCost" || kind === "mvpCost" ? <CostComparison agent={kind === "agentCost"} />
                : <Scenario kind={kind} lang={lang} />}
            </section>
            <DemoNotes path={page.path} lang={lang} />
          </div>
        </div>
      </header>
      {isSolution(page.path) && <Impact lang={lang} path={page.path} />}
      <div className={`site-frame ${styles.scope}`}>
        <div className={`${styles.outcomes} ${styles.steps}`}>
          {page.sections.map(([title, subtitle, copy]) => (
            <section key={title}>
              <h2>{title}</h2>
              <h3>{subtitle}</h3>
              <p><ExampleText text={copy} /></p>
            </section>
          ))}
        </div>
      </div>
      {(article || kind === "mail") && <ResearchNote path={page.path} lang={lang} />}
      {isSolution(page.path) ? (
        <section id="wycena" className={`site-frame ${styles.estimate}`}>
          <div className={styles.quote}><Scope lang={lang} path={page.path} /></div>
          <div className={styles.question}>
            <h2>{page.question}</h2>
            <p>{pl
              ? "Wystarczy przybliżona skala i nazwy narzędzi. Odpowiemy z propozycją zakresu, kosztów i sposobu sprawdzenia wyniku."
              : "Start with a rough volume and the tools you use. We’ll suggest a scope, an estimate and a way to check the result."}</p>
            <div className={styles.actions}>{action}</div>
            <BriefBuilder lang={lang} name={page.heading} path={page.path} />
          </div>
        </section>
      ) : (
        <section className="site-glow">
          <div className={`site-frame ${styles.estimate}`}>
            <h2>{page.question}</h2>
            <div className="self-center">{action}</div>
          </div>
        </section>
      )}
      <RelatedContent lang={lang} path={page.path} />
    </main>
  );
}
