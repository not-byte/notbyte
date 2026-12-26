"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useState } from "react";
import {
  ChartNoAxesColumn, Check, Clock3, Inbox, Link2, Link2Off, RotateCcw, Search,
  Sparkles, Truck,
} from "lucide-react";
import { regionalLocale, textFor, type Locale } from "@/lib/i18n";
import TimeExample from "./TimeExample";
import styles from "./operations.module.css";

function InboxDemo({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  const [rule, setRule] = useState(false);
  const [step, setStep] = useState(0);
  const steps = [
    {
      icon: Search,
      status: t("Czeka na akceptację", "Awaiting your approval", "Freigabe ausstehend"),
      action: t("Zobacz źródło", "View source", "Quelle anzeigen"),
    },
    {
      icon: Check,
      status: t("Sprawdź termin dostawy", "Check the delivery time", "Lieferzeit prüfen"),
      action: t("Zatwierdź szkic", "Approve draft", "Freigeben"),
    },
    {
      icon: RotateCcw,
      status: t("Szkic zatwierdzony", "Draft approved", "Entwurf freigegeben"),
      action: t("Od początku", "Start over", "Neu starten"),
    },
  ];
  const { icon: ActionIcon, status, action } = steps[step];
  const delivery = t("dzisiaj, 14:00–16:00", "today, 2–4 pm", "heute, 14–16 Uhr");

  return (
    <>
      <div className={styles.head}>
        <strong><Inbox size={18} aria-hidden />{t("Skrzynka odbiorcza", "Customer inbox", "Posteingang")}</strong>
        <div className={styles.modes} role="group" aria-label={t("Sposób obsługi", "Handling method", "Verarbeitung")}>
          <button disabled={!hydrated} type="button" aria-pressed={rule} onClick={() => setRule(true)}>{t("Reguła", "Rule", "Regel")}</button>
          <button disabled={!hydrated} type="button" aria-pressed={!rule} onClick={() => setRule(false)}>{t("Agent AI", "AI agent", "KI-Agent")}</button>
        </div>
      </div>
      <div className={styles.thread}>
        <div className={styles.message}>
          <span className={styles.avatar} aria-hidden>AM</span>
          <div>
            <strong>Anna M.</strong>
            <p>{t("Kiedy dotrze moje zamówienie #2048?", "When will my order #2048 arrive?", "Wann kommt meine Bestellung #2048 an?")}</p>
          </div>
        </div>
        <div className={styles.message}>
          {rule ? <span className={styles.avatar}><Search size={18} aria-hidden /></span> :
            <span className={styles.avatar}><Sparkles size={18} aria-hidden /></span>}
          {rule ? (
            <div>
              <strong>{t("Reguła wykryła #2048", "Rule matched #2048", "Regel erkennt #2048")}</strong>
              <p>{t("Numer → zamówienie → link do śledzenia. Gdy numeru brakuje, pytanie trafia do obsługi.",
                "Reference → order → tracking link. Without a reference the request goes to support.",
                "Nummer → Bestellung → Trackinglink. Ohne Nummer übernimmt der Support.")}</p>
            </div>
          ) : <div>
            <strong>{t("Szkic od agenta AI", "AI reply draft", "KI-Antwortentwurf")}</strong>
            <p>
              {t("Pani Anno, paczka powinna dotrzeć", "Hi Anna, your order should arrive", "Hallo Anna, dein Paket kommt voraussichtlich")}{" "}
              <mark data-highlight={step > 0}>{delivery}</mark>.
            </p>
          </div>}
        </div>
        <div className={styles.source} aria-live="polite">
          <Truck size={17} aria-hidden />
          {t("Kurier", "Courier", "Kurier")} · #2048
          <span>{!rule && step === 0 ? t("1 źródło", "1 source", "1 Quelle") : delivery}</span>
        </div>
      </div>
      <div className={styles.actions}>
        <span role="status">{rule ? t("Gotowy link bez generowania tekstu", "Tracking link, no generated text", "Trackinglink ohne generierten Text") : status}</span>
        {rule ? <button disabled={!hydrated} type="button" onClick={() => setRule(false)}>{t("Porównaj z AI", "Compare with AI", "Mit KI vergleichen")}</button> :
        <button disabled={!hydrated} type="button" onClick={() => setStep((step + 1) % steps.length)}>
          <ActionIcon size={16} aria-hidden />
          {action}
        </button>}
      </div>
      <TimeExample lang={lang} basis="/agenci-ai" alternative={rule ? 3 : undefined} note={rule
        ? t("Reguła znajduje przesyłkę. Konsultant nadal pisze odpowiedź.", "The rule finds the parcel. The support rep still writes the reply.", "Die Regel findet die Sendung. Der Support schreibt noch selbst.")
        : t("Agent wyszukuje termin i pisze szkic. Wliczamy czas na sprawdzenie danych i wysłanie odpowiedzi.", "The agent looks up the date and drafts the reply. The time includes checking the source and sending it.", "Der Agent findet den Termin und schreibt den Entwurf. Prüfung und Versand sind eingerechnet.")} />
    </>
  );
}

const stores = [
  { name: "Online", amount: 2400 },
  { name: "Zabrze", amount: 1800 },
  { name: "Gliwice", amount: 3200 },
];
const returns = 250;
const netSales = stores.reduce((sum, store) => sum + store.amount, 0) - returns;
const largest = Math.max(...stores.map(store => store.amount));

function ReportDemo({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  const [automatic, setAutomatic] = useState(true);
  const [missing, setMissing] = useState(false);
  const { format } = new Intl.NumberFormat(regionalLocale[lang], {
    style: "currency", currency: lang === "pl" ? "PLN" : "EUR", maximumFractionDigits: 0,
  });
  const LinkIcon = missing ? Link2 : Link2Off;

  return (
    <>
      <div className={styles.head}>
        <strong>
          <ChartNoAxesColumn size={18} aria-hidden />
          {t("Raport tygodniowy", "Weekly report", "Wochenbericht")}
        </strong>
        <div className={styles.modes}>
          <button disabled={!hydrated} type="button" aria-pressed={!automatic} onClick={() => setAutomatic(false)}>
            {t("Ręcznie", "Manual", "Manuell")}
          </button>
          <button disabled={!hydrated} type="button" aria-pressed={automatic} onClick={() => setAutomatic(true)}>
            {t("Automatycznie", "Automated", "Automatisch")}
          </button>
        </div>
      </div>
      {automatic ? (
        <>
          <div className={styles.report}>
            <div className={styles.total}>
              <span>
                {t("Sprzedaż netto", "Net sales", "Nettoumsatz")}
                <b>{missing ? "—" : format(netSales)}</b>
              </span>
              <span>
                {t("Zwroty", "Returns", "Retouren")}
                <b>{format(-returns)}</b>
              </span>
            </div>
            <ul className={styles.bars}>
              {stores.map(({ name, amount }) => {
                const offline = name === "Gliwice" && missing;
                return (
                  <li key={name}>
                    {name}
                    <span className={styles.track} aria-hidden>
                      <span style={{ transform: `scaleX(${offline ? 0 : amount / largest})` }} />
                    </span>
                    <span>{offline ? t("Brak danych", "Missing", "Fehlt") : format(amount)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className={styles.actions}>
            <span role="status">
              {missing
                ? t("2 z 3 sklepów · Raport czeka", "2/3 stores · Report on hold", "2/3 Shops · Versand pausiert")
                : t("3 z 3 sklepów · Raport gotowy", "3/3 stores · Report ready", "3/3 Shops · Bericht fertig")}
            </span>
            <button disabled={!hydrated} type="button" onClick={() => setMissing(!missing)}>
              <LinkIcon size={16} aria-hidden />
              {missing
                ? t("Podłącz Gliwice", "Reconnect Gliwice", "Gliwice verbinden")
                : t("Odłącz Gliwice", "Disconnect Gliwice", "Gliwice trennen")}
            </button>
          </div>
        </>
      ) : (
        <div className={styles.manual}>
          <strong><Clock3 size={18} aria-hidden />{t("Poniedziałek rano", "Monday morning", "Montagmorgen")}</strong>
          <ol>
            <li>{t("Pobierz pliki z trzech sklepów.", "Download files from three stores.", "Dateien aus drei Shops herunterladen.")}</li>
            <li>{t("Skopiuj sprzedaż do jednego arkusza.", "Copy sales into one spreadsheet.", "Umsätze in einer Tabelle zusammenführen.")}</li>
            <li>{t("Odejmij zwroty i sprawdź sumę.", "Subtract returns and check the total.", "Retouren abziehen und die Summe prüfen.")}</li>
            <li>{t("Wyślij raport do zespołu.", "Email the report to your team.", "Bericht ans Team schicken.")}</li>
          </ol>
        </div>
      )}
      <TimeExample lang={lang} basis="/automatyzacja-procesow" manual={!automatic} exception={missing} note={!automatic
        ? t("Cały raport przygotowujesz ręcznie.", "You assemble the entire report yourself.", "Sie erstellen den ganzen Bericht von Hand.")
        : missing
          ? t("Doliczamy czas na odzyskanie brakującego pliku i ponowną kontrolę.", "This includes chasing the missing file and checking the totals again.", "Fehlende Datei anfordern und Summen erneut prüfen ist eingerechnet.")
          : t("Zespół sprawdza tylko sumy i nietypowe pozycje.", "Staff check the totals and unusual entries.", "Das Team prüft die Summen und auffällige Einträge.")} />
    </>
  );
}

function OrderDemo({ lang }: { lang: Locale }) {
  const hydrated = useHydrated();
  const t = textFor.bind(null, lang);
  const [state, setState] = useState<"missing" | "ready" | "registered" | "repeat">("missing");
  const [complete, setComplete] = useState(false);
  const missing = state === "missing";
  const next = {
    missing: "ready",
    ready: "registered",
    registered: "repeat",
    repeat: complete ? "ready" : "missing",
  } as const;
  const saved = state === "registered" || state === "repeat";
  const actions = {
    missing: t("Uzupełnij numer", "Add reference", "Nummer ergänzen"),
    ready: t("Zapisz w rejestrze", "Add to register", "Eintragen"),
    registered: t("Powtórz wiadomość", "Replay email", "E-Mail wiederholen"),
    repeat: t("Od początku", "Start over", "Neu starten"),
  };
  return (
    <>
      <div className={styles.thread}>
        <label className={styles.complete}>
          <input disabled={!hydrated} type="checkbox" checked={complete} onChange={event => {
            setComplete(event.target.checked);
            setState(event.target.checked ? "ready" : "missing");
          }} />
          {t("Numer już jest w mailu", "Email already includes a reference", "Nummer steht bereits in der E-Mail")}
        </label>
        <div className={styles.message}>
          <span className={styles.avatar}><Inbox size={18} aria-hidden /></span>
          <div>
            <strong>{t("Zamówienie", "Order", "Bestellung")} {missing ? "—" : "#2059"}</strong>
            <p>{t("Proszę o wysyłkę 24 sztuk K-27 do Zabrza.", "Please ship 24 K-27 brackets to Zabrze.", "Bitte 24 Stück K-27 nach Zabrze liefern.")}</p>
          </div>
        </div>
        <div className={styles.source}>
          <Search size={16} aria-hidden />{t("Sprawdzenie", "Validation", "Prüfung")}
          <span>{missing ? t("Brak numeru", "Missing reference", "Nummer fehlt") : state === "repeat"
            ? t("Duplikat", "Duplicate", "Duplikat") : t("Komplet danych", "All fields present", "Vollständig")}</span>
        </div>
        <div className={styles.record}>
          <strong>{t("Rejestr", "Register", "Register")} · {saved ? 1 : 0}</strong>
          <p>{saved ? "#2059  /  K-27  /  24  /  Zabrze" : t("Brak wpisów", "No records", "Keine Einträge")}</p>
        </div>
      </div>
      <div className={styles.actions}>
        <span role="status">{missing ? t("Do sprawdzenia przez zespół", "Sent for human review", "Zur Prüfung im Team") :
          state === "repeat" ? t("Zachowano jeden wpis", "One record retained", "Ein Eintrag bleibt") :
          saved ? t("Zapisano #2059", "Saved #2059", "Gespeichert #2059") :
          t("Gotowe do zapisu", "Ready to save", "Bereit zum Speichern")}</span>
        <button disabled={!hydrated} type="button" onClick={() => setState(next[state])}>{actions[state]}</button>
      </div>
      <TimeExample lang={lang} basis={{ before: 6, after: missing ? 5 : state === "repeat" ? 0 : 1 }} note={missing
        ? t("Doliczamy wyjaśnienie brakującego numeru.", "The missing reference still needs a follow-up.", "Die fehlende Nummer erfordert eine Rückfrage.")
        : state === "repeat"
          ? t("To samo ID blokuje drugi zapis bez kolejnej kontroli.", "The same ID blocks a second entry without another manual check.", "Die gleiche ID verhindert einen zweiten Eintrag ohne erneute Kontrolle.")
          : t("Odpada przepisywanie danych. Zostaje sprawdzenie zlecenia.", "The fields are filled in. You only check the order.", "Die Angaben sind ausgefüllt. Sie prüfen nur den Auftrag.")} />
    </>
  );
}

export function Operations({ lang, ai }: { lang: Locale; ai: boolean }) {
  const hydrated = useHydrated();
  const [report, setReport] = useState(true);
  const t = textFor.bind(null, lang);
  return (
    <div className={styles.panel}>
      {!ai && <div className={styles.head}>
        <span className={styles.demo}>Demo</span>
        <div className={styles.modes} role="group" aria-label={t("Proces", "Workflow", "Prozess")}>
          <button disabled={!hydrated} type="button" aria-pressed={!report} onClick={() => setReport(false)}>{t("Zamówienie", "Order", "Bestellung")}</button>
          <button disabled={!hydrated} type="button" aria-pressed={report} onClick={() => setReport(true)}>{t("Raport", "Report", "Bericht")}</button>
        </div>
      </div>}
      {ai ? <InboxDemo lang={lang} /> : report ? <ReportDemo lang={lang} /> : <OrderDemo lang={lang} />}
    </div>
  );
}
