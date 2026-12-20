import { getGuides } from "@/lib/data/guides";
import { getProjects } from "@/lib/data/projects/projectsData";
import { getServices } from "@/lib/data/services";
import { company, getSite, origin } from "@/lib/data/site";
import { localize, regionalLocale, textFor, type Locale } from "@/lib/i18n";
import type { PageInfo } from "@/lib/metadata";
import { assetsFor, figures, modified } from "@/lib/publication";

const organization = { "@id": origin + "/#organization" };
const website = { "@id": origin + "/#website" };

export function PageGraph({ page, lang }: { page: PageInfo; lang: Locale }) {
    const { guidesPage, portfolioPage } = getSite(lang);
    const url = origin + localize(lang, page.path);
    const root = origin + localize(lang, "/");
    const home = page.path === "/";
    const article = page.path.startsWith("/poradniki/");
    const parent = article
        ? guidesPage
        : page.path.startsWith("/projects/")
          ? portfolioPage
          : null;
    const offers = getServices(lang).map(({ path, name, summary }) => ({
        "@type": "Offer",
        itemOffered: {
            "@type": "Service",
            "@id": origin + localize(lang, path) + "#service",
            url: origin + localize(lang, path),
            name,
            description: summary,
            provider: organization,
        },
    }));
    const list =
        page.path === guidesPage.path
            ? getGuides(lang)
            : page.path === portfolioPage.path
              ? getProjects(lang).map((p) => ({
                    title: p.title,
                    path: "/projects/" + p.id,
                }))
              : undefined;
    const mainEntity = list
        ? {
              "@type": "ItemList",
              itemListElement: list.map((p, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: p.title,
                  url: origin + localize(lang, p.path),
              })),
          }
        : article
          ? {
                "@type": "Article",
                "@id": url + "#article",
                headline: page.title,
                image: figures(localize(lang, page.path)).map(
                    (path) => origin + path,
                ),
                dateModified: modified(page.path),
                description: page.description,
                author: organization,
                publisher: organization,
                mainEntityOfPage: { "@id": url + "#webpage" },
                inLanguage: regionalLocale[lang],
            }
          : page.path.startsWith("/projects/")
            ? {
                  "@type": "CreativeWork",
                  "@id": url + "#project",
                  url,
                  name: page.title,
                  description: page.description,
                  creator: organization,
                  image: origin + assetsFor(lang, page.path).image,
              }
            : offers.find(({ itemOffered }) => itemOffered.url === url)
                  ?.itemOffered;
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
                areaServed: [
                    "Zabrze",
                    "Gliwice",
                    textFor(lang, "Śląsk", "Silesia", "Schlesien"),
                    textFor(lang, "Polska", "Poland", "Polen"),
                ],
                sameAs: Object.values(company.socials),
                hasOfferCatalog: home
                    ? {
                          "@type": "OfferCatalog",
                          name: textFor(
                              lang,
                              "Usługi notByte",
                              "notByte services",
                              "Leistungen von notByte",
                          ),
                          itemListElement: offers,
                      }
                    : undefined,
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
                "@type": list ? "CollectionPage" : "WebPage",
                "@id": url + "#webpage",
                url,
                name: page.title,
                description: page.description,
                inLanguage: regionalLocale[lang],
                isPartOf: website,
                publisher: organization,
                mainEntity: home ? organization : mainEntity,
                breadcrumb: home
                    ? undefined
                    : {
                          "@type": "BreadcrumbList",
                          itemListElement: [
                              {
                                  "@type": "ListItem",
                                  position: 1,
                                  name: textFor(
                                      lang,
                                      "Strona główna",
                                      "Home",
                                      "Startseite",
                                  ),
                                  item: root,
                              },
                              ...(parent
                                  ? [
                                        {
                                            "@type": "ListItem",
                                            position: 2,
                                            name: parent.title,
                                            item:
                                                origin +
                                                localize(lang, parent.path),
                                        },
                                    ]
                                  : []),
                              {
                                  "@type": "ListItem",
                                  position: parent ? 3 : 2,
                                  name: page.title,
                                  item: url,
                              },
                          ],
                      },
            },
        ],
    };
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
            }}
        />
    );
}
