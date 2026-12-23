import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSmallProjects } from "@/lib/data/projects/smallProjectsData";
import { localize, textFor, type Locale } from "@/lib/i18n";
import type { ProjectData } from "@/lib/model/project";
import { ProjectArt } from "@/components/shared/ProjectArt";
import { DetailHero, ProjectFooter } from "../DetailLayout";
import { ArchiveLink, Gallery } from "./components/Gallery";
import { Collaborators } from "./components/Collaborators";
import { Milestones } from "./components/Milestones";
import { Banner } from "./components/Banner";
import styles from "./project.module.css";

export default function ProjectDetails({ lang, project }: { lang: Locale; project: ProjectData }) {
  const projects = getSmallProjects(lang);
  const index = projects.findIndex(({ id }) => id === project.id);
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main">
      <DetailHero lang={lang} project={project}>
        <Banner id={project.id} />
      </DetailHero>
      <div className={`site-frame ${styles.content}`}>
        <section className={styles.story} id="project-story" aria-labelledby="story-title">
          <div className={styles.art}><ProjectArt id={project.id} /></div>
          <div>
            {project.storyHeadings ? project.storyHeadings.map(([heading, subheading], index) => (
              <section key={heading} className={index === 0 ? "" : "mt-8"}>
                <h2 className={styles.heading} id={index === 0 ? "story-title" : undefined}>{heading}</h2>
                <h3 className="mt-3 font-medium">{subheading}</h3>
                <p>{[project.challenge, project.solution, project.outcome][index]}</p>
              </section>
            )) : (
              <>
                <h2 className={styles.heading} id="story-title">{project.sectionTitle}</h2>
                <p>{project.challenge}</p>
                <p>{project.solution}</p>
                <p>{project.outcome}</p>
              </>
            )}
            <dl className="mt-5 border-t border-[var(--line)] pt-4 text-sm leading-relaxed">
              <dt className="font-medium">{textFor(lang, "Technologie", "Technologies", "Technologien")}</dt>
              <dd className="text-[color:var(--muted)]">{project.technologies}</dd>
            </dl>
            <div className={styles.links}>
              {project.archiveLabel && (
                <ArchiveLink label={project.archiveLabel} src={project.bannerUrl} alt={project.bannerAlt} />
              )}
              <Link prefetch={false} href={localize(lang, project.id === "tournament" ? "/poradniki/proof-of-concept-a-mvp" : "/poradniki/automatyzacja-w-malej-firmie")}>
                {project.id === "tournament" ? textFor(lang, "Od prototypu do MVP", "From prototype to MVP", "Vom Prototyp zum MVP") : textFor(lang,"Jak wybrać proces do automatyzacji","Choosing a process to automate","Einen Prozess für die Automatisierung auswählen")}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              {project.related.map(({ href, label }) => (
                <Link key={href} href={localize(lang, href)}>{label} <ArrowUpRight size={16} aria-hidden="true" /></Link>
              ))}
            </div>
            {project.milestones && <Milestones lang={lang} milestones={project.milestones} />}
          </div>
        </section>

        {project.gallery.length > 0 && (
          <section aria-labelledby="gallery-title">
            <h2 className={`${styles.heading} mb-6`} id="gallery-title">
              {textFor(lang, "Zdjęcia z turnieju w Knurowie", "Photos from the tournament in Knurów", "Fotos vom Turnier in Knurów")}
            </h2>
            <figure>
              <Gallery gallery={project.gallery} />
              {project.id === "tournament" && (
                <figcaption className="mt-4 max-w-[74ch] text-sm leading-relaxed text-[color:var(--muted)]">
                  {textFor(lang,
                    "Knury Knurów, turniej koszykówki ulicznej. Obsługa obu boisk zapisywała wyniki w jednej aplikacji. Mecz pokazany w demonstracji jest fikcyjny.",
                    "Knury Knurów street basketball tournament in Poland. Staff on both courts recorded scores in one app. The game in the demo is fictional.",
                    "Streetballturnier Knury Knurów in Polen. Das Team erfasste die Ergebnisse beider Spielfelder in einer App. Das Spiel in der Demo ist fiktiv."
                  )}
                </figcaption>
              )}
            </figure>
          </section>
        )}
        <Collaborators lang={lang} collaborators={project.collaborators} />
      </div>
      <ProjectFooter lang={lang} next={next} question={project.question} estimate={project.estimate} />
    </main>
  );
}
