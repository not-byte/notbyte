import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Calculator, Columns2, Scale } from "lucide-react";
import { GuideArt } from "@/components/shared/GuideArt";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import Header from "@/components/Header";
import ContactLink from "@/components/shared/ContactLink";
import { guideDirectory, guideTools } from "@/lib/data/guideDirectory";
import styles from "@/app/content.module.css";

const symbols = [Calculator, Columns2, Scale];

export default function GuidesPage({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  const [featured, ...groups] = guideDirectory(lang);
  const tools = t("Kalkulatory i porównania", "Calculators and comparisons", "Rechner und Vergleiche");
  return (
    <main id="main" className={styles.content}>
      <header className="site-hero isolate" data-kind="guides">
        <Header ambient />
        <div className={`site-frame ${styles.hero}`}>
          <Breadcrumbs lang={lang} current={t("Poradniki", "Guides", "Ratgeber")} className={styles.back} />
          <h1>{t("Poradniki notByte", "Guides by notByte", "notByte-Ratgeber")}</h1>
          <div>
            <p className={styles.lead}>{t(
              "Ile zapłacisz na starcie, co zmieni się w pracy zespołu i jak sprawdzić wynik? Wybierz pytanie albo przejdź prosto do obliczeń.",
              "What will it cost, what changes for your team and how will you check the result? Pick a question or go straight to the numbers.",
              "Was kostet das Projekt, was ändert sich für Ihr Team und wie prüfen Sie das Ergebnis? Wählen Sie eine Frage oder öffnen Sie direkt einen Rechner."
            )}</p>
            <nav aria-label={t("Tematy", "Guide topics", "Themen")} className={styles.subjects}>
              <a href="#tools">{tools} <ArrowDown size={14} aria-hidden /></a>
              {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.label}</a>)}
            </nav>
          </div>
        </div>
      </header>
      <section id={featured.id} className={`site-frame ${styles.collection}`} aria-labelledby="start-title">
        <h2 id="start-title">{featured.label}</h2>
        <div className={styles.covers}>
          {featured.guides.map((guide, index) => (
            <Link className={styles.guide} key={guide.path} href={localize(lang, guide.path)} prefetch={false}>
              <GlitchSweep surface="row" />
              <div className={styles.cover}><GuideArt path={guide.path} /></div>
              <div>
                <span className={styles.topic}>{guide.topic}</span>
                <h3>{guide.title}</h3>
                {index === 0 && <p className={styles.prose}>{guide.description}</p>}
                <span className={styles.link}>
                  {t("Czytaj poradnik", "Read the guide", "Zum Ratgeber")}
                  <ArrowUpRight size={17} aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className={`site-frame ${styles.toolShelf}`} id="tools" aria-labelledby="tools-title">
        <h2 id="tools-title">{tools}</h2>
        <div>
          {guideTools(lang).map(({ path, label, benefit }, i) => {
            const Symbol = symbols[i];
            return (
              <Link href={localize(lang, path)} key={path} prefetch={false}>
                <Symbol aria-hidden size={26} strokeWidth={1.5} />
                <h3>{label} <ArrowUpRight size={18} aria-hidden /></h3>
                <p>{benefit}</p>
              </Link>
            );
          })}
        </div>
      </section>
      {groups.map(({ id, label, guides }) => (
        <section className={`site-frame ${styles.indexGroup}`} key={id} id={id} aria-labelledby={id + "-title"}>
          <h2 id={id + "-title"}>{label}</h2>
          <ul>
            {guides.map(guide => <li key={guide.path}>
              <Link href={localize(lang, guide.path)} prefetch={false}>
                <div className={styles.thumb}><GuideArt path={guide.path} /></div>
                <div><h3>{guide.title}</h3><p>{guide.description}</p></div>
                <ArrowUpRight size={20} aria-hidden />
              </Link>
            </li>)}
          </ul>
        </section>
      ))}
      <section className={`site-frame ${styles.row}`}>
        <h2>{t("Masz konkretny przykład?", "Have a project in mind?", "Haben Sie ein konkretes Projekt im Sinn?")}</h2>
        <ContactLink className="h-11 justify-self-start px-5 text-sm" />
      </section>
    </main>
  );
}
