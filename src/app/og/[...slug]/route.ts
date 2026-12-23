import { assetPage, assetParams } from "@/lib/publicPages";
import { pageOgImage } from "@/UI/og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return assetParams(".png");
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const entry = assetPage((await params).slug, ".png");
  if (!entry) return new Response(null, { status: 404 });
  return pageOgImage(entry);
}
