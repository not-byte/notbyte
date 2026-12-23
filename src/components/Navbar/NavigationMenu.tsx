"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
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
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLDetailsElement>(null);
  const timer = useRef<number | undefined>(undefined);
  // Native disclosures own their state, including clicks before hydration.
  // React only needs to know when to load the decorative desktop previews.
  const [preview, setPreview] = useState<Panel | null>(null);

  function cancelHover() {
    window.clearTimeout(timer.current);
  }

  function activePanel() {
    return menu.current?.querySelector<HTMLDetailsElement>("details[data-panel][open]");
  }

  function closePanel() {
    cancelHover();
    const active = activePanel();
    if (active) active.open = false;
  }

  function dismiss() {
    closePanel();
    if (toggle.current) toggle.current.open = false;
  }

  function syncPreview() {
    const active = activePanel();
    setPreview(active && !toggle.current?.offsetWidth ? active.dataset.panel as Panel : null);
  }

  function hover(event: PointerEvent, panel: HTMLDetailsElement | null) {
    if (event.pointerType !== "mouse" || toggle.current?.offsetWidth) return;
    cancelHover();
    const other = menu.current?.closest("nav")?.querySelector("details[open]");
    if (panel?.open || (other && !menu.current?.contains(other))) return;
    // Allow diagonal movement from a trigger into the wide panel.
    timer.current = window.setTimeout(() => {
      closePanel();
      if (panel) panel.open = true;
    }, panel ? 110 : 180);
  }

  useEffect(() => {
    syncPreview();
    const outside = (event: Event) => {
      if (!menu.current?.contains(event.target as Node)) dismiss();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const active = activePanel();
      if (active) {
        closePanel();
        if (menu.current?.contains(document.activeElement)) active.querySelector("summary")?.focus();
      } else if (toggle.current?.open) {
        dismiss();
        toggle.current.querySelector("summary")?.focus();
      }
    };
    const wide = window.matchMedia?.("(min-width: 960px)");
    wide?.addEventListener("change", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      cancelHover();
      wide?.removeEventListener("change", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <div
      ref={menu}
      className={styles.menu}
      onPointerEnter={cancelHover}
      onPointerLeave={(event) => hover(event, null)}
    >
      {/* Keep the links outside this mobile disclosure so desktop never needs JS to expose them. */}
      <details ref={toggle} className={styles.toggle} suppressHydrationWarning>
        <summary aria-controls="primary-links" onClick={closePanel}>
          <span><Menu size={21} aria-hidden="true" /><span className="sr-only">{text.open}</span></span>
          <span><X size={21} aria-hidden="true" /><span className="sr-only">{text.close}</span></span>
        </summary>
      </details>
      <div id="primary-links" className={styles.links}>
        {panels.map(panel => (
          <details
            key={panel}
            className={styles.group}
            name="nav-panels"
            data-panel={panel}
            suppressHydrationWarning
            onToggle={syncPreview}
          >
            <summary
              className={styles.label}
              aria-controls={`nav-${panel}`}
              onPointerEnter={event => hover(event, event.currentTarget.closest("details"))}
              onPointerLeave={cancelHover}
              onFocus={event => {
                if (!toggle.current?.open && !event.currentTarget.closest("details")?.open) closePanel();
              }}
              onClick={event => {
                cancelHover();
                // Older browsers may not implement exclusive details groups.
                if (!event.currentTarget.closest("details")?.open) closePanel();
              }}
              onKeyDown={event => {
                if (event.key !== "ArrowDown") return;
                event.preventDefault();
                const group = event.currentTarget.closest("details");
                if (!group) return;
                closePanel();
                group.open = true;
                group.querySelector("a")?.focus();
              }}
            >
              {text[panel]} <ChevronDown size={15} strokeWidth={1.8} aria-hidden="true" />
            </summary>
            <MenuPanel panel={panel} lang={lang} preview={preview === panel} onSelect={dismiss} />
          </details>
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
            onFocus={() => { if (!toggle.current?.open) closePanel(); }}
            onClick={dismiss}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
