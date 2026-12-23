"use client";

import { useContext, useRef, useState } from "react";
import { textFor } from "@/lib/i18n";
import styles from "./contact.module.css";
import { contactPrompt, enquiryOptions } from "@/lib/data/contactPrompts";
import { send } from "@/server-actions/navbarContact";
import { company } from "@/lib/data/site";
import { useLocale } from "@/lib/providers";
import { contactLimits } from "@/lib/validators/contactLimits";
import DialogContext from "@/UI/Dialog/dialogContext";
import { FormButton } from "./contactFormButton";

const fieldStyle =
  "mt-1.5 block w-full border-[color:var(--line)] bg-[var(--panel)] px-3 py-2 text-base focus:border-royal focus:ring-royal dark:focus:border-coral dark:focus:ring-coral";

const hintStyle = "text-[13px] leading-5 text-[color:var(--muted)]";

const emptyFields = { name: "", email: "", message: "" };

const messages = {
  pl: {
    title: "Formularz kontaktowy",
    name: "Imię",
    email: "Adres e-mail",
    message: "Wiadomość",
    unit: "znaków",
    hint: "Co chcesz zbudować lub usprawnić? Kto będzie z tego korzystać?",
    privacy: "Imię, e-mail i wiadomość trafią do notByte. Na podany adres wyślemy potwierdzenie i odpowiedź.",
    more: "Masz dłuższy opis?",
    failure: `Nie udało się potwierdzić wysyłki. Napisz do nas na ${company.email}.`,
  },
  en: {
    title: "Contact form",
    name: "Name",
    email: "Email address",
    message: "Message",
    unit: "characters",
    hint: "What would you like to build or improve? Who will use it?",
    privacy: "Your name, email and message go to notByte. We’ll use your email to confirm receipt and reply.",
    more: "Have a longer brief?",
    failure: `We couldn’t confirm delivery. Email us at ${company.email}.`,
  },
  de: {
    title: "Kontaktformular",
    name: "Name",
    email: "E-Mail-Adresse",
    message: "Nachricht",
    unit: "Zeichen",
    hint: "Was möchten Sie entwickeln oder verbessern? Wer wird die Lösung nutzen?",
    privacy: "Ihr Name, Ihre E-Mail-Adresse und Ihre Nachricht gehen an notByte. Sie erhalten eine Bestätigung und unsere Antwort per E-Mail.",
    more: "Mehr Platz für Details?",
    failure: `Wir konnten den Versand nicht bestätigen. Schreiben Sie uns an ${company.email}.`,
  },
};

