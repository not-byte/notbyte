import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ExampleText } from "@/components/shared/ExampleLabel";
import { Byline } from "@/components/Pages/Byline";
import { Workbook } from "@/components/Pages/Workbook";
import { ComparisonTable } from "@/components/Pages/ComparisonTable";
import { ResearchNote } from "@/components/Pages/ResearchNote";
import { estimateHref, reportExampleHref } from "@/lib/data/roiScenarios";
import { roiPath } from "@/lib/data/servicePricing";
import GuideWorksheet from "@/components/Pages/GuideWorksheet";
import { isLocale, localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { notFound } from "next/navigation";
import TopicPage from "@/components/Pages/TopicPage";
import { getTopics } from "@/lib/data/topics";
import GuideChoice from "@/components/Pages/GuideChoice";
import GuideChecklist from "@/components/Pages/GuideChecklist";
import { relatedContent } from "@/lib/data/relatedContent";
import AutomationCalculator from "@/components/Pages/AutomationCalculator";
import { GuideArt } from "@/components/shared/GuideArt";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import { PageGraph } from "@/components/shared/PageGraph";
import ContactLink from "@/components/shared/ContactLink";
import { relatedGuides } from "@/lib/data/guideTopics";
import { getGuides } from "@/lib/data/guides";
import { getServices } from "@/lib/data/services";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/app/content.module.css";

type Props = { params: Promise<{ lang: Locale; section: string; slug: string }> };

function articles(lang: Locale) {
  return [...getGuides(lang), ...getTopics(lang, true)];
}

export function generateStaticParams({ params: { lang } }: { params: { lang: string } }) {
  if (!isLocale(lang)) return [];
  return articles(lang).map(({ path }) => {
    const [, , section, slug] = localize(lang, path).split("/");
    return { section, slug };
  });
}

async function currentGuide({ params }: Props) {
  const { lang, section, slug } = await params;
  if (!isLocale(lang)) notFound();
  const guide = articles(lang).find(({ path }) => localize(lang, path) === `/${lang}/${section}/${slug}`);
  if (!guide) notFound();
  return { guide, lang };
}

export async function generateMetadata(props: Props) {
  const { guide, lang } = await currentGuide(props);
  return pageMetadata(guide, lang);
}

export default async function GuidePage(props: Props) {
  const { guide, lang } = await currentGuide(props);
  if ("kind" in guide) return <><TopicPage page={guide} /><PageGraph page={guide} lang={lang} /></>;
  const t = textFor.bind(null, lang);
  const choice = guide.path === "/poradniki/proof-of-concept-a-mvp";
  const words = [guide.lead, ...guide.sections.flatMap(section => section.paragraphs), ...guide.checklist].join(" ").trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  const planned = relatedContent(lang, guide.path);
  const related = getServices(lang).filter(item => guide.services.includes(item.path));
  const website = guide.path === "/poradniki/ile-kosztuje-strona-internetowa";
  const automation = guide.path === "/poradniki/automatyzacja-w-malej-firmie";
  const invoice = guide.path === "/poradniki/koszt-obslugi-faktury";
  const roi = guide.path === "/poradniki/zwrot-z-automatyzacji";
  return (
    <main id="main" className={styles.content}>
      <article>
        <header className="site-hero isolate" data-kind="article">
          <Header ambient />
          <div className={`site-frame ${styles.hero}`}>
            <Breadcrumbs lang={lang} parent="guides" current={guide.topic} className={styles.back} />
            <div>
              <div className={styles.topic}>{guide.topic} · {minutes} {t("min czytania", "min read", "Min. Lesezeit")}</div>
              <h1>{guide.heading ?? guide.title}</h1>
              <Byline lang={lang} path={guide.path} />
              <p className={`${styles.lead} ${styles.answer}`}><ExampleText text={guide.lead} /></p>
              <a className={`${styles.link} mt-4`} href="#checklist">
                {textFor(lang, "Przejdź do listy kontrolnej", "Jump to the checklist", "Zur Checkliste")}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <div className={styles.art}><GuideArt path={guide.path} /></div>
          </div>
        </header>
        {choice && <GuideChoice lang={lang} />}
        <div className={`site-frame ${styles.reading}`}>
          <nav aria-label={t("Spis treści", "Table of contents", "Inhaltsverzeichnis")} className={styles.contents}>
            <strong>{t("W tym poradniku", "In this guide", "In diesem Ratgeber")}</strong>
            <ol>
              {guide.sections.map(({ heading }, i) => <li key={heading}>
                <a href={`#part-${i + 1}`}><span aria-hidden>0{i + 1}</span>{heading}</a>
              </li>)}
              {website && <li><a href="#quotes">{t("Porównaj wyceny", "Compare quotes", "Angebote vergleichen")}</a></li>}
              {guide.comparison && <li><a href="#comparison">{guide.comparison.caption}</a></li>}
              <li><a href="#evidence">{t("Co pokazują dane?", "What the data shows", "Was zeigen die Daten?")}</a></li>
              {(automation || invoice || roi) && <li><a href="#roi">{t("Kalkulator ROI", "ROI calculator", "ROI-Rechner")}</a></li>}
              <li><a href="#checklist">{t("Lista kontrolna", "Checklist", "Checkliste")}</a></li>
            </ol>
          </nav>
          <div className={styles.chapters}>
            {guide.sections.map(({ heading, subtitle, paragraphs }, index) => (
              <section key={heading} id={`part-${index + 1}`}>
                <span className={styles.number} aria-hidden="true">0{index + 1}</span>
                <h2>{heading}</h2>
                <div className={styles.prose}>
                  {subtitle && <h3>{subtitle}</h3>}
                  {paragraphs.map(text => <p key={text}><ExampleText text={text} /></p>)}
                </div>
                {website && index === 2 && (
                  <div className={styles.worksheet}><GuideWorksheet lang={lang} /></div>
                )}
              </section>
            ))}
          </div>
        </div>
        {guide.comparison && <div className={`site-frame ${styles.comparison}`} id="comparison" data-nosnippet={guide.comparison.caption.startsWith("[EXAMPLE] ") || undefined}>
          <ComparisonTable {...guide.comparison} />
        </div>}
        <ResearchNote lang={lang} path={guide.path} />
        {(automation || invoice || roi) && (
          <section id="roi" className={`site-frame border-t border-[var(--line)] ${styles.row}`}>
            <div>
              <h2>{textFor(lang, "Kalkulator ROI automatyzacji", "Automation ROI calculator", "ROI-Rechner für Automatisierung")}</h2>
              <Workbook lang={lang} />
            </div>
            {lang === "de" && automation ? <AutomationCalculator lang={lang} /> : (
              <div>
                <p className={styles.prose}>{invoice ? t(
                  "Wczytaj powyższy przykład. Wstaw stawkę swojego zespołu i rzeczywisty koszt odczytu dokumentu. Jeśli rozliczasz strony, pomnóż cenę strony przez średnią liczbę stron faktury.",
                  "Load the same 300 invoices and enter your hourly cost. For per-page OCR, multiply the page price by the average pages per invoice to get the usage fee.",
                  "Laden Sie das Beispiel mit 300 Rechnungen. Für OCR nach Seiten multiplizieren Sie den Seitenpreis mit der durchschnittlichen Seitenzahl je Rechnung."
                ) : roi ? t(
                  "Sprawdź ten sam przykład po roku i po dwóch latach. Zmień liczbę raportów z 20 na 10 albo zmniejsz udział godzin, za które przestajesz płacić.",
                  "Check the same example after one and two years. Try 10 reports instead of 20 or reduce the share of hours that cut your bills.",
                  "Prüfen Sie das Beispiel nach einem und zwei Jahren. Testen Sie 10 statt 20 Berichte oder senken Sie den Anteil der Stunden, die Ausgaben reduzieren."
                ) : t(
                  "Uwzględnij czas kontroli i wyjątków. Porównaj wartość odzyskanych godzin ze zmianą rzeczywistych wydatków przy dwóch wariantach wdrożenia.",
                  "Allow for review time and exceptions. Compare the value of the hours you free up with actual cash savings in two scenarios.",
                  "Berücksichtigen Sie Prüfungen und Ausnahmen. Vergleichen Sie den Zeitwert und die tatsächlichen Einsparungen in zwei Varianten."
                )}</p>
                <Link className={styles.link} href={invoice ? estimateHref(lang, "/automatyzacja-obiegu-faktur") : roi ? reportExampleHref(lang) : localize(lang, roiPath(lang))}>
                  {invoice ? t("Przelicz 300 faktur", "Recalculate 300 invoices", "300 Rechnungen nachrechnen")
                    : roi ? t("Przelicz 20 raportów", "Recalculate 20 reports", "20 Berichte nachrechnen")
                    : t("Oblicz zwrot z automatyzacji", "Calculate automation ROI", "ROI berechnen")} <ArrowUpRight size={17} aria-hidden />
                </Link>
              </div>
            )}
          </section>
        )}
        <section id="checklist" className="site-glow border-t border-[var(--line)]">
          <div className={`site-frame ${styles.row}`}>
            <h2>{guide.takeaway}</h2>
            <div>
              <GuideChecklist items={guide.checklist} title={guide.takeaway} />
              <a className={`mt-5 ${styles.link}`} href={localize(lang, guide.example.path)}>
                {guide.example.name} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </article>
      <section className={`site-frame ${styles.row}`}>
        <div>
          <h2>{t("Kolejny krok", "Next steps", "Nächste Schritte")}</h2>
          <ContactLink className="mt-6 max-w-full px-5 text-sm" label={guide.cta ?? t("Zobacz ofertę", "View the service", "Angebot ansehen")}
            href={localize(lang, guide.services[0] + "#wycena")} />
        </div>
        <div className="grid justify-items-start">
          {related.map(service => (
            <Link className={styles.link} key={service.path} href={localize(lang, service.path)}>
              {planned.find(link => link.path === service.path)?.label ?? service.name} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))}
          {planned.filter(item => !related.some(service => service.path === item.path) && item.path !== guide.example.path).map(item => (
            <Link key={item.path} className={styles.link} href={localize(lang, item.path)}>
              {item.label} <ArrowUpRight size={16} aria-hidden />
            </Link>
          ))}
          {relatedGuides(guide.path, getGuides(lang)).filter(sibling => !planned.some(link => link.path === sibling.path)).map(sibling => (
            <Link key={sibling.path} className={styles.link} href={localize(lang, sibling.path)}>
              {sibling.title} <ArrowUpRight size={16} aria-hidden />
            </Link>
          ))}
        </div>
      </section>
      <PageGraph lang={lang} page={guide} />
    </main>
  );
}
