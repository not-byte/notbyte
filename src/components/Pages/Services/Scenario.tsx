"use client";

import { localize } from "@/lib/i18n";
import { useState } from "react";
import { ArrowRight, Check, CircleAlert, FileText, Inbox, Sheet, Table2 } from "lucide-react";
import type { Topic } from "@/lib/data/topics";
import FieldMap from "./FieldMap";
import { ComparisonTable } from "../ComparisonTable";
import styles from "./topic.module.css";

type Workflow = Exclude<Topic["kind"], "roi" | "agentCost" | "mvpCost">;
type Step = { option: string; fields: string[][]; note: string; hold?: boolean };

function examples(kind: Exclude<Workflow, "sync">, pl: boolean): Step[] {
  const t = (polish: string, english: string) => pl ? polish : english;
  switch (kind) {
  case "mail":
    return [
      {
        option: t("1. Zapytanie", "1. Enquiry"),
        fields: [["PDF", "Z-041 · K-27"], [t("Dostawa", "Destination"), "Zabrze"], [t("Liczba sztuk", "Quantity"), t("Brak w PDF", "Missing from PDF")]],
        note: t("Szkic do akceptacji · Ile sztuk K-27 mamy uwzględnić w wycenie?", "Draft for review · How many K-27 brackets should we include in the quote?"), hold: true,
      },
      {
        option: t("2. Odpowiedź", "2. Reply"),
        fields: [[t("Wątek", "Thread"), "Z-041 · K-27"], [t("Źródło", "Source"), t("Drugi mail kupca", "Buyer’s second email")], [t("Propozycja w CRM", "Suggested CRM update"), "— → 24"]],
        note: t("Szkic · Dziękuję za uzupełnienie. Uwzględnię 24 sztuki i osobno koszt dostawy do Zabrza.", "Draft · Thanks for confirming. I’ll quote for 24 units and list the cost of delivery to Zabrze separately."),
      },
      {
        option: t("3. Duplikat", "3. Duplicate"),
        fields: [[t("Identyfikator", "Message ID"), "Z-041 · MSG-02"], [t("Sprawy", "Enquiries"), "1"], [t("Liczba sztuk", "Quantity"), "24 → 24"]],
        note: t("Ten sam mail dotarł dwukrotnie. Jeden szkic czeka na decyzję. Nic nie wysłano.", "The same email arrived twice. One draft awaits review. Nothing has been sent."),
      },
      {
        option: t("4. Nowy wątek", "4. New thread"),
        fields: [[t("Wątek", "Thread"), "Z-042 · K-27"], [t("Liczba sztuk", "Quantity"), "—"], ["Z-041 · K-27", "24"]],
        note: t("Nowy numer zapytania. Pytamy o liczbę sztuk dla Z-042. Ilość z Z-041 pozostaje w pierwszej sprawie.",
          "New reference. Ask for the quantity on Z-042. The 24 units belong only to Z-041."), hold: true,
      },
    ];
  case "invoice": {
    const invoice = (option: string, ref: string, total: string, note: string, hold = true) => ({
      option, fields: [[t("Faktura", "Invoice"), "INV-041 · " + total], [t("Zamówienie", "Order"), ref], [t("W rejestrze", "Already on file"), option === duplicate ? t("Tak", "Yes") : t("Nie", "No")]], note, hold,
    });
    const duplicate = t("Duplikat", "Duplicate");
    return [
      invoice(t("Zgodna", "Match"), "PO-14 · 820 PLN", "820 PLN", t("Przekaż do zatwierdzenia. Księgowanie wymaga odrębnej decyzji.", "Ready for review. Posting still requires a separate decision."), false),
      invoice(duplicate, "PO-14 · 820 PLN", "820 PLN", t("Numer i dostawca już istnieją. Sprawdź oryginał przed ponownym zapisem.", "Supplier and invoice number already exist. Check the original before recording another invoice.")),
      invoice(t("Brak numeru", "No PO"), "—", "820 PLN", t("Poproś kupca o numer zamówienia.", "Ask the purchaser for an order reference.")),
      invoice(t("Inna waluta", "Currency"), "PO-14 · 820 PLN", "820 EUR", t("Waluty się różnią. Księgowość sprawdza dokument przed zatwierdzeniem.", "Currencies differ. Finance reviews the document before approval.")),
    ];
  }
  case "report":
    return [
      { option: "Eksporty", fields: [["sprzedaz.csv", "A-10 · 500 zł"], ["sprzedaz.csv", "A-11 · 300 zł"], ["CRM · zwroty.csv", "A-12 · 50 zł"]], note: "Dwa zamówienia, jeden zwrot. Sprawdź numery przed połączeniem." },
      { option: "Kontrola", fields: [["Sprzedaż", "800 zł"], ["Zwrot bez zamówienia", "A-12"], ["Wysyłka", "Wstrzymana"]], note: "Brak A-12 w eksporcie sprzedaży. Poproś o weryfikację pliku zwroty.csv.", hold: true },
      { option: "Po korekcie", fields: [["Potwierdzony numer", "A-12 → A-11"], ["Sprzedaż po zwrotach", "800 − 50 = 750 zł"], ["Brakujące rekordy", "0"]], note: "Po poprawieniu numeru w źródle sumy są zgodne. Raport można wysłać." },
    ];
  case "migration":
    return [
      { option: "Workbook", fields: [], note: "Everyone with access to the workbook can see the internal rate.", hold: true },
      { option: "Technician", fields: [], note: "The technician closes the job on a phone. Finance fields stay private." },
      { option: "Finance", fields: [], note: "Finance checks the total against the original row before retiring the workbook." },
    ];
  }
}

