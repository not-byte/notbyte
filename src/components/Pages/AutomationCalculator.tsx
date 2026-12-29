"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useExampleFields } from "./useExampleFields";
import { ComparisonTable } from "./ComparisonTable";
import { CopyText } from "./CopyText";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import { roiMethod } from "@/lib/data/roiMethod";
import { Calculator } from "lucide-react";
import { automationRoi, stressTest, type RoiInput } from "@/lib/automationRoi";
import styles from "./Services/topic.module.css";
import { useState, useSyncExternalStore } from "react";
import { presetFromName } from "@/lib/data/roiScenarios";
import { regionalLocale, textFor, type Locale } from "@/lib/i18n";

const blank = { cases: "", before: "", after: "", rate: "", setup: "", fees: "",
  exceptions: "0", minutes: "0", oversight: "0", cashShare: "0", unitCost: "0" };

const sample = { cases: "600", before: "12", after: "1", rate: "80", setup: "5000", fees: "300",
  exceptions: "20", minutes: "5", oversight: "5", cashShare: "50", unitCost: "0" };

function subscribe(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  return () => window.removeEventListener("popstate", refresh);
}

export default function AutomationCalculator({ lang }: { lang: Locale }) {
  // Keep the full form in the static HTML. Only public, named examples can arrive via a link.
  const name = useSyncExternalStore(subscribe, () => new URLSearchParams(location.search).get("example"), () => null);
  return <CalculatorForm key={name} lang={lang} preset={presetFromName(name, lang)} />;
}

