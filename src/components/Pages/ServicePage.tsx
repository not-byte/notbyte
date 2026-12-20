import { localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import {
  ArrowLeft, ArrowUpRight, Boxes, BriefcaseBusiness, CalendarCheck, ChartNoAxesColumn, Factory,
  FlaskConical, Headset, Inbox, MapPin, Newspaper, PanelsTopLeft, ReceiptText, Rocket,
  ShoppingCart, Trophy, Users, Wrench, type LucideIcon,
} from "lucide-react";
import Header from "@/components/Header";
import { Workflow } from "@/components/Content/Automation";
import { getExamples } from "@/components/Content/Automation/examples";
import { FAQItem } from "@/components/Content/FAQ/FAQItem";
import ContactLink from "@/components/shared/ContactLink";
import { ProjectArt } from "@/components/shared/ProjectArt";
import ServiceProof from "./ServiceProof";
import { navigation } from "@/components/Navbar/copy";
import { getServices, type Service } from "@/lib/data/services";
import { getGuides } from "@/lib/data/guides";
import type { SmallProject } from "@/lib/model/project";
import styles from "@/app/content.module.css";

const symbols: Record<string, LucideIcon[]> = {
  "/tworzenie-aplikacji": [Wrench, CalendarCheck, Trophy],
  "/automatyzacja-procesow": [ShoppingCart, ReceiptText, ChartNoAxesColumn],
  "/tworzenie-stron": [MapPin, Factory, BriefcaseBusiness],
  "/integracje-systemow": [Boxes, Users, ReceiptText],
  "/mvp-prototypy": [PanelsTopLeft, FlaskConical, Rocket],
  "/agenci-ai": [Headset, Inbox, Newspaper],
};

function Illustration({ path, lang }: { path: string; lang: Locale }) {
  const example = {
    "/automatyzacja-procesow": "sales-reporting",
    "/integracje-systemow": "order-lookup",
    "/agenci-ai": "match-recap",
  }[path];
  const workflow = getExamples(lang).find(({ slug }) => slug === example);
  const art: Record<string, SmallProject["id"] | "terminal"> = {
    "/tworzenie-stron": "terminal",
    "/mvp-prototypy": "post_manager",
    "/tworzenie-aplikacji": "tournament",
  };
  return workflow ? (
    <div className={styles.diagram}>
      <Workflow example={workflow} blocked={false} />
    </div>
  ) : path in art ? (
    <div className={styles.art}>
      <ProjectArt id={art[path]} />
    </div>
  ) : null;
}

export default function ServicePage({ service, lang }: { service: Service; lang: Locale }) {
  const related = getServices(lang).find(item => item.path === service.related);
  const guides = getGuides(lang).filter(item => item.services.includes(service.path));
  return (
    <main id="main" className={styles.content}>
      <header className="site-hero isolate" data-kind="service">
        <Header ambient />
        <div className={`site-frame ${styles.hero}`}>
          <Link className={styles.back} prefetch={false} href={localize(lang, "/")}><ArrowLeft size={15} aria-hidden="true" /> {navigation[lang].home}</Link>
          <div>
            <h1>{service.heading}<span aria-hidden="true" className="text-coral">_</span></h1>
            <p className={styles.lead}>{service.lead}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <ContactLink className="h-11 px-5 text-sm" />
              <a className={styles.link} href="#wycena">{textFor(lang, "Jak wyceniamy projekt?", "How we estimate costs", "Wie kalkulieren wir die Kosten?")}</a>
            </div>
          </div>
          <Illustration lang={lang} path={service.path} />
        </div>
      </header>
      <section className={`site-frame ${styles.row}`}>
        <h2>{textFor(lang, "Co możemy usprawnić?", "What could work better?", "Was lässt sich verbessern?")}</h2>
        <div className={styles.prose}>
          <p>{service.problem}</p>
          <p>{service.solution}</p>
        </div>
      </section>
      <section className={`site-frame ${styles.examples}`}>
        <h2>{textFor(lang, "Przykłady zastosowań", "Practical examples", "Beispiele aus der Praxis")}</h2>
        <dl>
          {service.uses.map(([title, detail], i) => {
            const Icon = symbols[service.path]?.[i];
            return (
              <div key={title}>
                <dt>{Icon && <Icon aria-hidden="true" size={26} strokeWidth={1.4} />}{title}</dt>
                <dd>{detail}</dd>
              </div>
            );
          })}
        </dl>
      </section>
      <section className={`site-frame ${styles.row}`}>
        <h2>{textFor(lang, "Zakres prac", "Project scope", "Leistungsumfang")}</h2>
        <dl className={styles.list}>
          <div><dt>{textFor(lang, "Co dostarczamy", "What we deliver", "Was wir liefern")}</dt><dd>{service.scope}</dd></div>
          <div><dt>{textFor(lang, "Opcje dodatkowe", "Optional extras", "Zusatzleistungen")}</dt><dd>{service.options}</dd></div>
          <div><dt>{textFor(lang, "Technologie", "Technology", "Technologien")}</dt><dd>{service.technology}</dd></div>
        </dl>
      </section>
      <ServiceProof service={service} lang={lang} />
      <section id="wycena" className={`site-frame ${styles.row}`}>
        <h2>{textFor(lang, "Od wyceny do wdrożenia", "From estimate to launch", "Vom Angebot bis zur Einführung")}</h2>
        <div className={styles.prose}>
          <p>{service.estimate}</p>
          <p>{service.launch}</p>
          <Link className={styles.link} href={localize(lang, "/how-we-build")}>
            {textFor(lang, "Poznaj etapy współpracy", "How we work with you", "So arbeiten wir zusammen")} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className={`site-frame ${styles.row}`}>
        <div>
          <h2>{textFor(lang, "Przed rozpoczęciem prac", "Before we start", "Vor dem Projektstart")}</h2>
          <ContactLink className="mt-6 h-11 px-5 text-sm" />
        </div>
        <div className="divide-y divide-[var(--line)] md:-mt-4">
          {service.questions.map(([question, answer], i) => (
            <FAQItem lang={lang} key={question} defaultOpen={!i} faq={{ id: "pytanie-" + i, question, answer }} />
          ))}
        </div>
      </section>
      <section className={`site-frame ${styles.row}`}>
        <h2>{textFor(lang, "Powiązane tematy", "Related reading", "Weitere Themen")}</h2>
        <div className="grid justify-items-start">
          {["/tworzenie-aplikacji","/mvp-prototypy"].includes(service.path) && <Link className={styles.link} href={localize(lang,"/projects/tournament")}>Tournament <ArrowUpRight size={16} aria-hidden="true" /></Link>}
          {guides.map(guide => <Link key={guide.path} className={styles.link} href={localize(lang, guide.path)}>{guide.title} <ArrowUpRight size={16} aria-hidden="true" /></Link>)}
          {related && <Link className={styles.link} href={localize(lang, related.path)}>{related.name} <ArrowUpRight size={16} aria-hidden="true" /></Link>}
        </div>
      </section>
    </main>
  );
}
