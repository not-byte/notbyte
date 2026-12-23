import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import { ProjectArt } from "@/components/shared/ProjectArt";
import type { SmallProject } from "@/lib/model/project";
import { localize, type Locale } from "@/lib/i18n";
import { tournamentPhoto } from "@/lib/data/projects/smallProjectsData";
import styles from "./projects.module.css";

type DemoLink = Omit<SmallProject, "id"> & { id: "terminal"; path: string };

export function ProjectLink({ lang, project }: { lang: Locale; project: SmallProject | DemoLink }) {
  const featured = project.id === "tournament";

  return (
    <Link
      href={localize(lang, project.id === "terminal" ? project.path : `/projects/${project.id}`)}
      className={`${styles.card} ${featured ? styles.featured : styles.secondary}`}
    >
      {featured ? (
        <div className={styles.photo}>
          <Image
            src={tournamentPhoto}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1500px) 672px, (min-width: 920px) 46vw, calc(90vw - 28px)"
          />
        </div>
      ) : (
        <div className={styles.art}><ProjectArt id={project.id} /></div>
      )}
      <GlitchSweep surface="project" />
      <div className={styles.words}>
        <p id={`kind-${project.id}`} className={styles.kind}>{project.kind} · <span>{project.status}</span></p>
        <h3 id={`title-${project.id}`}>
          {project.title}
          <ArrowUpRight aria-hidden="true" size={22} />
        </h3>
        <p id={`summary-${project.id}`}>{project.summary}</p>
      </div>
    </Link>
  );
}
