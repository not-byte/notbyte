"use client";

import { useState } from "react";
import { Check, CircleAlert, RotateCcw } from "lucide-react";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import { textFor, type Locale } from "@/lib/i18n";
import type { LabId } from "@/lib/data/labs";
import { useHydrated } from "../useHydrated";
import { demoCase } from "./cases";
import styles from "./labs.module.css";

type Props = { id: LabId; lang: Locale; source: string; route: string[] };

export function LabTrial({ id, lang, source, route }: Props) {
  const t = textFor.bind(null, lang);
  const { fields, hint, presets, inspect } = demoCase(lang, id);
  const [values, setValues] = useState(presets[0][1]);
  const hydrated = useHydrated();
  const result = inspect(values);
  const Status = result.ready ? Check : CircleAlert;
  return (
    <div className={styles.trial} data-nosnippet>
      <fieldset disabled={!hydrated} className={styles.source}>
        <legend className="sr-only">{source}</legend>
        <div className={styles.cap}><ExampleLabel />{source}</div>
        <div className={styles.presets}>
          {presets.map(([label, sample]) => (
            <button type="button" key={label} aria-pressed={sample.every((v, i) => v === values[i])}
              onClick={() => setValues(sample)}>{label}</button>
          ))}
        </div>
        <div className={styles.fields}>
          {fields.map(({ label, type, options }, i) => {
            const props = {
              value: values[i],
              "aria-describedby": id + "-hint",
              onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
                const value = event.currentTarget.value;
                setValues(previous => previous.map((item, index) => index === i ? value : item));
              },
            };
            return (
              <label key={label}>
                {label}
                {type === "lines"
                  ? <textarea {...props} autoComplete="off" spellCheck={false} rows={3} maxLength={1000} />
                  : type === "select"
                  ? <select {...props}>{options?.map(([value, name]) => <option key={value} value={value}>{name}</option>)}</select>
                  : <input {...props} type="text" inputMode={type === "amount" ? "decimal" : "text"} maxLength={18} autoComplete="off" />}
              </label>
            );
          })}
        </div>
        <p id={id + "-hint"} className={styles.note}>{hint}</p>
      </fieldset>
      <div className={styles.destination} data-ready={result.ready}>
        <ol className={styles.route} aria-label={t("Przepływ danych", "Data flow", "Datenfluss")}>
          {route.map(step => <li key={step}>{step}</li>)}
        </ol>
        <div className={styles.output} role="status" aria-atomic="true">
          <div className={styles.cap}><ExampleLabel />
            <Status size={16} aria-hidden />
            {result.ready ? t("Gotowe", "Ready", "Fertig") : t("Do sprawdzenia", "On hold", "Prüfung nötig")}
          </div>
          <strong>{result.title}</strong>
          <p>{result.detail}</p>
        </div>
        <button type="button" disabled={!hydrated} className={styles.reset} onClick={() => setValues(presets[0][1])}>
          <RotateCcw size={14} aria-hidden />{t("Przywróć dane", "Reset example", "Zurücksetzen")}
        </button>
      </div>
    </div>
  );
}
