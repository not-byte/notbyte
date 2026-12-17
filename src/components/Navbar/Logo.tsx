import Link from "next/link";
import { logoPath } from "@/lib/constants/brand";
import { localize, type Locale } from "@/lib/i18n";
import { navigation } from "./copy";

export default function Logo({ lang }: { lang: Locale }) {
  return (
    <Link
      href={localize(lang, "/")}
      prefetch={false}
      aria-label={`notByte – ${navigation[lang].home}`}
      className="block w-fit text-[color:var(--ink)] outline-offset-4"
    >
      <svg aria-hidden="true" viewBox="0 0 5 5" width="30" height="30" fill="currentColor">
        <path fillRule="evenodd" d={logoPath} />
      </svg>
    </Link>
  );
}
