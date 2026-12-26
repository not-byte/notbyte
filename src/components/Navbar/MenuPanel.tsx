import Link from "next/link";
import { ArrowUpRight, Bot, Box, Cable, Calculator, Layers, PanelsTopLeft, Workflow, type LucideIcon } from "lucide-react";
import { guideDirectory, type ArticlePath } from "@/lib/data/guideDirectory";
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
  const [start, costs, workflows, checks] = guideDirectory(lang);
  const articles: Record<ArticlePath, string> = {
    "/poradniki/ile-kosztuje-strona-internetowa": t("Koszt strony", "Website costs", "Website-Kosten"),
    "/poradniki/ile-kosztuje-agent-ai": "Koszt agenta AI",
    "/poradniki/mvp-development-cost-poland": "MVP costs in Poland",
    "/poradniki/automatyzacja-w-malej-firmie": t("Co automatyzować?", "What to automate first", "Was zuerst automatisieren?"),
    "/poradniki/proof-of-concept-a-mvp": t("PoC, prototyp czy MVP?", "PoC, prototype or MVP?", "PoC, Prototyp oder MVP?"),
    "/poradniki/koszt-obslugi-faktury": t("Koszt obsługi faktury", "Cost per invoice", "Kosten pro Rechnung"),
    "/poradniki/zwrot-z-automatyzacji": t("Zwrot z automatyzacji", "Return on automation", "Rentabilität berechnen"),
    "/poradniki/ocena-agenta-ai": t("Ocena agenta AI", "Evaluate an AI agent", "KI-Agenten testen"),
    "/poradniki/synchronizacja-erp-crm": t("Synchronizacja ERP i CRM", "ERP and CRM sync", "ERP und CRM abgleichen"),
    "/poradniki/api-czy-robot": t("API czy robot?", "API or browser automation?", "API oder Browser?"),
    "/poradniki/kontrola-kodu-ai": t("Weryfikacja kodu AI", "AI code review", "KI-Code prüfen"),
    "/poradniki/harness-testowy": t("Testy regresji", "Regression testing", "Regressionstests"),
  };
  const articleIcons: Partial<Record<ArticlePath, LucideIcon>> = {
    "/poradniki/ile-kosztuje-strona-internetowa": PanelsTopLeft,
    "/poradniki/ile-kosztuje-agent-ai": Bot,
    "/poradniki/mvp-development-cost-poland": Calculator,
    "/poradniki/automatyzacja-w-malej-firmie": Workflow,
    "/poradniki/proof-of-concept-a-mvp": Box,
  };
  const guideLinks = (group: typeof start) => group.guides.map(({ path }) =>
    link(path, articles[path], group === start ? articleIcons[path] : undefined));
  const toolsLabel = t("Kalkulatory i porównania", "Calculators and comparisons", "Rechner und Vergleiche");
  const calculator = t("Kalkulator ROI", "ROI calculator", "ROI-Rechner");
  const tools = (
    <div className={styles.groupLinks}>
      <strong>{t("Zaplanuj budżet", "Plan your budget", "Budget planen")}</strong>
      {link("/poradniki#tools", toolsLabel)}
      {link("/#pricing", t("Ceny wdrożeń", "Starting prices", "Einstiegspreise"))}
      {link(roiPath(lang), calculator)}
      {link("/poradniki/ile-kosztuje-strona-internetowa", articles["/poradniki/ile-kosztuje-strona-internetowa"])}
      {lang === "pl" && link("/poradniki/ile-kosztuje-agent-ai", articles["/poradniki/ile-kosztuje-agent-ai"])}
      {lang === "en" && link("/poradniki/mvp-development-cost-poland", articles["/poradniki/mvp-development-cost-poland"])}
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
        {guideLinks(start)}
        {directory("/poradniki#tools", toolsLabel)}
        {link(roiPath(lang), calculator, Calculator)}
      </div>
      <div className={styles.groupLinks}>
        <strong>{costs.label}</strong>
        {guideLinks(costs)}
        <strong>{workflows.label}</strong>
        {guideLinks(workflows)}
      </div>
      <div className={styles.groupLinks}>
        <strong>{checks.label}</strong>
        {guideLinks(checks)}
      </div>
    </>,
  };
}

export type MenuPanels = ReturnType<typeof menuPanels>;
