"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTheme } from "@/lib/providers";
import type { Stage } from "@/lib/data/delivery";

// Each pair selects a resting pose and a hover pose in the scroll scene.
const previews = {
  brief: [0, 0.72],
  fix: [0.405, 0.92],
  monitor: [0.66, 1],
} satisfies Partial<Record<Stage, [number, number]>>;

export default function StagePreview({ stage }: { stage: keyof typeof previews }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const lang = useLocale();

  useEffect(() => {
    const canvas = ref.current;
    const link = canvas?.closest("a");
    if (!canvas || !link) return;

    const [start, end] = previews[stage];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let frame = 0;
    let idle = 0;
    let progress = 0;
    let previous = 0;
    let draw: () => void;

    const animate = (now: number) => {
      const active = link.matches(":hover, :focus-visible");
      const delta = Math.max(0, now - previous) / (active ? 720 : 430);
      previous = now;
      progress = reduced.matches ? 0 : Math.max(0, Math.min(1, progress + (active ? delta : -delta)));
      draw();
      frame = !reduced.matches && progress !== Number(active) ? requestAnimationFrame(animate) : 0;
    };

    const update = () => {
      if (frame) return;
      previous = performance.now();
      frame = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      import("@/components/Pages/HowWeBuild/scene").then(({ paintScene }) => {
        if (disposed) return;
        draw = () => {
          const mix = progress * progress * (3 - 2 * progress);
          paintScene(ctx, stage, start + (end - start) * mix, stage === "monitor" ? 0 : 0.24 * mix, resolvedTheme === "dark", lang, true);
        };
        // Avoid drawing all three static scenes in the same frame as the project photo.
        if (window.requestIdleCallback && !link.matches(":hover, :focus-visible")) {
          idle = window.requestIdleCallback(() => {
            if (!disposed && !frame) draw();
          }, { timeout: 250 });
        } else {
          update();
        }
        for (const event of ["pointerenter", "pointerleave", "focus", "blur"]) link.addEventListener(event, update);
        reduced.addEventListener("change", update);
      });
    }, { rootMargin: "400px" });
    observer.observe(canvas);
    return () => {
      disposed = true;
      observer.disconnect();
      if (idle) window.cancelIdleCallback(idle);
      cancelAnimationFrame(frame);
      for (const event of ["pointerenter", "pointerleave", "focus", "blur"]) link.removeEventListener(event, update);
      reduced.removeEventListener("change", update);
    };
  }, [stage, resolvedTheme, lang]);

  return <canvas aria-hidden="true" ref={ref} width={448} height={350} />;
}
