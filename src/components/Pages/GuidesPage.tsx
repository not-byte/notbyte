import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GuideArt } from "@/components/shared/GuideArt";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import Header from "@/components/Header";
import ContactLink from "@/components/shared/ContactLink";
import { getTopics } from "@/lib/data/topics";
import { getGuides } from "@/lib/data/guides";
import styles from "@/app/content.module.css";

export default function GuidesPage({ lang }: { lang: Locale }) {
  const guides = [...getGuides(lang), ...getTopics(lang, true)];
  const t = textFor.bind(null, lang);
  const groups = [
    { id: "automation", label: t("Automatyzacja i AI", "Automation and AI", "Automatisierung und KI"),
      paths: ["/poradniki/automatyzacja-w-malej-firmie", "/poradniki/zwrot-z-automatyzacji", "/poradniki/ocena-agenta-ai", "/poradniki/ile-kosztuje-agent-ai"] },
    { id: "product", label: t("Produkt i koszty", "Product and pricing", "Produkt und Kosten"),
      paths: ["/poradniki/proof-of-concept-a-mvp", "/poradniki/ile-kosztuje-strona-internetowa", "/poradniki/mvp-development-cost-poland"] },
    { id: "engineering", label: t("Integracje i testy", "Integrations and testing", "Integration und Tests"),
      paths: ["/poradniki/synchronizacja-erp-crm", "/poradniki/api-czy-robot", "/poradniki/kontrola-kodu-ai", "/poradniki/harness-testowy"] },
  ];
  return (
    <main id="main" className={styles.content}>
      <header className="site-hero isolate" data-kind="guides">
        <Header ambient />
        <div className={`site-frame ${styles.hero}`}>
          <Breadcrumbs lang={lang} current={textFor(lang, "Poradniki", "Guides", "Ratgeber")} className={styles.back} />
          <h1>{textFor(lang, "Poradniki notByte", "Guides by notByte", "notByte-Ratgeber")}</h1>
          <div>
            <p className={styles.lead}>{textFor(lang, "Zanim zamówisz oprogramowanie, sprawdź, o co zapytać wykonawcę i jak ocenić, czy warto zacząć projekt.", "Before commissioning software, find out what to ask your developer and how to decide whether the project is worth starting.", "Welche Fragen sollten Sie vor der Auftragsvergabe stellen? So prüfen Sie, ob sich ein Softwareprojekt für Ihr Unternehmen lohnt.")}</p>
            <nav aria-label={t("Tematy", "Guide topics", "Themen")} className={styles.subjects}>
              {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.label}</a>)}
            </nav>
          </div>
        </div>
      </header>
      {groups.map(({ id, label, paths }) => {
        const collection = paths.flatMap(path => guides.filter(guide => path === guide.path));
        return (
          <section className={`site-frame ${styles.collection}`} key={id} id={id} aria-labelledby={id + "-title"}>
            <h2 id={id + "-title"}>{label}</h2>
            <div className={styles.covers}>
              {collection.map((guide, index) => (
                <Link className={styles.guide} key={guide.path} href={localize(lang, guide.path)} prefetch={false}>
                  <GlitchSweep surface="row" />
                  <div className={styles.cover}>
                    <GuideArt path={"kind" in guide
                      ? guide.kind === "agentCost" ? "/poradniki/ile-kosztuje-agent-ai" : "/poradniki/mvp-development-cost-poland"
                      : guide.path} />
                  </div>
                  <div>
                    <span className={styles.topic}>{guide.topic}</span>
                    <h3>{guide.title}</h3>
                    {index === 0 && <p className={styles.prose}>{guide.lead}</p>}
                    <span className={styles.link}>
                      {t("Czytaj poradnik", "Read the guide", "Zum Ratgeber")}
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
      <section className={`site-frame ${styles.row}`}>
        <h2>{textFor(lang, "Masz konkretny przykład?", "Have a project in mind?", "Haben Sie ein konkretes Projekt im Sinn?")}</h2>
        <ContactLink className="h-11 justify-self-start px-5 text-sm" />
      </section>
    </main>
  );
}
