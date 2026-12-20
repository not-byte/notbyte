"use client";

import { useLocale } from "@/lib/providers";
import { localize, textFor } from "@/lib/i18n";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";

export default function NotFoundTemplate() {
  const lang = useLocale();
  return (
    <main id="main" className="site-hero isolate">
      <span id="missing-page" hidden />
      <Header ambient />
      <div className="site-frame flex min-h-[60svh] flex-col items-center justify-center px-[var(--gutter)] py-20 text-center">
        <p className="mb-5 text-sm font-medium tracking-wide">
          404<span aria-hidden="true" className="text-coral">_</span>
        </p>
        <h1 className="text-[clamp(2rem,4vw,4rem)] font-[450] leading-tight tracking-[-0.05em]">
          {textFor(lang, "Nie znaleźliśmy tej strony", "Page not found", "Seite nicht gefunden")}
        </h1>
        <p className="mt-4 max-w-md text-balance text-sm leading-relaxed">{textFor(lang, "Sprawdź adres lub wróć na stronę główną.", "Check the address or go back to the homepage.", "Prüfen Sie die Adresse oder kehren Sie zur Startseite zurück.")}</p>
        <Link
          href={localize(lang, "/")}
          className="relative isolate mt-8 inline-flex h-10 items-center gap-3 bg-[var(--ink)] px-5 text-sm font-medium text-[color:var(--page-bg)] dark:[&>canvas]:mix-blend-multiply"
        >
          <GlitchSweep surface="button" />
          <ArrowLeft size={16} aria-hidden="true" />
          {textFor(lang, "Wróć na stronę główną", "Back to home", "Zur Startseite")}
        </Link>
      </div>
    </main>
  );
}
