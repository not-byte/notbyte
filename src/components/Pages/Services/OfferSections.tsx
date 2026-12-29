import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, Clock3, Layers2, Plus } from "lucide-react";
import { localize, regionalLocale, textFor, type Locale } from "@/lib/i18n";
import { sampleChange } from "@/lib/data/offerExamples";
import { money, offerScope, priceTerms, projectOptions, solutionList, startingPrice, type OfferKey } from "@/lib/data/servicePricing";
import ImpactEstimate from "./ImpactEstimate";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import styles from "./offer.module.css";

type Props = { path: OfferKey; lang: Locale };

export function PriceLink({ lang, path }: Props) {
  return (
    <a className={styles.priceLink} href="#wycena">
      <span>{path === "/mvp-prototypy" && textFor(lang, "Prototyp ", "Prototype ", "Prototyp ")}
        {startingPrice(lang, path)} {textFor(lang, "netto", "excl. VAT", "netto")}</span>
      <ArrowDown size={15} aria-hidden />
    </a>
  );
}

export function Scope({ lang, path }: Props) {
  const t = textFor.bind(null, lang);
  const scope = offerScope(lang, path);
  return (
    <div className={styles.scope}>
      <h2>{path === "/mvp-prototypy" && t("Prototyp ", "Prototype ", "Prototyp ")}{startingPrice(lang, path)}</h2>
      <p>{priceTerms(lang)}</p>
      <div className={styles.chips}>
        <span><Clock3 size={15} aria-hidden />{t("Około", "About", "Ca.")} {scope.weeks} {t("tyg.", "weeks", "Wochen")}</span>
      </div>
      <h3><Check size={18} aria-hidden />{t("W cenie pierwszego etapu", "Included in the first stage", "In der ersten Phase enthalten")}</h3>
      <p>{scope.scope}</p>
      <h3><Plus size={18} aria-hidden />{t("Osobno wyceniamy", "Priced separately", "Separat kalkuliert")}</h3>
      <p>{scope.extra}</p>
      <h3><Layers2 size={17} aria-hidden />{t("Przykładowe narzędzia i formaty", "Example tools and formats", "Beispiele für Tools und Formate")}</h3>
      <ul className={styles.chips}>{scope.connections.map(tool => <li key={tool}>{tool}</li>)}</ul>
    </div>
  );
}

export function Impact({ lang, path }: Props) {
  const t = textFor.bind(null, lang);
  if (path === "/mvp-prototypy" || path === "/tworzenie-stron") {
    const mvp = path === "/mvp-prototypy";
    const choices = projectOptions(lang, path);
    return (
      <section id="variants" className={`site-frame ${styles.options}`}>
        <h2>{mvp ? t("Którą decyzję chcesz podjąć?", "What do you need to find out?", "Was möchten Sie herausfinden?") : t("Ile kosztuje strona dla firmy?", "What does a business website cost?", "Was kostet eine Firmenwebsite?")}</h2>
        <p>{priceTerms(lang)}. {t("Wybierz jeden wariant. Kwoty się nie sumują.", "Choose one option. Each amount stands on its own.", "Die Varianten sind Alternativen. Die Beträge werden nicht addiert.")}</p>
        <div>{choices.map(([name, amount, description]) => <div key={name}>
          <h3>{name}</h3><b>{money(lang, amount)}</b><p>{description}</p>
        </div>)}</div>
      </section>
    );
  }
  const { before, after, ...sample } = sampleChange(lang, path);
  return (
    <section className={`site-frame ${styles.impact}`} id="impact">
      <div>
        <h2>{t("Ile czasu może odzyskać Twój zespół?", "How much time could you get back?", "Wie viel Zeit könnte Ihr Team gewinnen?")}</h2>
        <dl className={styles.change}>
          <div data-nosnippet><dt>{t("Dzisiaj", "Today", "Heute")}</dt><dd><ExampleLabel />{before}</dd></div>
          <div data-nosnippet><dt>{t("Po wdrożeniu", "After setup", "Nach der Einführung")}</dt><dd><ExampleLabel />{after}</dd></div>
        </dl>
      </div>
      <ImpactEstimate lang={lang} path={path} {...sample} />
    </section>
  );
}

export function WorkflowLinks({ lang, path }: Props) {
  const links = solutionList(lang).filter(item => item.parent === path);
  if (!links.length) return null;
  return (
    <div className={styles.workflows}>
      <span>{textFor(lang, "Sprawdź na przykładzie", "Try a real task", "Am Beispiel testen")}</span>
      {links.map(({ name, path: slug, locale }) => <Link key={slug} href={localize(locale, slug)} hrefLang={locale} prefetch={false}>
        {name}{locale !== lang && " (EN)"} <ArrowUpRight size={16} aria-hidden />
      </Link>)}
    </div>
  );
}

export function AiAdoption({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  return (
    <section className={`site-frame ${styles.research}`}>
      <div>
        <h2>{t("Co trzecia firma w UE korzysta z AI", "One in three EU businesses uses AI", "Jedes dritte Unternehmen in der EU nutzt KI")}</h2>
        <p>{t("W 2026 r. najczęściej używano AI do analizy tekstu. W skrzynce sprzedaży możesz zacząć od wykrywania braków w zapytaniach.", "Text analysis was the most common use in 2026. A practical first step is to flag missing details in incoming sales emails.", "Textanalyse war 2026 die häufigste Anwendung. Ein möglicher Einstieg ist der Hinweis auf fehlende Angaben in Angebotsanfragen.")}</p>
        <a className={styles.more} href="https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2">Eurostat · {t("firmy w UE, min. 10 pracowników", "EU businesses with 10+ employees", "EU-Unternehmen ab 10 Beschäftigten")} <ArrowUpRight size={16} aria-hidden /></a>
      </div>
      <dl className={styles.bars}>
        {[13.5, 20, 32.5].map((share, i) => <div key={share}>
          <dt>{2024 + i}</dt>
          <dd><i aria-hidden style={{ width: share / 32.5 * 100 + "%" }} />{share.toLocaleString(regionalLocale[lang])}%</dd>
        </div>)}
      </dl>
    </section>
  );
}
