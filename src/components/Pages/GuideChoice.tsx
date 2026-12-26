"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useState } from "react";
import { ArrowUpRight, CalendarCheck, Check, MousePointer2, Unplug } from "lucide-react";
import { localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import styles from "@/app/content.module.css";

export default function GuideChoice({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const [selected, select] = useState(1);
  const t = textFor.bind(null, lang);
  const options = [
    {
      Icon: MousePointer2,
      question: t("Czy klient sobie poradzi?", "Can people use it?", "Ist die Bedienung klar?"),
      title: t("Prototyp", "Prototype", "Prototyp"),
      test: t("Pokaż ekran na telefonie i poproś o znalezienie wolnego terminu. Zapisz pierwsze miejsce, w którym klient potrzebuje pomocy.",
        "Hand someone a phone and ask them to pick an available time. Note where they first need help.",
        "Lassen Sie jemanden am Smartphone einen freien Termin auswählen. Beobachten Sie, wo Hilfe nötig ist."),
      signal: t("Klient sam wybiera termin.", "They select a slot without help.", "Die Person wählt selbstständig einen Termin aus."),
    },
    {
      Icon: Unplug,
      question: t("Czy integracja zadziała?", "Will the integration work?", "Hält die Verbindung?"),
      title: "Proof of concept",
      test: t("Wyślij do testowego kalendarza dwie rezerwacje na tę samą godzinę. Sprawdź, co zobaczy druga osoba.",
        "Send two requests for the same time to a test calendar. Check what the second person sees.",
        "Senden Sie zwei Anfragen für denselben Termin an den Testkalender. Prüfen Sie die zweite Antwort."),
      signal: t("Jedno potwierdzenie i jedna propozycja zmiany terminu.", "One confirmation and one offer of a different time.", "Eine Person erhält die Bestätigung, die andere einen Ausweichtermin."),
    },
    {
      Icon: CalendarCheck,
      question: t("Czy ktoś zapłaci?", "Will people pay?", "Zahlen Kunden dafür?"),
      title: "MVP",
      test: t("Udostępnij jedną płatną usługę w jednej lokalizacji. Potwierdzaj terminy ręcznie i sprawdź, kto przychodzi.",
        "Offer one paid service at one location. Confirm appointments manually and track who turns up.",
        "Bieten Sie eine kostenpflichtige Leistung an einem Standort an. Bestätigen Sie von Hand und prüfen Sie, wer erscheint."),
      signal: t("Na płatną wizytę przychodzi drugi niezależny klient.", "A second independent customer attends a paid appointment.", "Ein zweiter unabhängiger Kunde nimmt einen bezahlten Termin wahr."),
    },
  ];
  const choice = options[selected];
  return (
    <section className={`site-frame ${styles.selector}`} id="choose-test">
      <h2>{t("Jakie ryzyko chcesz sprawdzić?", "Which risk do you want to test?", "Was möchten Sie zuerst klären?")}</h2>
      <div className={styles.questions}>
        {options.map(({ Icon, question }, i) => <button disabled={!hydrated} key={question} type="button" aria-pressed={selected === i}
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
