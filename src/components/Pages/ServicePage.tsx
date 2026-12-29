import { DemoNotes } from "./DemoNotes";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import Link from "next/link";
import {
  ArrowUpRight, BellRing, ChartNoAxesColumn, ClipboardCheck,
  Gauge, History, Inbox, Layers, ListChecks, MailCheck, MapPin, MonitorSmartphone,
  MousePointer2, RefreshCw, Route, Send, Split, Users, type LucideIcon,
} from "lucide-react";
import Header from "@/components/Header";
import { FAQItem } from "@/components/Content/FAQ/FAQItem";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { BriefBuilder } from "./Services/BriefBuilder";
import ContactLink from "@/components/shared/ContactLink";
import { company } from "@/lib/data/site";
import { getGuides } from "@/lib/data/guides";
import { AiAdoption, Impact, PriceLink, Scope, WorkflowLinks } from "./Services/OfferSections";
import { getServices, type LocalizedService } from "@/lib/data/services";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { Byline } from "./Byline";
import RelatedContent from "./RelatedContent";
import ServiceProof from "./ServiceProof";
import styles from "./Services/service.module.css";

const symbols: Record<LocalizedService["path"], [LucideIcon, LucideIcon, LucideIcon]> = {
  "/agenci-ai": [Inbox, MailCheck, ChartNoAxesColumn],
  "/automatyzacja-procesow": [Layers, BellRing, Send],
  "/integracje-systemow": [Route, Split, RefreshCw],
  "/mvp-prototypy": [ListChecks, MousePointer2, ClipboardCheck],
  "/tworzenie-aplikacji": [Users, History, MonitorSmartphone],
  "/tworzenie-stron": [MapPin, MonitorSmartphone, Gauge],
};

function quoteResource(lang: Locale, path: LocalizedService["path"]) {
  const guide = getGuides(lang).find(item => item.services.includes(path));
  switch (path) {
  case "/automatyzacja-procesow":
    return lang === "de" ? { path: "/poradniki/automatyzacja-w-malej-firmie#roi", title: "Zeitgewinn und ROI berechnen" } : {
      path: "/kalkulator-roi-automatyzacji",
      title: lang === "pl" ? "Policz czas i zwrot z automatyzacji" : "Calculate time saved and ROI",
    };
  case "/agenci-ai":
    return lang === "pl" ? { path: "/poradniki/ile-kosztuje-agent-ai", title: "Oblicz roczny koszt agenta AI" } : guide;
  case "/mvp-prototypy":
    return lang === "en" ? { path: "/poradniki/mvp-development-cost-poland", title: "Compare two MVP budgets" } : guide;
  case "/integracje-systemow":
    return lang === "de" ? guide : {
      path: "/integracja-crm-z-erp",
      title: lang === "pl" ? "Sprawdź przykładową mapę pól CRM i ERP" : "Try the CRM and ERP field map",
    };
  default:
    return guide;
  }
}

