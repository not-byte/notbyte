"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale, useTheme } from "@/lib/providers";
import { localize, textFor } from "@/lib/i18n";
import type { Stage } from "@/lib/data/delivery";
import { paintScene } from "./scene";
import { storyPosition } from "./progress";
import styles from "./story.module.css";

interface WalkthroughProps {
  children: ReactNode;
  stages: { slug: Stage; title: string; scene: string }[];
}

export default function Walkthrough({ children, stages }: WalkthroughProps) {
  const lang = useLocale();
  const t = textFor.bind(null, lang);
  const navigation = useRef<HTMLOListElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const list = navigation.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const active = list.children[chapter] as HTMLElement;
    list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
  }, [chapter]);

  useEffect(() => {
    const surface = canvas.current;
    const article = copy.current;
    const ctx = surface?.getContext("2d");
    if (!surface || !article || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const chapters = Array.from(article.children);
    let frame = 0;
    let rotation = 0;
    let drag: number | null = null;
    let previous = "";
    let origin = 0;
    let displayWidth = 0;

    const measure = (articleTop: number) => {
      // Use the same reading line as the browser's chapter anchors.
      origin = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
        + parseFloat(getComputedStyle(chapters[0]).scrollMarginTop);
      displayWidth = surface.clientWidth;
      const layout = chapters.map((section) => ({
        top: section.getBoundingClientRect().top - articleTop,
        beats: Array.from(section.children, (beat) => {
          const { top, bottom, height } = beat.getBoundingClientRect();
          return { top: top - articleTop, bottom: bottom - articleTop, height };
        }),
      }));
      const width = Math.round(displayWidth * Math.min(devicePixelRatio, 2));
      if (surface.width !== width) {
        surface.width = width;
        surface.height = Math.round(width * 500 / 640);
        previous = "";
      }
      return layout;
    };
    let layout: ReturnType<typeof measure> | undefined;

    const draw = () => {
      frame = 0;
      // Scroll moves the whole article. Keep beats and both viewport lines
      // in article coordinates so only one DOM measurement changes per frame.
      const articleTop = article.getBoundingClientRect().top;
      layout ??= measure(articleTop);
      const line = origin - articleTop;
      let index = 0;
      while (index + 1 < layout.length && layout[index + 1].top <= line + 1) index++;
      const stage = stages[index].slug;
      const progress = storyPosition(stage, layout[index].beats, line, window.innerHeight - articleTop, reduced.matches);
      const key = `${stage}/${progress}/${rotation}`;
      if (previous === key) return;
      previous = key;
      setChapter(index);
      paintScene(ctx, stage, progress, rotation, resolvedTheme === "dark", lang);
    };

    // One paint per input frame. Nothing advances while the page is still.
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    const invalidateLayout = () => {
      layout = undefined;
      schedule();
    };
    const start = (event: PointerEvent) => {
      if (!event.isPrimary) return;
      drag = event.clientX;
      surface.setPointerCapture(event.pointerId);
    };
    const move = (event: PointerEvent) => {
      if (drag === null || !event.isPrimary || !displayWidth) return;
      rotation -= (event.clientX - drag) * 2 * Math.PI / displayWidth;
      drag = event.clientX;
      schedule();
    };
    const stop = () => { drag = null; };
    const rotate = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      rotation += event.key === "ArrowLeft" ? 0.18 : -0.18;
      schedule();
    };

    const resize = new ResizeObserver(invalidateLayout);
    resize.observe(surface);
    resize.observe(article);
    for (const section of chapters) {
      resize.observe(section, { box: "border-box" });
      for (const beat of section.children) resize.observe(beat, { box: "border-box" });
    }
    reduced.addEventListener("change", schedule);
    window.addEventListener("resize", invalidateLayout);
    window.addEventListener("scroll", schedule, { passive: true });
    surface.addEventListener("pointerdown", start);
    surface.addEventListener("pointermove", move);
    surface.addEventListener("lostpointercapture", stop);
    surface.addEventListener("keydown", rotate);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      reduced.removeEventListener("change", schedule);
      window.removeEventListener("resize", invalidateLayout);
      window.removeEventListener("scroll", schedule);
      surface.removeEventListener("pointerdown", start);
      surface.removeEventListener("pointermove", move);
      surface.removeEventListener("lostpointercapture", stop);
      surface.removeEventListener("keydown", rotate);
    };
  }, [resolvedTheme, stages, lang]);

  return (
    <div className={`site-frame ${styles.frame}`}>
      <nav className={styles.nav} aria-label={t("Etapy projektu", "Project stages", "Projektphasen")}>
        <Link
          href={localize(lang, "/#team")}
          prefetch={false}
          className={styles.back}
          aria-label={t("Wróć do sekcji o współpracy", "Back to how we work", "Zurück zur Zusammenarbeit")}
        >
          <ArrowLeft size={16} aria-hidden="true" /><span>{t("Współpraca", "How we work", "Zusammenarbeit")}</span>
        </Link>
        <ol ref={navigation}>
          {stages.map(({ title, slug }, i) => (
            <li key={slug}>
              <a href={`#${slug}`} aria-current={chapter === i ? "location" : undefined}>
                <span>0{i + 1}</span> {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className={styles.walkthrough}>
        <figure className={styles.figure}>
          <canvas
            ref={canvas}
            width="640"
            height="500"
            role="img"
            aria-label={stages[chapter].scene}
            aria-describedby="rotate-hint"
            tabIndex={0}
          />
          <figcaption className="sr-only" id="rotate-hint">
            {t(
              "Przewijaj stronę, aby śledzić etapy projektu. Przeciągnij model w bok lub użyj strzałek w lewo i w prawo, aby go obrócić.",
              "Scroll to follow the project stages. Drag the model sideways or use the left and right arrow keys to rotate it.",
              "Scrollen Sie durch die Projektphasen. Ziehen Sie das Modell zur Seite oder drehen Sie es mit den Pfeiltasten nach links und rechts.",
            )}
          </figcaption>
        </figure>
        <div ref={copy} className={styles.copy}>{children}</div>
      </div>
    </div>
  );
}
