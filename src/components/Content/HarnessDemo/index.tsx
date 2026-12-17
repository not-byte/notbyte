"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, Check, CodeXml, FilePenLine, ListChecks, Pause, Play, RotateCcw, Trophy, UserRound,
} from "lucide-react";
import { previewPost, testBuild } from "@/lib/scoreCheck";
import { localize } from "@/lib/i18n";
import { useLocale } from "@/lib/providers";
import ScoreText from "@/components/shared/ScoreText";
import { demoText } from "./messages";
import Signal from "./Signal";
import styles from "./demo.module.css";

const buildIcons = [FilePenLine, CodeXml, ListChecks, UserRound];
const previewIcons = [Trophy, FilePenLine, ListChecks, UserRound];
const STEP_MS = 2400;

export default function HarnessDemo() {
  const heading = useRef<HTMLHeadingElement>(null);
  const sequence = useRef<HTMLDivElement>(null);
  const output = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [preview, setPreview] = useState(false);
  const [withError, setWithError] = useState(false);
  const [approved, setApproved] = useState(false);

  const lang = useLocale();
  const text = demoText[lang];
  const steps = preview ? text.previewSteps : text.buildSteps;
  const icons = preview ? previewIcons : buildIcons;
  const { score, officialScore = "", blocked } = previewPost(withError);
  const { failedScore, total, invalidScores } = testBuild(withError);
  const failed = preview ? blocked : Boolean(failedScore);
  const lastStage = failed ? 2 : 3;
  const finished = stage === lastStage;
  const running = visible && playing && !finished && !reduced;

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("demo") === "failed-test") {
      const frame = requestAnimationFrame(() => {
        setWithError(true);
        setStage(2);
        setPlaying(false);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    const el = sequence.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.intersectionRatio >= 0.4);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updateMotion() {
      setReduced(motion.matches);
      if (motion.matches) {
        setPlaying(false);
        setStage(lastStage);
      }
    }
    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => motion.removeEventListener("change", updateMotion);
  }, [lastStage]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStage(stage + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, stage, withError, preview]);

  function run(error: boolean, start = 0) {
    setWithError(error);
    setStage(reduced ? (error ? 2 : 3) : start);
    setPlaying(!reduced);
    setApproved(false);
  }

  function switchDemo() {
    setPreview(!preview);
    run(false);
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest("section")?.scrollIntoView({ block: "start" });
  }

  function select(index: number) {
    setStage(index);
    setPlaying(false);
    setApproved(false);
  }

  const draft = text.draft(score);
  const messages = preview ? [
    text.final(officialScore),
    [text.draftTitle, draft],
    blocked ? text.blocked(score, officialScore) : text.ready(officialScore),
    approved ? text.approved : [text.waiting, draft],
  ] : [
    text.request,
    [text.rule, withError ? text.wrongRule : text.correctRule],
    failedScore ? text.testFailed(failedScore, officialScore) : text.testsPassed(total, officialScore, invalidScores),
    text.review,
  ];

  function resolveStep() {
    if (failed) run(false, 1);
    else if (!preview) return switchDemo();
    else setApproved(true);
    output.current?.focus({ preventScroll: true });
  }

  return (
    <section id="demo" aria-labelledby="demo-heading">
      <div className={`site-frame ${styles.layout}`}>
        <div>
          {preview ? (
            <button type="button" className={styles.back} onClick={switchDemo}>
              <ArrowLeft size={14} aria-hidden="true" /> {text.back}
            </button>
          ) : (
            <div className={styles.eyebrow}>Software Factory · Demo</div>
          )}
          <h2 id="demo-heading" tabIndex={-1} ref={heading}>
            {preview ? text.previewTitle : text.buildTitle}
          </h2>
          <p className={styles.description}>
            {preview ? text.previewIntro : text.buildIntro}
          </p>
          <noscript>
            <Link href={localize(lang, "/how-we-build#test")} className="mt-4 inline-block underline underline-offset-4">
              {text.more}
            </Link>
          </noscript>
          <div className={styles.controls}>
            {!reduced && (
              <button
                type="button"
                onClick={() => {
                  if (finished) run(withError);
                  else setPlaying(!running);
                  if (!visible) sequence.current?.scrollIntoView({ block: "center" });
                }}
              >
                {finished ? <RotateCcw /> : running ? <Pause /> : <Play />}
                {finished ? text.restart : running ? text.pause : playing ? text.play : text.resume}
              </button>
            )}
            <button type="button" onClick={() => {
              run(!withError, 1);
              if (!visible) sequence.current?.scrollIntoView({ block: "center" });
            }}>
              {preview
                ? (withError ? text.resetScore : text.changeScore)
                : (withError ? text.resetCode : text.introduceError)}
            </button>
          </div>
        </div>
        <div className={styles.panel}>
          <div ref={sequence} className={styles.sequence} role="group" aria-label={text.choose}>
            <Signal key={`${preview}-${withError}`} stage={stage} running={running} stepMs={STEP_MS} />
            {icons.map((Icon, index) => (
              <button
                key={steps[index]}
                type="button"
                className={styles.node}
                aria-controls="demo-output"
                aria-current={index === stage ? "step" : undefined}
                disabled={index > lastStage}
                data-reached={index <= stage}
                onClick={() => select(index)}
              >
                <span><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
                {steps[index]}
              </button>
            ))}
          </div>
          <div className={styles.output} id="demo-output" data-blocked={finished && failed}>
            <div>
              <span role="status" className="sr-only">
                {finished || !playing ? messages[stage][0] : ""}
              </span>
              <h3 tabIndex={-1} ref={output}>{messages[stage][0]}</h3>
              <p><ScoreText>{messages[stage][1]}</ScoreText></p>
            </div>
            {finished && !approved && (
              <button type="button" onClick={resolveStep}>
                {failed ? (
                  <><RotateCcw /> {preview ? text.correctPost : text.retest}</>
                ) : preview ? (
                  <><Check /> {text.approve}</>
                ) : (
                  <>{text.tryAsEditor} <ArrowRight /></>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
