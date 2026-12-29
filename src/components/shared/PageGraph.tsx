import { figures } from "@/lib/publication";
import { evidenceFor } from "@/lib/data/guideEvidence";
import { revision } from "@/lib/data/editorial";
import { isSolution, startingPrices, type OfferKey } from "@/lib/data/servicePricing";
import { getTopics, type Topic } from "@/lib/data/topics";
import { guideDirectory, guideTools } from "@/lib/data/guideDirectory";
import { getSmallProjects } from "@/lib/data/projects/smallProjectsData";
import { getServices } from "@/lib/data/services";
import { company, getSite, origin } from "@/lib/data/site";
import { localize, regionalLocale, textFor, type Locale } from "@/lib/i18n";
import { ogUrl, type PageInfo } from "@/lib/metadata";

const organization = { "@id": origin + "/#organization" };
const website = { "@id": origin + "/#website" };

function priceSpecification(path: OfferKey) {
  return {
    "@type": "PriceSpecification", minPrice: startingPrices[path], priceCurrency: "PLN", valueAddedTaxIncluded: false,
  };
}

export function PageGraph({ page, lang }: { page: PageInfo; lang: Locale }) {
  const { guidesPage, portfolioPage, servicesPage } = getSite(lang);
  const url = origin + localize(lang, page.path);
  const root = origin + localize(lang, "/");
  const home = page.path === "/";
  const article = page.path.startsWith("/poradniki/");
  const serviceItems = [...getServices(lang), ...getTopics(lang).filter(topic => topic.kind !== "roi")];
  const collection = page.path === servicesPage.path ? serviceItems
    : page.path === guidesPage.path ? guideDirectory(lang).flatMap(group => group.guides)
    : page.path === portfolioPage.path ? getSmallProjects(lang).map(project => ({
      title: project.title, path: "/projects/" + project.id,
    })) : undefined;
  const parent = article ? guidesPage : page.path.startsWith("/projects/") ? portfolioPage
    : serviceItems.some(item => item.path === page.path) ? servicesPage : null;
  const areaServed = [
    "Zabrze", "Gliwice", "Katowice", textFor(lang, "Śląsk", "Silesia", "Schlesien"),
    textFor(lang, "Polska", "Poland", "Polen"), textFor(lang, "Unia Europejska", "European Union", "Europäische Union"),
  ];
  const image = ogUrl(localize(lang, page.path));
  const dates = revision(lang, page.path);
  const offers = getServices(lang).map(({ path, name, summary }) => {
    const serviceUrl = origin + localize(lang, path);
    return {
      "@type": "Offer",
      url: serviceUrl + "#wycena",
      priceSpecification: priceSpecification(path),
      itemOffered: {
        "@type": "Service",
        "@id": serviceUrl + "#service",
        url: serviceUrl, name, description: summary, provider: organization,
      },
    };
  });
  const offer = offers.find(({ itemOffered }) => itemOffered.url === url);
  const topic = "kind" in page ? page as Topic : undefined;
  const calculator = topic && ["roi", "agentCost", "mvpCost"].includes(topic.kind)
    ? { label: topic.heading, benefit: topic.lead, path: page.path + "#demo" }
    : article && guideTools(lang).find(item => item.path === page.path + "#quotes" || item.path === page.path + "#roi");
  const tool = calculator ? {
    "@type": "WebApplication",
    "@id": url + "#calculator",
    name: calculator.label, url: origin + localize(lang, calculator.path), applicationCategory: "BusinessApplication",
    description: calculator.benefit, operatingSystem: "Web", inLanguage: regionalLocale[lang],
    publisher: organization, isAccessibleForFree: true,
    featureList: topic?.sections.map(([, subtitle]) => subtitle),
  } : undefined;
  function mainEntity() {
    if (home) return organization;
    if (page.path === "/labs") return {
      "@type": "WebApplication", "@id": url + "#experiments",
      url: url + "#experiments", name: "notByte Labs", description: page.description,
      applicationCategory: "BusinessApplication", operatingSystem: "Web", isAccessibleForFree: true,
      publisher: organization, inLanguage: regionalLocale[lang],
    };
    if (collection) return {
      "@type": "ItemList",
      itemListElement: collection.map(({ title, path }, index) => ({
        "@type": "ListItem", position: index + 1, name: title, url: origin + localize(lang, path),
      })),
    };
    if (article) return {
      "@type": "Article",
      "@id": url + "#article",
      headline: "heading" in page && page.heading ? page.heading : page.title,
      url, image: figures(localize(lang, page.path)).map(asset => origin + asset), description: page.description,
      dateModified: dates?.modified, datePublished: dates?.published,
      author: organization, publisher: organization,
      mainEntityOfPage: { "@id": url + "#webpage" },
      inLanguage: regionalLocale[lang],
      hasPart: tool,
      citation: evidenceFor(page.path, lang)?.sources.map(source => source.url),
    };
    if (page.path.startsWith("/projects/")) return {
      "@type": "CreativeWork", "@id": url + "#project",
      name: page.title, url, image, description: page.description, creator: organization,
    };
    if (tool) return tool;
    if (topic) return {
      "@type": "Service", "@id": url + "#service", name: topic.heading,
      url, areaServed, serviceType: topic.topic, provider: organization, description: topic.description,
      offers: isSolution(topic.path) ? {
        "@type": "Offer", url: url + "#wycena", seller: organization,
        priceSpecification: priceSpecification(topic.path),
      } : undefined,
    };
    if (offer) return {
      ...offer.itemOffered,
      areaServed,
      serviceType: offer.itemOffered.name,
      offers: {
        "@type": "Offer", url: offer.url, seller: organization,
        priceSpecification: offer.priceSpecification,
      },
    };
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        ...organization,
        name: company.name,
        url: origin + "/",
        logo: origin + "/dark/android-chrome-512x512.png",
        email: company.email,
        telephone: company.phone.replaceAll(" ", ""),
        address: { "@type": "PostalAddress", ...company.address },
        areaServed,
        sameAs: Object.values(company.socials),
        hasOfferCatalog: home ? {
          "@type": "OfferCatalog",
          name: textFor(lang, "Usługi notByte", "notByte services", "Leistungen von notByte"),
          itemListElement: offers,
        } : undefined,
      },
      {
        "@type": "WebSite",
        ...website,
        name: company.name,
        url: origin + "/",
        inLanguage: Object.values(regionalLocale),
        publisher: organization,
      },
      {
        "@type": collection ? "CollectionPage" : "WebPage",
        "@id": url + "#webpage",
        url,
        name: page.title,
        description: page.description,
        inLanguage: regionalLocale[lang],
        dateModified: dates?.modified,
        image,
        isPartOf: website,
        publisher: organization,
        mainEntity: mainEntity(),
        breadcrumb: home ? undefined : {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: textFor(lang, "Strona główna", "Home", "Startseite"), item: root },
            ...(parent ? [{ "@type": "ListItem", position: 2, name: parent.title, item: origin + localize(lang, parent.path) }] : []),
            { "@type": "ListItem", position: parent ? 3 : 2, name: page.title, item: url },
          ],
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
