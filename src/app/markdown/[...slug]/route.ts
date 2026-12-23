import { origin } from "@/lib/data/site";
import { asMarkdown } from "@/lib/markdown";
import { assetPage, assetParams } from "@/lib/publicPages";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return assetParams(".md");
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const entry = assetPage((await params).slug, ".md");
  if (!entry) return new Response(null, { status: 404 });
  return new Response(asMarkdown(entry), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Link": `<${origin}${entry.pathname}>; rel="canonical"`,
      "X-Robots-Tag": "noindex",
    },
  });
}
