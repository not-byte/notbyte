"use client";

import { type ReactNode, useEffect, useRef } from "react";
import styles from "./footer.module.css";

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
    <footer ref={footer} className={styles.footer}>
      <div className={styles.rails} aria-hidden="true">
        <div className={styles.line}><span className={styles.glow} /></div>
        <div className={styles.line}><span className={styles.glow} /></div>
      </div>
      {children}
    </footer>
  );
}
