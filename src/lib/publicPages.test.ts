import { expect, it } from "@jest/globals";
import sitemap from "@/app/sitemap";
import { origin } from "./data/site";
import { asMarkdown, llmsIndex } from "./markdown";
import { markdownUrl, ogUrl, pageMetadata } from "./metadata";
import { assetPage, assetParams, publicPages } from "./publicPages";

it("keeps all public formats in sync without inventing regional translations", () => {
  const paths = publicPages.map(entry => entry.pathname);
  const links = sitemap().map(entry => entry.url);
  const index = llmsIndex();
  expect(paths.map(path => origin + path)).toEqual(links);
  expect(new Set(paths.map(ogUrl)).size).toBe(paths.length);
  for (const entry of publicPages) {
    const { page, lang, pathname } = entry;
    const markdown = asMarkdown(entry);
    const meta = pageMetadata(page, lang);
    expect(markdown).toContain(origin + pathname);
    expect(markdown).not.toContain("undefined");
    expect(index).toContain(markdownUrl(pathname));
    expect(meta.alternates?.types?.["text/markdown"]).toEqual(markdownUrl(pathname));
    expect(meta.openGraph?.images).toEqual(meta.twitter?.images);
    expect(meta.openGraph?.images).toEqual([expect.objectContaining({ url: ogUrl(pathname), width: 1200, height: 630 })]);
    for (const match of markdown.matchAll(/\]\(https:\/\/notbyte\.com(\/[^)]*)\)/g)) {
      const url = new URL(match[1], origin);
      if (url.pathname !== "/sitemap.xml" && !/\.(?:pdf|csv|xlsx)$/.test(url.pathname)) expect(paths).toContain(url.pathname);
    }
  }
  expect(index).not.toContain("/de/ai-email-automation");
  expect(assetPage(["pl", "excel-to-web-app.md"], ".md")).toBeUndefined();
  expect(assetPage(["en", "guides", "ile-kosztuje-agent-ai.md"], ".md")).toBeUndefined();
});

it("resolves every generated asset while keeping project-specific image routes", () => {
  for (const ext of [".md", ".png"] as const) {
    const params = assetParams(ext);
    expect(params).toHaveLength(ext === ".md" ? 87 : 78);
    for (const { slug } of params) {
      expect(assetPage(slug, ext)?.pathname + ext).toBe("/" + slug.join("/"));
    }
  }
  expect(assetPage(["en", "projects", "tournament.png"], ".png")).toBeUndefined();
  expect(ogUrl("/en/projects/tournament")).toBe(origin + "/en/projects/tournament/opengraph-image");
});

it("distinguishes sample scenarios, prices and approved scope when read without JavaScript", () => {
  const text = (pathname: string) => asMarkdown(publicPages.find(page => page.pathname === pathname)!);
  expect(text("/en/ai-email-automation")).toContain("Z-042");
  expect(text("/en/ai-email-automation")).toContain("/Z-041-EN.pdf");
  expect(text("/pl/kalkulator-roi-automatyzacji")).toContain("ROI = bilans /");
  expect(text("/en/automation-roi-calculator")).toContain("notByte-ROI.xlsx");
  expect(text("/pl/automatyzacja-raportow-excel")).toContain("zwroty-po-korekcie.csv");
  expect(text("/en/process-automation")).toContain("from PLN 3,000");
  expect(text("/en/guides/business-website-cost")).toContain("/en/web-development#wycena");
  expect(text("/en/projects/eureka")).toContain("Delivered");
  expect(text("/en/projects/tournament")).toContain("Delivered");
  expect(text("/en/projects/post_manager")).toContain("In development");
  expect(text("/en")).toContain("/en/projects/tournament");
  expect(text("/en")).toContain("/en/projects/eureka");
  expect(text("/en")).not.toContain("/en/projects/post_manager");
  expect(text("/en/work")).toContain("/en/projects/post_manager");
});

it("labels numerical walkthroughs in each guide translation and keeps evidence separate", () => {
  const examples = publicPages.filter(entry => entry.kind === "guide" &&
    ["/poradniki/zwrot-z-automatyzacji", "/poradniki/koszt-obslugi-faktury"].includes(entry.page.path));
  expect(examples).toHaveLength(6);
  for (const entry of examples) {
    if (entry.kind !== "guide") continue;
    expect(entry.page.lead).toMatch(/^\[EXAMPLE\] /);
    const text = asMarkdown(entry);
    expect(text).toContain(entry.page.lead);
    expect(text.match(/\[EXAMPLE\] /g)?.length).toBeGreaterThanOrEqual(5);
    expect(entry.page.description).not.toContain("[EXAMPLE]");
  }
});
