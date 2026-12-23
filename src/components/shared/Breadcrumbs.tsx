import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { navigation } from "@/components/Navbar/copy";

type Props = {
  lang: Locale;
  current: string;
  parent?: "guides" | "work" | "services";
  className?: string;
};

export function Breadcrumbs({ lang, current, parent, className }: Props) {
  const links = [{ href: "/", name: navigation[lang].home }];
  if (parent === "services") links.push({ href: "/uslugi", name: navigation[lang].services });
  if (parent === "guides") links.push({ href: "/poradniki", name: textFor(lang, "Poradniki", "Guides", "Ratgeber") });
  if (parent === "work") links.push({ href: "/realizacje", name: textFor(lang, "Realizacje", "Projects", "Projekte") });
  return (
    <nav aria-label={textFor(lang, "Ścieżka strony", "Breadcrumb", "Seitenpfad")} className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 text-[13px] leading-5">
        {links.map(({ href, name }, i) => (
          <li key={href} className="flex items-center gap-2">
            <Link href={localize(lang, href)} prefetch={false}
              className="inline-flex min-h-11 items-center gap-1 text-[color:var(--muted)] hover:underline">
              {i === 0 && <ArrowLeft size={14} aria-hidden />}{name}
            </Link>
            <span className="text-[color:var(--accent)]" aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
