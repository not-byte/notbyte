import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import Header from "@/components/Header";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import ContactLink from "@/components/shared/ContactLink";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { experiments, internalWork, labCopy, labEstimate, labIds, labModels, siteCheck, type LabId } from "@/lib/data/labs";
import { publicPages } from "@/lib/publicPages";
import { company } from "@/lib/data/site";
import { LabPicker } from "./LabPicker";
import { LabTrial } from "./LabTrial";
import styles from "./labs.module.css";

type Props = { lang: Locale };

function Model({ lang, id, volume }: Props & { id: LabId; volume: string }) {
  const model = labEstimate(lang, id, volume);
  const t = textFor.bind(null, lang);
  return (
    <div className={styles.model} data-nosnippet>
      <div className={styles.heading}>
        <h3><ExampleLabel />{model.title}</h3>
        <span>{model.setup}</span>
      </div>
      <dl className={styles.metrics}>
        {model.metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className={styles.actions}>
        <details>
          <summary>{t("Założenia i koszty", "Assumptions and costs", "Annahmen und Kosten")} <Plus size={16} aria-hidden /></summary>
          <p><ExampleLabel />{model.assumptions}</p>
          <p><ExampleLabel />{model.note}</p>
        </details>
        <Link prefetch={false} href={model.url}>
          {t("Przelicz na swoich danych", "Use your own figures", "Mit eigenen Werten rechnen")} <ArrowUpRight size={17} aria-hidden />
        </Link>
      </div>
    </div>
  );
}

function Inside({ lang }: Props) {
  const copy = labCopy(lang);
  const check = siteCheck(lang, publicPages.length);
  return (
    <section id="inside" className={`site-frame ${styles.split}`} aria-labelledby="inside-title">
      <div>
        <p className={styles.kicker}>notByte Labs</p>
        <h2 id="inside-title">{copy.own}</h2>
        <h3 className={styles.live}>{check.title}</h3>
        <p className={styles.body}>{check.detail}</p>
        <a href="/sitemap.xml" className={styles.link}>{check.link} <ArrowUpRight size={17} aria-hidden /></a>
      </div>
      <div className={styles.log} data-nosnippet>
        <p>{copy.ownLead}</p>
        {internalWork(lang).map(({ title, detail, before, after, unit }, i) => (
          <details key={title} open={i === 0}>
            <summary>
              <span><ExampleLabel />{title}</span>
              <span>{before} → {after} min</span>
              <Plus aria-hidden size={18} />
            </summary>
            <p><ExampleLabel />{detail}</p>
            <p className={styles.delta}>{before} − {after} = {before - after} min {unit}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Pilot({ lang }: Props) {
  const copy = labCopy(lang);
  return (
    <section id="pilot" className={`site-glow ${styles.pilot}`} aria-labelledby="pilot-title">
      <div className={`site-frame ${styles.split}`}>
        <div>
          <h2 id="pilot-title">{copy.pilot}</h2>
          <p className={styles.body}>{copy.pilotLead}</p>
        </div>
        <div>
          <div className={styles.terms} data-nosnippet><ExampleLabel />{copy.pilotTerms}</div>
          <p className={styles.body}>{copy.pilotNote}</p>
          <ContactLink className="mt-5 px-5 text-sm" label={copy.pilotCta} />
          <noscript><a className={styles.link} href={"mailto:" + company.email}>{company.email}</a></noscript>
        </div>
      </div>
    </section>
  );
}

export default function LabsPage({ lang }: Props) {
  const copy = labCopy(lang);
  const items = experiments(lang);
  const t = textFor.bind(null, lang);
  return (
    <main id="main" className={styles.labs}>
      <header className={`site-hero isolate ${styles.hero}`} data-kind="labs">
        <Header ambient />
        <div className={`site-frame ${styles.intro}`}>
          <Breadcrumbs lang={lang} current="notByte Labs" />
          <h1>{copy.heading}</h1>
          <div>
            <p>{copy.lead}</p>
            <div className={styles.quick}>
              <a href="#inside">{t("Wewnątrz notByte", "Inside notByte", "Bei notByte")} <ArrowDown size={15} aria-hidden /></a>
              <a href="#pilot">{copy.pilot} <ArrowDown size={15} aria-hidden /></a>
            </div>
          </div>
        </div>
      </header>
      <section id="experiments" className="site-frame" aria-label="notByte Labs">
        <LabPicker names={labIds.map(id => items[id].name)}
          label={t("Wybierz automatyzację", "Choose a workflow", "Ablauf auswählen")}>
          {labIds.map(id => {
            const item = items[id];
            return (
              <article key={id} className={styles.experiment} aria-labelledby={id + "-title"}>
                <noscript><p className={styles.kicker}>{item.name}</p></noscript>
                <h2 id={id + "-title"}>{item.title}</h2>
                <div data-nosnippet className={styles.scenario}><ExampleLabel />{item.scenario}</div>
                <noscript><p>{t("Włącz JavaScript, aby zmieniać dane.", "Enable JavaScript to edit the data.", "Zum Bearbeiten JavaScript aktivieren.")}</p></noscript>
                <LabTrial id={id} lang={lang} source={item.source} route={item.route} />
                <div className={styles.actions}>
                  <details>
                    <summary>{t("Opis projektu i reguły", "Project and rules", "Projekt und Regeln")} <Plus size={16} aria-hidden /></summary>
                    <div data-nosnippet>
                      <p><ExampleLabel />{item.project}</p>
                      <p><ExampleLabel />{item.rule}</p>
                    </div>
                  </details>
                  <Link prefetch={false} href={localize(lang, labModels[id])}>
                    {t("Zakres i cena wdrożenia", "Scope and pricing", "Leistungsumfang und Preis")} <ArrowUpRight size={17} aria-hidden />
                  </Link>
                </div>
                <Model lang={lang} id={id} volume={item.volume} />
              </article>
            );
          })}
        </LabPicker>
        <p className={styles.disclaimer}>{copy.disclaimer}</p>
      </section>
      <Inside lang={lang} />
      <Pilot lang={lang} />
    </main>
  );
}