function CalculatorForm({ lang, preset }: { lang: Locale; preset?: ReturnType<typeof presetFromName> }) {
  const hydrated = useHydrated();
  const t = textFor.bind(null, lang);
  const [currency, setCurrency] = useState(preset?.currency ?? "PLN");
  const fields: Record<keyof RoiInput, string> = {
    cases: t("Sprawy miesięcznie", "Cases per month", "Vorgänge im Monat"),
    before: t("Minuty przed zmianą", "Minutes per case before", "Minuten vorher"),
    after: t("Minuty po zmianie", "Minutes per case after", "Minuten danach"),
    rate: t("Koszt godziny", "Hourly cost", "Stundenkosten"),
    setup: t("Wdrożenie", "Setup", "Einrichtung"),
    fees: t("Stałe opłaty na miesiąc", "Fixed monthly fees", "Fixkosten im Monat"),
    exceptions: t("Wyjątki (%)", "Exceptions (%)", "Ausnahmen (%)"),
    minutes: t("Minuty na wyjątek", "Extra minutes per exception", "Zusatzminuten je Ausnahme"),
    oversight: t("Nadzór (h/mies.)", "Oversight (h/month)", "Aufsicht (Std./Monat)"),
    cashShare: t("Udział oszczędności w gotówce (%)", "Share cutting cash costs (%)", "Anteil realer Einsparungen (%)"),
    unitCost: t("Opłata za jedną sprawę", "Usage cost per case", "Gebühr je Vorgang"),
  };
  const keys = Object.keys(fields) as (keyof RoiInput)[];
  const example = preset
    ? Object.fromEntries(keys.map(key => [key, String(preset.input[key])])) as typeof blank
    : sample;
  const [values, setValues] = useState(preset ? example : blank);
  const exampleFields = useExampleFields(preset ? keys : []);
  const method = roiMethod(lang);
  const showingSample = exampleFields.active && keys.every(key => values[key] === example[key]);
  const untouched = keys.every(key => values[key] === blank[key]);
  const input = Object.fromEntries(keys.map(key => [key, Number(values[key])])) as Record<keyof RoiInput, number>;
  const result = keys.every(key => values[key] !== "") ? automationRoi(input) : null;
  const smaller = result ? stressTest(input) : null;
  const cautious = smaller && automationRoi(smaller);
  const [saved, save] = useState<{ result: NonNullable<typeof result>; cautious: typeof cautious; values: typeof values; example: boolean } | null>(null);
  const number = new Intl.NumberFormat(regionalLocale[lang], { maximumFractionDigits: 2 });
  const fmt = (v: number | null | undefined, unit: string) => v == null ? "—" : number.format(v) + " " + unit;
  const money = t("Waluta", "Currency", "Währung");
  const metrics = (r: typeof result): [string, string][] => [
    [t("Odzyskane godziny / mies.", "Time saved / month", "Zeitgewinn / Monat"), fmt(r?.hours, "h")],
    [t("Zmiana gotówki / mies.", "Monthly cash impact", "Monatlicher Geldfluss"), fmt(r?.monthlyCash, currency)],
    [t("Bilans gotówkowy / rok 1", "First-year cash balance", "Geldbilanz im ersten Jahr"), fmt(r?.cashBalance, currency)],
    [t("ROI gotówkowe / rok 1", "First-year cash ROI", "Finanzieller ROI im ersten Jahr"), fmt(r?.cashRoi, "%")],
    [t("Bilans gotówkowy po 24 mies.", "Cash balance after 24 months", "Geldbilanz nach 24 Monaten"), fmt(r?.cashBalance24, currency)],
    [t("ROI gotówkowe po 24 mies.", "Cash ROI after 24 months", "Finanzieller ROI nach 24 Monaten"), fmt(r?.cashRoi24, "%")],
    [t("Zwrot w gotówce", "Cash payback", "Amortisation"), r && r.payback === null
      ? t("Brak zwrotu", "No payback", "Keine Amortisation")
      : fmt(r?.payback, t("mies.", "months", "Monate"))],
    [t("Próg w roku 1 (sprawy / mies.)", "Year-one break-even (cases / month)", "Kostendeckung im ersten Jahr (Fälle/Monat)"),
      r && r.breakEvenCases === null ? t("Poza zasięgiem", "Not attainable", "Nicht erreichbar") : fmt(r?.breakEvenCases, "").trim()],
    [t("Bilans wg wartości czasu / rok 1", "Time value after costs, year one", "Zeitwert nach Kosten im ersten Jahr"), fmt(r?.balance, currency)],
    [t("ROI wartości czasu / rok 1", "First-year ROI on time saved", "Zeitwert-ROI im ersten Jahr"), fmt(r?.roi, "%")],
  ];
  const sensitivity = (r: typeof result, stress: typeof cautious): [string, string][] => [
    [t("Płatne godziny do zastąpienia / mies.", "Paid hours to replace / month", "Einzusparende bezahlte Stunden / Monat"), fmt(r?.requiredHours, "h")],
    [t("Miesięczne koszty działania", "Monthly running costs", "Betriebskosten im Monat"), fmt(r?.recurring, currency)],
    [t("Maks. wdrożenie przy zwrocie w rok", "Setup budget for a 12-month payback", "Max. Einrichtungskosten für 12 Monate Amortisation"),
      r && r.maxSetup === null ? t("Koszty przekraczają zysk", "Running at a loss", "Laufender Verlust") : fmt(r?.maxSetup, currency)],
    [t("Ostrożny wariant · bilans roku 1", "Cautious case · first-year cash balance", "Vorsichtige Variante · Bilanz im ersten Jahr"), fmt(stress?.cashBalance, currency)],
  ];
  const previous = [...metrics(saved?.result ?? null), ...sensitivity(saved?.result ?? null, saved?.cautious ?? null)];
  const current = [...metrics(result), ...sensitivity(result, cautious)];
  const now = t("Teraz", "Current", "Aktuell");
  const kept = t("Zapisane", "Saved", "Vorher");
  const report = (inputs: typeof values, rows: [string, string][], usesExample: boolean) => [
    (usesExample ? "[EXAMPLE] " : "") + currency,
    ...keys.map(k => fields[k] + " — " + inputs[k]),
    "",
    ...rows.map(([label, value]) => label + " — " + value),
    method.lines[method.lines.length - 1],
  ].join("\n");
  const summary = saved
    ? [kept, report(saved.values, previous, saved.example), "", now, report(values, current, exampleFields.active)].join("\n")
    : report(values, current, exampleFields.active);
  return (
    <div className={styles.board} data-quote-summary={result
      ? (exampleFields.active ? "[EXAMPLE] " : "") + [fields.cases + " " + values.cases, ...[current[0], current[1]].map(row => row.join(" "))].join(" · ")
      : undefined}>
      <div className={styles.top}><Calculator aria-hidden />{money}
        <select disabled={!hydrated} className="ml-auto bg-[var(--panel)] p-2" aria-label={money} value={currency}
          onChange={event => { setCurrency(event.target.value); save(null); }}>
          <option>PLN</option><option>EUR</option>
        </select>
      </div>
      <p className={styles.help}>{t(
        "Zmiana waluty nie przelicza stawek. Wpisz 0, jeśli koszt nie występuje. Jeśli płacisz mniej tylko za nadgodziny, jedynie one obniżają wydatki.",
        "Changing currency does not convert amounts. Enter 0 for costs that do not apply. If only overtime bills fall, count just those hours in the cash share.",
        "Der Währungswechsel rechnet Beträge nicht um. Bei fehlenden Kosten 0 eintragen. Der Anteil gibt an, wie viel der gewonnenen Zeit tatsächlich Ausgaben senkt."
      )}</p>
      <div className={styles.tools}>
        <details>
          <summary>{method.title}</summary>
          {method.lines.map(line => <p key={line}>{line}</p>)}
        </details>
        {(untouched || showingSample) && <button disabled={!hydrated} type="button" onClick={() => {
          exampleFields.load(showingSample ? [] : keys);
          setValues(showingSample ? blank : example);
          save(null);
        }}>
          {showingSample ? t("Wyczyść przykład", "Clear example", "Beispiel löschen")
            : t("Wstaw fikcyjny przykład", "Load fictional example", "Fiktives Beispiel laden")}
        </button>}
      </div>
      {exampleFields.active && <p className={styles.demoNote}><ExampleLabel />{!showingSample ? t(
        "Część pól nadal zawiera przykładowe wartości. Sprawdź je przed użyciem wyniku.",
        "Some fields still use example figures. Check them before using this estimate.",
        "Einige Felder enthalten noch Beispielwerte. Prüfen Sie diese vor der Auswertung.",
      ) : preset?.reports ? t(
        "Wczytano 20 raportów z poradnika. Pięć minut kontroli obejmuje poprawki. Sprawdź, co się zmieni, gdy tylko część czasu zastąpi płatne nadgodziny.",
        "The 20 reports from the guide are loaded. The five minutes of review include corrections. Try reducing the share of hours that replace paid overtime.",
        "Die 20 Berichte aus dem Ratgeber sind geladen. Die fünf Minuten Prüfzeit enthalten Korrekturen. Prüfen Sie, wie sich ein geringerer Anteil ersetzter Überstunden auswirkt."
      ) : preset?.cautious ? t(
        "Wczytano mniejszy miesiąc z przykładu. Poniżej sprawdzamy, co się stanie przy kolejnym spadku liczby spraw o 20%.",
        "You loaded the smaller sample month. The cautious case below tests a further 20% drop in volume.",
        "Sie haben den Monat mit weniger Fällen geladen. Die vorsichtige Variante prüft einen weiteren Rückgang um 20 %."
      ) : t(
        "Przykładowy miesiąc. Zastąp dane własnymi, zwłaszcza udział godzin, za które faktycznie przestaniesz płacić.",
        "Illustrative month. Use your own figures, especially the share of hours you will actually stop paying for.",
        "Beispielmonat. Ersetzen Sie vor allem den Anteil der Stunden, für die tatsächlich weniger Kosten anfallen."
      )}</p>}
      <div className={styles.inputs}>
        {keys.map(key => (
          <label key={key}>{fields[key]}
            <input disabled={!hydrated} type="number" min={key === "cases" ? 1 : 0} step={key === "cases" ? 1 : "any"}
              max={key === "exceptions" || key === "cashShare" ? 100 : 1e9}
              value={values[key]} onChange={event => {
                exampleFields.edit(key);
                setValues({ ...values, [key]: event.target.value });
              }} />
          </label>
        ))}
        <p className={styles.help}>{t(
          "Np. średni koszt OCR, modelu AI lub płatnych wywołań API na sprawę. Przy abonamencie bez dopłat wpisz 0.",
          "Average OCR, AI or API fees for one case. Enter 0 if all usage is included in your plan.",
          "Durchschnittliche OCR-, KI- oder API-Kosten pro Fall. Bei einer Flatrate ohne Zusatzkosten 0 eintragen."
        )}</p>
      </div>
      {!result && keys.every(key => values[key] !== "") && (
        <p role="status" className={styles.help}>{t(
          "Podaj całkowitą liczbę spraw od 1, udziały od 0 do 100% i nieujemne koszty oraz czasy.",
          "Enter at least one whole case, percentages from 0 to 100 and non-negative times and costs.",
          "Geben Sie eine ganze Anzahl ab 1, Anteile von 0 bis 100 % sowie nichtnegative Zeiten und Kosten ein."
        )}</p>
      )}
      <div aria-live="polite">
        {result && smaller && cautious && <div className={styles.outlook}>
          <div>
            <span>{exampleFields.active && <ExampleLabel />}{t("Bilans po 12 miesiącach", "Cash after 12 months", "Bilanz nach 12 Monaten")}</span>
            <strong>{fmt(result.cashBalance, currency)}</strong>
            <p>{result.cashBalance >= 0
              ? t("Wdrożenie pokrywa się z oszczędności w pierwszym roku.", "Cash savings cover the project in year one.", "Die Einsparungen decken das Projekt im ersten Jahr.")
              : t("Przy tych założeniach pierwszy rok kończy się stratą.", "With these figures the first year ends at a loss.", "Mit diesen Werten endet das erste Jahr im Minus.")}</p>
          </div>
          <div>
            <span>{t("Wariant ostrożny", "Cautious case", "Vorsichtige Variante")}</span>
            <strong>{fmt(cautious.cashBalance, currency)}</strong>
            <p>{fields.cases} · {fmt(smaller.cases, "").trim()}<br />{t("Wyjątki", "Exceptions", "Ausnahmen")} · {fmt(smaller.exceptions, "%")}</p>
          </div>
        </div>}
        {result && result.requiredHours !== 0 && <p className="mb-3">
          {result.requiredHours === null || result.requiredHours > result.hours + 1e-8
            ? t("Nawet jeśli każda odzyskana godzina obniży wydatki, przy tej skali nie pokryjesz kosztów w rok.",
              "Even if every hour saved cuts spending, this workload cannot cover first-year costs.",
              "Selbst wenn jede gewonnene Stunde Ausgaben senkt, deckt dieses Volumen die Kosten im ersten Jahr nicht.")
            : t(
              `Żeby pokryć koszty w rok, z ${fmt(result.hours, "h")} odzyskanych co miesiąc około ${fmt(result.requiredHours, "h")} musi zastąpić płatną pracę, np. nadgodziny.`,
              `To cover costs in a year, about ${fmt(result.requiredHours, "h")} of the ${fmt(result.hours, "h")} saved each month must replace paid work such as overtime.`,
              `Damit sich die Investition in einem Jahr rechnet, müssen von ${fmt(result.hours, "h")} Zeitgewinn pro Monat etwa ${fmt(result.requiredHours, "h")} bezahlte Arbeit wie Überstunden ersetzen.`
            )}
        </p>}
        <p className={styles.help}>{method.lines[method.lines.length - 1]}</p>
        <ComparisonTable numeric caption={t("Zwrot z automatyzacji", "Return on automation", "Rendite der Automatisierung")}
          columns={[t("Wskaźnik", "Measure", "Kennzahl"), ...(saved ? [(saved.example ? "[EXAMPLE] " : "") + kept] : []),
            (exampleFields.active ? "[EXAMPLE] " : "") + now]}
          rows={current.map(([name, value], i) => [name, ...(saved ? [previous[i][1]] : []), value])} />
      </div>
      <p className={styles.help}>{t(
        "Próg zakłada stały udział wyjątków i stałe koszty miesięczne. Przy zerowym koszcie rocznym ROI jest nieokreślone.",
        "The threshold assumes fixed monthly fees and a constant exception rate. ROI is undefined when first-year costs are zero.",
        "Die Schwelle setzt konstante monatliche Kosten und eine feste Ausnahmequote voraus. Ohne Kosten im ersten Jahr ist der ROI nicht definiert."
      )}</p>
      <div className={`mt-4 ${styles.controls}`}>
        <button type="button" disabled={!hydrated || (!saved && !result)} onClick={() => save(saved || !result ? null : { result, values, cautious, example: exampleFields.active })}>
          {saved ? t("Zakończ porównanie", "End comparison", "Vergleich beenden")
            : t("Zachowaj wynik i zmień dane", "Keep result and edit inputs", "Ergebnis merken und Werte ändern")}
        </button>
        {result && <CopyText key={summary} content={summary}
          label={t("Kopiuj założenia i wynik", "Copy inputs and results", "Werte und Ergebnis kopieren")} />}
      </div>
    </div>
  );
}
