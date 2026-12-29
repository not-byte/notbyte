"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChartColumn, Inbox, ReceiptText, Users } from "lucide-react";
import { labIds, type LabId } from "@/lib/data/labs";
import { useHydrated } from "../useHydrated";
import styles from "./labs.module.css";

const icons = { inbox: Inbox, invoices: ReceiptText, reports: ChartColumn, leads: Users };

export function LabPicker({ names, label, children }: { names: string[]; label: string; children: ReactNode[] }) {
  const [active, setActive] = useState<LabId>("inbox");
  const hydrated = useHydrated();
  const picker = useRef<HTMLElement>(null);
  useEffect(() => {
    function followAnchor() {
      const match = labIds.find(id => "#" + id === window.location.hash);
      if (match) {
        setActive(match);
        // A cross-page navigation can try to scroll before the requested panel is visible.
        // The picker is always in the layout, including when a different trial is active.
        picker.current?.scrollIntoView?.({ block: "start" });
      } else if (!window.location.hash) setActive("inbox");
    }
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, []);

  return (
    <div className={styles.experiments}>
      <nav ref={picker} aria-label={label} className={styles.picker}>
        {labIds.map((id, i) => {
          const Icon = icons[id];
          return (
            <a key={id} href={"#" + id} aria-current={hydrated && active === id ? "location" : undefined}
              onClick={event => {
                if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setActive(id);
              }}>
              <Icon size={20} aria-hidden />{names[i]}
            </a>
          );
        })}
      </nav>
      {labIds.map((id, i) => <div key={id} id={id} className={styles.panel} data-active={active === id}>{children[i]}</div>)}
    </div>
  );
}