const icons = { mail: Inbox, invoice: FileText, report: Sheet, migration: Table2 };

export default function Scenario({ kind, lang }: { kind: Workflow; lang: Topic["lang"] }) {
  if (kind === "sync") return <FieldMap lang={lang} />;
  return <Steps kind={kind} lang={lang} />;
}

function Steps({ kind, lang }: { kind: Exclude<Workflow, "sync">; lang: Topic["lang"] }) {
  const [selected, select] = useState(0);
  const [approved, approve] = useState(false);
  const pl = lang === "pl";
  const steps = examples(kind, pl);
  const step = steps[selected];
  const Icon = icons[kind];
  const attachment = "/Z-041-" + lang.toUpperCase() + ".pdf";
  const emails = pl ? [
    "Proszę o wycenę zgodnie z załączonym zapytaniem i podanie terminu dostawy do Zabrza.",
    "W zapytaniu Z-041 chodzi o 24 sztuki K-27.",
    "W zapytaniu Z-041 chodzi o 24 sztuki K-27.",
    "Proszę o osobną wycenę K-27 dla Z-042.",
  ] : [
    "Could you quote for the item in the attached request and let us know when you can deliver to Zabrze?",
    "For request Z-041 we need 24 units of K-27.",
    "For request Z-041 we need 24 units of K-27.",
    "Please quote separately for K-27 under Z-042.",
  ];
  const mismatch = kind === "invoice" ? [null, 2, 1, 0][selected] : null;
  function show(index: number) {
    select(index);
    if (index === 0) approve(false);
  }
  const State = step.hold ? CircleAlert : Check;
  return (
    <div className={styles.board}>
      <div className={styles.top}><Icon aria-hidden size={24} />{pl ? "Przykładowe dane" : "Sample data"}<span>{selected + 1} / {steps.length}</span></div>
      <div className={styles.controls}>
        {steps.map(({ option }, index) => (
          <button type="button" aria-pressed={selected === index} key={option} onClick={() => show(index)}>{option}</button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {kind === "mail" && <div className={styles.document}>
          <strong>{pl ? "Dział zakupów" : "Purchasing team"} · {selected === 3 ? "Z-042" : "Z-041"}</strong>
          <p>{emails[selected]}</p>
        </div>}
        {kind === "invoice" && <div className={styles.document}>
          <strong>Forma · INV-041</strong>
          <p>K-27 · 20 × 41 {selected === 3 ? "EUR" : "PLN"}</p>
        </div>}
        {kind === "migration" ? (
          <ComparisonTable caption="Job #041 · sample migration" columns={["Record", "Excel", step.option === "Workbook" ? "Web app" : step.option]}
            rows={[
              ["Assigned to", "Sam", "Sam"],
              ["Status", "Open", selected ? "Done" : "Open"],
              ["Rate", "80 PLN/h", selected === 1 ? "Restricted" : "80 PLN/h"],
              ["Cost", "—", selected === 2 ? "3 h × 80 PLN = 240 PLN" : "—"],
            ]} />
        ) : (
          <dl className={styles.rows}>{step.fields.map(([label, value], i) => (
            <div key={i} data-flagged={mismatch === i}>
              <dt>{mismatch === i && <CircleAlert aria-hidden size={15} className="mr-2 inline" />}{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}</dl>
        )}
        <p className={styles.note}><State aria-hidden size={19} />{step.note}</p>
        {kind === "mail" && selected !== 0 && approved &&
          <p className={styles.help}>{pl ? "Zatwierdzono w przykładzie" : "Approved in this demo"} · CRM Z-041 → 24</p>}
      </div>
      {kind === "report" && (
        <div className="flex flex-wrap gap-x-5 text-sm underline underline-offset-4">
          {(selected === 2 ? ["zwroty-po-korekcie", "raport"] : ["sprzedaz", "zwroty"]).map(file => (
            <a key={file} className="inline-flex min-h-11 items-center gap-2" download href={`/przyklady/${file}.csv`}>
              <Sheet size={15} aria-hidden />{file}.csv
            </a>
          ))}
        </div>
      )}
      {kind === "mail" && selected === 0 && (
        <div className="flex flex-wrap gap-x-6 text-sm underline underline-offset-4">
          <a className="inline-flex min-h-11 items-center gap-2" href={attachment}
            target="_blank" rel="noopener noreferrer"><FileText size={16} aria-hidden />{attachment.slice(1)} ↗</a>
          <a className="inline-flex min-h-11 items-center" hrefLang={pl ? "en" : "pl"}
            href={localize(pl ? "en" : "pl", "/agent-ai-do-obslugi-maili#demo")}>
            {pl ? "Wątek po angielsku" : "Read this thread in Polish"}
          </a>
        </div>
      )}
      {kind === "mail" && selected === 1 && !approved &&
        <div className={styles.controls}>
          <button type="button" onClick={() => approve(true)}>
            {pl ? "Zatwierdź zmianę w CRM (demo)" : "Approve CRM update (demo)"}
          </button>
        </div>}
      <button className={styles.next} type="button" onClick={() => show((selected + 1) % steps.length)}>
        {selected === steps.length - 1 ? (pl ? "Od początku" : "Start over") :
          (pl ? "Dalej · " : "Next · ") + steps[selected + 1].option}
        <ArrowRight size={16} aria-hidden />
      </button>
    </div>
  );
}
