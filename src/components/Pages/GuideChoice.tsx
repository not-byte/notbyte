"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarCheck, Check, MousePointer2, Unplug } from "lucide-react";
import { localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import styles from "@/app/content.module.css";

export default function GuideChoice({ lang }: { lang: Locale }) {
  const [selected, select] = useState(1);
  const t = textFor.bind(null, lang);
  const options = [
    {
      Icon: MousePointer2,
      question: t("Czy klient sobie poradzi?", "Can people use it?", "Ist die Bedienung klar?"),
      title: t("Prototyp", "Prototype", "Prototyp"),
      test: t("Pokaż ekran na telefonie i poproś o znalezienie wolnego terminu. Zapisz pierwsze miejsce, w którym klient potrzebuje pomocy.",
        "Hand someone a phone and ask them to pick an available time. Note where they first need help.",
        "Lassen Sie jemanden am Anschreibertisch ein Ergebnis eintragen und korrigieren. Beobachten Sie, wo Hilfe nötig ist."),
      signal: t("Klient sam wybiera termin.", "They select a slot without help.", "Die Person korrigiert den Spielstand selbstständig."),
    },
    {
      Icon: Unplug,
      question: t("Czy integracja zadziała?", "Will the integration work?", "Hält die Verbindung?"),
      title: "Proof of concept",
      test: t("Wyślij do testowego kalendarza dwie rezerwacje na tę samą godzinę. Sprawdź, co zobaczy druga osoba.",
        "Send two requests for the same time to a test calendar. Check what the second person sees.",
        "Unterbrechen Sie die Verbindung und senden Sie denselben Spielstand nach dem Neustart zweimal."),
      signal: t("Jedno potwierdzenie i jedna propozycja zmiany terminu.", "One confirmation and one offer of a different time.", "Der Spielstand erscheint genau einmal im Protokoll."),
    },
    {
      Icon: CalendarCheck,
      question: t("Czy ktoś zapłaci?", "Will people pay?", "Klappt es im Spiel?"),
      title: "MVP",
      test: t("Udostępnij jedną płatną usługę w jednej lokalizacji. Potwierdzaj terminy ręcznie i sprawdź, kto przychodzi.",
        "Offer one paid service at one location. Confirm appointments manually and track who turns up.",
        "Starten Sie auf einem Spielfeld. Prüfen Sie, ob das Team ein echtes Spiel bis zum Ende in der App betreuen kann."),
      signal: t("Na płatną wizytę przychodzi drugi niezależny klient.", "A second independent customer attends a paid appointment.", "Das Team beendet das Spiel ohne zusätzliche Papierliste."),
    },
  ];
  const choice = options[selected];
  return (
    <section className={`site-frame ${styles.selector}`} id="choose-test">
      <h2>{t("Jakie ryzyko chcesz sprawdzić?", "Which risk do you want to test?", "Was möchten Sie zuerst klären?")}</h2>
      <div className={styles.questions}>
        {options.map(({ Icon, question }, i) => <button key={question} type="button" aria-pressed={selected === i}
          onClick={() => select(i)}>
          <Icon aria-hidden strokeWidth={1.6} size={22} />{question}
        </button>)}
      </div>
      <div className={styles.pick}>
        <div role="status" aria-atomic="true">
          <h3>{choice.title}</h3>
          <p>{choice.test}</p>
          <p><Check size={18} aria-hidden />{choice.signal}</p>
        </div>
        <Link prefetch={false} href={localize(lang, "/mvp-prototypy#variants")} className={styles.link}>
          {t("Porównaj koszty", "Compare costs", "Kosten vergleichen")} <ArrowUpRight size={17} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
