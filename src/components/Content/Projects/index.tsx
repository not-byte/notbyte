import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectGrid } from "./ProjectGrid";
import About from "../Plans";
import { localize, textFor, type Locale } from "@/lib/i18n";

export default function ProjectSection({ lang }: { lang: Locale }) {
  return (
    <section id="work" aria-labelledby="work-heading" className="site-frame px-[var(--gutter)] py-[clamp(32px,3.8vw,60px)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <h2 id="work-heading" className="text-[clamp(1.75rem,2.85vw,2.75rem)] font-medium leading-tight tracking-[-0.045em]">
          {textFor(lang, "Projekty dla klientów", "Client projects", "Kundenprojekte")}
        </h2>
        <Link href={localize(lang, "/realizacje")} className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium">
          {textFor(lang, "Wszystkie projekty", "View all projects", "Alle Projekte")}
          <ArrowUpRight size={17} aria-hidden="true" className="text-royal dark:text-coral motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
      <ProjectGrid lang={lang} />
      <About lang={lang} />
    </section>
  );
}
