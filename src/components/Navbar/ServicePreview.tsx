import { ChevronDown, ChevronRight, Inbox, UserPlus } from "lucide-react";
import { textFor, type Locale } from "@/lib/i18n";
import styles from "./menu.module.css";

export function CodePreview() {
  return (
    <code className={styles.code}>
      <span><b>import</b> {"{ db }"} <b>from</b> <i>&quot;./db&quot;</i>;</span>
      <span />
      <span><b>const</b> orders = <b>await</b></span>
      <span>{"  "}db.order.<em>findMany</em>({"{"}</span>
      <span>{"    "}where: {"{ "}status: <i>&quot;OPEN&quot;</i>{" },"}</span>
      <span>{"    "}orderBy: {"{ "}dueAt: <i>&quot;asc&quot;</i>{" },"}</span>
      <span>{"  }"});</span>
    </code>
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
