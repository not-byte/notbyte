import { localize, type Locale } from "@/lib/i18n";
import { notFound, permanentRedirect } from "next/navigation";
import { profiles } from "@/lib/data/profile/profileData";

export default async function PreviousProfile({ params }: { params: Promise<{ lang: Locale; profileID: string }> }) {
  const { profileID, lang } = await params;
  const person = profiles.find(({ id }) => id === profileID);
  if (!person) notFound();

  permanentRedirect(localize(lang, `/#team-${person.stage}`));
}
