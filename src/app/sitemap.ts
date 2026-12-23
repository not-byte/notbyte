import type { MetadataRoute } from "next";
import { revision } from "@/lib/data/editorial";
import { origin } from "@/lib/data/site";
import { alternateUrls } from "@/lib/metadata";
import { publicPages } from "@/lib/publicPages";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(({ page, lang, pathname }) => ({
    url: origin + pathname,
    lastModified: revision(lang, page.path)?.modified,
    alternates: { languages: alternateUrls(page.path) },
  }));
}
