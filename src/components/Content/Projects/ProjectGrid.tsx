import { getSmallProjects } from "@/lib/data/projects/smallProjectsData";
import { textFor, type Locale } from "@/lib/i18n";
import { ProjectLink } from "./ProjectLink";
import styles from "./projects.module.css";

export function ProjectGrid({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  return (
    <div className={styles.grid}>
      {getSmallProjects(lang).map((project) => <ProjectLink key={project.id} lang={lang} project={project} />)}
      <ProjectLink lang={lang} project={{
        id: "terminal",
        path: "/how-we-build",
        kind: t("Symulacja", "Simulation", "Simulation"),
        status: t("7 etapów", "7 steps", "7 Schritte"),
        title: t("Kontrola wyniku", "Score check", "Ergebnischeck"),
        summary: t("Jak wykryć błąd w relacji z meczu przed publikacją?",
          "See how a score mismatch gets caught before a match report goes live.",
          "So fällt ein falscher Spielstand vor der Veröffentlichung auf."),
      }} />
    </div>
  );
}
