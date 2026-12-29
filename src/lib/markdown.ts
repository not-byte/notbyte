import { guideDirectory, guideTools } from "./data/guideDirectory";
import { experiments, internalWork, labCopy, labEstimate, labIds, labModels, siteCheck } from "./data/labs";
import { evidenceFor } from "./data/guideEvidence";
import { getExamples } from "@/components/Content/Automation/examples";
import { getDelivery } from "./data/delivery";
import { demoNotes } from "./data/demoNotes";
import { revision } from "./data/editorial";
import { getFaqs } from "./data/FAQ";
import { relatedContent } from "./data/relatedContent";
import { orderMap } from "./data/orderMap";
import { isClientProject } from "./data/projects/smallProjectsData";
import { roiMethod } from "./data/roiMethod";
import { isSolution, money, offerScope, projectOptions, roiPath, startingPrice, type OfferKey } from "./data/servicePricing";
import { automationRoi } from "./automationRoi";
import { estimateHref, reportExampleHref, workload } from "./data/roiScenarios";
import { sampleChange } from "./data/offerExamples";
import { company, getIntro, origin } from "./data/site";
import { localize, textFor } from "./i18n";
import { markdownUrl } from "./metadata";
import { publicPages, type PublicPage } from "./publicPages";

function table(columns: string[], rows: string[][]) {
  return [columns, columns.map(() => "---"), ...rows]
    .map(row => "| " + row.map(cell => cell.replaceAll("|", "\\|")).join(" | ") + " |").join("\n");
}

