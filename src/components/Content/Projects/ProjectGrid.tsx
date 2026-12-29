import { getSmallProjects, isClientProject } from "@/lib/data/projects/smallProjectsData";
import { type Locale } from "@/lib/i18n";
import { ProjectLink } from "./ProjectLink";
import styles from "./projects.module.css";

export function ProjectGrid({ lang }: { lang: Locale }) {
  return (
    <div className={styles.grid}>
      {getSmallProjects(lang).filter(isClientProject).map((project) =>
        <ProjectLink key={project.id} lang={lang} project={project} />)}
    </div>
  );
}
