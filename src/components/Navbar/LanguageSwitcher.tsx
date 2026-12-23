"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import DropdownDetails from "../shared/DropdownDetails";
import { hasTranslation, localeCookie, locales, localize, type Locale } from "@/lib/i18n";
import { preferenceDays } from "@/lib/preferences";
import { useLocale } from "@/lib/providers";
import { navigation } from "./copy";

const names = { pl: "Polski", en: "English", de: "Deutsch" };

function remember(lang: Locale) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  try {
    document.cookie = `${localeCookie}=${lang}; Path=/; Max-Age=${preferenceDays * 86400}; SameSite=Lax${secure}`;
  } catch {
    // The explicit language in the link still works when storage is disabled.
  }
}

type Props = { variant?: "navbar"; pathname: string } | { variant: "footer"; pathname?: never };

export default function LanguageSwitcher({ pathname, variant }: Props) {
  const lang = useLocale();
  const currentPath = usePathname();
  const source = pathname ?? currentPath ?? "/";
  const missing = !hasTranslation(source) || localize(lang, source) !== source;
  const footer = variant === "footer";
  const currentLabel = footer ? names[lang] : lang.toUpperCase();

  return (
    <DropdownDetails className="group relative">
      <summary
        aria-label={`${currentLabel} · ${navigation[lang].language}`}
        className={`flex min-w-11 cursor-pointer list-none items-center justify-center font-medium [&::-webkit-details-marker]:hidden ${footer
          ? "h-9 gap-2.5 bg-periwinkle-100 px-4 text-xs text-gray-500 hover:bg-periwinkle-200"
          : "h-11 gap-1 text-[13px] hover:text-royal dark:hover:text-coral"}`}
      >
        {footer && <Globe size={17} aria-hidden="true" />}
        {currentLabel}
        <ChevronDown size={footer ? 18 : 14} className="group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ul className={`absolute z-10 w-36 border border-[var(--line)] bg-[var(--page-bg)] p-1 text-sm text-[color:var(--ink)] shadow-lg ${footer
        ? "bottom-[calc(100%+4px)] right-0"
        : "-left-2 top-[calc(100%+4px)] sm:left-auto sm:right-0"}`}>
        {locales.map((locale) => (
          <li key={locale}>
            <a
              href={localize(locale, missing ? "/" : source)}
              lang={locale}
              hrefLang={locale}
              aria-current={lang === locale ? "page" : undefined}
              className="flex min-h-11 items-center justify-between px-3 hover:bg-[var(--panel)] focus-visible:bg-[var(--panel)]"
              onClick={(event) => {
                remember(locale);
                // The fragment can change without navigation (e.g. demos and process steps).
                event.currentTarget.href = localize(locale, missing ? "/" : location.pathname + location.search + location.hash);
                event.currentTarget.closest("details")?.removeAttribute("open");
              }}
            >
              {names[locale]}
              {lang === locale && <Check size={16} aria-hidden="true" className="text-royal dark:text-coral" />}
            </a>
          </li>
        ))}
      </ul>
    </DropdownDetails>
  );
}
