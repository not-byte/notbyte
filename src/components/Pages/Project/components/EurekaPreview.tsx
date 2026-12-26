"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useState } from "react";
import { EurekaScreens } from "../EurekaScreens";
import { ArrowUpRight } from "lucide-react";
import { textFor } from "@/lib/i18n";
import { useLocale } from "@/lib/providers";
import styles from "../cover.module.css";

export function EurekaPreview() {
  const hydrated = useHydrated();
  const t = textFor.bind(null, useLocale());
  const screens = [
    ["home", t("Start", "Home", "Start")],
    ["korepetycje", t("Korepetycje", "Tutoring", "Nachhilfe")],
    ["egzamin-osmoklasisty", t("Ósma klasa", "Grade 8", "Klasse 8")],
    ["matura", "Matura"],
    ["kontakt", t("Kontakt", "Contact", "Kontakt")],
  ];
  const [selected, select] = useState(0);
  const [file, section] = screens[selected];
  const src = "/projects/eureka/" + file;

  return (
    <figure className={styles.eurekaPreview}>
      <div role="group" aria-label={t("Widok strony Eureki", "Eureka page preview", "Seitenansicht von Eureka")} className={styles.eurekaMenu}>
        {screens.map(([slug, name], i) => <button disabled={!hydrated} key={slug} type="button" aria-pressed={i === selected} onClick={() => select(i)}>{name}</button>)}
      </div>
      <EurekaScreens file={file} eager
        desktopAlt={section + " · " + t("widok na komputerze", "desktop layout", "Desktopansicht")}
        phoneAlt={section + " · " + t("widok mobilny", "phone layout", "Mobilansicht")} />
      <figcaption className={styles.zoom}>
        <span aria-live="polite" aria-atomic="true">Eureka · {section}</span>
        <a href={src + ".jpg"} target="_blank" rel="noopener noreferrer">{t("Komputer", "Desktop", "Desktop")}<ArrowUpRight size={14} aria-hidden /></a>
        <a href={src + "-phone.jpg"} target="_blank" rel="noopener noreferrer">{t("Telefon", "Phone", "Mobil")}<ArrowUpRight size={14} aria-hidden /></a>
      </figcaption>
    </figure>
  );
}
