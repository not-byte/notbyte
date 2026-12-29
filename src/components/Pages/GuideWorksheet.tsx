"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import { useExampleFields } from "./useExampleFields";
import { useState } from "react";
import { regionalLocale, textFor, type Locale } from "@/lib/i18n";
import { ComparisonTable } from "./ComparisonTable";
import { CopyText } from "./CopyText";
import styles from "./comparison.module.css";

const demo = [["6000", "8000"], ["0", "0"], ["0", "0"], ["0", "0"], ["0", "0"], ["0", "0"], ["350", "150"]];

export default function GuideWorksheet({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const t = textFor.bind(null, lang);
  const headings = [
    t("Pozycja", "Item", "Position"),
    t("Oferta A", "Quote A", "Angebot A"),
    t("Oferta B", "Quote B", "Angebot B"),
  ];
  const items = [
    t("Projekt i wdrożenie", "Design and build", "Entwurf und Umsetzung"),
    t("Teksty i zdjęcia", "Copy and photos", "Texte und Fotos"),
    t("Drugi język", "Second language", "Zweite Sprache"),
    t("Połączenie z CRM", "CRM connection", "CRM-Anbindung"),
    t("Domena, hosting i licencje w roku 1", "Domain, hosting and licences in year one", "Domain, Hosting und Lizenzen im ersten Jahr"),
    t("Odnowienia w roku 2", "Renewals in year two", "Verlängerung im zweiten Jahr"),
    t("Opieka / mies.", "Support / month", "Betreuung pro Monat"),
  ];
  const empty = () => items.map(() => ["", ""]);
  const [values, setValues] = useState(empty);
  const exampleFields = useExampleFields();
  const number = new Intl.NumberFormat(regionalLocale[lang], { maximumFractionDigits: 2 });
  const price = (value: number) => number.format(value) + " PLN";
  const valid = (value: string) => value !== "" && +value >= 0 && +value <= 1e9;
  const inputs: [string, ...React.ReactNode[]][] = items.map((item, row) => [
    item, ...values[row].map((value, col) => (
      <input disabled={!hydrated} type="number" key={col} aria-label={item + " · " + headings[col + 1]} value={value}
        min={0} max={1e9} step="any" onChange={event => {
          const next = event.target.value;
          exampleFields.edit(row * 2 + col);
          setValues(old => old.map((pair, r) => row === r ? pair.map((v, c) => col === c ? next : v) : pair));
        }} />
    )),
  ]);
  const totals = [0, 1].map(col => {
    const data = values.map(pair => pair[col]);
    if (!data.every(valid)) return null;
    const [build, copy, language, crm, initial, renewal, support] = data.map(Number);
    const setup = build + copy + language + crm;
    const first = setup + initial + 12 * support;
    const second = renewal + 12 * support;
    return [setup, first, second, first + second];
  });
  const labels = [
    t("Jednorazowo", "One-off", "Einmalig"), t("Rok 1 łącznie", "Year one total", "Jahr 1 gesamt"),
    t("Rok 2", "Year two", "Jahr 2"), t("Razem za 2 lata", "Two-year total", "Zwei Jahre gesamt"),
  ];
  const results: [string, ...string[]][] = labels.map((label, i) => [label, ...totals.map(col => col ? price(col[i]) : "—")]);
  const caption = t("Porównaj oferty w PLN netto", "Compare quotes in PLN excluding VAT", "Angebote in PLN netto vergleichen");
  const copy = [(exampleFields.active ? "[EXAMPLE] " : "") + caption, headings.join("\t"),
    ...items.map((name, i) => [name, ...values[i]].join("\t")),
    headings.join("\t"), ...results.map(row => row.join("\t")),
  ].join("\n");
  const difference = totals[0] && totals[1] ? totals[0][3] - totals[1][3] : null;
  const untouched = values.every(pair => pair.every(v => !v));
  return (
    <div id="quotes" className={styles.sheet}>
      <p className="text-sm">{t(
        "Wpisz kwoty netto. Użyj zera przy kosztach wliczonych lub zbędnych. Puste pole wstrzyma podsumowanie danej oferty.",
        "Enter two quotes excluding VAT. Use zero for costs included elsewhere or items you can omit. Leave unknown amounts blank.",
        "Tragen Sie Nettopreise ein. Bei enthaltenen oder entbehrlichen Positionen tragen Sie null ein. Ein leeres Feld hält die Summe des Angebots offen."
      )}</p>
      <button disabled={!hydrated} type="button" className="min-h-11 text-sm underline underline-offset-4" onClick={() => {
        exampleFields.load(untouched ? demo.flat().map((_, index) => index) : []);
        setValues(untouched ? demo : empty());
      }}>
        {untouched ? t("Wstaw dwie fikcyjne oferty", "Try two example quotes", "Zwei Musterangebote laden") : t("Wyczyść tabelę", "Clear table", "Tabelle leeren")}
      </button>
      {exampleFields.active && <p className="my-2 text-sm"><ExampleLabel />{t(
        "Porównanie zawiera przykładowe kwoty.",
        "This comparison includes illustrative figures.",
        "Dieser Vergleich enthält Beispielbeträge.",
      )}</p>}
      <ComparisonTable caption={caption} columns={headings} rows={inputs} numeric />
      <div aria-live="polite">
        <ComparisonTable caption={t("Przy stałej stawce za opiekę", "Assuming flat support fees", "Bei gleichbleibender Betreuungspauschale")} columns={headings} rows={results} numeric />
        {difference !== null && <p className="mb-4 text-sm">
          {exampleFields.active && <ExampleLabel />}
          {t("Różnica po 24 miesiącach", "Difference after 24 months", "Differenz nach 24 Monaten")} · {price(Math.abs(difference))}
          {difference !== 0 && " · " + t("Niższy koszt", "Lower cost", "Günstiger") + " · " + headings[difference < 0 ? 1 : 2]}
        </p>}
      </div>
      {(totals[0] || totals[1]) && <CopyText key={copy} content={copy} label={t("Kopiuj do arkusza", "Copy to spreadsheet", "Für Tabelle kopieren")} />}
    </div>
  );
}
