"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, Split } from "lucide-react";
import { useLocale } from "@/lib/providers";
import { textFor } from "@/lib/i18n";
import type { Example } from "./examples";
import styles from "./automation.module.css";

export function Workflow({ example, blocked }: { example: Example; blocked: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    let disposed = false;
    let frame = 0;
    let visible = false;
    let startedAt: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      cancelAnimationFrame(frame);
      if (!visible) return;
      const ctx = element.getContext("2d");
      if (!ctx) return;
      import("./diagram").then(({ drawWorkflow }) => {
        if (disposed || !visible) return;
        cancelAnimationFrame(frame);
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const now = performance.now();
        const start = startedAt ??= now;
        const animate = (now: number) => {
          const t = motion.matches ? 1 : Math.min(1, Math.max(0, now - start) / 950);
          drawWorkflow(ctx, example, blocked, t);
          if (t < 1) frame = requestAnimationFrame(animate);
          else observer.disconnect();
        };
        animate(now);
      });
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [example, blocked]);

  return (
    <div className={styles.diagram} aria-hidden="true">
      <canvas ref={canvas} width="1360" height="730" />
      <span className={styles.input}>{example.input}</span>
      <span className={styles.chip}>{example.process}</span>
      <span className={styles.output} data-active={!blocked}>{example.output}</span>
      <span className={styles.review} data-active={blocked}>{example.reviewer}</span>
    </div>
  );
}

export default function Automation({ examples }: { examples: readonly Example[] }) {
  const lang = useLocale();
  const chooseLabel = textFor(lang, "Wybierz przykład", "Choose an example", "Beispiel auswählen");
  const section = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const example = examples[index];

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
          <h2 id="automation-heading">{textFor(lang, "Co zabiera czas w Twojej firmie?", "What takes up your team’s time?", "Was kostet Ihr Team Zeit?")}</h2>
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
        </div>
        <div className={styles.preview}>
          <Workflow example={example} blocked={blocked} />
          {examples.map(({ slug, area, result, exception, measure }, i) => {
            const active = i === index;
            return (
              <article key={slug} id={slug} className={styles.example} data-active={active}>
                <h3>{area}</h3>
                <p className={styles.result} role={active ? "status" : undefined} aria-atomic={active || undefined}>
                  {active && blocked ? exception : result}
                </p>
                <p className={styles.exception}>{active && blocked ? result : exception}</p>
                <p className={styles.measure}>{textFor(lang, "Co mierzyć", "What to measure", "Kennzahl")} <span>{measure}</span></p>
              </article>
            );
          })}
          <button type="button" className={styles.toggle} onClick={() => setBlocked(!blocked)}>
            {blocked ? <RotateCcw size={15} aria-hidden="true" /> : <Split size={15} aria-hidden="true" />}
            {blocked ? example.reset : example.issue}
          </button>
        </div>
      </div>
    </section>
  );
}
