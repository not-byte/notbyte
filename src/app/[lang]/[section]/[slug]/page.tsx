import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Byline } from "@/components/Pages/Byline";
import { Workbook } from "@/components/Pages/Workbook";
import { ComparisonTable } from "@/components/Pages/ComparisonTable";
import GuideWorksheet from "@/components/Pages/GuideWorksheet";
import { isLocale, localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { notFound } from "next/navigation";
import TopicPage from "@/components/Pages/TopicPage";
import { getTopics } from "@/lib/data/topics";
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
  const planned = relatedContent(lang, guide.path);
  const related = getServices(lang).filter(item => guide.services.includes(item.path));
  const website = guide.path === "/poradniki/ile-kosztuje-strona-internetowa";
  const automation = guide.path === "/poradniki/automatyzacja-w-malej-firmie";
  return (
    <main id="main" className={styles.content}>
      <article>
        <header className="site-hero isolate" data-kind="article">
          <Header ambient />
          <div className={`site-frame ${styles.hero}`}>
            <Breadcrumbs lang={lang} parent="guides" current={guide.topic} className={styles.back} />
            <div>
              <h1>{guide.heading ?? guide.title}</h1>
              <Byline lang={lang} path={guide.path} />
              <p className={styles.lead}>{guide.lead}</p>
              <a className={`${styles.link} mt-4`} href="#checklist">
                {textFor(lang, "Przejdź do listy kontrolnej", "Jump to the checklist", "Zur Checkliste")}
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <div className={styles.art}><GuideArt path={guide.path} /></div>
          </div>
        </header>
        {guide.sections.map(({ heading, subtitle, paragraphs }, index) => (
          <section key={heading} className={`site-frame border-t border-[var(--line)] ${styles.row}`}>
            <div>
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h2>{heading}</h2>
            </div>
            <div className={styles.prose}>
              {subtitle && <h3 className="font-medium text-[color:var(--ink)]">{subtitle}</h3>}
              {paragraphs.map(text => <p key={text}>{text}</p>)}
              {guide.comparison && index === (website || automation ? 0 : 1) && <ComparisonTable {...guide.comparison} />}
              {lang !== "de" && (website || automation) && index === (website ? 2 : 1) && (
                <GuideWorksheet website={website} lang={lang} />
              )}
            </div>
          </section>
        ))}
        {automation && (
          <section id="roi" className={`site-frame border-t border-[var(--line)] ${styles.row}`}>
            <div>
              <h2>{textFor(lang, "Kalkulator ROI automatyzacji", "Automation ROI calculator", "ROI-Rechner für Automatisierung")}</h2>
              <Workbook lang={lang} />
            </div>
            {lang === "de" ? <AutomationCalculator lang={lang} /> : (
              <div>
                <p className={styles.prose}>{lang === "pl"
                  ? "Policz godziny odzyskane po uwzględnieniu kontroli. Porównaj ich wartość z realnym spadkiem wydatków przy dwóch wariantach wdrożenia."
                  : "Allow for review time and exceptions. Compare the value of the hours you free up with actual cash savings in two scenarios."}</p>
                <Link className={styles.link} href={localize(lang, "/kalkulator-roi-automatyzacji")}>
                  {lang === "pl" ? "Oblicz zwrot z automatyzacji" : "Calculate automation ROI"} <ArrowUpRight size={17} aria-hidden />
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
        <h2>{textFor(lang, "Jak możemy pomóc?", "How can we help?", "Wie können wir Ihnen helfen?")}</h2>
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
          <ContactLink className="mt-4 max-w-full px-5 text-sm" label={guide.cta}
            href={localize(lang, guide.services[0] + "#wycena")} />
        </div>
      </section>
      <PageGraph lang={lang} page={guide} />
    </main>
  );
}
