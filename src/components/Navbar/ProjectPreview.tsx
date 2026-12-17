import { Check, ChevronRight, CircleCheck } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { textFor, type Locale } from "@/lib/i18n";
import { previewPost } from "@/lib/scoreCheck";
import styles from "./projectPreview.module.css";

const { score } = previewPost(false);
const [home, away] = score.split("–");

function Scoreboard({ lang }: { lang: Locale }) {
  return (
    <>
      <span className={styles.bar}>
        Knurów <ChevronRight size={12} /> {textFor(lang, "Boisko 1", "Court 1", "Spielfeld 1")}
      </span>
      <span className={styles.court}>
        <svg viewBox="0 0 280 88" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M140 0v88M0 25h34v38H0m280 0h-34V25h34" />
          <circle cx="140" cy="44" r="18" />
          <path d="M0 5a39 39 0 0 1 0 78m280 0a39 39 0 0 1 0-78" />
        </svg>
        <span>Falcons<strong>{home}</strong></span>
        <strong>–</strong>
        <span>Wolves<strong>{away}</strong></span>
      </span>
      <span className={styles.result}>
        <CircleCheck size={13} /> {textFor(lang, "Wynik końcowy", "Final score", "Endstand")}
      </span>
    </>
  );
}

function Composer({ lang }: { lang: Locale }) {
  const thanks = textFor(lang, "Dziękujemy za doping!", "Thanks for cheering us on!", "Danke für eure Unterstützung!");
  const draft = `Falcons ${score} Wolves.\n${thanks}`;
  return (
    <>
      <span className={styles.bar}>
        {textFor(lang, "Posty", "Posts", "Beiträge")} <ChevronRight size={12} />
        {textFor(lang, "Nowy post", "New post", "Neuer Beitrag")}
      </span>
      <span className={styles.channels}>
        <span><FaFacebookF size={11} /> Facebook <Check size={12} /></span>
        <span><FaLinkedinIn size={11} /> LinkedIn <Check size={12} /></span>
      </span>
      <span className={styles.draft}>
        <span>{draft}</span>
        <span>{draft.length} / 240</span>
      </span>
    </>
  );
}

type Props = { project: "tournament" | "post_manager"; lang: Locale };

export function ProjectPreview({ project, lang }: Props) {
  return (
    <span className={styles.window}>
      {project === "tournament" ? <Scoreboard lang={lang} /> : <Composer lang={lang} />}
    </span>
  );
}
