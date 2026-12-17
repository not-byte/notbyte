"use client";

import { FiSun, FiMoon } from "react-icons/fi";
import { useLocale, useTheme } from "@/lib/providers";

const text = {
  pl: { action: "Włącz ", dark: "ciemny motyw", light: "jasny motyw" },
  en: { action: "Switch to ", dark: "dark mode", light: "light mode" },
  de: { action: "", dark: "Dunkler Modus", light: "Heller Modus" },
};

export default function ThemeSwitch({ compact = false }: { compact?: boolean }) {
  const lang = useLocale();
  const { action, dark, light } = text[lang];
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={`inline-flex h-10 items-center text-[13px] transition-colors hover:text-[color:var(--ink)] ${compact ? "w-9 justify-center" : ""}`}
    >
      <span className="inline-flex items-center gap-2 dark:hidden">
        <FiMoon size={compact ? 18 : 16} aria-hidden="true" />
        <span className={compact ? "sr-only" : undefined}><span className="sr-only">{action}</span>{dark}</span>
      </span>
      <span className="hidden items-center gap-2 dark:inline-flex">
        <FiSun size={compact ? 18 : 16} aria-hidden="true" />
        <span className={compact ? "sr-only" : undefined}><span className="sr-only">{action}</span>{light}</span>
      </span>
    </button>
  );
}