export const Contact = ({ onSent, pathname = "/" }: { onSent?: () => void; pathname?: string }) => {
  const lang = useLocale();
  const text = messages[lang];
  const t = textFor.bind(null, lang);
  const scope = onSent ? enquiryOptions(pathname, lang) : null;
  const [picked, pick] = useState("");
  const [attach, setAttach] = useState(false);
  const [estimate] = useState(() => onSent && typeof document !== "undefined"
    ? document.querySelector<HTMLElement>("main [data-quote-summary]")?.dataset.quoteSummary : undefined);
  const formId = onSent ? "contactForm" : "projectForm";
  const form = useRef<HTMLFormElement>(null);
  const { closeDialog } = useContext(DialogContext);
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState("");
  const [confirmation, setConfirmation] = useState("");
  // React resets uncontrolled form fields when an action resolves, even on a validation error.
  const [values, setValues] = useState(emptyFields);
  // Only the context explicitly selected in the open form becomes part of the message.
  const context = [scope && picked && scope.legend + " · " + picked, attach && estimate].filter(Boolean).join("\n");
  const extraLength = context ? context.length + 2 : 0;
  const remaining = contactLimits.messageMax - extraLength;
  const minimum = Math.max(1, contactLimits.messageMin - extraLength);

  const alert = error && (
    <p id={`${formId}-error`} role="alert" className="col-span-full mt-1 text-coral-red-700 dark:text-coral-red-300">
      {error}
    </p>
  );

  const createContact = async (formData: FormData) => {
    const validator = await import("@/lib/validators/contact").catch(() => null);
    if (!validator) {
      setError(text.failure);
      return;
    }
    const message = String(formData.get("message") ?? "").trim();
    if (message && context) formData.set("message", message + "\n\n" + context);
    const fields = validator.validateContact(formData, lang);
    if (!fields.success) {
      const { message, path } = fields.error.issues[0];
      const field = String(path[0]);
      setInvalid(field);
      setError(field === "message" && values.message.trim().length > remaining
        ? t("Skróć tekst lub odznacz dodatkowe informacje.", "Shorten your message or remove optional details.", "Kürzen Sie den Text oder entfernen Sie optionale Angaben.")
        : message);
      const input = form.current?.elements.namedItem(field);
      if (input instanceof HTMLElement) input.focus();
      return;
    }

    setInvalid("");
    setError("");
    try {
      formData.set("sourcePath", window.location.pathname);
      const result = await send(formData, lang);
      if (result.error) {
        setError(result.message);
        return;
      }
      setValues(emptyFields);
      pick("");
      setAttach(false);
      if (onSent) {
        closeDialog();
        onSent();
        void import("react-hot-toast").then(({ default: toast }) => toast.success(result.message));
      } else {
        setConfirmation(result.message);
      }
    } catch {
      setError(text.failure);
    }
  };

  return (
    <form
      data-contact=""
      action={createContact}
      aria-label={text.title}
      ref={form}
      id={formId}
      noValidate
      // The action resets native checkboxes even on a failed response. Clear fields only on success.
      onReset={event => event.preventDefault()}
      onChange={() => {
        setConfirmation("");
        setError("");
        setInvalid("");
      }}
      className={`grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-4 ${scope ? styles.modal : ""}`}
    >
      <noscript><a href={`mailto:${company.email}`}>{company.email}</a></noscript>
      {scope && (
        <div className={styles.context}>
          <h3>{scope.heading}</h3>
          <p>{t("Podpowiemy, od czego zacząć i jaki budżet przewidzieć.", "We’ll suggest a first step and a budget range.", "Wir schlagen einen ersten Schritt und einen Kostenrahmen vor.")}</p>
          <fieldset>
            <legend>{scope.legend} · {t("opcjonalnie", "optional", "optional")}</legend>
            <div className={styles.chips}>
              {scope.options.map(option => (
                <button key={option} type="button" aria-pressed={option === picked}
                  onClick={() => {
                    pick(picked === option ? "" : option);
                    if (invalid === "message") { setInvalid(""); setError(""); }
                  }}>{option}</button>
              ))}
            </div>
          </fieldset>
        </div>
      )}
      <div className="min-w-0">
        <label htmlFor={`${formId}-name`}>{text.name}</label>
        <input
          type="text"
          id={`${formId}-name`}
          aria-invalid={invalid === "name"}
          aria-describedby={invalid === "name" ? `${formId}-error` : undefined}
          value={values.name}
          onChange={(event) => setValues({ ...values, name: event.target.value })}
          required
          name="name"
          maxLength={contactLimits.name}
          autoComplete="name"
          className={fieldStyle}
        />
        {invalid === "name" && alert}
      </div>
      <div className="min-w-0">
        <label htmlFor={`${formId}-email`}>{text.email}</label>
        <input
          type="email"
          id={`${formId}-email`}
          aria-invalid={invalid === "email"}
          aria-describedby={invalid === "email" ? `${formId}-error` : undefined}
          value={values.email}
          onChange={(event) => setValues({ ...values, email: event.target.value })}
          name="email"
          maxLength={contactLimits.email}
          required
          autoComplete="email"
          className={fieldStyle}
        />
        {invalid === "email" && alert}
      </div>
      <div className="col-span-full min-w-0">
        <div className="flex flex-wrap justify-between gap-x-2">
          <label htmlFor={`${formId}-message`}>{text.message}</label>
          <span id={`${formId}-limit`} className={hintStyle}>
            {scope
              ? <span data-over={values.message.length > remaining}>{values.message.length} / {remaining} {text.unit}{minimum > 1 && " · min. " + minimum}</span>
              : <>{contactLimits.messageMin}–{contactLimits.messageMax} {text.unit}</>}
          </span>
        </div>
        <p id={`${formId}-hint`} className={`mt-1 ${hintStyle}`}>
          {contactPrompt(pathname, lang) ?? text.hint}
        </p>
        <textarea
          id={`${formId}-message`}
          aria-invalid={invalid === "message"}
          value={values.message}
          onChange={(event) => setValues({ ...values, message: event.target.value })}
          aria-describedby={invalid === "message" ? `${formId}-error` : `${formId}-hint ${formId}-limit`}
          name="message"
          minLength={minimum}
          maxLength={contactLimits.messageMax}
          rows={3}
          required
          className={fieldStyle}
        />
        {invalid === "message" && alert}
        {scope && !invalid && values.message.length > remaining && (
          <p role="alert">{t("Skróć tekst lub odznacz dodatkowe informacje.", "Shorten your message or remove optional details.", "Kürzen Sie den Text oder entfernen Sie optionale Angaben.")}</p>
        )}
      </div>
      {scope && estimate && (
        <label className={styles.attach}>
          <input type="checkbox" checked={attach} onChange={event => setAttach(event.target.checked)} />
          <span>{t("Dołącz wyliczenie", "Include this estimate", "Berechnung mitsenden")}<small>{estimate}</small></span>
        </label>
      )}
      <p className={`col-span-full ${hintStyle}`}>
        {text.privacy}
      </p>
      {!invalid && alert}
      {confirmation && (
        <p role="status" className="col-span-full font-medium">{confirmation}</p>
      )}
      <div className="col-span-full flex flex-wrap items-center justify-between gap-2">
        <p className={hintStyle}>
          <span className="hidden sm:inline">{text.more}</span>
          <a
            className="block text-xs text-[color:var(--ink)] underline underline-offset-2 sm:text-[13px]"
            href={`mailto:${company.email}`}
          >
            {company.email}
          </a>
        </p>
        <FormButton />
      </div>
    </form>
  );
};
