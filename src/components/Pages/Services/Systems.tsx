"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useState } from "react";
import {
  ArrowRight, Check, CircleCheck, Clock3, Headset, MapPin, RotateCcw, Send, UserRound, Wrench,
} from "lucide-react";
import { Illustration, type Artwork } from "@/components/shared/Illustration";
import { palette } from "@/lib/constants/palette";
import { textFor, type Locale } from "@/lib/i18n";
import TimeExample from "./TimeExample";
import styles from "./systems.module.css";

const { violet, coral, night } = palette;

function Shop({ glass, face, orange }: Artwork) {
  return (
    <g stroke={violet[100]} strokeWidth="2.5">
      <path d="M92 76l68 34v94l-68-34Z" fill={face} />
      <path d="M92 76l146-73 68 34-146 73Z" fill={glass} />
      <path d="M100 91l49 24v75l-49-25Z" fill={violet[900]} stroke={violet[400]} />
      <g transform="matrix(1 -.5 0 1 160 110)">
        <path d="M0 0h146v94H0Z" fill={face} />
        <path d="M12 36h76v45H12Zm88 0h34v58h-34Z" fill={night[900]} />
        <path d="M18 45h63v27H18Z" fill={glass} stroke="none" />
        <path d="M48 44v31m60-17v10" />
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <path key={i} transform={`translate(${i * 21})`} d="M0 0h21l19 37v6a10.5 10 0 0 1-21 0v-6Z"
            fill={i % 2 ? violet[50] : orange} stroke={i % 2 ? violet[100] : coral[200]} />
        ))}
        <path d="M19 37h147" />
      </g>
    </g>
  );
}

function Warehouse({ glass, face, orange }: Artwork) {
  return (
    <g stroke={violet[100]} strokeWidth="2.5">
      <path d="M82 89l71 36v83l-71-36Z" fill={face} />
      <path d="M82 89l80-77 71 36-80 77Z" fill={glass} />
      <path d="M153 125l80-77 80-3v83l-160 80Z" fill={face} />
      <path d="M72 94l90-85 90-3 71 36-90 3-90 85" fill={violet[300]} fillOpacity=".42" />
      <path d="M93 111l49 25m-49-7 49 25m-49-7 49 25" stroke={violet[300]} strokeWidth="6" />
      <g transform="matrix(1 -.5 0 1 178 122)">
        <path d="M0 0h110v73H0Z" fill={night[900]} />
        <path d="M1 7h108M1 16h108" stroke={violet[300]} strokeWidth="5" />
        {[6, 40, 74].map(x => (
          <g key={x} transform={`translate(${x} 41)`}>
            <path d="M0 0h29v32H0Z" fill={orange} stroke={coral[100]} />
            <path d="M14 0v12" stroke={coral[100]} strokeWidth="7" />
          </g>
        ))}
      </g>
    </g>
  );
}

function Van({ glass, face, orange }: Artwork) {
  return (
    <g transform="matrix(.86 -.06 0 .86 23 14)" stroke={violet[100]} strokeWidth="2.5">
      <path d="M78 53l78-39 127 64-78 39Z" fill={glass} />
      <path d="M78 53l127 64v71L78 125Z" fill={face} />
      <path d="M205 117l78-39v71l-78 39Z" fill={violet[800]} />
      <path d="M101 99l53 27m-33-4 33 17m3-27 21 21-21 1" stroke={coral[100]} strokeWidth="7" fill="none" />
      <path d="M211 131l69-35 33 17 20 38v28l-69 35-53-27Z" fill={orange} />
      <path d="M211 131l33 17 20 38v28l-53-27Z" stroke={coral[100]} fill={coral[500]} />
      <path d="M244 148l69-35 20 38-69 35Zm-25-3 21 11 11 23-32-16Z" fill={night[700]} />
      <path d="M271 196l13-6m26-13 14-7" strokeWidth="7" />
      {[105, 179, 238].map(x => (
        <g key={x} transform={`matrix(1 .5 0 1 ${x} ${x / 2 + 83})`}>
          <circle r="16" fill={night[900]} stroke={violet[300]} />
          <circle r="7" fill={glass} />
        </g>
      ))}
    </g>
  );
}

