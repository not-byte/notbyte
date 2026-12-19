"use client";

import { X } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { preferenceDays, readPreference, savePreference } from "@/lib/preferences";
import { useLocale, useTheme } from "@/lib/providers";
import styles from "./cookies.module.css";

const subscribe = () => () => {};
const needsConsent = () => readPreference() === null;
const hideOnServer = () => false;

const messages = {
  pl: {
    title: "Pliki cookie",
    notice: "Zapamiętujemy wybory dotyczące języka i plików cookie. Za Twoją zgodą zapiszemy też jasny lub ciemny motyw.",
    settings: "Ustawienia cookies",
    close: "Zamknij ustawienia cookies",
    essentialOnly: "Tylko niezbędne",
    essential: "Niezbędne",
    always: "Zawsze włączone",
    essentialInfo: `Przez ${preferenceDays} dni pamiętamy Twoją decyzję o zapisie motywu oraz język, jeśli wybierzesz go w menu. Język możesz zmienić w nagłówku, a ustawienia cookies w stopce.`,
    remember: "Zapamiętaj motyw",
    themeInfo: "Zapisz jasny lub ciemny motyw. Po wyłączeniu tej opcji strona wróci do ciemnego motywu po odświeżeniu.",
    save: "Zapisz wybór",
  },
  en: {
    title: "Cookies",
    notice: "We remember your language and cookie choices. With your permission, we’ll also save your light or dark theme.",
    settings: "Cookie settings",
    close: "Close cookie settings",
    essentialOnly: "Essential only",
    essential: "Essential",
    always: "Always on",
    essentialInfo: `For ${preferenceDays} days we remember your cookie decision and any language you select in the menu. Change the language in the header or your cookie settings in the footer.`,
    remember: "Save theme",
    themeInfo: "Remember your light or dark theme. If you turn this off, the site will return to dark mode when you reload.",
    save: "Save choices",
  },
  de: {
    title: "Cookies",
    notice: "Wir speichern Ihre Sprachwahl und Ihre Cookie-Einstellungen. Mit Ihrer Zustimmung merken wir uns auch den hellen oder dunklen Modus.",
    settings: "Cookie-Einstellungen",
    close: "Cookie-Einstellungen schließen",
    essentialOnly: "Nur notwendige",
    essential: "Notwendig",
    always: "Immer aktiv",
    essentialInfo: `Wir speichern Ihre Cookie-Einstellungen und eine im Menü gewählte Sprache für ${preferenceDays} Tage. Die Sprache ändern Sie oben im Menü, die Cookie-Einstellungen unten auf der Seite.`,
    remember: "Modus speichern",
    themeInfo: "Speichert den hellen oder dunklen Modus. Wenn Sie diese Option deaktivieren, öffnet sich die Seite beim nächsten Laden wieder im dunklen Modus.",
    save: "Auswahl speichern",
  },
};

export default function CookieSettings() {
  const text = messages[useLocale()];
  const { resolvedTheme } = useTheme();
  const dialog = useRef<HTMLDialogElement>(null);
  const [dismissed, setDismissed] = useState(false);
  const showNotice = useSyncExternalStore(subscribe, needsConsent, hideOnServer) && !dismissed;
  const [remember, setRemember] = useState(false);

  function openSettings() {
    const saved = readPreference();
    setRemember(saved === "dark" || saved === "light");
    dialog.current?.showModal();
  }

  function save(allowTheme: boolean) {
    savePreference(allowTheme ? resolvedTheme : "essential");
    try {
      // Remove the previous theme setting stored by next-themes.
      localStorage.removeItem("theme");
    } catch {
      // Storage may be disabled.
    }
    if (dialog.current?.open) dialog.current.close();
    setDismissed(true);
  }

  return (
    <>
      <button type="button" className={styles.settings} aria-haspopup="dialog" onClick={openSettings}>
        {text.settings}
      </button>

      {showNotice && createPortal(
        <aside className="sticky bottom-0 z-[45] max-h-[65dvh] overflow-auto border-t border-[var(--line)] bg-white text-night-900 text-[13px] leading-normal before:content-[''] before:absolute before:inset-y-0 before:inset-x-[var(--page-inset)] before:border-x before:border-gray-stroke-100 before:pointer-events-none" aria-labelledby="cookie-notice">
          <div className="site-frame flex flex-col md:flex-row gap-x-10 gap-y-3 justify-between items-start md:items-center py-[18px] px-[var(--gutter)] pb-[max(18px,env(safe-area-inset-bottom))]">
            <div>
              <h2 id="cookie-notice">{text.title}</h2>
              <p>
                {text.notice}{" "}
                <button type="button" className="underline underline-offset-[3px] font-medium text-royal hover:text-[var(--ink)]" aria-haspopup="dialog" onClick={openSettings}>
                  {text.settings}
                </button>
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button type="button" onClick={() => save(false)}>{text.essentialOnly}</button>
              <button type="button" onClick={() => save(true)}>{text.remember}</button>
            </div>
          </div>
        </aside>,
        document.body
      )}

      <dialog ref={dialog} className={styles.dialog} aria-labelledby="cookie-title">
        <div className="mb-5 flex items-center justify-between">
          <h2 id="cookie-title" className="text-2xl font-medium tracking-tight">
            {text.settings}<span className="text-coral" aria-hidden="true">_</span>
          </h2>
          <button
            type="button"
            aria-label={text.close}
            className="-mr-2 grid size-10 shrink-0 place-items-center"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className={styles.row}>
          <h3>{text.essential}</h3>
          <span className="text-xs">{text.always}</span>
          <p>{text.essentialInfo}</p>
        </div>
        <label className={styles.row}>
          <span className="font-medium">{text.remember}</span>
          <input
            type="checkbox"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            aria-label={text.remember}
            aria-describedby="theme-description"
            className="size-5 cursor-pointer text-royal focus:ring-royal"
          />
          <span id="theme-description">{text.themeInfo}</span>
        </label>
        <div className={styles.actions}>
          <button type="button" onClick={() => save(false)}>{text.essentialOnly}</button>
          <button type="button" onClick={() => save(remember)}>{text.save}</button>
        </div>
      </dialog>
    </>
  );
}
