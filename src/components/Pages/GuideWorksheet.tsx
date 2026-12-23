"use client";

import { useState } from "react";
import { regionalLocale } from "@/lib/i18n";
import { ComparisonTable } from "./ComparisonTable";
import { CopyText } from "./CopyText";
import styles from "./comparison.module.css";

type Props = { lang: "pl" | "en"; website: boolean };

export default function GuideWorksheet({ lang, website }: Props) {
  const pl = lang === "pl";
  const headings = website
    ? (pl ? ["Pozycja", "Oferta A", "Oferta B"] : ["Item", "Quote A", "Quote B"])
    : (pl ? ["Zadanie", "Sprawy / tydz.", "Min / sprawę"] : ["Task", "Cases / week", "Min / case"]);
  const items = website
    ? (pl
      ? ["Projekt i wdrożenie", "Teksty i zdjęcia", "Drugi język", "Połączenie z CRM", "Domena, hosting i licencje w roku 1", "Odnowienia w roku 2", "Opieka / mies."]
      : ["Design and build", "Copy and photos", "Second language", "CRM connection", "Domain, hosting and licences in year one", "Renewals in year two", "Support / month"])
    : (pl ? ["Maile", "Faktury", "Raporty"] : ["Emails", "Invoices", "Reports"]);
  const [values, setValues] = useState(() => website ? items.map(() => ["", ""]) : [["40", "4"], ["30", "6"], ["2", "45"]]);
  const number = new Intl.NumberFormat(regionalLocale[lang], { maximumFractionDigits: 2 });
  const valid = (value: string) => value !== "" && +value >= 0 && +value <= 1e9;
  const inputs: [string, ...React.ReactNode[]][] = items.map((item, row) => [
    item, ...values[row].map((value, col) => (
      <input type="number" key={col} aria-label={item + " · " + headings[col + 1]} value={value}
        min={0} max={1e9} step="any" onChange={event => {
          const next = event.target.value;
          setValues(old => old.map((pair, r) => row === r ? pair.map((v, c) => col === c ? next : v) : pair));
        }} />
    )),
  ]);
  const totals = website ? [0, 1].map(col => {
    const data = values.map(pair => pair[col]);
    if (!data.every(valid)) return ["—", "—", "—"];
    const [build, copy, language, crm, initial, renewal, support] = data.map(Number);
    const setup = build + copy + language + crm;
    return [setup, setup + initial + 12 * support, renewal + 12 * support].map(n => number.format(n) + " PLN");
  }) : [];
  const labels = pl ? ["Jednorazowo", "Rok 1 łącznie", "Rok 2"] : ["One-off", "Year one total", "Year two"];
  const results: [string, ...string[]][] = website
    ? labels.map((label, i) => [label, totals[0][i], totals[1][i]])
    : items.map((label, i) => [label, values[i].every(valid)
      ? number.format(+values[i][0] * +values[i][1] / 60) + " h" : "—"]);
  const caption = website ? (pl ? "Porównaj oferty w PLN netto" : "Compare quotes in PLN excluding VAT")
    : (pl ? "Zmień dane przykładowego tygodnia" : "Edit the sample week");
  const resultHeaders = website ? headings : [headings[0], pl ? "Godziny w tygodniu" : "Hours per week"];
  const copy = [caption, headings.join("\t"),
    ...items.map((name, i) => [name, ...values[i]].join("\t")),
    resultHeaders.join("\t"), ...results.map(row => row.join("\t")),
  ].join("\n");
  return (
    <div className={styles.sheet}>
      {website && <p className="text-sm">{pl
        ? "Przepisz kwoty netto z dwóch wycen. Wpisz 0, gdy pozycja jest w cenie lub jej nie potrzebujesz. Puste pole wstrzyma podsumowanie danej oferty."
        : "Enter two quotes excluding VAT. Use 0 for included or unused items. Leave a field blank to keep that quote out of the totals."}</p>}
      <ComparisonTable caption={caption} columns={headings} rows={inputs} numeric />
      <div aria-live="polite">
        <ComparisonTable caption={website ? (pl ? "Przy stałej stawce za opiekę" : "Assuming flat support fees")
          : (pl ? "Praca przed automatyzacją" : "Work before automation")} columns={resultHeaders} rows={results} numeric />
      </div>
      <CopyText key={copy} content={copy} label={pl ? "Kopiuj do arkusza" : "Copy to spreadsheet"} />
    </div>
  );
}
