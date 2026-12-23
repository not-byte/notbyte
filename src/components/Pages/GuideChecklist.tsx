"use client";

import { CopyText } from "./CopyText";
import { useState } from "react";
import { useLocale } from "@/lib/providers";
import styles from "./guideChecklist.module.css";

const messages = {
  pl: {
    progress: "Zaznaczone punkty",
    copy: "Kopiuj listę",
  },
  en: {
    progress: "Items checked",
    copy: "Copy list",
  },
  de: {
    progress: "Abgehakte Punkte",
    copy: "Liste kopieren",
  },
};

export default function GuideChecklist({ items, title }: { items: string[]; title: string }) {
  const text = messages[useLocale()];
  const [checked, setChecked] = useState<string[]>([]);
  const list = items.map(item => `- [${checked.includes(item) ? "x" : " "}] ${item}`);
  const content = `${title}\n\n${list.join("\n")}`;

  return (
    <div className={styles.checklist}>
      <div className={styles.actions}>
        <output aria-label={text.progress}>{checked.length} / {items.length}</output>
        <span aria-hidden="true" className={styles.track}>
          <span style={{ width: `${checked.length / items.length * 100}%` }} />
        </span>
        <CopyText key={content} content={content} label={text.copy} />
      </div>
      <ul aria-label={title}>
        {items.map(item => (
          <li key={item}>
            <label>
              <input
                type="checkbox"
                checked={checked.includes(item)}
                onChange={event => {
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
