import { textFor, type Locale } from "../i18n";
import { getGuides, type GuideDictionary } from "./guides";
import { getTopics } from "./topics";
import { roiPath } from "./servicePricing";

const website = "/poradniki/ile-kosztuje-strona-internetowa";
const automation = "/poradniki/automatyzacja-w-malej-firmie";
const prototype = "/poradniki/proof-of-concept-a-mvp";
const invoice = "/poradniki/koszt-obslugi-faktury";
const roi = "/poradniki/zwrot-z-automatyzacji";
const agentCost = "/poradniki/ile-kosztuje-agent-ai";
const mvpCost = "/poradniki/mvp-development-cost-poland";

export type ArticlePath = keyof GuideDictionary | typeof agentCost | typeof mvpCost;

// Lead with the strongest matching informational queries in each language.
// DE is editorial ordering. English queries made in Germany are not German-language volumes.
const featured: Record<Locale, ArticlePath[]> = {
  pl: [website, agentCost, prototype],
  en: [prototype, automation, mvpCost],
  de: [website, automation, prototype],
};

export function guideDirectory(lang: Locale) {
  const t = textFor.bind(null, lang);
  const articles = [...getGuides(lang), ...getTopics(lang, true)];
  const groups: { id: string; label: string; paths: ArticlePath[] }[] = [
    { id: "start", label: t("Od czego zacząć?", "Start here", "Zum Einstieg"), paths: featured[lang] },
    { id: "product", label: t("Koszty i zwrot z inwestycji", "Costs and return on investment", "Kosten und Rentabilität"), paths: [invoice, roi, website] },
    { id: "automation", label: t("Automatyzacja i integracje", "Automation and integrations", "Automatisierung und Integration"),
      paths: [automation, "/poradniki/synchronizacja-erp-crm", "/poradniki/api-czy-robot"] },
    { id: "engineering", label: t("Jak sprawdzić jakość?", "Quality checks", "Qualität prüfen"),
      paths: ["/poradniki/ocena-agenta-ai", "/poradniki/harness-testowy", "/poradniki/kontrola-kodu-ai"] },
  ];
  return groups.map(({ id, label, paths }) => ({
    id, label,
    guides: paths.filter(path => id === "start" || !featured[lang].includes(path)).map(path => {
      const guide = articles.find(item => path === item.path);
      if (!guide) throw new Error(`Missing guide ${lang} ${path}`);
      return { title: guide.title, path, topic: guide.topic, description: guide.description };
    }),
  }));
}

export function guideTools(lang: Locale) {
  const t = textFor.bind(null, lang);
  return [
    { path: roiPath(lang), label: t("Kalkulator ROI", "Automation ROI", "ROI-Rechner"),
      benefit: t("Sprawdź, przy ilu sprawach zwróci się wdrożenie i co zmienią dodatkowe wyjątki.", "Find the volume you need to break even and see what happens with more exceptions.", "Ermitteln Sie die nötige Fallzahl und die Folgen zusätzlicher Ausnahmen.") },
    { path: website + "#quotes", label: t("Porównanie wycen strony", "Website quote comparison", "Website-Angebote vergleichen"),
      benefit: t("Porównaj dwie oferty po doliczeniu opieki, tłumaczenia i odnowień przez dwa lata.", "Compare two quotes including translations, support and renewals over two years.", "Vergleichen Sie zwei Angebote mit Übersetzung, Pflege und Verlängerungen über zwei Jahre.") },
    lang === "pl" ? { path: agentCost + "#demo", label: "Roczny koszt agenta AI", benefit: "Zestaw pilotaż jednej skrzynki z wariantem połączonym z CRM." }
      : lang === "en" ? { path: mvpCost + "#demo", label: "MVP budget comparison", benefit: "Price a first release with manual booking against calendar sync and payments." }
      : { path: prototype + "#choose-test", label: "PoC, Prototyp oder MVP?", benefit: "Wählen Sie den Test, mit dem sich Ihre wichtigste offene Frage klären lässt." },
  ];
}
