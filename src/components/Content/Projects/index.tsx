import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectGrid } from "./ProjectGrid";
import { localize, textFor, type Locale } from "@/lib/i18n";

export default function ProjectSection({ lang }: { lang: Locale }) {
  return (
    <section id="work" aria-labelledby="work-heading" className="site-frame px-[var(--gutter)] py-[clamp(36px,4.2vw,72px)]">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <h2 id="work-heading" className="text-[clamp(1.75rem,2.85vw,2.75rem)] font-medium leading-tight tracking-[-0.045em]">
          {textFor(lang, "Wybrane realizacje", "Selected projects", "Ausgewählte Projekte")}
        </h2>
        <Link href={localize(lang, "/realizacje")} className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium">
          {textFor(lang, "Zobacz projekty i wypróbuj demo", "Explore projects and try the demos", "Projekte ansehen und Demos testen")}
          <ArrowUpRight size={17} aria-hidden="true" className="text-royal dark:text-coral motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
      <ProjectGrid lang={lang} />
    </section>
  );
}
