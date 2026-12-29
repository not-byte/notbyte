"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, Split } from "lucide-react";
import { useLocale } from "@/lib/providers";
import Link from "next/link";
import { localize, textFor } from "@/lib/i18n";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import type { Example } from "./examples";
import { DemoStage } from "./DemoStage";
import styles from "./automation.module.css";

export function Workflow({ example, blocked }: { example: Example; blocked: boolean }) {
  const lang = useLocale();
  return <DemoStage key={`${lang}-${example.slug}-${blocked}`} example={example} lang={lang} blocked={blocked} />;
}

export default function Automation({ examples }: { examples: readonly Example[] }) {
  const lang = useLocale();
  const chooseLabel = textFor(lang, "Wybierz przykład", "Choose an example", "Beispiel auswählen");
  const section = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const example = examples[index];
  const lab = {
    "order-lookup": "inbox",
    "invoice-validation": "invoices",
    "sales-reporting": "reports",
    crm: "leads",
    "payment-reminders": "",
    "match-recap": "",
  }[example.slug];
  const target = {
    "order-lookup": lang === "de" ? "/agenci-ai" : "/agent-ai-do-obslugi-maili",
    "invoice-validation": lang === "de" ? "/automatyzacja-procesow" : "/automatyzacja-obiegu-faktur",
    "sales-reporting": lang === "pl" ? "/automatyzacja-raportow-excel" : "/automatyzacja-procesow",
    crm: lang === "de" ? "/integracje-systemow" : "/integracja-crm-z-erp",
    "payment-reminders": "/automatyzacja-procesow",
    "match-recap": "/projects/tournament",
  }[example.slug];

  useEffect(() => {
    function followFragment() {
      const selected = examples.findIndex(({ slug }) => slug === window.location.hash.slice(1));
      if (selected < 0) return;
      setIndex(selected);
      setBlocked(false);
      section.current?.scrollIntoView?.({ block: "start" });
    }

    followFragment();
    window.addEventListener("hashchange", followFragment);
    return () => window.removeEventListener("hashchange", followFragment);
  }, [examples]);

  function choose(i: number) {
    setIndex(i);
    setBlocked(false);
    window.history.replaceState(window.history.state, "", `#${examples[i].slug}`);
  }

  return (
    <section ref={section} id="automation" aria-labelledby="automation-heading">
      <div className={`site-frame ${styles.layout}`}>
        <div>
          <h2 id="automation-heading">{textFor(lang, "Co zabiera czas Twojemu zespołowi?", "Where does work stall?", "Was kostet Ihr Team Zeit?")}</h2>
          <h3 className="mt-3 text-sm text-[color:var(--muted)]">{textFor(lang,
            "Poczta, faktury czy raporty", "Email, invoices and reporting", "E-Mails, Rechnungen und Berichte")}</h3>
          <fieldset className={styles.choices}>
            <legend className="sr-only">{chooseLabel}</legend>
            {examples.map(({ area }, i) => (
              <label key={area}>
                <input
                  type="radio"
                  className="sr-only"
                  name="automation"
                  checked={i === index}
                  onChange={() => choose(i)}
                />
                <span aria-hidden="true">0{i + 1}</span>
                {area}
                <ArrowRight size={20} aria-hidden="true" />
              </label>
            ))}
          </fieldset>
          <select
            className={styles.picker}
            aria-label={chooseLabel}
            value={index}
            onChange={(event) => choose(Number(event.target.value))}
          >
            {examples.map(({ area }, i) => <option key={area} value={i}>{area}</option>)}
          </select>
          <Link prefetch={false} href={localize(lang, "/labs" + (lab ? "#" + lab : ""))} className={styles.labs}>
            {lab
              ? textFor(lang, "Zmień dane w notByte Labs", "Try different inputs in notByte Labs", "Daten in notByte Labs ändern")
              : textFor(lang, "Inne przykłady w notByte Labs", "More demos in notByte Labs", "Weitere Beispiele in notByte Labs")}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <div className={styles.preview}>
          <p className="mb-1 text-[13px] text-[color:var(--muted)]">
            <ExampleLabel />{textFor(lang, "Symulacja na fikcyjnych danych", "Demo using fictional data", "Demo mit fiktiven Daten")}
          </p>
          <Workflow example={example} blocked={blocked} />
          {examples.map(({ slug, area, result, exception, measure }, i) => {
            const active = i === index;
            return (
              <article key={slug} id={slug} className={styles.example} data-active={active}>
                <h3>{area}</h3>
                <div data-nosnippet>
                  <p className={styles.result}><ExampleLabel />
                    <span role={active ? "status" : undefined} aria-atomic={active || undefined}>
                      {active && blocked ? exception : result}
                    </span>
                  </p>
                  <p className={styles.exception}><ExampleLabel />{active && blocked ? result : exception}</p>
                </div>
                <p className={styles.measure}>{textFor(lang, "Co mierzyć", "What to measure", "Kennzahl")} <span>{measure}</span></p>
              </article>
            );
          })}
          <button type="button" className={styles.toggle} onClick={() => setBlocked(!blocked)}>
            {blocked ? <RotateCcw size={15} aria-hidden="true" /> : <Split size={15} aria-hidden="true" />}
            {blocked ? example.reset : example.issue}
          </button>
          {target && <Link prefetch={false} href={localize(lang, target)} className={styles.detail}>
            {textFor(lang, "Zobacz rozwiązanie", "Explore the solution", "Lösung ansehen")}
            <ArrowRight size={15} aria-hidden />
          </Link>}
        </div>
      </div>
    </section>
  );
}
