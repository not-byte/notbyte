import { guideDirectory } from "@/lib/data/guideDirectory";
import { evidenceFor } from "@/lib/data/guideEvidence";
import { describe, expect, it, jest } from "@jest/globals";
import { render } from "@testing-library/react";
import sitemap from "@/app/sitemap";
import Footer from "@/components/Footer";
import { getProjects } from "@/lib/data/projects/projectsData";
import { getSite, origin } from "@/lib/data/site";
import { getTopics } from "@/lib/data/topics";
import { getGuides } from "@/lib/data/guides";
import { getServices } from "@/lib/data/services";
import { isSolution, startingPrices } from "@/lib/data/servicePricing";
import { revision } from "@/lib/data/editorial";
import { locales, localize, logicalPath, regionalLocale, translations } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { PageGraph } from "./PageGraph";

jest.mock("@/components/Pages/Project", () => () => null);
const { default: ProjectPage, generateMetadata } = jest.requireActual<
  typeof import("@/app/[lang]/projects/[projectID]/page")
>("@/app/[lang]/projects/[projectID]/page");

function graphNode(container: HTMLElement, type: string) {
  const json = container.querySelector('script[type="application/ld+json"]')?.textContent;
  const schema = JSON.parse(json || "{}");
  expect(schema["@context"]).toBe("https://schema.org");
  return schema["@graph"].find((node: { "@type": string }) => node["@type"] === type);
}

