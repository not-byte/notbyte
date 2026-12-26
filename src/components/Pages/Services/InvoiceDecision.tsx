import { useHydrated } from "@/components/Pages/useHydrated";
import { useState } from "react";
import { ArrowRight, Check, CircleAlert, Files, RotateCcw, UserRound } from "lucide-react";
import type { Topic } from "@/lib/data/topics";
import TimeExample from "./TimeExample";
import styles from "./invoice.module.css";

export default function InvoiceDecision({ lang }: { lang: Topic["lang"] }) {
  const hydrated = useHydrated();
  const [selected, select] = useState(0);
  const [handled, handle] = useState(false);
  const t = (pl: string, en: string) => lang === "pl" ? pl : en;
  const invoice = (option: string, ref: string, total: string, note: string, hold = true) => ({
    option, fields: [[t("Faktura", "Invoice"), "INV-041 · " + total], [t("Zamówienie", "Order"), ref], [t("W rejestrze", "Already on file"), option === duplicate ? t("Tak", "Yes") : t("Nie", "No")]], note, hold,
  });
  const duplicate = t("Duplikat", "Duplicate");
  const steps = [
    invoice(t("Zgodna", "Match"), "PO-14 · 820 PLN", "820 PLN", t("Przekaż do zatwierdzenia. Księgowanie wymaga odrębnej decyzji.", "Ready for review. Posting still requires a separate decision."), false),
    invoice(duplicate, "PO-14 · 820 PLN", "820 PLN", t("Numer i dostawca już istnieją. Sprawdź oryginał przed ponownym zapisem.", "Supplier and invoice number already exist. Check the original before recording another invoice.")),
    invoice(t("Brak numeru", "No PO"), "—", "820 PLN", t("Poproś kupca o numer zamówienia.", "Ask the purchaser for an order reference.")),
    invoice(t("Inna waluta", "Currency"), "PO-14 · 820 PLN", "820 EUR", t("Waluty się różnią. Księgowość sprawdza dokument przed zatwierdzeniem.", "Currencies differ. Finance reviews the document before approval.")),
  ];
  const step = steps[selected];
  const flagged = [null, 2, 1, 0][selected];
  const actions = [
    t("Zatwierdź w przykładzie", "Approve sample invoice"),
    t("Pomiń duplikat", "Skip duplicate"),
    t("Przekaż do zakupów", "Notify purchasing"),
    t("Przekaż do księgowości", "Refer to finance"),
  ];
  const outcomes = [
    t("Zatwierdzono. Można przygotować eksport do księgowości.", "Approved. The invoice is ready for an accounting export."),
    t("Duplikat pominięty. W rejestrze pozostaje jedna faktura.", "Duplicate skipped. Only the original invoice stays on file."),
    t("Sprawa trafiła do zespołu zakupów. Faktura czeka na numer zamówienia.", "Purchasing has the request. The invoice is on hold until the order number arrives."),
    t("Księgowość sprawdzi walutę z dostawcą. Płatność pozostaje wstrzymana.", "Finance will check the currency with the supplier. Payment stays on hold."),
  ];
  return (
    <div className={styles.desk}>
      <div className={styles.top}>
        <Files size={17} aria-hidden />{t("Sprawdź przykładową fakturę", "Check a sample invoice")}
      </div>
      <div className={styles.tabs}>
        {steps.map(({ option }, i) => <button disabled={!hydrated} key={option} type="button" aria-pressed={i === selected}
          onClick={() => { select(i); handle(false); }}>{option}</button>)}
      </div>
      <div role="status" aria-atomic="true">
        <div className={styles.compare}>
          <div className={styles.paper} key={selected} aria-hidden="true">
            <strong>Forma<span>.</span></strong>
            <div className={styles.number}>INV-041</div>
            <div className={styles.rule} />
            <span>K-27</span><span>20 × 41</span>
            <b>820 {selected === 3 ? "EUR" : "PLN"}</b>
            <i />
          </div>
          <dl>
            {step.fields.map(([label, value], i) => (
              <div key={label} data-flagged={flagged === i}>
                <dt>{label}{flagged === i ? <CircleAlert aria-hidden size={15} /> : <Check aria-hidden size={15} />}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.verdict} data-hold={step.hold && !handled}>
          <div>{handled ? <Check size={18} aria-hidden /> : <UserRound size={18} aria-hidden />}</div>
          <p>{handled ? outcomes[selected] : step.note}</p>
        </div>
      </div>
      <button disabled={!hydrated} className={styles.decision} type="button" onClick={() => handle(!handled)}>
        {handled ? t("Powtórz próbę", "Try again") : actions[selected]}
        {handled ? <RotateCcw aria-hidden size={16} /> : <ArrowRight aria-hidden size={16} />}
      </button>
      <TimeExample lang={lang} basis="/automatyzacja-obiegu-faktur" exception={step.hold}
        alternative={selected === 1 ? 1 : undefined}
        note={selected === 1
          ? t("Porównujesz tylko oryginał. Drugi zapis nie trafia do płatności.", "Check the original once. The second copy stays out of the payment queue.")
          : step.hold
            ? t("Doliczamy sprawdzenie rozbieżności. Pomijamy czas czekania na odpowiedź.", "Includes time spent investigating the mismatch. Waiting for a reply is excluded.")
            : t("System łączy fakturę z zamówieniem. Człowiek sprawdza kwotę i zatwierdza dokument.", "The system matches the purchase order. A person reviews the amount and approves the invoice.")} />
    </div>
  );
}
