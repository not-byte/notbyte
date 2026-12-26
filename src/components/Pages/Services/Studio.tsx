"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useId, useState } from "react";
import {
  ArrowLeft, ArrowUpRight, Check, LayoutTemplate, Monitor, MousePointer2,
  PencilLine, RotateCcw, Smartphone, Tablet,
} from "lucide-react";
import { textFor, type Locale } from "@/lib/i18n";
import TimeExample from "./TimeExample";
import styles from "./studio.module.css";

type PreviewProps = { lang: Locale; mode: number };
const slots = ["09:00", "11:30", "14:00"];

function Appointment({ lang, mode, manual }: PreviewProps & { manual: boolean }) {
  const hydrated = useHydrated();
  const [time, setTime] = useState(slots[1]);
  const [booking, setBooking] = useState<"open" | "requested" | "confirmed">("open");
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  const live = mode === 2;
  const confirmed = live && booking === "confirmed";
  const waiting = live && booking === "requested";

  return (
    <div className={styles.appointment} data-stage={["sketch", "wire", "live"][mode]}>
      <div className={styles.date}>
        <strong>{t("18", "18", "18.")}</strong>
        <span>{t("czerwca", "June", "Juni")}</span>
        <svg viewBox="0 0 170 100" fill="none" stroke="currentColor" aria-hidden="true">
          <circle cx="85" cy="50" r="37" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M-8 ${35 + i * 6}Q40 ${100 + i * 5} 93 ${61 + i * 5}T178 ${46 + i * 7}`} />
          ))}
        </svg>
      </div>
      <div className={styles.booking}>
        <span className={styles.hint}>{t("Przykładowa rezerwacja", "Sample booking", "Beispielbuchung")}</span>
        <strong aria-live="polite">
          {waiting ? t("Czeka na obsługę", "Awaiting staff", "In Prüfung")
            : confirmed ? t("Zarezerwowano", "You’re booked", "Termin gebucht") : t("Wybierz godzinę", "Pick a time", "Uhrzeit wählen")}
        </strong>
        {confirmed || waiting ? (
          <div className={styles.success}>{confirmed && <Check size={18} aria-hidden="true" />} {time} · 30 min</div>
        ) : (
          <div className={styles.slots} role="group" aria-label={t("Godzina", "Time", "Uhrzeit")}>
            {slots.map(slot => (
              <button type="button" key={slot} disabled={!hydrated || !live} aria-pressed={live && time === slot} onClick={() => setTime(slot)}>
                {slot}
              </button>
            ))}
          </div>
        )}
        <button type="button" className={styles.reserve} disabled={!hydrated || !live} onClick={() => setBooking(confirmed ? "open" : manual && !waiting ? "requested" : "confirmed")}>
          {confirmed ? t("Powtórz", "Try again", "Erneut testen") :
            waiting ? t("Akceptuj", "Approve", "Freigeben") :
            manual ? t("Poproś o termin", "Request slot", "Anfragen") : t("Potwierdź", "Confirm", "Bestätigen")}
          {confirmed ? <RotateCcw size={15} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}

function House() {
  const id = useId();
  return (
    <svg aria-hidden="true" className={styles.house} viewBox="0 0 360 280" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id + "sky"} x2="0" y2="1">
          <stop stopColor="#746498" />
          <stop offset=".58" stopColor="#ffac86" />
          <stop offset="1" stopColor="#ffda92" />
        </linearGradient>
        <linearGradient id={id + "glass"} x2=".2" y2="1">
          <stop stopColor="#c26b58" />
          <stop offset="1" stopColor="#ffdb92" />
        </linearGradient>
        <pattern id={id + "wood"} width="5" height="8" patternUnits="userSpaceOnUse">
          <rect width="5" height="8" fill="#613749" />
          <path d="M1 0v8" stroke="#ae695b" strokeWidth="1.5" />
        </pattern>
        <path id={id + "tree"} d="M0 0l-11 38 5-2-12 30 7-3-15 35 23-5v17h5V92l24 5-14-34 7 3L6 35l5 3Z" />
      </defs>
      <path fill={`url(#${id}sky)`} d="M0 0h360v280H0z" />
      <circle cx="236" cy="77" r="40" fill="#ffe5ae" />
      <path fill="#925777" d="M0 137l78-42 97 25 74-23 111 49v134H0Z" />
      <path fill="#503755" d="M0 147l83-18 83 21 135-39 59-4v173H0Z" />
      <g fill="#382943">
        {[0, 29, 68, 87, 255, 284, 312, 346].map((x, i) => (
          <use key={x} href={`#${id}tree`} x={x} y={[42, 84, 55, 80, 89, 61, 31, 65][i]} />
        ))}
      </g>
      <path d="M0 184l360-20v116H0Z" fill="#32263e" />
      <path d="M46 137l113-27 139 33v59l-139 17-113-13Z" fill="#242035" />
      <path d="M61 147l88-17v75l-88-6Z" fill={`url(#${id}wood)`} />
      <path d="M163 131l122 20v43l-122 12Z" fill={`url(#${id}glass)`} />
      <path d="M169 198v-20l22 2v-9h19v12l38-1v14m13-37v22h18v13l-110 12Z" fill="#914c50" />
      <path d="M190 134v72m24-67v64m20-61v58m18-56v55m17-50v47" stroke="#352236" strokeWidth="3" />
      <path d="M31 131l128-33 155 42v8l-155-27-128 22Z" fill="#201c32" />
      <path d="M159 98l155 42v8l-155-27Z" fill="#714455" />
      <path d="M31 131l128-33 155 42" stroke="#ffcd9b" fill="none" strokeWidth="2" />
      <path d="M45 204l113 9 145-16 13 5-158 23-132-14Z" fill="#956072" />
      <path d="M166 222l67-10 34 8-83 12Zm23 13 89-13 42 11-104 18Zm36 20 110-18 50 14-113 29Z" fill="#674458" />
      <g fill="#19182b">
        <use href={`#${id}tree`} transform="translate(9 -10) scale(2.35)" />
        <use href={`#${id}tree`} transform="translate(354 14) scale(1.95)" />
        <path d="M0 165Q38 166 48 201Q95 192 113 231L218 280H0Zm360 6-84 61 84-10Z" />
      </g>
    </svg>
  );
}

function RoutingDemo({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const t = textFor.bind(null, lang);
  const [english, setEnglish] = useState(lang !== "pl");
  const [sent, setSent] = useState(false);
  return (
    <form className={styles.routing} aria-label={t("Demo formularza", "Enquiry demo", "Demo-Anfrage")}
      onSubmit={event => { event.preventDefault(); setSent(!sent); }}>
      <label>{t("Język zapytania", "Enquiry language", "Anfragesprache")}
        <select disabled={!hydrated} value={english ? "EN" : "PL"} onChange={event => {
          setEnglish(event.target.value === "EN");
          setSent(false);
        }}>
          <option>PL</option><option>EN</option>
        </select>
      </label>
      <p lang={english ? "en" : "pl"}>{english ? "Could you quote for a site visit?" : "Proszę o wycenę pomiaru."}</p>
      <p role="status">{sent ? (english
        ? t("CRM #41 · EN → obsługa międzynarodowa", "CRM #41 · EN → international team", "CRM #41 · EN → internationales Team")
        : t("CRM #41 · PL → zespół lokalny", "CRM #41 · PL → local team", "CRM #41 · PL → lokales Team"))
        : t("Symulacja bez wysyłania danych", "Simulation only. No data sent.", "Simulation ohne Datenversand")}</p>
      <button disabled={!hydrated} type="submit">{sent ? t("Powtórz", "Try again", "Erneut testen") :
        t("Pokaż zapis w CRM", "Preview CRM entry", "CRM-Eintrag zeigen")}</button>
      {sent && <TimeExample lang={lang} basis={{ before: 4, after: 1 }} note={t(
        "W formularzu z integracją CRM odpada ręczne kierowanie sprawy. Odpowiedź nadal pisze zespół.",
        "A connected form routes the enquiry to the right team. A person still writes the reply.",
        "Das angebundene Formular leitet die Anfrage weiter. Die Antwort schreibt das Team."
      )} />}
    </form>
  );
}

function Website({ lang, mode }: PreviewProps) {
  const hydrated = useHydrated();
  const [contact, setContact] = useState(false);
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  return (
    <>
    <div className={styles.viewport} data-device={["desktop", "tablet", "phone"][mode]}>
      <div className={styles.site}>
        <div className={styles.copy}>
          <span className={styles.brand}>
            <svg viewBox="0 0 24 20" fill="currentColor" aria-hidden="true">
              <path d="M0 20V8l8-8v20Zm11 0V8l8-8v20Z" />
            </svg>
            FORMA
          </span>
          <div aria-live="polite">
            <span className={styles.eyebrow}>
              {contact ? "Zabrze" : t("Architekci · Zabrze", "Architects · Zabrze", "Architektur · Zabrze")}
            </span>
            <strong>{contact ? t("Kontakt", "Contact", "Kontakt") : t("Dom pod lasem", "Forest House", "Haus am Wald")}</strong>
            {contact && <span className={styles.email}>studio@forma.example</span>}
          </div>
          <button disabled={!hydrated} type="button" onClick={() => setContact(!contact)}>
            {contact ? (
              <><ArrowLeft size={14} aria-hidden="true" /> {t("Wróć", "Back", "Zurück")}</>
            ) : (
              <>{t("Kontakt", "Contact", "Kontakt")} <ArrowUpRight size={14} aria-hidden="true" /></>
            )}
          </button>
        </div>
        <House />
      </div>
    </div>
    {contact && <RoutingDemo lang={lang} />}
    </>
  );
}

export function Studio({ lang, mvp }: { lang: Locale; mvp: boolean }) {
  const hydrated = useHydrated();
  const [manual, setManual] = useState(false);
  const [mode, setMode] = useState(mvp ? 2 : 0);
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  const choices = mvp ? [
    { Icon: PencilLine, label: t("Szkic", "Sketch", "Skizze") },
    { Icon: LayoutTemplate, label: t("Makieta", "Wireframe", "Drahtmodell") },
    { Icon: MousePointer2, label: t("Prototyp", "Prototype", "Prototyp") },
  ] : [
    { Icon: Monitor, label: t("Komputer", "Desktop", "Desktop") },
    { Icon: Tablet, label: t("Tablet", "Tablet", "Tablet") },
    { Icon: Smartphone, label: t("Telefon", "Phone", "Handy") },
  ];
  return (
    <div className={styles.studio}>
      <div className={styles.bar} role="group" aria-label={mvp ? t("Etap projektu", "Design stage", "Entwurfsphase") : t("Podgląd strony", "Website preview", "Website-Vorschau")}>
        {choices.map(({ Icon, label }, index) => (
          <button disabled={!hydrated} type="button" key={label} aria-pressed={mode === index} onClick={() => setMode(index)}>
            <Icon size={16} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      <div className={styles.canvas} role="group" aria-label={mvp
        ? t("Przykładowa rezerwacja", "Sample booking", "Beispielbuchung")
        : t("Przykładowa strona pracowni Forma", "Sample website for Forma studio", "Beispielseite für Studio Forma")}>
        {mvp ? <Appointment key={String(manual)} lang={lang} mode={mode} manual={manual} /> : <Website lang={lang} mode={mode} />}
      </div>
      {mvp && mode === 2 && (
        <div className={styles.approval}>
          <div className={styles.bar} role="group" aria-label={t("Potwierdzanie wizyty", "Booking approval", "Buchungsbestätigung")}>
            <button disabled={!hydrated} type="button" aria-pressed={manual} onClick={() => setManual(true)}>
              {t("Ręcznie", "Manual", "Manuell")}
            </button>
            <button disabled={!hydrated} type="button" aria-pressed={!manual} onClick={() => setManual(false)}>
              {t("Kalendarz", "Calendar sync", "Kalender")}
            </button>
          </div>
          <p>{manual
            ? t("Zespół sprawdza termin i akceptuje prośbę.", "Staff check the slot and approve the request.", "Das Team prüft und bestätigt den Termin.")
            : t("Kalendarz blokuje wolny termin od razu po potwierdzeniu.", "The calendar locks an available slot on confirmation.", "Der Kalender blockiert den freien Termin sofort nach Bestätigung.")}</p>
        </div>
      )}
      {mvp && mode === 2 && <TimeExample lang={lang} basis={{ before: 5, after: .5 }} manual={manual} note={manual
        ? t("Przy kilku wizytach tygodniowo możesz sprawdzić popyt bez kosztu integracji.", "With a few bookings a week, you can test demand before paying for calendar sync.", "Bei wenigen Terminen pro Woche testen Sie die Nachfrage ohne Kosten für eine Anbindung.")
        : t("Kalendarz eliminuje potwierdzanie każdej wizyty. Uwzględniamy kontrolę rezerwacji.", "Sync removes individual confirmations. Allow a short check of the booking.", "Der Kalender übernimmt die Bestätigung. Eine kurze Kontrolle ist eingerechnet.")} />}
    </div>
  );
}
