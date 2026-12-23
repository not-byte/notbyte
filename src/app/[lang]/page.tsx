import { getServices as offers } from "@/lib/data/services";
import { localize as urlFor } from "@/lib/i18n";
import { getExamples } from "@/components/Content/Automation/examples";
import { ArrowDown } from "lucide-react";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Automation from "@/components/Content/Automation";
import HowWeBuild from "@/components/Content/HowWeBuild";
import About from "@/components/Content/Plans";
import FaqSection from "@/components/Content/FAQ";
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
            href="#work"
            className={styles.scroll}
            aria-label={textFor(
              lang,
              "Przewiń do realizacji",
              "Scroll to our work",
              "Zu den Projekten scrollen",
            )}
          >
            <ArrowDown aria-hidden="true" size={24} strokeWidth={1.6} />
          </a>
        </div>
      </section>
      <Automation examples={getExamples(lang)} />
      <div className="site-frame flex flex-wrap justify-center gap-x-6 gap-y-3 pb-12 text-sm">
        {offers(lang).filter(s=>["/automatyzacja-procesow","/tworzenie-aplikacji","/agenci-ai"].includes(s.path)).map(s=><a key={s.path} href={urlFor(lang,s.path)} className="hover:underline">{s.name} ↗</a>)}
      </div>
      <ProjectSection lang={lang} />
      <HowWeBuild lang={lang} />
      <About lang={lang} />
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
                "Omów swój projekt",
                "Discuss your project",
                "Ihr Projekt besprechen",
              )}
            </h2>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed">
              {textFor(
                lang,
                "Co Twój zespół przepisuje ręcznie? Podaj dwa narzędzia i liczbę spraw w tygodniu. Zaproponujemy, od czego zacząć.",
                "What does your team copy by hand? Tell us which tools you use and how often the task comes up. We’ll suggest a first step.",
                "Was kostet Ihr Team heute am meisten Zeit? Schildern Sie uns ein Beispiel und wir schlagen einen ersten Schritt vor.",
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
                "Pracujemy z firmami z Zabrza, Gliwic, Katowic i całego Śląska. Zdalnie obsługujemy firmy z Polski i pozostałych krajów UE.",
                "Our team works from Zabrze, near Gliwice and Katowice. We work remotely with businesses in Poland and across the EU. You can discuss the scope, review a prototype and sign off in English.",
                "Wir betreuen Unternehmen in Zabrze, Gliwice und ganz Schlesien. In anderen Regionen Polens arbeiten wir online mit Ihnen zusammen.",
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
