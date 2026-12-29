import { getGuides, type Guide } from "./data/guides";
import { getProjects } from "./data/projects/projectsData";
import { getServices, type LocalizedService } from "./data/services";
import { getSite } from "./data/site";
import { getTopics, type Topic } from "./data/topics";
import { locales, localize, type Locale } from "./i18n";
import { projectPage, type PageInfo } from "./metadata";
import type { ProjectData } from "./model/project";

type Entry =
  | { kind: "homepage" | "processPage" | "portfolioPage" | "guidesPage" | "servicesPage" | "labsPage"; page: PageInfo }
  | { kind: "project"; page: PageInfo; project: ProjectData }
  | { kind: "service"; page: LocalizedService }
  | { kind: "guide"; page: Guide }
  | { kind: "topic"; page: Topic };

export type PublicPage = Entry & { lang: Locale; pathname: string };

function entries(lang: Locale): Entry[] {
  const { homepage, guidesPage, portfolioPage, processPage, servicesPage, labsPage } = getSite(lang);
  return [
    { kind: "homepage", page: homepage },
    { kind: "labsPage", page: labsPage },
    { kind: "servicesPage", page: servicesPage },
    ...getServices(lang).map(page => ({ kind: "service" as const, page })),
    ...getTopics(lang).map(page => ({ kind: "topic" as const, page })),
    { kind: "portfolioPage", page: portfolioPage },
    ...getProjects(lang).map(project => ({ kind: "project" as const, project, page: projectPage(project) })),
    { kind: "processPage", page: processPage },
    { kind: "guidesPage", page: guidesPage },
    ...getGuides(lang).map(page => ({ kind: "guide" as const, page })),
    ...getTopics(lang, true).map(page => ({ kind: "topic" as const, page })),
  ];
}

// Only real translations have a page. Language-picker fallbacks are not URLs to publish.
export const publicPages: PublicPage[] = locales.flatMap(lang =>
  entries(lang).map(entry => ({ ...entry, lang, pathname: localize(lang, entry.page.path) }))
);

export function assetParams(extension: ".md" | ".png") {
  return publicPages
    .filter(({ kind }) => extension === ".md" || kind !== "project")
    .map(({ pathname }) => ({ slug: (pathname.slice(1) + extension).split("/") }));
}

export function assetPage(segments: string[], extension: ".md" | ".png") {
  const asset = "/" + segments.join("/");
  return publicPages.find(({ pathname, kind }) =>
    pathname + extension === asset && (extension === ".md" || kind !== "project")
  );
}
