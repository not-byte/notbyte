"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/providers";
import styles from "./guideChecklist.module.css";

const messages = {
  pl: {
    progress: "Zaznaczone punkty",
    copy: "Kopiuj listę",
    copied: "Skopiowano",
    manual: "Skopiuj listę ręcznie z pola poniżej.",
  },
  en: {
    progress: "Items checked",
    copy: "Copy list",
    copied: "Copied",
    manual: "Copy the list manually from the field below.",
  },
  de: {
    progress: "Abgehakte Punkte",
    copy: "Liste kopieren",
    copied: "Kopiert",
    manual: "Kopieren Sie die Liste aus dem Feld unten.",
  },
};

export default function GuideChecklist({ items, title }: { items: string[]; title: string }) {
  const text = messages[useLocale()];
  const [checked, setChecked] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const fallback = useRef<HTMLTextAreaElement>(null);

  const list = items.map(item => `- [${checked.includes(item) ? "x" : " "}] ${item}`);
  const content = `${title}\n\n${list.join("\n")}`;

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

  async function copyList() {
    try {
      await navigator.clipboard.writeText(content);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className={styles.checklist}>
      <div className={styles.actions}>
        <output aria-label={text.progress}>{checked.length} / {items.length}</output>
        <span aria-hidden="true" className={styles.track}>
          <span style={{ width: `${checked.length / items.length * 100}%` }} />
        </span>
        <button type="button" onClick={copyList}>
          {status === "copied" ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          <span aria-live="polite" data-alternate={status === "copied" ? text.copy : text.copied}>
            {status === "copied" ? text.copied : text.copy}
          </span>
        </button>
      </div>
      {status === "manual" && (
        <label className={styles.manual}>
          {text.manual}
          <textarea ref={fallback} rows={5} readOnly value={content} onFocus={event => event.target.select()} />
        </label>
      )}
      <ul aria-label={title}>
        {items.map(item => (
          <li key={item}>
            <label>
              <input
                type="checkbox"
                checked={checked.includes(item)}
                onChange={event => {
                  setStatus("idle");
                  setChecked(event.target.checked ? [...checked, item] : checked.filter(value => value !== item));
                }}
              />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
