import type { MetadataRoute } from "next";
import { modified } from "@/lib/publication";
import { guidesPage, homepage, origin, portfolioPage, processPage } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { guides } from "@/lib/data/guides";
import { smallProjects } from "@/lib/data/projects/smallProjectsData";
import { locales, localize } from "@/lib/i18n";
import { alternateUrls } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    homepage.path,
    ...services.map(({ path }) => path),
    portfolioPage.path,
    processPage.path,
    ...smallProjects.map(({ id }) => `/projects/${id}`),
    guidesPage.path,
    ...guides.map(({ path }) => path),
  ];
  return paths.flatMap(path => locales.map(lang => ({
    url: origin + localize(lang, path),
    ...(modified(path) && { lastModified: modified(path) }),
    alternates: { languages: alternateUrls(path) },
  })));
}
