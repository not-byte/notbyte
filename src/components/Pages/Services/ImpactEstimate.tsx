"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { regionalLocale, textFor, type Locale } from "@/lib/i18n";
import styles from "./offer.module.css";

type Props = {
  lang: Locale;
  volumeLabel: string;
  volume: number;
  minutes: number;
  href: string;
};

export default function ImpactEstimate({ lang, volumeLabel, volume, minutes, href }: Props) {
  const t = textFor.bind(null, lang);
  const fields = [volumeLabel, t("Minuty zyskane na zadaniu", "Minutes saved per item", "Minuten je Vorgang gespart"), t("Koszt godziny w PLN", "Hourly cost in PLN", "Stundensatz in PLN")];
  const [values, setValues] = useState([String(volume), String(minutes), "80"]);
  const [count, saved, rate] = values.map(value => Number(value.replace(",", ".")));
  const limits = [1000000, 1440, 100000];
  const invalid = values.map((value, i) => !(i ? /^\d+([.,]\d{1,2})?$/ : /^\d+$/).test(value) || Number(value.replace(",", ".")) > limits[i]);
  const valid = !invalid.some(Boolean);
  const format = (number: number, precision = 1) => number.toLocaleString(regionalLocale[lang], { maximumFractionDigits: precision });
  const hours = count * saved / 60;
  const period = (months: number) => valid ? format(hours * months, 2) + " h" : "—";
  const month = t("Miesięcznie", "Per month", "Pro Monat");
  const summary = valid
    ? volumeLabel + " · " + format(count) + " × " + format(saved, 2) + " min ≈ " + period(1)
    : "";
  return (
    <div className={styles.calc} data-quote-summary={summary}>
      <div className={styles.controls}>
        {fields.map((label, i) => <label key={label}>
          {label}
          <input type="text" inputMode={i ? "decimal" : "numeric"} value={values[i]} maxLength={10}
            aria-invalid={invalid[i]} aria-describedby={invalid[i] ? "time-warning" : undefined}
            onChange={event => setValues(values.map((value, j) => i === j ? event.target.value : value))} />
        </label>)}
      </div>
      {!valid && <p id="time-warning" className={styles.warning}>
        {t("Wpisz wartość od 0 do ", "Enter a value between 0 and ", "Wert zwischen 0 und ")}
        {format(limits[invalid.indexOf(true)])}{lang === "de" && " eingeben"}.
        {" "}{invalid[0] ? t("Podaj liczbę całkowitą.", "Use a whole number.", "Nur ganze Zahlen.") : t("Maksymalnie dwa miejsca po przecinku.", "Use up to two decimal places.", "Maximal zwei Nachkommastellen.")}
      </p>}
      <div role="status" aria-atomic="true">
        <dl className={styles.result}>
          {[month, t("Kwartalnie", "Per quarter", "Pro Quartal"), t("Rocznie", "Per year", "Pro Jahr")].map((label, i) =>
            <div key={label}><dt>{label}</dt><dd>{period([1, 3, 12][i])}</dd></div>)}
        </dl>
        <p className={styles.value}>{t("Wartość czasu w miesiącu", "Monthly value of that time", "Monatlicher Zeitwert")} <strong>{valid ? format(hours * rate, 2) + " PLN" : "—"}</strong></p>
      </div>
      <p className={styles.note}>{t(
        "Zmień dane przykładowe. Odejmij czas na sprawdzanie i poprawki. Kwota pokazuje wartość czasu, a wydatki firmy mogą pozostać bez zmian.",
        "Replace the sample figures. Allow for checks and corrections in the minutes saved. Your actual spending may stay the same.",
        "Ersetzen Sie die Beispielwerte. Ziehen Sie die Zeit für Prüfungen und Korrekturen ab. Die tatsächlichen Ausgaben können gleich bleiben.",
      )}</p>
      <Link prefetch={false} href={href} className={styles.more}>{t("Uwzględnij koszty w kalkulatorze ROI", "Include costs in the ROI calculator", "Kosten im ROI-Rechner berücksichtigen")} <ArrowUpRight size={16} aria-hidden /></Link>
    </div>
  );
}
