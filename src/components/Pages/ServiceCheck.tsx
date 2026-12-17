"use client";

import { useState } from "react";
import { CircleCheck, CirclePause, RotateCcw } from "lucide-react";
import ScoreText from "@/components/shared/ScoreText";
import panel from "./Project/components/examples.module.css";
import styles from "./serviceProof.module.css";

interface CheckState {
  value: string;
  message: string[];
  action: string;
}

export default function ServiceCheck({
  label, initial, changed,
}: { label: string; initial: CheckState; changed: CheckState }) {
  const [blocked, setBlocked] = useState(false);
  const states = [
    { message: initial.message, hidden: blocked, Icon: CircleCheck },
    { message: changed.message, hidden: !blocked, Icon: CirclePause },
  ];

  return (
    <figure className={panel.panel}>
      <figcaption className={panel.label}>Demo · {label}</figcaption>
      <div role="status" className={styles.result} data-blocked={blocked}>
        <strong>{blocked ? changed.value : initial.value}</strong>
        <div className={styles.states}>
          {states.map(({ message: [title, detail], hidden, Icon }) => (
            <div key={title} aria-hidden={hidden}>
              <span><Icon size={20} aria-hidden="true" />{title}</span>
              <p><ScoreText>{detail}</ScoreText></p>
            </div>
          ))}
        </div>
      </div>
      <div className={panel.actions}>
        <button type="button" className={`${panel.action} py-2 text-balance leading-snug`} onClick={() => setBlocked(!blocked)}>
          <span className={styles.states}>
            <span aria-hidden={blocked}>{initial.action}</span>
            <span aria-hidden={!blocked}>
              <RotateCcw size={15} className="shrink-0" aria-hidden="true" />
              {changed.action}
            </span>
          </span>
        </button>
      </div>
    </figure>
  );
}
