import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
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
        <Breadcrumbs lang={lang} parent="work" current={project.title} className={styles.back} />
        <div>
          <p className={styles.label}>{project.kind} · {project.status}</p>
          <h1>{project.heading ?? project.title}</h1>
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

export function ProjectFooter({ lang, next, question, estimate }: { lang: Locale; next: SmallProject; question: string; estimate?: ProjectData["estimate"] }) {
  return (
    <section className={`site-glow ${styles.close}`} aria-labelledby="enquiry-title">
      <div className={`site-frame ${styles.handoff}`}>
        <div>
          <h2 id="enquiry-title" className={styles.heading}>{question}</h2>
          <ContactLink className="mt-6 px-5 text-sm" href={estimate && localize(lang, estimate.href)} label={estimate?.label} />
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
