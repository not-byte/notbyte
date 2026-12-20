"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw, Split } from "lucide-react";
import { useLocale } from "@/lib/providers";
import { textFor } from "@/lib/i18n";
import type { Example } from "./examples";
import { createDiagramSurface } from "./surface";
import styles from "./automation.module.css";

export function Workflow({ example, blocked }: { example: Example; blocked: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const renderer = useRef<ReturnType<typeof createDiagramSurface> | null>(null);

  useEffect(() => () => {
    renderer.current?.dispose();
    renderer.current = null;
  }, []);

  useEffect(() => {
    const element = host.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    let cssWidth = 0;
    let startedAt: number | undefined;
    let lastDraw = -Infinity;
    let lastWidth = 0;
    let finished = false;

    function schedule() {
      if (!visible || !cssWidth || document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (!frame) {
        frame = requestAnimationFrame(animate);
      }
    }

    function animate(now: number) {
      frame = 0;
      const width = Math.round(cssWidth * Math.min(window.devicePixelRatio, 2));
      if (!element || !width || (finished && lastWidth === width)) return;
      renderer.current ??= createDiagramSurface(element);
      startedAt ??= now;
      const progress = motion.matches || finished ? 1 : Math.min(1, (now - startedAt) / 950);
      finished = progress === 1;
      if (finished || lastWidth !== width || now - lastDraw >= 1000 / 30 - 1) {
        lastWidth = width;
        lastDraw = now;
        renderer.current.draw({ width, start: example.start, end: example.end, blocked, progress });
      }
      if (!finished) schedule();
    }

    const resize = new ResizeObserver(([entry]) => {
      cssWidth = entry.contentRect.width;
      schedule();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      schedule();
    }, { threshold: 0.2 });
    resize.observe(element);
    observer.observe(element);
    // Browser zoom can change the pixel ratio without changing the CSS width.
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [example, blocked]);

  return (
    <div className={styles.diagram} aria-hidden="true">
      <div ref={host} style={{ aspectRatio: "680 / 365" }} />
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
