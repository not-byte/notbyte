import type { Metadata } from "next";
import { assetsFor, modified } from "./publication";
import { company, origin } from "./data/site";
import { defaultLocale, locales, localize, regionalLocale, type Locale } from "./i18n";

export interface PageInfo {
  path: string;
  title: string;
  description: string;
}

export function alternateUrls(path: string) {
  return {
    ...Object.fromEntries(locales.map(lang => [lang, origin + localize(lang, path)])),
    "x-default": origin + localize(defaultLocale, path),
  };
}

export function pageMetadata({ path, title, description }: PageInfo, lang: Locale): Metadata {
  const url = origin + localize(lang, path);
  const fullTitle = `${title} | ${company.name}`;
  const assets = assetsFor(lang, path);
  const image = {
    url: origin + assets.image,
    alt: fullTitle,
    width: 1200,
    height: 630,
  };
  return {
    title: { absolute: fullTitle },
    description,
    robots: { googleBot: { "max-image-preview": "large" } },
    alternates: { canonical: url, languages: alternateUrls(path), types: { "text/markdown": origin + assets.markdown } },
    openGraph: {
      locale: regionalLocale[lang].replace("-", "_"),
      alternateLocale: locales.filter(other => other !== lang).map(other => regionalLocale[other].replace("-", "_")),
      type: path.startsWith("/poradniki/") ? "article" : "website",
      ...(modified(path) && { modifiedTime: modified(path) }),
      url,
      siteName: company.name,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
