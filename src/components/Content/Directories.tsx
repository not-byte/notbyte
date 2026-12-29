import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { serviceOrder, startingPrice, type ServiceKey } from "@/lib/data/servicePricing";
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
          "Pokaż nam jedną sprawę bez danych klienta. Zaproponujemy mały test i ustalimy, ile czasu musi oszczędzić, żeby się opłacił.",
          "Show us one task with client details removed. We’ll propose a small test and work out how much time it needs to save to pay off.",
          "Zeigen Sie uns einen Vorgang ohne Kundendaten. Wir schlagen einen Test vor und berechnen, wie viel Zeit er einsparen müsste, um sich zu lohnen.",
        )}</p>
        <div className={styles.actions}>
          <ContactLink href={localize(lang, "/labs#pilot")} label={t("Zasady pilotażu", "How the pilot works", "Ablauf des Piloten")} className="px-5 text-sm" />
          <Link className={styles.link} href={localize(lang, "/#kontakt")} prefetch={false}>
            {t("Zapytaj o cenę", "Get a quote", "Preis anfragen")}<ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
      <div>
        <div className={styles.ratesHead}>{t("Pierwszy etap · orientacyjnie, jednorazowo netto", "Indicative one-off fees for the first stage, excl. VAT", "Erste Phase · einmalige Richtpreise netto")}</div>
        <ul className={styles.list}>
          {serviceOrder.map(path => <li className={styles.rate} key={path}>
            <Link href={localize(lang, path)} aria-describedby={"price-" + path.slice(1)} prefetch={false}>
              <span>{links[path]}</span>
            </Link>
          <small id={"price-" + path.slice(1)}>{path === "/mvp-prototypy" && t("prototyp ", "prototype ", "Prototyp ")}{startingPrice(lang, path)}</small>
          <ArrowUpRight size={18} aria-hidden />
        </li>)}
      </ul>
      <Link className={styles.link} href={localize(lang, "/uslugi")} prefetch={false}>
        {t("Porównaj wszystkie usługi", "Compare all services", "Alle Leistungen vergleichen")}<ArrowUpRight size={17} aria-hidden />
      </Link>
      </div>
    </section>
  );
}
