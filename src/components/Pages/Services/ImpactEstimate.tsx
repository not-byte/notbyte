"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { automationRoi } from "@/lib/automationRoi";
import { estimateHref, workload, type WorkflowKey } from "@/lib/data/roiScenarios";
import { regionalLocale, textFor, type Locale } from "@/lib/i18n";
import styles from "./offer.module.css";
import { ExampleLabel } from "@/components/shared/ExampleLabel";

type Props = { lang: Locale; volumeLabel: string; path: WorkflowKey };

export default function ImpactEstimate({ lang, volumeLabel, path }: Props) {
  const hydrated = useHydrated();
  const t = textFor.bind(null, lang);
  const [cautious, change] = useState(false);
  const input = workload(path, cautious);
  const { cases, before, after, rate, setup, exceptions, minutes, oversight, cashShare, unitCost, fees } = input;
  const { hours, recurring, monthlyCash, cashBalance } = automationRoi(input)!;
  const format = (n: number) => n.toLocaleString(regionalLocale[lang], { maximumFractionDigits: 2 });
  const price = (n: number) => format(n) + " PLN";
  const duration = (n: number) => format(n) + " h";
  const manual = cases * before / 60;
  const work = cases * after / 60;
  const flagged = cases * exceptions / 100;
  const extra = flagged * minutes / 60;
  const saved = t("Odzyskany czas", "Time back", "Zeitgewinn");
  const cash = t("Bilans miesiąca", "Monthly cash", "Monatsbilanz");
  const year = t("Bilans roku 1", "Year one", "Erstes Jahr");
  const summary = [
    "[EXAMPLE]", volumeLabel + " · " + format(cases),
    saved + " " + duration(hours), cash + " " + price(monthlyCash), year + " " + price(cashBalance),
  ].join(" · ");
  const bar = (label: string, value: number, highlight = false) => (
    <div className={styles.duration}>
      <dt>{label}</dt><dd>{duration(value)}</dd>
      <dd aria-hidden="true"><i data-after={highlight} style={{ width: value / Math.max(manual, work + extra + oversight) * 100 + "%" }} /></dd>
    </div>
  );
  return (
    <div className={styles.calc} data-quote-summary={summary} data-nosnippet>
      <div className={styles.choices} role="group" aria-label={t("Porównaj przykładowe miesiące", "Compare sample months", "Beispielmonate vergleichen")}>
        <button disabled={!hydrated} type="button" aria-pressed={!cautious} onClick={() => change(false)}>{t("Przykładowy miesiąc", "Sample month", "Beispielmonat")}</button>
        <button disabled={!hydrated} type="button" aria-pressed={cautious} onClick={() => change(true)}>{t("Mniej spraw, więcej wyjątków", "Fewer cases, more exceptions", "Weniger Fälle, mehr Ausnahmen")}</button>
      </div>
      <div role="status" aria-atomic="true">
        <p className={styles.value}><span><ExampleLabel />{volumeLabel}</span> <strong>{format(cases)}</strong></p>
        <dl className={styles.durations}>
          {bar(t("Ręcznie", "Manual work", "Manuell"), manual)}
          {bar(t("Po wdrożeniu", "With automation", "Mit Automatisierung"), work + extra + oversight, true)}
        </dl>
        <p className={styles.details}>
          {t(
            "Średnia liczba spraw wymagających dodatkowej pracy · " + format(flagged),
            "On average, " + format(flagged) + " cases need extra work",
            "Im Schnitt erfordern " + format(flagged) + " Fälle zusätzliche Arbeit"
          )} ({format(exceptions)}%).{" "}
          {duration(work)} {t("na rutynowe kroki", "on routine steps", "für Routineaufgaben")} + {duration(extra)} {t("na wyjątki", "on exceptions", "für Ausnahmen")} + {duration(oversight)} {t("nadzoru", "for oversight", "für Kontrolle")}.
        </p>
        <dl className={styles.result}>
          <div><dt>{saved}</dt><dd>{duration(hours)}</dd></div>
          <div><dt>{cash}</dt><dd>{price(monthlyCash)}</dd></div>
          <div><dt>{year}</dt><dd>{price(cashBalance)}</dd></div>
        </dl>
      </div>
      <p className={styles.note}><ExampleLabel />{t(
        "Symulacja zakłada, że połowa odzyskanych godzin obniża wydatki, np. na nadgodziny. Bez takiej zmiany zostają wolne godziny i koszt obsługi.",
        "This example assumes half the time saved cuts bills such as overtime. If spending stays the same, you gain time and still pay the running costs.",
        "Hier senkt die Hälfte der gesparten Zeit die Ausgaben, etwa für Überstunden. Bei gleichen Personalkosten gewinnen Sie Zeit und zahlen die Betriebskosten."
      )}</p>
      <details className={styles.assumptions}>
        <summary>{t("Skąd te liczby?", "How we worked this out", "So rechnen wir")}</summary>
        <p><ExampleLabel />{t("Na sprawę", "Per case", "Je Vorgang")} · {format(before)} → {format(after)} min. {t("Dodatkowo na wyjątek", "Extra per exception", "Zusätzlich je Ausnahme")} · {format(minutes)} min.</p>
        <p>{t("Wartość czasu", "Value of time", "Zeitwert")} · {duration(hours)} × {price(rate)}/h = {price(hours * rate)}. {cash} · {cashShare}% × {price(hours * rate)} − {price(recurring)}.</p>
        <p>{t("Koszty miesięczne", "Running costs", "Betriebskosten")} · {price(fees)} + {format(cases)} × {price(unitCost)}. {year} · 12 × {price(monthlyCash)} − {price(setup)} {t("za wdrożenie", "for setup", "für die Einrichtung")}.</p>
        <p>{t("Kwoty netto. Przykład obliczeniowy, bez danych klientów.", "Figures exclude VAT. A worked example using fictional data.", "Nettobeträge. Rechenbeispiel mit fiktiven Daten.")}</p>
      </details>
      <Link prefetch={false} href={estimateHref(lang, path, cautious)} className={styles.more}>{t("Zmień te założenia w kalkulatorze ROI", "Adjust these figures in the ROI calculator", "Werte im ROI-Rechner anpassen")} <ArrowUpRight size={16} aria-hidden /></Link>
    </div>
  );
}
