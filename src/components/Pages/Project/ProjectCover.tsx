import Image from "next/image";
import { EurekaScreens } from "./EurekaScreens";
import { ArrowRight, Check, MapPin, PencilLine } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import type { ProjectData } from "@/lib/model/project";
import { textFor, type Locale } from "@/lib/i18n";
import styles from "./cover.module.css";

export function ProjectCover({ project, lang }: { project: ProjectData; lang: Locale }) {
  const t = textFor.bind(null, lang);
  if (project.id === "eureka") return (
    <EurekaScreens file="home" desktopAlt={project.bannerAlt}>
      <GlitchSweep surface="project" />
    </EurekaScreens>
  );
  if (project.id === "tournament") return (
    <div className={styles.court}>
      <Image src={project.bannerUrl} alt={project.bannerAlt} fill preload fetchPriority="high"
        sizes="(min-width: 1466px) 716px, (min-width: 820px) 48vw, 90vw" className="object-cover object-right-bottom" />
      <GlitchSweep surface="project" />
      <span className={styles.pin}><MapPin size={15} aria-hidden /> Knurów · PL</span>
      <svg className={styles.map} viewBox="0 0 100 60" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M1 1h98v58H1zM50 1v58M1 21h19v18H1m98 0H80V21h19M1 6a24 24 0 0 1 0 48m98 0a24 24 0 0 1 0-48" />
        <circle cx="50" cy="30" r="8" /><circle cx="20" cy="30" r="6"/><circle cx="80" cy="30" r="6"/>
      </svg>
    </div>
  );
  return (
    <div className={styles.editor} aria-hidden="true">
      <div className={styles.post}>
        <div><PencilLine />{t("Wersja robocza", "Draft", "Entwurf")}<span>•••</span></div>
        <div className={styles.poster}>
          <div>{t("Sobota", "Saturday", "Samstag")}<strong>10.00</strong></div>
          <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="4">
            <circle cx="80" cy="80" r="76" />
            <path d="M4 80h152M80 4v152M24 28c40 16 40 88 0 104M136 28c-40 16-40 88 0 104" />
          </svg>
        </div>
        <span>{t("Widzimy się na boisku!", "See you on the court!", "Bis auf dem Platz!")}</span>
      </div>
      <div className={styles.channels}>
        <span><FaFacebookF /> Facebook <Check /></span>
        <span><FaLinkedinIn /> LinkedIn <Check /></span>
      </div>
      <GlitchSweep surface="project" />
    </div>
  );
}

export function ProjectFigures({ project, lang }: { project: ProjectData; lang: Locale }) {
  const t = textFor.bind(null, lang);
  if (project.id === "eureka") return (
    <p className={styles.facts}>
      <span><b>3</b>{t("rodzaje zajęć", "class options", "Kursarten")}</span>
      <ArrowRight size={20} aria-hidden />
      <span><b>1</b>{t("strona kontaktowa", "contact page", "Kontaktseite")}</span>
    </p>
  );
  const event = project.id === "tournament";
  return (
    <p className={styles.facts}>
      <span><b>{event ? 2 : 1}</b>{event ? t("boiska", "courts", "Spielfelder") : t("szkic", "draft", "Entwurf")}</span>
      <ArrowRight size={20} aria-hidden />
      <span><b>{event ? 1 : 2}</b>{event ? t("rejestr wyników", "game log", "Ergebnisliste") : t("podglądy wpisu", "previews", "Vorschauen")}</span>
    </p>
  );
}
