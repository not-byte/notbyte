import { DemoNotes } from "./DemoNotes";
import { Workbook } from "./Workbook";
import { Byline } from "./Byline";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import Header from "@/components/Header";
import ContactLink from "@/components/shared/ContactLink";
import type { Topic } from "@/lib/data/topics";
import { localize } from "@/lib/i18n";
import content from "@/app/content.module.css";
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
            <Breadcrumbs lang={lang} parent={article ? "guides" : undefined} current={page.topic} className={styles.trail} />
            <h1>{page.heading}</h1>
            {article && <Byline lang={lang} path={page.path} />}
            <p className={styles.lead}>{page.lead}</p>
            <div className={styles.actions}>{action}{kind === "roi" && <Workbook lang={lang} />}</div>
          </div>
          <div className={styles.column}>
            <section id="demo" className={styles.preview} aria-label={pl ? "Interaktywny przykład" : "Interactive example"}>
              {kind === "roi" ? <AutomationCalculator lang={lang} />
                : kind === "agentCost" || kind === "mvpCost" ? <CostComparison agent={kind === "agentCost"} />
                : <Scenario kind={kind} lang={lang} />}
            </section>
            <DemoNotes path={page.path} lang={lang} />
          </div>
        </div>
      </header>
      <div className={content.content}>
        {page.sections.map(([title, subtitle, copy]) => (
          <section key={title} className={`site-frame ${content.row}`}>
            <h2>{title}</h2>
            <div className={content.prose}>
              <h3 className="font-medium text-[var(--ink)]">{subtitle}</h3>
              <p>{copy}</p>
            </div>
          </section>
        ))}
        <section className="site-glow">
          <div className={`site-frame ${content.row}`}>
            <h2>{page.question}</h2>
            <div>{action}</div>
          </div>
        </section>
      </div>
      <RelatedContent lang={lang} path={page.path} />
    </main>
  );
}
