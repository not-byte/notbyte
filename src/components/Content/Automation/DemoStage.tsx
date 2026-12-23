import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { textFor, type Locale } from "@/lib/i18n";
import type { Example } from "./examples";
import { BatchDemo } from "./BatchDemo";
import styles from "./demo.module.css";

export function DemoStage({ lang, example, blocked }: { lang: Locale; example: Example; blocked: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const replay = textFor(lang, "Odtwórz ponownie", "Replay", "Erneut abspielen");
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    if (!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.dataset.play = "static";
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.3) return;
      observer.disconnect();
      node.dataset.play = "true";
    }, { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [run]);

  return (
    <div className={styles.demo}>
      <button className={styles.replay} type="button" aria-label={replay} title={replay} onClick={() => setRun(run + 1)}>
        <RotateCcw size={17} aria-hidden="true" />
      </button>
      <div key={run} ref={stage} className={styles.stage} data-blocked={blocked} aria-hidden="true">
        <BatchDemo lang={lang} corrected={blocked} slug={example.slug} />
      </div>
    </div>
  );
}