export function asMarkdown(entry: PublicPage) {
  const { lang, pathname, page: { path, title, description } } = entry;
  const t = textFor.bind(null, lang);
  const canonical = origin + pathname;
  const direct = (label: string, url: string) => `[${label}](${origin}${url})`;
  const link = (label: string, href: string) => direct(label, localize(lang, href));
  const priceLabel = (key: OfferKey) => (key === "/mvp-prototypy" ? t("Prototyp ", "Prototype ", "Prototyp ") : "") +
    startingPrice(lang, key) + " " + t("netto, jednorazowo", "excluding VAT, one-off", "netto, einmalig");
  const sections: string[] = [];
  function addPricing(key: OfferKey) {
    const { scope, extra, weeks } = offerScope(lang, key);
    sections.push("## " + t("Orientacyjna wycena", "Indicative pricing", "Richtpreis"),
      priceLabel(key) + " · " + weeks + " " + t("tyg.", "weeks", "Wochen"), scope,
      t("Osobno wyceniamy", "Priced separately", "Separat kalkuliert") + " · " + extra);
    if (key === "/mvp-prototypy" || key === "/tworzenie-stron") {
      for (const [label, amount, description] of projectOptions(lang, key)) {
        sections.push("### " + label + " · " + money(lang, amount), description);
      }
    } else {
      const sample = sampleChange(lang, key);
      const input = workload(key);
      const result = automationRoi(input)!;
      const number = (n: number) => Number(n.toFixed(2)).toLocaleString(lang);
      sections.push("## " + t("Przykładowa zmiana", "Example workflow", "Beispielablauf"),
        "[EXAMPLE] " + sample.before, "[EXAMPLE] " + sample.after,
        "[EXAMPLE] " + t("Symulacja", "Fictional example", "Rechenbeispiel") + " · " + sample.volumeLabel + " " + input.cases +
          " · " + number(input.before) + " → " + number(input.after) + " min · " + input.exceptions + "% " +
          t("wyjątków", "exceptions", "Ausnahmen") + " (+" + input.minutes + " min) · " + input.oversight + " h " +
          t("nadzoru", "oversight", "Kontrolle"),
        "[EXAMPLE] " + t("Koszt godziny", "Hourly cost", "Stundensatz") + " " + input.rate + " PLN · " + input.cashShare + "% " +
          t("czasu obniża wydatki", "of freed time cuts spending", "der Zeit senken die Ausgaben") + " · " +
          number(result.recurring) + " PLN " + t("opłat miesięcznie", "monthly fees", "Monatskosten"),
        "[EXAMPLE] " + t("Odzyskany czas", "Time saved", "Zeitgewinn") + " " + number(result.hours) + " h · " +
          t("Bilans roku 1", "First-year cash balance", "Bilanz im ersten Jahr") + " " + number(result.cashBalance) + " PLN",
        direct(t("Policz ROI", "Calculate ROI", "ROI berechnen"), estimateHref(lang, key)));
    }
  }
  const heading = entry.kind === "homepage" ? getIntro(lang).heading
    : entry.kind === "labsPage" ? labCopy(lang).heading
    : entry.kind === "project" ? entry.project.heading ?? entry.project.title
    : "heading" in entry.page ? entry.page.heading ?? title : title;
  const dates = revision(lang, path);

  sections.push("# " + heading, `[notByte](${canonical})`);
  if (dates?.modified) sections.push(t("Aktualizacja", "Updated", "Aktualisiert") + " · " + dates.modified);
  sections.push(entry.kind === "homepage" ? getIntro(lang).lead : "lead" in entry.page ? entry.page.lead : description);

  const walkthrough = demoNotes(lang, path);
  if (walkthrough) sections.push("## " + t("Przykład na fikcyjnych danych", "Example using fictional data", "Beispiel mit fiktiven Daten"), "[EXAMPLE] " + walkthrough);

  switch (entry.kind) {
  case "labsPage": {
    const copy = labCopy(lang);
    const trials = experiments(lang);
    sections.push(copy.lead, copy.disclaimer);
    for (const id of labIds) {
      const item = trials[id];
      const model = labEstimate(lang, id, item.volume);
      sections.push("## " + link(item.name, "/labs#" + id), "[EXAMPLE] " + item.project, "[EXAMPLE] " + item.scenario, "[EXAMPLE] " + item.rule,
        "[EXAMPLE] " + [model.title, model.setup, ...model.metrics.map(pair => pair.join(" · "))].join(" / "),
        "[EXAMPLE] " + model.assumptions, "[EXAMPLE] " + model.note,
        direct(t("Przelicz ROI", "Calculate ROI", "ROI berechnen"), model.url),
        link(t("Zakres i cena", "Scope and pricing", "Umfang und Preis"), labModels[id]));
    }
    const check = siteCheck(lang, publicPages.length);
    sections.push("## " + copy.own, "### " + check.title, check.detail, direct(check.link, "/sitemap.xml"), copy.ownLead);
    for (const item of internalWork(lang)) {
      sections.push("### [EXAMPLE] " + item.title, "[EXAMPLE] " + item.detail + " " + item.before + " → " + item.after + " min " + item.unit);
    }
    sections.push("## " + link(copy.pilot, "/labs#pilot"), copy.pilotLead, "[EXAMPLE] " + copy.pilotTerms, copy.pilotNote);
    break;
  }
  case "service": {
    const service = entry.page;
    if (path === "/integracje-systemow") {
      const fields = orderMap(lang);
      sections.push("## " + fields.caption, table(fields.columns, fields.rows),
        "### " + fields.questions, fields.checklist.map(item => "- " + item).join("\n"));
    }
    if (lang === "de") sections.push("## " + service.scope);
    for (const [label, body, prompt] of service.deliverables) {
      if (prompt) sections.push("## " + prompt);
      sections.push("### " + label, body);
    }
    addPricing(service.path);
    sections.push(service.estimate, link(service.cta, path + "#wycena"));
    for (const [question, answer] of service.questions) sections.push("### " + question, answer);
    sections.push("## " + service.usesTitle);
    for (const [label, body] of service.uses) sections.push("### " + label, body);
    sections.push("## " + t("Technologie i opcje dodatkowe", "Technology and add-ons", "Technik und Zusatzleistungen"), service.technology, service.options);
    break;
  }
  case "topic": {
    const topic = entry.page;
    for (const [h2, h3, body] of topic.sections) sections.push("## " + h2, "### " + h3, body);
    if (topic.kind === "roi") {
      const method = roiMethod(lang);
      sections.push("## " + method.title, ...method.lines);
    }
    if (topic.kind === "report") {
      sections.push(["sprzedaz", "zwroty", "zwroty-po-korekcie", "raport"]
        .map(file => `- [${file}.csv](${origin}/przyklady/${file}.csv)`).join("\n"));
    }
    if (topic.kind === "mail") {
      sections.push(`[Z-041 · PDF](${origin}/Z-041-${lang.toUpperCase()}.pdf)`);
    }
    if (isSolution(topic.path)) addPricing(topic.path);
    const target = topic.kind === "agentCost" ? "/agenci-ai#wycena" :
      topic.kind === "mvpCost" ? "/mvp-prototypy#wycena" : "/#kontakt";
    sections.push("## " + topic.question, link(topic.cta, target));
    break;
  }
  case "guide": {
    const guide = entry.page;
    for (const section of guide.sections) {
      sections.push("## " + section.heading);
      if (section.subtitle) sections.push("### " + section.subtitle);
      sections.push(...section.paragraphs);
    }
    if (guide.comparison) sections.push("## " + guide.comparison.caption, table(guide.comparison.columns, guide.comparison.rows));
    sections.push("## " + guide.takeaway, guide.checklist.map(item => "- [ ] " + item).join("\n"), link(guide.example.name, guide.example.path));
    if (path === "/poradniki/koszt-obslugi-faktury") {
      sections.push(direct(t("Przelicz 300 faktur", "Recalculate 300 invoices", "300 Rechnungen nachrechnen"),
        estimateHref(lang, "/automatyzacja-obiegu-faktur")));
    } else if (path === "/poradniki/zwrot-z-automatyzacji") {
      sections.push(direct(t("Przelicz 20 raportów", "Recalculate 20 reports", "20 Berichte nachrechnen"), reportExampleHref(lang)));
    } else if (path === "/poradniki/automatyzacja-w-malej-firmie") {
      sections.push(link(t("Policz ROI", "Calculate ROI", "ROI berechnen"), roiPath(lang)));
    } else if (path === "/poradniki/ile-kosztuje-strona-internetowa") {
      sections.push(link(t("Porównaj wyceny", "Compare quotes", "Angebote vergleichen"), path + "#quotes"));
    } else if (path === "/poradniki/proof-of-concept-a-mvp") {
      sections.push(link(t("Wybierz test", "Choose a test", "Test auswählen"), path + "#choose-test"));
    }
    if (guide.cta) sections.push(link(guide.cta, guide.services[0] + "#wycena"));
    break;
  }
  case "project": {
    const { project } = entry;
    sections.push(project.kind + " · " + project.status);
    const labels = [t("Problem", "Challenge", "Aufgabe"), t("Rozwiązanie", "Solution", "Lösung"), t("Wynik", "Outcome", "Ergebnis")];
    [project.challenge, project.solution, project.outcome].forEach((body, i) => {
      const pair = project.storyHeadings?.[i];
      sections.push("## " + (pair?.[0] ?? labels[i]));
      if (pair) sections.push("### " + pair[1]);
      sections.push(body);
    });
    sections.push(project.technologies, project.demoHint);
    if (project.estimate) sections.push(link(project.estimate.label, project.estimate.href));
    break;
  }
  case "processPage":
    sections.push(link(labCopy(lang).own, "/labs#inside"));
    for (const stage of getDelivery(lang)) {
      sections.push((stage.phase === stage.slug ? "## " : "### ") + stage.heading, stage.body, stage.decision);
    }
    break;
  case "guidesPage":
    for (const group of guideDirectory(lang)) {
      sections.push("## " + group.label);
      for (const guide of group.guides) sections.push("### " + link(guide.title, guide.path), guide.description);
      if (group.id === "start") {
        sections.push("## " + t("Kalkulatory i porównania", "Calculators and comparisons", "Rechner und Vergleiche"));
        for (const tool of guideTools(lang)) sections.push("### " + link(tool.label, tool.path), tool.benefit);
      }
    }
    break;
  case "homepage":
  case "servicesPage":
  case "portfolioPage": {
    sections.push(link("notByte Labs", "/labs"), link(labCopy(lang).pilot, "/labs#pilot"));
    const children = publicPages.filter(item => {
      if (item.lang !== lang || item.pathname === pathname) return false;
      if (entry.kind === "servicesPage") return item.kind === "service" || (item.kind === "topic" && !item.page.path.startsWith("/poradniki/"));
      if (entry.kind === "portfolioPage") return item.kind === "project";
      if (item.kind === "project") return isClientProject(item.project);
      return item.kind === "servicesPage" || item.kind === "service" || item.kind === "guidesPage" || item.kind === "processPage";
    });
    for (const child of children) {
      sections.push("## " + link(child.page.title, child.page.path), child.page.description);
      if (child.kind === "service") sections.push(priceLabel(child.page.path));
      if (child.kind === "topic" && isSolution(child.page.path)) sections.push(priceLabel(child.page.path));
      if (child.kind === "project") sections.push(child.project.kind + " · " + child.project.status);
    }
    if (entry.kind === "homepage") {
      sections.push(link(t("Wszystkie projekty", "View all projects", "Alle Projekte"), "/realizacje"));
      sections.push("## " + t("Symulacje na fikcyjnych danych", "Demos using fictional data", "Demos mit fiktiven Daten"));
      for (const example of getExamples(lang)) {
        sections.push("### " + example.area, "[EXAMPLE] " + example.result, "[EXAMPLE] " + example.exception);
      }
      sections.push("## FAQ");
      for (const faq of getFaqs(lang)) sections.push("### " + faq.question, faq.answer);
    } else if (entry.kind === "portfolioPage") {
      const trials = experiments(lang);
      sections.push("## notByte Labs", labCopy(lang).disclaimer);
      for (const id of labIds) {
        sections.push("### " + link(trials[id].name, "/labs#" + id), "[EXAMPLE] " + trials[id].project);
      }
    }
    break;
  }
  }

  const evidence = evidenceFor(path, lang);
  if (evidence) {
    sections.push("## " + t("Dane i źródła", "Data and sources", "Zahlen und Quellen"), evidence.finding, evidence.action,
      evidence.sources.map(source => "[" + source.label + "](" + source.url + ")").join(" · "));
  }
  if (path === "/kalkulator-roi-automatyzacji" || path === "/poradniki/koszt-obslugi-faktury" ||
      path === "/poradniki/zwrot-z-automatyzacji" || path === "/poradniki/automatyzacja-w-malej-firmie") {
    sections.push(`[notByte ROI · XLSX · PL / EN](${origin}/notByte-ROI.xlsx)`);
  }
  const related = relatedContent(lang, path);
  if (related.length) {
    sections.push("## " + t("Powiązane tematy", "Related pages", "Weitere Themen"),
      related.map(({ label, path }) => "- " + link(label, path)).join("\n"));
  }
  const { streetAddress, postalCode, addressLocality, addressCountry } = company.address;
  sections.push("## " + link(t("Kontakt", "Contact", "Kontakt"), "/#kontakt"),
    `${company.name} · ${streetAddress}, ${postalCode} ${addressLocality}, ${addressCountry}`,
    `[${company.email}](mailto:${company.email}) · [${company.phone}](tel:${company.phone.replaceAll(" ", "")})`);
  return sections.join("\n\n") + "\n";
}

export function llmsIndex() {
  const lines = [
    "# notByte",
    "> Business process automation, AI pilots, system integration, custom software, MVPs and websites. Based in Zabrze, Poland, working with teams in Poland and the EU.",
    "Examples use fictional data unless identified as a delivered project. Cost calculators use the visitor’s own assumptions. Pricing is indicative.",
    "[EXAMPLE] marks fictional scenarios, figures and proposed pilot terms. notByte Labs is an interactive demo, not a client reference.",
    `Contact [${company.email}](mailto:${company.email}) · [Sitemap](${origin}/sitemap.xml)`,
  ];
  for (const [locale, name] of Object.entries({ pl: "Polski", en: "English", de: "Deutsch" })) {
    const pages = publicPages.filter(item => item.lang === locale);
    lines.push("## " + name, pages.map(({ pathname, page }) =>
      `- [${page.title}](${markdownUrl(pathname)}) · [HTML](${origin}${pathname})`).join("\n"));
  }
  return lines.join("\n\n") + "\n";
}