describe("Public page metadata", () => {
  it("publishes every translation exactly once with reciprocal language links", () => {
    const entries = sitemap();
    const urls = new Set(entries.map(entry => entry.url));
    expect(urls.size).toBe(84);
    expect(entries).toHaveLength(urls.size);
    for (const { url, alternates } of entries) {
      const languages = alternates?.languages;
      expect(languages?.["x-default"]).toBe(languages?.en ?? languages?.pl);
      for (const lang of locales) {
        if (!translations(new URL(url).pathname).includes(lang)) {
          expect(languages?.[lang]).toBeUndefined();
          continue;
        }
        const sibling = origin + localize(lang, new URL(url).pathname);
        expect(languages?.[lang]).toBe(sibling);
        expect(urls.has(sibling)).toBe(true);
        expect(logicalPath(new URL(sibling).pathname)).toBe(logicalPath(new URL(url).pathname));
      }
    }
  });

  for (const lang of locales) {
    const site = getSite(lang);
    const guides = getGuides(lang);
    const services = getServices(lang);
    it(`matches ${lang} canonicals, titles and descriptions to the sitemap`, async () => {
      const projects = await Promise.all(getProjects(lang).map(({ id }) =>
        generateMetadata({ params: Promise.resolve({ lang, projectID: id }) })
      ));
      const pages = [
        ...[...Object.values(site), ...services, ...guides, ...getTopics(lang), ...getTopics(lang, true)].map(page => pageMetadata(page, lang)),
        ...projects,
      ];
      const canonicals = pages.map(page => page.alternates?.canonical).sort();
      expect(new Set(pages.map(page => JSON.stringify(page.title))).size).toBe(pages.length);
      expect(new Set(pages.map(page => page.description)).size).toBe(pages.length);
      const items = sitemap().filter(entry => entry.url === entry.alternates?.languages?.[lang]);
      expect(items.map(entry => entry.url).sort()).toEqual(canonicals);
      for (const page of pages) {
        const item = items.find(entry => entry.url === page.alternates?.canonical);
        expect(page.alternates?.languages).toEqual(item?.alternates?.languages);
      }
    });

    it(`lists the right ${lang} articles and uses editorial dates consistently`, () => {
      const articles = [...guides, ...getTopics(lang, true)];
      const { container } = render(<PageGraph lang={lang} page={site.guidesPage} />);
      const collection = graphNode(container, "CollectionPage").mainEntity;
      expect(collection["@type"]).toBe("ItemList");
      expect(collection.itemListElement).toHaveLength(articles.length);
      const ordered = guideDirectory(lang).flatMap(group => group.guides);
      expect(ordered.map(g => g.path).sort()).toEqual(articles.map(g => g.path).sort());
      for (const [i, item] of ordered.entries()) {
        const guide = articles.find(g => g.path === item.path)!;
        const { container } = render(<PageGraph lang={lang} page={guide} />);
        const article = graphNode(container, "WebPage").mainEntity;
        expect(article["@type"]).toBe("Article");
        const evidence = evidenceFor(guide.path, lang)!;
        expect(evidence.sources.length).toBeGreaterThan(0);
        expect(article.citation).toEqual(evidence.sources.map(s => s.url));
        expect(article.url).toBe(collection.itemListElement[i].url);
        expect(article.dateModified).toBe(revision(lang, guide.path)?.modified);
        expect(article.datePublished).toBe(revision(lang, guide.path)?.published);
        expect(article.author["@id"]).toBe(origin + "/#organization");
        const anchor = "kind" in guide ? "#demo"
          : guide.path === "/poradniki/ile-kosztuje-strona-internetowa" ? "#quotes"
          : lang === "de" && guide.path === "/poradniki/automatyzacja-w-malej-firmie" ? "#roi" : null;
        if (anchor) expect(article.hasPart).toMatchObject({ "@type": "WebApplication", url: article.url + anchor });
        else expect(article.hasPart).toBeUndefined();
      }
      for (const topic of getTopics(lang)) {
        const { container } = render(<PageGraph lang={lang} page={topic} />);
        const graph = graphNode(container, "WebPage");
        expect(graph.mainEntity["@type"]).toBe(topic.kind === "roi" ? "WebApplication" : "Service");
        if (isSolution(topic.path)) {
          expect(graph.breadcrumb.itemListElement[1].item).toBe(origin + localize(lang, "/uslugi"));
          expect(graph.mainEntity.offers.priceSpecification.minPrice).toBe(startingPrices[topic.path]);
          expect(graph.mainEntity.offers.url).toBe(graph.url + "#wycena");
        }
      }
    });

    it(`links every ${lang} offer from the footer`, () => {
      const { container } = render(<><Footer lang={lang} /><PageGraph lang={lang} page={site.homepage} /></>);
      const company = graphNode(container, "Organization");
      const offers = company.hasOfferCatalog.itemListElement;
      expect(offers).toHaveLength(services.length);
      services.forEach(({ path, name, summary }, index) => {
        const href = localize(lang, path);
        const link = container.querySelector(`footer nav a[href="${href}"]`);
        expect(link?.textContent).toBe(name);
        const service = offers[index].itemOffered;
        expect(service.name).toBe(name);
        expect(service.description).toBe(summary);
        expect(service.url).toBe(origin + href);
        expect(service.provider["@id"]).toBe(company["@id"]);
      });
    });

    it(`links ${lang} services to guides and project previews to the correct portfolio`, async () => {
      for (const service of services) {
        const { container } = render(<PageGraph lang={lang} page={service} />);
        const page = graphNode(container, "WebPage");
        expect(page.inLanguage).toBe(regionalLocale[lang]);
        expect(page.mainEntity["@type"]).toBe("Service");
        expect(page.mainEntity.url).toBe(page.url);
        const price = startingPrices[service.path];
        expect(page.mainEntity.offers.url).toBe(page.url + "#wycena");
        expect(page.mainEntity.offers.priceSpecification).toEqual(price ? {
          "@type": "PriceSpecification", priceCurrency: "PLN", minPrice: price, valueAddedTaxIncluded: false,
        } : undefined);
        expect(guides.some(guide => guide.services.includes(service.path))).toBe(true);
        expect(services.some(other => other.path === service.related)).toBe(true);
      }
      const props = { params: Promise.resolve({ lang, projectID: "tournament" }) };
      const metadata = await generateMetadata(props);
      const canonical = metadata.alternates?.canonical;
      const { container } = render(await ProjectPage(props));
      const page = graphNode(container, "WebPage");
      expect(metadata.openGraph?.url).toBe(canonical);
      expect(metadata.openGraph?.description).toBe(metadata.description);
      expect(page.url).toBe(canonical);
      expect(page.description).toBe(metadata.description);
      expect(page.breadcrumb.itemListElement[1].item).toBe(origin + localize(lang, site.portfolioPage.path));
      expect(page.breadcrumb.itemListElement[2].item).toBe(canonical);
    });
  }
});
