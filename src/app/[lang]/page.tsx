import { getExamples } from "@/components/Content/Automation/examples";
import { ArrowDown } from "lucide-react";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Automation from "@/components/Content/Automation";
import HowWeBuild from "@/components/Content/HowWeBuild";
import FaqSection from "@/components/Content/FAQ";
import { Pricing } from "@/components/Content/Directories";
import ProjectSection from "@/components/Content/Projects";
import ContactLink from "@/components/shared/ContactLink";
import { Contact } from "@/components/shared/Contact";
import { PageGraph } from "@/components/shared/PageGraph";
import { isLocale, textFor } from "@/lib/i18n";
import { company, getIntro, getSite } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "../home.module.css";

type Props = { params: Promise<{ lang: string }> };

async function getHome({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, homepage: getSite(lang).homepage };
}

export async function generateMetadata(props: Props) {
  const { lang, homepage } = await getHome(props);
  return pageMetadata(homepage, lang);
}

export default async function Home(props: Props) {
  const { lang, homepage } = await getHome(props);
  const intro = getIntro(lang);
  return (
    <main id="main" className="isolate">
      <section className={`site-hero ${styles.hero}`} aria-labelledby="intro">
        <Header />
        <div className={`site-frame ${styles.intro}`}>
          <h1 id="intro">
            {intro.heading}
          </h1>
          <p>
            {intro.lead}
          </p>
          <ContactLink className="mt-7 px-5 text-sm" href={`/${lang}#kontakt`}
            label={textFor(lang, "Opowiedz o jednym zadaniu", "Tell us about a task", "Eine Aufgabe besprechen")} />
          <a
            href="#automation"
            className={styles.scroll}
            aria-label={textFor(
              lang,
              "Zobacz, jak działa automatyzacja",
              "See how automation works",
              "Automatisierung in Aktion sehen",
            )}
          >
            <ArrowDown aria-hidden="true" size={24} strokeWidth={1.6} />
          </a>
        </div>
      </section>
      <Automation examples={getExamples(lang)} />
      <Pricing lang={lang} />
      <HowWeBuild lang={lang} />
      <ProjectSection lang={lang} />
      <FaqSection lang={lang} />
      <section
        id="kontakt"
        aria-labelledby="contact-title"
        className={`site-glow ${styles.contact}`}
      >
        <div className="site-frame grid gap-8 px-[var(--gutter)] py-[clamp(44px,5vw,80px)] md:grid-cols-[40%_1fr] lg:gap-16">
          <div>
            <h2
              id="contact-title"
              className="text-[clamp(30px,3vw,48px)] font-medium leading-[1.1] tracking-[-0.045em]"
            >
              {textFor(
                lang,
                "Co dziś robisz ręcznie?",
                "Which task would you hand over?",
                "Was erledigen Sie noch von Hand?",
              )}
            </h2>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed">
              {textFor(
                lang,
                "Podaj narzędzia i liczbę spraw w tygodniu. Inżynier zaproponuje pierwszy test i wstępny budżet. Pomiń dane klientów.",
                "Tell us which tools you use and how often the task comes up. An engineer will suggest a first test and a budget range. Leave out client data.",
                "Nennen Sie die Tools und die Zahl der Vorgänge pro Woche. Sie erhalten einen Testvorschlag und einen Kostenrahmen direkt vom Entwicklungsteam. Bitte ohne Kundendaten.",
              )}
            </p>
            <address className="mt-7 grid justify-items-start gap-2 not-italic">
              <a
                className="text-lg hover:underline"
                href={`mailto:${company.email}`}
              >
                {company.email}
              </a>
              <a
                className="text-lg hover:underline"
                href={`tel:${company.phone.replaceAll(" ", "")}`}
              >
                {company.phone}
              </a>
              <p className="mt-2 text-sm leading-relaxed">
                {company.name} · ul. {company.address.streetAddress}
                <br />
                {company.address.postalCode} {company.address.addressLocality}
              </p>
            </address>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed">
              {textFor(
                lang,
                "Zabrze, Gliwice, Katowice i cały Śląsk. Zdalnie w Polsce i UE.",
                "Based in Zabrze, near Gliwice and Katowice. Available remotely across Poland and the EU.",
                "Vor Ort in Zabrze, Gliwice und Kattowitz. Online in Polen und der EU.",
              )}
            </p>
          </div>
          <Contact />
        </div>
      </section>
      <PageGraph lang={lang} page={homepage} />
    </main>
  );
}
