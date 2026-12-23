import Link from "next/link";
import { ArrowUpRight, Bot, Box, Cable, FileCheck2, Inbox, Layers, PanelsTopLeft, Workflow, type LucideIcon } from "lucide-react";
import { getServices } from "@/lib/data/services";
import { serviceOrder, solutionList, roiPath, type ServiceKey } from "@/lib/data/servicePricing";
import { localize, textFor, type Locale } from "@/lib/i18n";
import styles from "./menu.module.css";

const icons: Record<ServiceKey, LucideIcon> = {
  "/agenci-ai": Bot, "/automatyzacja-procesow": Workflow, "/integracje-systemow": Cable,
  "/tworzenie-aplikacji": Layers, "/mvp-prototypy": Box, "/tworzenie-stron": PanelsTopLeft,
};

// Build links on the server. Keep service and guide dictionaries out of the navigation bundle.
export function menuPanels(lang: Locale) {
  const t = textFor.bind(null, lang);
  const services = getServices(lang);
  const link = (path: string, label: string, Icon?: LucideIcon, locale: Locale = lang) => (
    <Link key={path} className={styles.item} href={localize(locale, path)} prefetch={false} hrefLang={locale === lang ? undefined : locale}>
      {Icon && <Icon aria-hidden size={18} strokeWidth={1.6} />}
      <span lang={locale === lang ? undefined : locale}>{label}</span>
      {locale !== lang && <small>{locale.toUpperCase()}</small>}
    </Link>
  );
  const directory = (path: string, label: string) => (
    <Link href={localize(lang, path)} prefetch={false} className={styles.overview}>{label}<ArrowUpRight aria-hidden size={17} /></Link>
  );
  const tools = (
    <div className={styles.groupLinks}>
      <strong>{t("Zaplanuj budżet", "Plan your budget", "Budget planen")}</strong>
      {link("/#pricing", t("Ceny wdrożeń", "Starting prices", "Einstiegspreise"))}
      {link(roiPath(lang), t("Kalkulator ROI", "ROI calculator", "ROI-Rechner"))}
      {link("/poradniki/ile-kosztuje-strona-internetowa", t("Koszt strony", "Website costs", "Website-Kosten"))}
      {lang === "pl" && link("/poradniki/ile-kosztuje-agent-ai", "Koszt agenta AI")}
      {lang === "en" && link("/poradniki/mvp-development-cost-poland", "MVP costs in Poland")}
    </div>
  );
  return {
    services: <>
      <div className={styles.groupLinks}>
        {directory("/uslugi", t("Wszystkie usługi", "All services", "Alle Leistungen"))}
        {serviceOrder.map(path => link(path, services.find(service => service.path === path)!.name, icons[path]))}
      </div>
      <div className={styles.groupLinks}>
        <strong>{t("Rozwiązania", "Solutions", "Lösungen")}</strong>
        {solutionList(lang).map(({ path, name, locale }) => link(path, name, undefined, locale))}
      </div>
      {tools}
    </>,
    guides: <>
      <div className={styles.groupLinks}>
        {directory("/poradniki", t("Wszystkie poradniki", "All guides", "Alle Ratgeber"))}
        {link("/poradniki/automatyzacja-w-malej-firmie", t("Co automatyzować?", "What to automate first", "Was zuerst automatisieren?"), Workflow)}
        {link("/poradniki/proof-of-concept-a-mvp", t("PoC, prototyp czy MVP?", "PoC, prototype or MVP?", "PoC, Prototyp oder MVP?"), Box)}
        {link("/poradniki/zwrot-z-automatyzacji", t("Zwrot z automatyzacji", "Return on automation", "Rentabilität berechnen"), FileCheck2)}
      </div>
      <div className={styles.groupLinks}>
        <strong>{t("Od strony technicznej", "Implementation", "Technische Umsetzung")}</strong>
        {link("/poradniki/ocena-agenta-ai", t("Ocena agenta AI", "Evaluate an AI agent", "KI-Agenten testen"), Inbox)}
        {link("/poradniki/synchronizacja-erp-crm", t("Synchronizacja ERP i CRM", "ERP and CRM sync", "ERP und CRM abgleichen"))}
        {link("/poradniki/api-czy-robot", t("API czy robot?", "API or browser automation?", "API oder Browser?"))}
        {link("/poradniki/kontrola-kodu-ai", t("Weryfikacja kodu AI", "AI code review", "KI-Code prüfen"))}
        {link("/poradniki/harness-testowy", t("Harness testowy", "Test harness", "Test-Harness"))}
      </div>
      {tools}
    </>,
  };
}

export type MenuPanels = ReturnType<typeof menuPanels>;
