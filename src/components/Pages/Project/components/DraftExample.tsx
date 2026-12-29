"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { textFor } from "@/lib/i18n";
import { useLocale } from "@/lib/providers";
import styles from "./examples.module.css";

const channels = [
  { name: "Facebook", Icon: FaFacebookF },
  { name: "LinkedIn", Icon: FaLinkedinIn },
];

export function DraftExample() {
  const lang = useLocale();
  const hydrated = useHydrated();
  const [text, setText] = useState(textFor(lang,
    "W sobotę wracamy na boisko. Pierwszy mecz zaczyna się o 10.00!",
    "We’re back on the court this Saturday. The first game starts at 10 am!",
    "Am Samstag sind wir wieder auf dem Platz. Das erste Spiel beginnt um 10 Uhr!"
  ));
  const [selected, setSelected] = useState(channels.map(({ name }) => name));
  const [preview, setPreview] = useState(false);
  const empty = !text.trim() || !selected.length;
  const count = selected.length;
  const selection = textFor(lang,
    `Wybrano ${count} z ${channels.length} kanałów`,
    `${count} of ${channels.length} channels selected`,
    `${count} von ${channels.length} Kanälen ausgewählt`
  );
  const previews = textFor(lang,
    `${count} ${count === 1 ? "podgląd" : "podglądy"} · Bez publikacji`,
    `${count} ${count === 1 ? "preview" : "previews"} · Nothing published`,
    `${count} ${count === 1 ? "Vorschau" : "Vorschauen"} · Unveröffentlicht`
  );
  const hint = !count ? textFor(lang, "Wybierz kanał", "Select a channel", "Kanal auswählen")
    : !text.trim() ? textFor(lang, "Wpisz treść posta", "Write a post", "Beitrag schreiben") : selection;

  return (
    <figure className={styles.panel}>
      <figcaption className={styles.label}>
        <ExampleLabel />{textFor(lang, "Bez publikacji", "Nothing gets published", "Ohne Veröffentlichung")}
      </figcaption>
      <div className={styles.draft}>
        {preview ? (
          <div className={styles.posts} role="region" aria-label={previews} tabIndex={0}>
            {channels.filter(({ name }) => selected.includes(name)).map(({ name, Icon }) => (
              <article key={name}>
                <h3><Icon size={16} aria-hidden="true" />{name}</h3>
                <p>{text.trim()}</p>
              </article>
            ))}
          </div>
        ) : (
          <>
            <fieldset disabled={!hydrated} className={styles.channels}>
              <legend className="sr-only">{textFor(lang, "Wybierz kanały", "Choose channels", "Kanäle auswählen")}</legend>
              {channels.map(({ name, Icon }) => {
                const on = selected.includes(name);
                return (
                  <label key={name}>
                    <input
                      type="checkbox"
                      checked={on}
                      className="sr-only"
                      onChange={() => setSelected(on ? selected.filter((item) => item !== name) : [...selected, name])}
                    />
                    <Icon aria-hidden="true" size={15} />
                    {name}
                    <Check aria-hidden="true" size={15} />
                  </label>
                );
              })}
            </fieldset>
            <textarea
              disabled={!hydrated}
              aria-label={textFor(lang, "Treść posta", "Post text", "Beitragstext")}
              className={styles.input}
              rows={3}
              maxLength={240}
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          </>
        )}
      </div>
      <div className={styles.actions}>
        <span role="status" className={styles.status}>
          {preview ? previews : hint}
        </span>
        <button
          type="button"
          className={styles.action}
          onClick={() => setPreview(!preview)}
          disabled={!hydrated || empty}
        >
          {preview
            ? <><ArrowLeft size={16} aria-hidden="true" /> {textFor(lang, "Edytuj szkic", "Edit draft", "Entwurf bearbeiten")}</>
            : <>{textFor(lang, count === 1 ? "Podgląd posta" : "Podgląd postów", count === 1 ? "Preview post" : "Preview posts", "Vorschau")} <ArrowRight size={16} aria-hidden="true" /></>}
        </button>
      </div>
    </figure>
  );
}
