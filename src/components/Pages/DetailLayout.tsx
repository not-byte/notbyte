import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import ContactLink from "@/components/shared/ContactLink";
import { ProjectArt } from "@/components/shared/ProjectArt";
import type { ProjectData, SmallProject } from "@/lib/model/project";
import { localize, textFor, type Locale } from "@/lib/i18n";
import styles from "./Project/project.module.css";

export function DetailHero({ lang, project, children }: { lang: Locale; project: ProjectData; children: ReactNode }) {
  return (
    <header className={`site-hero isolate ${styles.hero}`} data-kind="project">
      <Header ambient />
      <div className={`site-frame ${styles.intro}`}>
        <Link href={localize(lang, "/realizacje")} prefetch={false} className={styles.back}>
          <ArrowLeft size={15} aria-hidden="true" /> {textFor(lang, "Wszystkie realizacje", "All projects", "Alle Projekte")}
        </Link>
        <div>
          <p className={styles.label}>{project.kind} · {project.status}</p>
          <h1>{project.title}<span aria-hidden="true" className="text-coral">_</span></h1>
          <p className={styles.description}>{project.description}</p>
          <a className={styles.read} href="#project-story">
            {textFor(lang, "Jak to działa", "How it works", "So funktioniert es")} <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        {children}
      </div>
    </header>
  );
}

export function ProjectFooter({ lang, next, question }: { lang: Locale; next: SmallProject; question: string }) {
  return (
    <section className={`site-glow ${styles.close}`} aria-labelledby="enquiry-title">
      <div className={`site-frame ${styles.handoff}`}>
        <div>
          <h2 id="enquiry-title" className={styles.heading}>{question}</h2>
          <ContactLink className="mt-6 h-11 px-5 text-sm" />
        </div>
        <Link href={localize(lang, `/projects/${next.id}`)} className={styles.next}>
          <GlitchSweep surface="project" />
          <div>
            <span className={styles.label}>{textFor(lang, "Następny projekt", "Next project", "Nächstes Projekt")}</span>
            <span className={styles.nextTitle}>
              {next.title}
              <ArrowUpRight size={21} aria-hidden="true" />
            </span>
          </div>
          <div className={styles.miniArt}><ProjectArt id={next.id} /></div>
        </Link>
      </div>
    </section>
  );
}
