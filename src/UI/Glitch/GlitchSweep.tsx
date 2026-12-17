"use client";

import { useEffect, useRef } from "react";
import { createBrush, sample } from "./brush";

type Surface = "button" | "portrait" | "project" | "row";

const styles = {
  button: "mix-blend-screen",
  portrait: "[mask-image:radial-gradient(circle,transparent_38%,black_58%)]",
  project: "",
  row: "opacity-50",
};

// Paint one short pass. Idle surfaces need no animation loop.
export function GlitchSweep({ surface }: { surface: Surface }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const target = canvas?.closest("a, button, summary, figure");
    if (!canvas || !target) return;
    // Scrolling an image under a stationary cursor also fires pointerenter.
    const hoverEvent = surface === "project" || surface === "portrait" ? "pointermove" : "pointerenter";
    let hovered = false;
    let frame = 0;

    const leave = () => { hovered = false; };
    const play = (event: Event) => {
      if (event.type === "focus") {
        if (!target.matches(":focus-visible")) return;
      } else {
        if (hovered || ("pointerType" in event && event.pointerType === "touch")) return;
        hovered = true;
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (reduced.matches || frame) return;
      const ctx = canvas.getContext("2d");
      if (!ctx || !canvas.clientWidth || !canvas.clientHeight) return;

      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      const { width, height } = canvas;
      const compact = surface === "button" || surface === "row";
      const cell = (compact ? 7 : 9) * dpr;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);
      const dark = document.documentElement.classList.contains("dark");
      const brush = createBrush(ctx, cell, dark);
      ctx.font = `${cell + dpr}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const start = performance.now();

      const draw = (now: number) => {
        ctx.clearRect(0, 0, width, height);
        const progress = (now - start) / (compact ? 480 : 660);
        if (progress >= 1 || reduced.matches) {
          frame = 0;
          return;
        }

        const tick = Math.floor((now - start) / 85);
        const front = progress * 1.6 - 0.3;
        for (let row = 0; row < rows; row++) {
          const shift = (sample((row >> 1) + tick * 577) - 0.5) * 0.16;
          for (let col = 0; col < cols; col++) {
            const distance = Math.abs((col + 0.5) / cols - front + shift);
            if (distance > 0.22) continue;
            const index = row * cols + col;
            const seed = sample(index);
            if (seed < 0.32) continue;
            const x = (col + 0.5) * cell;
            const y = (row + 0.5) * cell;
            const block = sample((col >> 2) + (row >> 1) * 271 + tick * 1013);
            const alpha = (1 - distance / 0.22) * seed;
            if (seed > 0.91) {
              const length = (sample(index + 11) - 0.5) * height * 1.5;
              brush.streak(x, y, length, alpha);
            }
            brush.mark(x, y, index, tick, block, alpha);
          }
        }
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };

    target.addEventListener(hoverEvent, play);
    target.addEventListener("pointerleave", leave);
    target.addEventListener("focus", play);
    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener(hoverEvent, play);
      target.removeEventListener("pointerleave", leave);
      target.removeEventListener("focus", play);
    };
  }, [surface]);

  return (
    <canvas
      ref={ref}
      width={1}
      height={1}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${styles[surface]}`}
    />
  );
}