export default function ServicePage({ service, lang }: { service: LocalizedService; lang: Locale }) {
  const t = textFor.bind(null, lang);
  const related = getServices(lang).find(item => item.path === service.related);
  const resource = quoteResource(lang, service.path);
  const example = service.path === "/tworzenie-aplikacji"
    ? { href: "/projects/tournament", name: t("Zobacz aplikację Tournament", "Explore Tournament", "Die Tournament-App entdecken") }
    : service.path === "/tworzenie-stron"
    ? { href: "/projects/eureka", name: t("Zobacz stronę Eureki", "Explore the Eureka website", "Die Website von Eureka ansehen") }
    : { href: "/how-we-build", name: t("Jak pracujemy", "How we work", "So arbeiten wir") };

  return (
    <main id="main" className={styles.page}>
      <header className="site-hero isolate" data-kind={service.path.slice(1)}>
        <Header ambient />
        <div className={`site-frame ${styles.hero}`}>
          <div className={styles.intro}>
            <Breadcrumbs parent="services" lang={lang} current={service.name} className={styles.trail} />
            <h1>{service.heading}</h1>
            <p className={styles.lead}>{service.lead}</p>
            <div className={styles.actions}>
              <ContactLink className="min-h-12 px-6 text-sm" label={service.cta} />
              <PriceLink lang={lang} path={service.path} />
            </div>
          </div>
          <div className={styles.column}>
            <p className="mb-2 text-[13px] text-[color:var(--muted)]"><ExampleLabel />{t("Dane fikcyjne", "Fictional data", "Fiktive Daten")}</p>
            <section id="demo" className={styles.preview} aria-label={t("Interaktywny przykład", "Interactive example", "Interaktives Beispiel")}>
              <ServiceProof path={service.path} lang={lang} />
            </section>
            <DemoNotes path={service.path} lang={lang} />
          </div>
        </div>
      </header>

      {service.path === "/agenci-ai" && <AiAdoption lang={lang} />}
      <Impact lang={lang} path={service.path} />

      <div className={`site-frame ${styles.scope}`}>
        {lang === "de" && <h2>{service.scope}</h2>}
        <div className={styles.outcomes}>
          {service.deliverables.map(([title, detail, prompt], i) => {
            const Icon = symbols[service.path][i];
            return (
              <section key={title}>
                <Icon aria-hidden size={27} strokeWidth={1.5} />
                {prompt && <h2>{prompt}</h2>}
                <h3>{title}</h3>
                <p>{detail}</p>
              </section>
            );
          })}
        </div>
        <WorkflowLinks lang={lang} path={service.path} />
      </div>

      <section id="wycena" className={`site-frame ${styles.estimate}`}>
        <div className={styles.quote}>
          <Scope lang={lang} path={service.path} />
          <ContactLink className="mt-6 px-5 text-sm" label={service.cta} />
        </div>
        <div className={styles.details}>
          <div className={styles.prep}>
            <h2>{t("Jak ustalimy cenę?", "How we price your project", "So kalkulieren wir Ihr Projekt")}</h2>
            <p>{service.estimate}</p>
            {resource && (
              <Link className="mt-4 block text-sm underline underline-offset-4" href={localize(lang, resource.path)}>
                {resource.title}
              </Link>
            )}
            {service.path === "/mvp-prototypy" && lang !== "de" && <Byline path={service.path} lang={lang} />}
            {service.path === "/tworzenie-stron" && (
              <address className="mt-5 text-sm not-italic leading-6 text-[color:var(--muted)]">
                <strong className="font-medium text-[color:var(--ink)]">{company.name}</strong> · ul. {company.address.streetAddress},
                {" "}{company.address.postalCode} {company.address.addressLocality}, {company.address.addressCountry}
                <div className="flex flex-wrap gap-x-4">
                  <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`tel:${company.phone.replaceAll(" ", "")}`}>{company.phone}</a>
                  <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              </address>
            )}
            <BriefBuilder lang={lang} path={service.path} name={service.name} />
          </div>
          {service.questions.map(([question, answer], i) => (
            <FAQItem lang={lang} key={question} faq={{ id: "pytanie-" + i, question, answer }} />
          ))}
          <details>
            <summary>{service.usesTitle}</summary>
            <dl>{service.uses.map(([title, detail]) => (
              <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
            ))}</dl>
          </details>
          <details>
            <summary>{t("Technologie i opcje dodatkowe", "Technology and add-ons", "Technik und Zusatzleistungen")}</summary>
            <dl>
              <div><dt>{t("Technologie", "Technology", "Technik")}</dt><dd>{service.technology}</dd></div>
              <div><dt>{t("Opcje dodatkowe", "Add-ons", "Zusatzleistungen")}</dt><dd>{service.options}</dd></div>
            </dl>
          </details>
        </div>
      </section>

      {lang !== "de" ? <RelatedContent lang={lang} path={service.path} /> : <nav className={`site-frame ${styles.links}`} aria-label={t("Powiązane tematy", "Related pages", "Weitere Themen")}>
        {resource && <Link href={localize(lang, resource.path)}>{resource.title}<ArrowUpRight size={17} aria-hidden /></Link>}
        <Link href={localize(lang, example.href)}>{example.name}<ArrowUpRight size={17} aria-hidden /></Link>
        {related && <Link href={localize(lang, related.path)}>{related.name}<ArrowUpRight size={17} aria-hidden /></Link>}
      </nav>}
    </main>
  );
}
