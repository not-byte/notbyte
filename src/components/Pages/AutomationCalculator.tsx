"use client";

import { ComparisonTable } from "./ComparisonTable";
import { CopyText } from "./CopyText";
import { roiMethod } from "@/lib/data/roiMethod";
import { Calculator } from "lucide-react";
import { automationRoi, type RoiInput } from "@/lib/automationRoi";
import styles from "./Services/topic.module.css";
import { useState } from "react";
import { regionalLocale, textFor, type Locale } from "@/lib/i18n";

const blank = { cases: "", before: "", after: "", rate: "", setup: "", fees: "",
  exceptions: "0", minutes: "0", oversight: "0", cashShare: "0" };

const sample = { cases: "600", before: "12", after: "1", rate: "80", setup: "5000", fees: "300",
  exceptions: "20", minutes: "5", oversight: "5", cashShare: "50" };

export default function AutomationCalculator({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  const [currency, setCurrency] = useState("PLN");
  const fields: Record<keyof RoiInput, string> = {
    cases: t("Sprawy miesięcznie", "Cases per month", "Vorgänge im Monat"),
    before: t("Minuty przed zmianą", "Minutes per case before", "Minuten vorher"),
    after: t("Minuty po zmianie", "Minutes per case after", "Minuten danach"),
    rate: t("Koszt godziny", "Hourly cost", "Stundenkosten"),
    setup: t("Wdrożenie", "Setup", "Einrichtung"),
    fees: t("Opłaty miesięczne", "Monthly fees", "Monatliche Kosten"),
    exceptions: t("Wyjątki (%)", "Exceptions (%)", "Ausnahmen (%)"),
    minutes: t("Minuty na wyjątek", "Extra minutes per exception", "Zusatzminuten je Ausnahme"),
    oversight: t("Nadzór (h/mies.)", "Oversight (h/month)", "Aufsicht (Std./Monat)"),
    cashShare: t("Udział oszczędności w gotówce (%)", "Share cutting cash costs (%)", "Anteil realer Einsparungen (%)"),
  };
  const keys = Object.keys(fields) as (keyof RoiInput)[];
  const [values, setValues] = useState(blank);
  const method = roiMethod(lang);
  const showingSample = keys.every(key => values[key] === sample[key]);
  const untouched = keys.every(key => values[key] === blank[key]);
  const result = keys.every(key => values[key] !== "")
    ? automationRoi({
      cases: +values.cases, before: +values.before, after: +values.after, rate: +values.rate,
      setup: +values.setup, fees: +values.fees, exceptions: +values.exceptions, minutes: +values.minutes,
      oversight: +values.oversight, cashShare: +values.cashShare,
    })
    : null;
  const [saved, save] = useState<{ result: NonNullable<typeof result>; values: typeof values } | null>(null);
  const number = new Intl.NumberFormat(regionalLocale[lang], { maximumFractionDigits: 2 });
  const fmt = (v: number | null | undefined, unit: string) => v == null ? "—" : number.format(v) + " " + unit;
  const money = t("Waluta", "Currency", "Währung");
  const metrics = (r: typeof result): [string, string][] => [
    [t("Odzyskane godziny / mies.", "Time saved / month", "Zeitgewinn / Monat"), fmt(r?.hours, "h")],
    [t("Zmiana gotówki / mies.", "Monthly cash impact", "Monatlicher Geldfluss"), fmt(r?.monthlyCash, currency)],
    [t("Bilans gotówkowy / rok 1", "First-year cash balance", "Geldbilanz im ersten Jahr"), fmt(r?.cashBalance, currency)],
    [t("ROI gotówkowe / rok 1", "First-year cash ROI", "Finanzieller ROI im ersten Jahr"), fmt(r?.cashRoi, "%")],
    [t("Zwrot w gotówce", "Cash payback", "Amortisation"), r && r.payback === null
      ? t("Brak zwrotu", "No payback", "Keine Amortisation")
      : fmt(r?.payback, t("mies.", "months", "Monate"))],
    [t("Próg w roku 1 (sprawy / mies.)", "Year-one break-even (cases / month)", "Kostendeckung im ersten Jahr (Fälle/Monat)"),
      r && r.breakEvenCases === null ? t("Poza zasięgiem", "Not attainable", "Nicht erreichbar") : fmt(r?.breakEvenCases, "").trim()],
    [t("Bilans wg wartości czasu / rok 1", "Time value after costs, year one", "Zeitwert nach Kosten im ersten Jahr"), fmt(r?.balance, currency)],
    [t("ROI wartości czasu / rok 1", "First-year ROI on time saved", "Zeitwert-ROI im ersten Jahr"), fmt(r?.roi, "%")],
  ];
  const previous = metrics(saved?.result ?? null);
  const current = metrics(result);
  const now = t("Teraz", "Current", "Aktuell");
  const kept = t("Zapisane", "Saved", "Vorher");
  const report = (inputs: typeof values, rows: [string, string][]) => [
    currency,
    ...keys.map(k => fields[k] + " — " + inputs[k]),
    "",
    ...rows.map(([label, value]) => label + " — " + value),
  ].join("\n");
  const summary = saved
    ? [kept, report(saved.values, previous), "", now, report(values, current)].join("\n")
    : report(values, current);
  return (
    <div className={styles.board} data-quote-summary={result
      ? [fields.cases + " " + values.cases, ...[current[0], current[1]].map(row => row.join(" "))].join(" · ")
      : undefined}>
      <div className={styles.top}><Calculator aria-hidden />{money}
        <select className="ml-auto bg-[var(--panel)] p-2" aria-label={money} value={currency}
          onChange={event => { setCurrency(event.target.value); save(null); }}>
          <option>PLN</option><option>EUR</option>
        </select>
      </div>
      <p className={styles.help}>{t(
        "Zmiana waluty nie przelicza stawek. Wpisz 0, jeśli koszt nie występuje. Udział gotówki to część odzyskanego czasu, która faktycznie obniża wydatki.",
        "Changing currency does not convert amounts. Enter 0 for costs that do not apply. Cash share is the fraction of time saved that reduces spending.",
        "Der Währungswechsel rechnet Beträge nicht um. Bei fehlenden Kosten 0 eintragen. Der Anteil gibt an, wie viel der gewonnenen Zeit tatsächlich Ausgaben senkt."
      )}</p>
      <div className={styles.tools}>
        <details>
          <summary>{method.title}</summary>
          {method.lines.map(line => <p key={line}>{line}</p>)}
        </details>
        {(untouched || showingSample) && <button type="button" onClick={() => setValues(showingSample ? blank : sample)}>
          {showingSample ? t("Wyczyść przykład", "Clear example", "Beispiel löschen")
            : t("Wstaw fikcyjny przykład", "Load fictional example", "Fiktives Beispiel laden")}
        </button>}
      </div>
      <div className={styles.inputs}>
        {keys.map(key => (
          <label key={key}>{fields[key]}
            <input type="number" min={key === "cases" ? 1 : 0} step={key === "cases" ? 1 : "any"}
              max={key === "exceptions" || key === "cashShare" ? 100 : 1e9}
              value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.value })} />
          </label>
        ))}
      </div>
      {!result && keys.every(key => values[key] !== "") && (
        <p role="status" className={styles.help}>{t(
          "Podaj całkowitą liczbę spraw od 1, udziały od 0 do 100% i nieujemne koszty oraz czasy.",
          "Enter at least one whole case, percentages from 0 to 100 and non-negative times and costs.",
          "Geben Sie eine ganze Anzahl ab 1, Anteile von 0 bis 100 % sowie nichtnegative Zeiten und Kosten ein."
        )}</p>
      )}
      <div aria-live="polite">
        <ComparisonTable numeric caption={t("Zwrot z automatyzacji", "Return on automation", "Rendite der Automatisierung")}
          columns={[t("Wskaźnik", "Measure", "Kennzahl"), ...(saved ? [kept] : []), now]}
          rows={current.map(([name, value], i) => [name, ...(saved ? [previous[i][1]] : []), value])} />
      </div>
      <p className={styles.help}>{t(
        "Próg zakłada stały udział wyjątków i stałe koszty miesięczne. Przy zerowym koszcie rocznym ROI jest nieokreślone.",
        "The threshold assumes fixed monthly fees and a constant exception rate. ROI is undefined when first-year costs are zero.",
        "Die Schwelle setzt konstante monatliche Kosten und eine feste Ausnahmequote voraus. Ohne Kosten im ersten Jahr ist der ROI nicht definiert."
      )}</p>
      <div className={`mt-4 ${styles.controls}`}>
        <button type="button" disabled={!saved && !result} onClick={() => save(saved || !result ? null : { result, values })}>
          {saved ? t("Zakończ porównanie", "End comparison", "Vergleich beenden")
            : t("Zachowaj wynik i zmień dane", "Keep result and edit inputs", "Ergebnis merken und Werte ändern")}
        </button>
        {result && <CopyText key={summary} content={summary}
          label={t("Kopiuj założenia i wynik", "Copy inputs and results", "Werte und Ergebnis kopieren")} />}
      </div>
    </div>
  );
}
