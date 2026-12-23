import type { ProjectData } from "./model/project";
import type { Metadata } from "next";
import { revision } from "./data/editorial";
import { company, origin } from "./data/site";
import { defaultLocale, translations, localize, regionalLocale, type Locale } from "./i18n";

export interface PageInfo {
  path: string;
  title: string;
  description: string;
}

export function projectPage(project: ProjectData) {
  return { path: `/projects/${project.id}`, title: project.pageTitle, description: project.description };
}

export function alternateUrls(path: string) {
  const available = translations(path);
  return {
    ...Object.fromEntries(available.map(lang => [lang, origin + localize(lang, path)])),
    "x-default": origin + localize(available.includes(defaultLocale) ? defaultLocale : available[0], path),
  };
}

export function markdownUrl(pathname: string) {
  return origin + "/markdown/" + pathname.slice(1).replaceAll("/", "--") + ".md";
}

export function ogUrl(pathname: string) {
  return origin + "/cards/" + pathname.slice(1).replaceAll("/", "--") + ".png";
}

export function pageMetadata({ path, title, description }: PageInfo, lang: Locale): Metadata {
  const pathname = localize(lang, path);
  const url = origin + pathname;
  const fullTitle = `${title} | ${company.name}`;
  const dates = revision(lang, path);
  const image = {
    url: ogUrl(pathname),
    alt: fullTitle,
    width: 1200,
    height: 630,
  };
  return {
    title: { absolute: fullTitle },
    description,
    robots: { googleBot: { "max-image-preview": "large" } },
    alternates: { canonical: url, languages: alternateUrls(path), types: { "text/markdown": markdownUrl(pathname) } },
    openGraph: {
      locale: regionalLocale[lang].replace("-", "_"),
      alternateLocale: translations(path).filter(other => other !== lang).map(other => regionalLocale[other].replace("-", "_")),
      ...(path.startsWith("/poradniki/") ? {
        type: "article" as const,
        modifiedTime: dates?.modified,
        publishedTime: dates?.published,
        authors: [origin + localize(lang, "/")],
      } : { type: "website" as const }),
      url,
      siteName: company.name,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
