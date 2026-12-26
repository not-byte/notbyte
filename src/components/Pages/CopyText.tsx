"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/providers";
import styles from "./guideChecklist.module.css";

const feedback = {
  pl: { copied: "Skopiowano", manual: "Skopiuj tekst ręcznie z pola poniżej." },
  en: { copied: "Copied", manual: "Copy the list manually from the field below." },
  de: { copied: "Kopiert", manual: "Kopieren Sie den Text aus dem Feld unten." },
};

export function CopyText({ content, label }: { content: string; label: string }) {
  const hydrated = useHydrated();
  const text = feedback[useLocale()];
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const fallback = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (status === "manual") {
      fallback.current?.focus();
      fallback.current?.select();
    }
    if (status === "copied") {
      const timer = window.setTimeout(() => setStatus("idle"), 2500);
      return () => window.clearTimeout(timer);
    }
  }, [status]);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(content);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <>
      <button disabled={!hydrated} className={styles.copy} type="button" onClick={copyText}>
        {status === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        <span aria-live="polite" data-alternate={status === "copied" ? label : text.copied}>
          {status === "copied" ? text.copied : label}
        </span>
      </button>
      {status === "manual" && (
        <label className={styles.manual}>
          {text.manual}
          <textarea ref={fallback} rows={5} readOnly value={content} onFocus={event => event.target.select()} />
        </label>
      )}
    </>
  );
}
