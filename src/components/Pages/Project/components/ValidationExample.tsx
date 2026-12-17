"use client";

import { useState } from "react";
import { Check, Plus, RotateCcw } from "lucide-react";
import { contactLimits, ContactSchema } from "@/lib/validators/contact";
import { textFor } from "@/lib/i18n";
import { useLocale } from "@/lib/providers";
import styles from "./examples.module.css";

const { messageMin, messageMax } = contactLimits;

export function ValidationExample() {
  const lang = useLocale();
  // Every example starts one character short of the contact form minimum.
  const initial = textFor(lang, "Potrzebujemy strony", "We need a home page", "Wir planen eine App");
  const [message, setMessage] = useState(initial);
  const count = message.trim().length;
  const valid = ContactSchema.shape.message.safeParse(message).success;
  const missing = messageMin - count;
  const canComplete = missing === 1 && count < messageMax;
  return (
    <figure className={styles.panel}>
      <figcaption className={styles.label}>{textFor(lang, "Demo formularza · Bez wysyłki", "Form demo · Nothing is sent", "Formulardemo · Kein Versand")}</figcaption>
      <label className={styles.message}>
        <span>{textFor(lang, "Wiadomość", "Message", "Nachricht")}</span>
        <span>{messageMin}–{messageMax} {textFor(lang, "znaków", "characters", "Zeichen")}</span>
        <textarea
          className={styles.input}
          maxLength={messageMax}
          rows={2}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>
      <div className={styles.meter} aria-hidden="true">
        {Array.from({ length: messageMin }, (_, i) => <span key={i} data-filled={i < count} />)}
      </div>
      <div className={styles.actions}>
        <span role="status" className={styles.status}>
          {valid
            ? <><Check size={16} aria-hidden="true" /> {textFor(lang, "Poprawna długość", "Valid length", "Länge passt")} · {count}/{messageMax}</>
            : textFor(lang,
              `Brakuje ${missing} ${missing === 1 ? "znaku" : "znaków"}`,
              `${missing} more ${missing === 1 ? "character" : "characters"} needed`,
              `Noch ${missing} Zeichen nötig`
            )}
        </span>
        <button
          type="button"
          className={styles.action}
          onClick={() => setMessage(canComplete ? message.trim() + "." : initial)}
        >
          {canComplete
            ? <><Plus size={16} aria-hidden="true" /> {textFor(lang, "Dodaj znak", "Add character", "Zeichen ergänzen")}</>
            : <><RotateCcw size={15} aria-hidden="true" /> {textFor(lang, "Od początku", "Start over", "Zurücksetzen")}</>}
        </button>
      </div>
    </figure>
  );
}