function CoolingUnit({ glass, face, orange }: Artwork) {
  return (
    <g transform="translate(32 40) scale(.8)" stroke={violet[100]} strokeWidth="2">
      <path d="M90 59l92-46 134 67-92 46Z" fill={glass} />
      <path d="M224 126l92-46v70l-92 46Z" fill={face} />
      <path d="M90 59l134 67v70L90 129Z" fill={violet[800]} />
      <g transform="matrix(1 .5 0 1 134 115)">
        <circle r="31" fill={night[900]} />
        {[0, 72, 144, 216, 288].map(angle => (
          <path key={angle} transform={`rotate(${angle})`} d="M0 0Q-10-24 0-27Q16-25 7-14Z" fill={glass} stroke="none" />
        ))}
        <circle r="6" fill={orange} />
        <path d="M46-17h30m-30 9h30m-30 9h30m-30 9h30m-30 9h30" fill="none" strokeWidth="4" />
      </g>
      <path d="M238 134l65-32m-65 44 65-32m-65 44 65-32m-65 44 65-32" stroke={violet[300]} strokeWidth="5" />
      <path d="M118 59l63-31 81 40-63 31Z" fill={face} />
      <path d="M155 60l27-14 40 20-27 14Z" fill={orange} />
    </g>
  );
}

