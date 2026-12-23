import { Bot, Reply, ChevronDown, ChevronRight, Inbox, UserPlus } from "lucide-react";
import { textFor, type Locale } from "@/lib/i18n";
import styles from "./menu.module.css";

export function AgentPreview({ lang }: { lang: Locale }) {
  return (
    <span className={styles.editor}>
      <span className={styles.bar}>
        <Bot size={15} /> {textFor(lang, "Agent obsługi klienta", "AI support agent", "KI-Kundenservice")}
      </span>
      {textFor(lang, "Wiadomość klienta", "Customer email", "Kundenanfrage")}
      <span className={styles.field}>
        <Inbox size={13} /> {textFor(lang, "Gdzie jest moja paczka?", "Where’s my order?", "Wo ist mein Paket?")}
      </span>
      {textFor(lang, "Szkic odpowiedzi", "Draft reply", "Antwortentwurf")}
      <span className={styles.field}>
        <Reply size={13} /> {textFor(lang, "Dostawa dziś, 14–16", "Delivery today, 2–4 pm", "Lieferung heute, 14–16 Uhr")}
      </span>
    </span>
  );
}

export function WorkflowPreview({ lang }: { lang: Locale }) {
  return (
    <span className={styles.editor}>
      <span className={styles.bar}>
        {textFor(lang, "Reguły", "Rules", "Regeln")} <ChevronRight size={12} />
        {textFor(lang, "Nowa reguła", "New rule", "Neue Regel")}
      </span>
      {textFor(lang, "Wyzwalacz", "Trigger", "Auslöser")}
      <span className={styles.field}>
        <Inbox size={13} /> {textFor(lang, "Nowy e-mail", "New email", "Neue E-Mail")}
        <ChevronDown size={12} />
      </span>
      {textFor(lang, "Akcja", "Action", "Aktion")}
      <span className={styles.field}>
        <UserPlus size={13} /> {textFor(lang, "Dodaj kontakt do CRM", "Add contact to CRM", "Kontakt im CRM anlegen")}
        <ChevronDown size={12} />
      </span>
    </span>
  );
}
