import Link from "next/link";
import { localize, regionalLocale, textFor, type Locale } from "@/lib/i18n";
import { revision } from "@/lib/data/editorial";

export function Byline({ lang, path }: { lang: Locale; path: string }) {
  const date = revision(lang, path)?.modified;
  return (
    <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-[13px] leading-5 text-[color:var(--muted)]">
      <Link prefetch={false} href={localize(lang, "/#team")} className="underline underline-offset-4">
        {textFor(lang, "Zespół notByte", "The notByte team", "Das notByte-Team")}
      </Link>
      {date && <span>· {textFor(lang, "Aktualizacja", "Updated", "Aktualisiert")}{" "}
        <time dateTime={date}>{new Intl.DateTimeFormat(regionalLocale[lang], {
          dateStyle: "medium", timeZone: "UTC",
        }).format(new Date(date))}</time>
      </span>}
    </div>
  );
}
