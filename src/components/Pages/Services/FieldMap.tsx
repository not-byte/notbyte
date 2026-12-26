"use client";

import { useHydrated } from "@/components/Pages/useHydrated";
import { useState } from "react";
import { Check, CircleAlert, GitCompare } from "lucide-react";
import { ComparisonTable } from "../ComparisonTable";
import TimeExample from "./TimeExample";
import styles from "./topic.module.css";

export default function FieldMap({ lang }: { lang: "pl" | "en" }) {
  const hydrated = useHydrated();
  const [field, pick] = useState(2);
  const [phase, change] = useState<"conflict" | "offline" | "synced">("conflict");
  const t = (pl: string, en: string) => lang === "pl" ? pl : en;
  const done = phase === "synced";
  const paid = t("Opłacono", "Paid");
  const fields = [
    [t("ID klienta", "Customer ID"), "C-274", "C-274", "CRM → ERP",
      t("Ten sam identyfikator łączy oba rekordy. Zmiana nazwy zachowuje powiązanie.",
        "A shared ID matches both records even when the customer changes name.")],
    [t("Firma", "Company"), done ? "Forma EU" : "Forma", "Forma EU", "ERP → CRM",
      t("Nazwa do faktury pochodzi z ERP. Zaktualizujemy pole rozliczeniowe w CRM.",
        "The ERP supplies the legal billing name for the CRM.")],
    [t("Dostawa", "Ship to"), "Gliwice", done ? "Gliwice" : "Zabrze", "CRM → ERP",
      t("Dwa adresy dla jednego zamówienia. Opiekun potwierdził Gliwice przed wysyłką. Po nadaniu przekierowanie wymaga kontaktu z kurierem.",
        "Two addresses for one order. The rep confirmed Gliwice before dispatch. Later changes need a carrier reroute.")],
    [t("Zamówienie", "Order"), "SO-071", "SO-071", "CRM → ERP",
      t("Przed ponowieniem sprawdzamy SO-071. Aktualizujemy istniejący wpis, więc zamówienie pozostaje jedno.",
        "Check SO-071 before retrying. Update the existing entry to avoid a second order.")],
    [t("Płatność", "Payment"), done ? paid : t("Czeka", "Pending"), paid, "ERP → CRM",
      t("Księgowość potwierdza płatność w ERP. Sprzedaż odczytuje status w CRM.",
        "Finance confirms payment in the ERP. Sales sees a read-only status in the CRM.")],
  ];
  const status = {
    conflict: t("Wybierz pole i sprawdź, który system ma pierwszeństwo.", "Pick a field to see which system owns it."),
    offline: t("API offline. Zmiany czekają, poprzednie dane są nadal widoczne.", "API offline. Changes queued, original values retained."),
    synced: t("Po ponowieniu 3 pola są aktualne. Jedno zamówienie SO-071.", "Retry complete. Three fields updated. One order SO-071."),
  };
  return (
    <div className={styles.board}>
      <div className={styles.top}>
        <GitCompare size={22} aria-hidden />{t("Mapa pól · przykład", "Sample field map")}
        <span>{done ? "5 / 5" : "2 / 5"}</span>
      </div>
      <ComparisonTable caption={t("Porównaj wartości przed wysyłką", "Check the records before dispatch")}
        columns={[t("Pole", "Field"), "CRM", "ERP"]}
        rowControl={(name, i) => (
          <button disabled={!hydrated} type="button" className={styles.pick} key={name} onClick={() => pick(i)} aria-pressed={field === i}>{name}</button>
        )}
        rows={fields.map(([name, crm, erp]) => [
          name,
          <span key="crm" className={crm !== erp ? styles.flag : ""}>{crm}</span>,
          erp,
        ])} />
      <div aria-live="polite">
        <strong>{fields[field][0]} · {fields[field][3]}</strong>
        <p className={styles.help}>{fields[field][4]}</p>
      </div>
      <p className={styles.note} role="status">{done ? <Check size={18} aria-hidden /> : <CircleAlert size={18} aria-hidden />}{status[phase]}</p>
      <div className={styles.controls}>
        {phase === "conflict" && <button disabled={!hydrated} type="button" onClick={() => change("offline")}>
          {t("Symuluj awarię", "Simulate outage")}
        </button>}
        <button disabled={!hydrated} type="button" onClick={() => change(done ? "conflict" : "synced")}>
          {done ? t("Od początku", "Start over") : phase === "offline"
            ? t("Przywróć API i ponów", "Restore API and retry") : t("Zastosuj reguły", "Apply rules")}
        </button>
      </div>
      <TimeExample lang={lang} basis="/integracja-crm-z-erp" exception={!done} note={done
        ? t("Przy zgodnych danych wystarczy kontrola statusu.", "Once the records agree, staff just check the status.")
        : t("Konflikt wymaga decyzji człowieka. Wliczamy też ponowną kontrolę.", "A conflict needs a decision. We include the time to recheck the record.")} />
    </div>
  );
}
