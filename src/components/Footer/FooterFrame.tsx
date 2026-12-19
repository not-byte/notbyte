"use client";

import { type ReactNode, useEffect, useRef } from "react";

export default function FooterFrame({ children }: { children: ReactNode }) {
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    const style = footer.current?.style;
    if (!style) return;

    let x = 0;
    let y = 0;
    let frame: number | undefined;

    // Share viewport coordinates across all four edges without rerendering the footer.
    const draw = () => {
      frame = undefined;
      style.setProperty("--mouse-x", `${x}px`);
      style.setProperty("--mouse-y", `${y}px`);
      style.setProperty("--glow-opacity", "1");
    };

    function move(event: MouseEvent) {
      x = event.clientX;
      y = event.clientY;
      frame ??= requestAnimationFrame(draw);
    }

    const leave = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      style.setProperty("--glow-opacity", "0");
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      window.removeEventListener("blur", leave);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <footer
      ref={footer}
      className="relative text-sm leading-5 text-[var(--muted)] dark:text-light-gray-500 [--footer-link:var(--ink)] [--footer-note:var(--muted)] dark:[--footer-link:theme(colors.periwinkle.100)] dark:[--footer-note:theme(colors.light-gray.500)]"
    >
      <div
        className="absolute inset-y-0 inset-x-[var(--page-inset)] z-20 flex justify-between pointer-events-none"
        aria-hidden="true"
      >
        <div className="relative w-px bg-gray-stroke-500 pointer-events-none">
          <span className="footer-border-glow absolute inset-0" />
        </div>
        <div className="relative w-px bg-gray-stroke-500 pointer-events-none">
          <span className="footer-border-glow absolute inset-0" />
        </div>
      </div>
      {children}
    </footer>
  );
}
