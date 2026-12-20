import { getSmallProjects } from "@/lib/data/projects/smallProjectsData";
import Link from "next/link";
import { localize, textFor } from "@/lib/i18n";
import { ProjectArt } from "@/components/shared/ProjectArt";
import type { Locale } from "@/lib/i18n";
import { ProjectLink } from "./ProjectLink";
import styles from "./projects.module.css";

export function ProjectGrid({ lang }: { lang: Locale }) {
  return (
    <div className={styles.grid}>
      {getSmallProjects(lang).map((project) => <ProjectLink key={project.id} lang={lang} project={project} />)}
      <Link prefetch={false} href={localize(lang, "/realizacje?demo=failed-test#demo")} className={`${styles.card} ${styles.secondary}`}>
        <div className={styles.art}><ProjectArt id="terminal" /></div>
        <div className={styles.words}>
          <p className={styles.kind}>Demo</p>
          <h3>{textFor(lang,"Kontrola wyniku","Score check","Ergebnisprüfung")}</h3>
          <p>{textFor(lang,"Zobacz, jak test wykrywa różnicę między wynikiem meczu a treścią wpisu.","See how a test catches a mismatch between the final score and the draft post.","So erkennt ein Test, wenn der Beitrag vom Endstand abweicht.")}</p>
        </div>
      </Link>
    </div>
  );
}
