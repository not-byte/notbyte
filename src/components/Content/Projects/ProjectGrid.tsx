import { getSmallProjects } from "@/lib/data/projects/smallProjectsData";
import { ProjectArt } from "@/components/shared/ProjectArt";
import type { Locale } from "@/lib/i18n";
import { ProjectLink } from "./ProjectLink";
import styles from "./projects.module.css";

export function ProjectGrid({ lang }: { lang: Locale }) {
  return (
    <div className={styles.grid}>
      {getSmallProjects(lang).map((project) => <ProjectLink key={project.id} lang={lang} project={project} />)}
      <div className={`${styles.card} ${styles.secondary}`} aria-hidden="true">
        <div className={styles.art}><ProjectArt id="terminal" /></div>
        <div className={styles.words}>
          <p className={styles.kind}>Dolor sit amet</p>
          <h3>Lorem ipsum</h3>
          <p>Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
        </div>
      </div>
    </div>
  );
}
