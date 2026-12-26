"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useState } from "react";
import { CopyText } from "../CopyText";
import { textFor, type Locale } from "@/lib/i18n";
import { contactPrompt } from "@/lib/data/contactPrompts";
import styles from "./service.module.css";

type Props = { path: string; name: string; lang: Locale };

export function BriefBuilder({ path, name, lang }: Props) {
  const hydrated = useHydrated();
  const t = textFor.bind(null, lang);
  const [brief, setBrief] = useState(() => [
    name,
    contactPrompt(path, lang),
    "",
    t("Jak to dziś działa", "Current process", "Aktueller Ablauf"),
    t("Oczekiwany wynik", "Expected outcome", "Erwartetes Ergebnis"),
    t("Ograniczenia i termin", "Constraints and timing", "Vorgaben und Zeitplan"),
    t("Kto sprawdzi wynik", "Who will review the result", "Wer das Ergebnis prüft"),
  ].join("\n"));
  return (
    <details className={styles.brief}>
      <summary>{t("Przygotuj opis do wyceny", "Prepare a project brief", "Projektanfrage vorbereiten")}</summary>
      <label>
        {t("Uzupełnij i skopiuj. Treść pozostaje na tym urządzeniu.",
          "Edit and copy. Your text stays on this device.",
          "Bearbeiten und kopieren. Der Text bleibt auf Ihrem Gerät.")}
        <textarea disabled={!hydrated} rows={9} value={brief} onChange={event => setBrief(event.target.value)} />
      </label>
      <CopyText key={brief} content={brief} label={t("Kopiuj opis", "Copy brief", "Anfrage kopieren")} />
    </details>
  );
}
