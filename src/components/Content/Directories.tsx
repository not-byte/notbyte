import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { getGuides } from "@/lib/data/guides";
import { roiPath, serviceOrder, startingPrice, type ServiceKey } from "@/lib/data/servicePricing";
import ContactLink from "@/components/shared/ContactLink";
import styles from "./directories.module.css";

export function Pricing({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  const links: Record<ServiceKey, string> = {
    "/agenci-ai": t("Pilotaż agenta AI", "AI agent pilot", "Pilotprojekt mit KI-Agent"),
    "/automatyzacja-procesow": t("Automatyzacja procesu", "Workflow automation services", "Eine Aufgabe automatisieren"),
    "/integracje-systemow": t("Integracja systemów i API", "API integration services", "Systemintegration"),
    "/tworzenie-aplikacji": t("Oprogramowanie na zamówienie", "Custom software development", "Individuelle Software"),
    "/mvp-prototypy": t("Wycena MVP", "MVP development in Poland", "MVP-Entwicklung"),
    "/tworzenie-stron": t("Strony internetowe w Zabrzu", "Web design in Poland", "Webdesign in Polen"),
  };
  return (
    <section id="pricing" className={`site-frame ${styles.section}`} aria-labelledby="pricing-heading">
      <div>
        <h2 id="pricing-heading">{t("Od czego zacząć współpracę?", "Which service fits?", "Was kostet der Einstieg?")}</h2>
        <h3>{t("Wdrożenie automatyzacji i pilotaż AI", "Automation, AI or a custom application", "Automatisierung oder KI-Pilot")}</h3>
        <p>{t(
          "Ceny za pierwszy etap są orientacyjne i jednorazowe, netto. Przed startem potwierdzamy zakres, cenę i opłaty za narzędzia.",
          "Indicative one-off fees for the first stage, excluding VAT. We confirm scope, price and running costs before work begins.",
          "Einmalige Richtpreise für die erste Phase, netto. Vor dem Start klären wir Umfang, Preis und mögliche laufende Kosten.",
        )}</p>
        <div className={styles.actions}>
          <Link className={styles.link} href={localize(lang, "/uslugi")} prefetch={false}>
            {t("Porównaj wszystkie usługi", "Compare all services", "Alle Leistungen vergleichen")}<ArrowUpRight size={17} aria-hidden />
          </Link>
          <ContactLink label={t("Poproś o wycenę", "Get an estimate", "Angebot anfragen")} className="px-5 text-sm" />
        </div>
      </div>
      <ul className={styles.list}>
        {serviceOrder.map(path => <li className={styles.rate} key={path}>
          <Link href={localize(lang, path)} aria-describedby={"price-" + path.slice(1)} prefetch={false}>
            <span>{links[path]}</span>
          </Link>
          <small id={"price-" + path.slice(1)}>{path === "/mvp-prototypy" && t("prototyp ", "prototype ", "Prototyp ")}{startingPrice(lang, path)}</small>
          <ArrowUpRight size={18} aria-hidden />
        </li>)}
      </ul>
    </section>
  );
}

export function Reading({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  const guides = getGuides(lang);
  return (
    <section id="guides" aria-labelledby="reading-title" className={`site-frame ${styles.section}`}>
      <div>
        <h2 id="reading-title">{t("Zanim zainwestujesz", "Before you invest", "Vor Ihrer Investition")}</h2>
        <p>{t("Wybierz pierwszy proces, policz koszty i ustal, jak sprawdzić wynik z zespołem.", "Pick a workflow, work out the cost and decide how to test the result with your team.", "Wählen Sie einen Ablauf, kalkulieren Sie die Kosten und planen Sie den Test mit Ihrem Team.")}</p>
        <div className={styles.actions}>
          <Link className={styles.link} href={localize(lang, "/poradniki")} prefetch={false}>
            {t("Wszystkie poradniki", "All guides", "Alle Ratgeber")}<ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
      <ul className={styles.list}>
        {["/poradniki/automatyzacja-w-malej-firmie", "/poradniki/ocena-agenta-ai", "/poradniki/proof-of-concept-a-mvp"].map(path => {
          const guide = guides.find(item => item.path === path)!;
          return <li key={path}><Link href={localize(lang, path)} prefetch={false}>
            <span>{guide.title}</span><small>{guide.topic}</small><ArrowUpRight size={18} aria-hidden />
          </Link></li>;
        })}
        <li><Link href={localize(lang, roiPath(lang))} prefetch={false}>
          <span>{t("Kalkulator ROI automatyzacji", "Automation ROI calculator", "ROI-Rechner für Automatisierung")}</span>
          <small>{t("Narzędzie", "Tool", "Tool")}</small><ArrowUpRight size={18} aria-hidden />
        </Link></li>
      </ul>
    </section>
  );
}
