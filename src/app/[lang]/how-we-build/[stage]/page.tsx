import { localize, type Locale } from "@/lib/i18n";
import { notFound, permanentRedirect } from "next/navigation";
import { delivery } from "@/lib/data/delivery";

// Keep links to the former standalone scenes pointing to the matching chapter.
export default async function PreviousScene({ params }: { params: Promise<{ lang: Locale; stage: string }> }) {
  const { stage, lang } = await params;
  const slug = stage === "verify" ? "review" : stage;
  if (!delivery.some((chapter) => chapter.slug === slug)) notFound();
  permanentRedirect(localize(lang, `/how-we-build#${slug}`));
}
