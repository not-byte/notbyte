"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { startingPrices } from "@/lib/data/servicePricing";
import { ComparisonTable } from "../ComparisonTable";
import { CopyText } from "../CopyText";
import styles from "./topic.module.css";

function compareCosts(agent: boolean, values: number[]) {
  if (agent) {
    const [pilot, drafts, perDraft, tools, support, crmSetup, crmSupport] = values;
    const monthly = drafts * perDraft + tools + support;
    return { setup: [pilot, pilot + crmSetup], monthly: [monthly, monthly + crmSupport] };
  }
  const [build, support, calendar, payments, extraSupport, fees] = values;
  return { setup: [build, build + calendar + payments], monthly: [support, support + extraSupport + fees] };
}

export default function CostComparison({ agent }: { agent: boolean }) {
  const fields = agent
    ? ["Pilotaż (zł)", "Szkice na miesiąc", "Koszt szkicu (zł)", "Narzędzia i hosting / mies. (zł)",
      "Opieka / mies. (zł)", "Integracja CRM (zł)", "Obsługa CRM / mies. (zł)"]
    : ["Base build (PLN)", "Base support / month", "Calendar integration", "Payments integration",
      "Extra support / month", "Extra fees / month"];
  const [values, setValues] = useState<string[]>(() => fields.map((_, i) =>
    agent && i === 0 ? String(startingPrices["/agenci-ai"] ?? "") : ""));
  const { setup, monthly } = compareCosts(agent, values.map(Number));
  const year = monthly.map((fee, i) => setup[i] + 12 * fee);
  const valid = (value: string, index: number) => value !== "" && +value >= 0 && +value <= 1e9 &&
    (!agent || index !== 1 || Number.isInteger(+value));
  const ready = [values.slice(0, agent ? 5 : 2).every(valid), values.every(valid)];
  const formatter = new Intl.NumberFormat(agent ? "pl-PL" : "en-GB", { style: "currency", currency: "PLN" });
  const cost = (sum: number, i: number) => ready[i] ? formatter.format(sum) : "—";
  const columns = agent ? ["Netto", "Skrzynka", "Z CRM"] : ["Excl. VAT", "Manual", "Integrated"];
  const rows: [string, ...string[]][] = [
    [agent ? "Start" : "Setup", ...setup.map(cost)],
    [agent ? "Miesięcznie" : "Monthly", ...monthly.map(cost)],
    [agent ? "Pierwszy rok" : "Year one", ...year.map(cost)],
    [agent ? "Kolejny rok" : "Renewal year", ...monthly.map((fee, i) => cost(12 * fee, i))],
  ];
  const comparison = [
    ...fields.map((name, i) => name + " — " + values[i]),
    columns.join(" / "), ...rows.map(row => row.join(" / ")),
  ].join("\n");

  return (
    <div className={styles.board}>
      <div className={styles.top}><Calculator aria-hidden />{agent ? "Koszt pierwszego roku" : "First-year cost comparison"}</div>
      <p className={styles.help}>{agent
        ? "Porównaj skrzynkę z wariantem rozszerzonym o CRM. Uzupełnij stawki netto i wpisz 0 przy braku opłaty. Kolejny rok zakłada te same stawki i zużycie."
        : "Compare manual bookings with calendar sync and payments. Enter your quote in PLN excluding VAT, using 0 for unused items. Renewal assumes unchanged fees."}</p>
      <div className={styles.inputs}>
        {fields.map((label, index) => (
          <label key={label}>{label}
            <input type="number" min={0} max={1e9} step={agent && index === 1 ? 1 : "any"} value={values[index]}
              onChange={event => {
                const next = event.target.value;
                setValues(old => old.map((v, i) => i === index ? next : v));
              }} />
          </label>
        ))}
      </div>
      {values.some((v, i) => v !== "" && !valid(v, i)) && (
        <p role="status" className={styles.help}>{agent
          ? "Wpisz nieujemne kwoty i całkowitą liczbę szkiców."
          : "Use non-negative amounts in PLN."}</p>
      )}
      <div aria-live="polite">
        <ComparisonTable numeric caption={agent ? "Dwa warianty obsługi" : "Two booking options"} columns={columns} rows={rows} />
        <p>{agent ? "Dodatkowy koszt w pierwszym roku" : "Added cost in year one"} · {cost(year[1] - year[0], 1)}</p>
      </div>
      {ready[1] && <CopyText key={comparison} content={comparison} label={agent ? "Kopiuj porównanie" : "Copy comparison"} />}
    </div>
  );
}
