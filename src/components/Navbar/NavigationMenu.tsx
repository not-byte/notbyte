"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { localize } from "@/lib/i18n";
import { useLocale } from "@/lib/providers";
import { navigation } from "./copy";
import MenuPanel, { type Panel } from "./MenuPanel";
import styles from "./menu.module.css";

const panels = ["services", "projects"] as const;

export default function NavigationMenu() {
  const lang = useLocale();
  const text = navigation[lang];
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<Panel | null>(null);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);

  function cancelHover() {
    window.clearTimeout(timer.current);
  }

  const dismiss = useCallback(() => {
    cancelHover();
    setActive(null);
    setExpanded(false);
  }, []);

  function hover(event: PointerEvent, panel: Panel | null) {
    if (event.pointerType !== "mouse" || toggle.current?.offsetWidth) return;
    cancelHover();
    if (panel === active || menu.current?.closest("nav")?.querySelector("details[open]")) return;
    // Allow diagonal movement from a trigger into the wide panel.
    timer.current = window.setTimeout(() => setActive(panel), panel ? 110 : 180);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!active && !expanded) return;
    const outside = (event: Event) => {
      if (!menu.current?.contains(event.target as Node)) dismiss();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      cancelHover();
      if (active) {
        setActive(null);
        if (menu.current?.contains(document.activeElement)) {
          menu.current.querySelector<HTMLButtonElement>(`[aria-controls="nav-${active}"]`)?.focus();
        }
      } else {
        setExpanded(false);
        toggle.current?.focus();
      }
    };
    const wide = window.matchMedia?.("(min-width: 960px)");
    wide?.addEventListener("change", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      wide?.removeEventListener("change", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [active, expanded, dismiss]);

  return (
    <div
      ref={menu}
      className={styles.menu}
      onPointerEnter={cancelHover}
      onPointerLeave={(event) => hover(event, null)}
    >
      <button
        ref={toggle}
        type="button"
        aria-label={expanded ? text.close : text.open}
        aria-controls="primary-links"
        aria-expanded={expanded}
        className={styles.toggle}
        onClick={() => expanded ? dismiss() : setExpanded(true)}
      >
        {expanded ? <X size={21} /> : <Menu size={21} />}
      </button>
      <div id="primary-links" className={styles.links}>
        {panels.map(panel => (
          <div className={styles.group} key={panel}>
            <button
              type="button"
              className={styles.label}
              aria-expanded={active === panel}
              aria-controls={`nav-${panel}`}
              onPointerEnter={event => hover(event, panel)}
              onPointerLeave={cancelHover}
              onFocus={() => { if (!expanded && active !== panel) setActive(null); }}
              onClick={() => {
                cancelHover();
                setActive(active === panel ? null : panel);
              }}
              onKeyDown={event => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                cancelHover();
                setActive(panel);
                requestAnimationFrame(() => menu.current?.querySelector<HTMLAnchorElement>(`#nav-${panel} a`)?.focus());
              }}
            >
              {text[panel]} <ChevronDown size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <MenuPanel panel={panel} lang={lang} open={active === panel} onSelect={dismiss} />
          </div>
        ))}
        {[
          ["/how-we-build", text.process],
          ["/poradniki", text.guides],
          ["/#faq", "FAQ"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={localize(lang, href)}
            prefetch={false}
            className={styles.label}
            onPointerEnter={event => hover(event, null)}
            onFocus={() => { if (!expanded) setActive(null); }}
            onClick={dismiss}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