function Delivery({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const [shipped, setShipped] = useState(false);
  const [sync, setSync] = useState<"ok" | "offline" | "retried">("ok");
  const offline = sync === "offline";
  const paused = shipped || offline;
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  const previous = t("Leśna 8", "8 Oak Rd", "Waldstr. 8");
  const updated = t("Leśna 12", "12 Oak Rd", "Waldstr. 12");
  const hubs = [
    { id: "shop", Art: Shop, name: t("Sklep", "Shop", "Shop") },
    { id: "warehouse", Art: Warehouse, name: t("Magazyn", "Warehouse", "Lager") },
    { id: "van", Art: Van, name: t("Kurier", "Courier", "Kurier") },
  ];

  return (
    <>
      <div className={`${styles.bar} ${styles.shipping}`}>
        <div className={styles.address}>
          <MapPin aria-hidden size={16} />
          <s>{previous}</s><ArrowRight aria-hidden size={16} />{updated}
        </div>
        <div className={styles.switcher} role="group" aria-label={t("Moment zmiany adresu", "Address change", "Zeitpunkt der Adressänderung")}>
          <button disabled={!hydrated} type="button" aria-pressed={!shipped} onClick={() => { setShipped(false); setSync("ok"); }}>
            {t("Przed wysyłką", "Before dispatch", "Vor Versand")}
          </button>
          <button disabled={!hydrated} type="button" aria-pressed={shipped} onClick={() => { setShipped(true); setSync("ok"); }}>
            {t("Po wysyłce", "After dispatch", "Nach Versand")}
          </button>
        </div>
      </div>
      <div className={styles.network}>
        <svg className={styles.traces} aria-hidden="true" viewBox="0 0 1200 300" fill="none" strokeWidth="5">
          <path d="M220 153h140l80-42h120" />
          <path d="M640 111h120l80 42h140" strokeDasharray={paused ? "13 12" : undefined} />
          <path key={String(paused)} className={styles.pulse} d={paused ? "M220 153h140l80-42h120" : "M220 153h140l80-42h320l80 42h140"} />
        </svg>
        {hubs.map(({ id, Art, name }, index) => {
          const locked = paused && index > 0;
          return (
            <div key={id} className={styles.hub}>
              <Illustration id={`delivery-${id}`} Art={Art} />
              <span>{name}</span>
              <div className={styles.location}>
                {locked ? <Clock3 size={14} aria-hidden /> : <Check size={14} aria-hidden />}
                {locked ? previous : updated}
              </div>
            </div>
          );
        })}
      </div>
      <div className={styles.result} role="status">
        {paused ? <Headset size={18} aria-hidden /> : <CircleCheck size={18} aria-hidden />}
        {offline ? t("API magazynu nie odpowiada. Zmiana #318 czeka w kolejce.",
          "Warehouse API offline. Update #318 is queued.", "Lager-API offline. Änderung #318 wartet.")
          : sync === "retried" ? t("Sprawdzono ID i wznowiono #318. Zostało jedno zamówienie.",
            "Checked the ID and replayed #318. One order on file.", "ID geprüft und #318 fortgesetzt. Nur eine Bestellung.")
          : shipped
          ? t("Paczka jest w drodze. Obsługa dostaje prośbę o przekierowanie.", "The parcel is in transit. Support gets a request to reroute it.", "Das Paket ist unterwegs. Der Service erhält eine Anfrage zur Umleitung.")
          : t("Magazyn i kurier automatycznie dostają nowy adres.", "The warehouse and courier get the new address automatically.", "Lager und Kurier erhalten automatisch die neue Adresse.")}
      </div>
      {!shipped && <div className={styles.task}>
        <span className="font-mono text-xs">#318 · {offline ? "API 503" : sync === "retried" ? "503 → 200 · ×1" : "API 200"}</span>
        <button disabled={!hydrated} type="button" className={styles.action} onClick={() => setSync(offline ? "retried" : "offline")}>
          {offline ? t("Przywróć API i ponów", "Restore API and retry", "API erneut aufrufen")
            : t("Symuluj awarię", "Simulate outage", "Ausfall simulieren")}
        </button>
      </div>}
      <TimeExample lang={lang} basis="/integracje-systemow" exception={paused} note={paused
        ? t("Ponowna kontrola lub przekierowanie paczki wymaga czasu pracownika.", "Someone still has to recheck the update or reroute the parcel.", "Nachprüfung oder Umleitung erfordern noch die Arbeit des Teams.")
        : t("Jeden zapis zastępuje dwa telefony. Zostaje sprawdzenie statusu.", "One update replaces two calls. Staff check the status.", "Eine Änderung ersetzt zwei Anrufe. Es bleibt die Statusprüfung.")} />
    </>
  );
}

function Job({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const [technician, setTechnician] = useState(false);
  const [stage, setStage] = useState<"draft" | "sent" | "done">("draft");
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  const { action, Icon, message } = {
    draft: {
      action: technician ? t("Wróć do biura", "Back to office", "Zurück ins Büro") : t("Wyślij zlecenie", "Send job", "Auftrag senden"),
      Icon: technician ? ArrowRight : Send,
      message: technician
        ? t("Biuro jeszcze nie wysłało zlecenia.", "The office hasn’t sent this job yet.", "Das Büro hat den Auftrag noch nicht gesendet.")
        : t("Zlecenie gotowe do wysłania.", "Job ready to send.", "Auftrag bereit zum Versand."),
    },
    sent: {
      action: technician ? t("Zakończ wizytę", "Finish visit", "Einsatz abschließen") : t("Widok technika", "Technician view", "Technikeransicht"),
      Icon: technician ? Check : ArrowRight,
      message: technician
        ? t("Wymień filtr i potwierdź wizytę.", "Replace the filter and confirm the visit.", "Filter wechseln und Einsatz bestätigen.")
        : t("Czekamy na raport technika.", "Waiting for the technician’s report.", "Warten auf den Einsatzbericht."),
    },
    done: {
      action: t("Od początku", "Start over", "Neu starten"),
      Icon: RotateCcw,
      message: technician
        ? t("Raport wysłany do biura.", "Report sent to the office.", "Bericht ans Büro gesendet.")
        : t("Raport w biurze. Filtr wymieniony.", "Report received. Filter replaced.", "Bericht erhalten. Filter gewechselt."),
    },
  }[stage];

  function advance() {
    if (stage === "draft" && !technician) setStage("sent");
    if (stage === "sent" && technician) setStage("done");
    if (stage === "done") setStage("draft");
    setTechnician(stage !== "done" && !technician);
  }

  return (
    <>
      <div className={styles.bar}>
        <span className={styles.number}>{t("Zlecenie", "Job", "Auftrag")} #318</span>
        <div className={styles.switcher} role="group" aria-label={t("Widok zlecenia", "Job view", "Auftragsansicht")}>
          <button disabled={!hydrated} type="button" aria-pressed={!technician} onClick={() => setTechnician(false)}>
            <Headset aria-hidden size={15} />{t("Biuro", "Office", "Büro")}
          </button>
          <button disabled={!hydrated} type="button" aria-pressed={technician} onClick={() => setTechnician(true)}>
            <Wrench aria-hidden size={15} />{t("Technik", "Technician", "Techniker")}
          </button>
        </div>
      </div>
      <div className={styles.job}>
        <div className={styles.details}>
          <strong>{t("Serwis klimatyzacji", "AC service", "Klimaservice")}</strong>
          <span><MapPin size={16} aria-hidden />{t("Hala B", "Hall B", "Halle B")}</span>
          <span><Clock3 size={16} aria-hidden />10:30 – 11:00</span>
          <span><UserRound size={16} aria-hidden />Marta K.</span>
        </div>
        <div className={styles.unit}>
          <Illustration Art={CoolingUnit} id="job-unit" />
          {stage === "done" && <CircleCheck className={styles.confirmed} size={34} aria-hidden />}
        </div>
      </div>
      <div className={styles.task}>
        <span role="status">{message}</span>
        <button disabled={!hydrated} type="button" className={styles.action} onClick={advance}>{action} <Icon size={16} aria-hidden /></button>
      </div>
      <TimeExample lang={lang} basis="/tworzenie-aplikacji" note={t(
        "Zamiast przepisywać SMS-y, biuro sprawdza zamknięte zlecenie. Czas samej naprawy się nie zmienia.",
        "The office checks the finished job instead of retyping texts. Repair time stays the same.",
        "Das Büro prüft den Abschluss, ohne SMS abzutippen. Die Reparatur dauert genauso lange."
      )} />
    </>
  );
}

function JobOptions({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const t = textFor.bind(null, lang);
  const [choice, setChoice] = useState(2);
  const choices = [
    [t("Arkusz", "Spreadsheet", "Tabelle"),
      t("Jeden koordynator i wspólna lista", "One coordinator, one shared list", "Eine Person, eine Liste"),
      t("Wystarczy szablon i kolumna ze statusem. Przy kilku kopiach trudno wskazać aktualną wersję.",
        "A template and a status column are enough. Multiple copies make it hard to identify the current version.",
        "Vorlage und Statusspalte reichen oft. Bei mehreren Kopien ist die aktuelle Version schwer zu erkennen.")],
    [t("Gotowy system", "Standard tool", "Standardsoftware"),
      t("Standardowe zlecenie serwisowe", "A standard service job", "Ein Standardauftrag"),
      t("Sprawdź, czy w cenie licencji są role, historia zmian i eksport. Jeśli tak, skonfiguruj je na zleceniu #318.",
        "Check whether the licence covers roles, history and export. If it does, trial the built-in workflow on job #318.",
        "Prüfen Sie Rollen, Verlauf und Export im Tarif. Testen Sie den Ablauf an Auftrag #318.")],
    [t("Aplikacja", "Custom app", "Eigene App"), "", ""],
  ];
  return (
    <>
      <div className={styles.choice} role="group" aria-label={t("Porównaj rozwiązania", "Compare approaches", "Lösungen vergleichen")}>
        {choices.map(([label], index) => <button disabled={!hydrated} key={label} type="button" aria-pressed={choice === index}
          onClick={() => setChoice(index)}>{label}</button>)}
      </div>
      <div hidden={choice !== 2}><Job lang={lang} /></div>
      {choice !== 2 && <div className={styles.option} role="status">
        <p className={styles.number}>#318 · {choices[choice][1]}</p>
        <p>{choices[choice][2]}</p>
      </div>}
    </>
  );
}

export function Systems({ lang, integration }: { lang: Locale; integration: boolean }) {
  return (
    <div className={styles.demo}>
      {integration ? <Delivery lang={lang} /> : <JobOptions lang={lang} />}
    </div>
  );
}
