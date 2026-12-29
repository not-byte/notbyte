"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import Image from "next/image";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { previewPost } from "@/lib/scoreCheck";
import { textFor } from "@/lib/i18n";
import { useLocale } from "@/lib/providers";
import { tournamentPhoto } from "@/lib/data/projects/media";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import styles from "./examples.module.css";

const { score } = previewPost(false);
const [home, away] = score.split("–");

export function MatchExample() {
  const lang = useLocale();
  const hydrated = useHydrated();
  const [recorded, setRecorded] = useState(false);

  return (
    <figure className={`${styles.panel} ${styles.scoreboard}`}>
      <span className="absolute inset-0">
        <Image
          src={tournamentPhoto}
          sizes="(min-width: 1500px) 656px, (min-width: 820px) 45vw, calc(90vw - 28px)"
          fill
          preload
          fetchPriority="high"
          className="object-cover"
          alt=""
        />
        <GlitchSweep surface="project" />
      </span>
      <figcaption className={styles.label}><ExampleLabel />{textFor(lang, "Fikcyjne drużyny", "Fictional teams", "Fiktive Teams")}</figcaption>
      {recorded ? (
        <div className={styles.history}>
          <div className={styles.label}>{textFor(lang, "Historia meczów", "Game log", "Ergebnisliste")}</div>
          <div className={styles.entry}>
            <span>Falcons</span>
            <strong>{score}</strong>
            <span>Wolves</span>
          </div>
        </div>
      ) : (
        <div className={styles.teams}>
          <span>Falcons<strong>{home}</strong></span>
          <span className={styles.dash} aria-hidden="true">–</span>
          <span>Wolves<strong>{away}</strong></span>
        </div>
      )}
      <div className={styles.actions}>
        <span role="status" className={styles.status}>
          {recorded
            ? <><Check size={17} aria-hidden="true" /> {textFor(lang, "Zapisano w historii", "Saved to game log", "Ergebnis gespeichert")}</>
            : textFor(lang, "Wynik końcowy", "Final score", "Endstand")}
        </span>
        <button type="button" disabled={!hydrated} className={styles.action} onClick={() => setRecorded(!recorded)}>
          {recorded
            ? <><RotateCcw size={15} aria-hidden="true" /> {textFor(lang, "Od początku", "Start over", "Zurücksetzen")}</>
            : textFor(lang, `Zapisz ${score}`, `Save ${score}`, `${score} speichern`)}
        </button>
      </div>
    </figure>
  );
}
