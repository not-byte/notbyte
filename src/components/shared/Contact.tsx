"use client";

import { useContext, useRef, useState } from "react";
import { contactPrompt } from "@/lib/data/contactPrompts";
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
  const formId = onSent ? "contactForm" : "projectForm";
  const form = useRef<HTMLFormElement>(null);
  const { closeDialog } = useContext(DialogContext);
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState("");
  const [confirmation, setConfirmation] = useState("");
  // React resets uncontrolled form fields when an action resolves, even on a validation error.
  const [values, setValues] = useState(emptyFields);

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
    const fields = validator.validateContact(formData, lang);
    if (!fields.success) {
      const { message, path } = fields.error.issues[0];
      const field = String(path[0]);
      setInvalid(field);
      setError(message);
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
      onChange={() => {
        setConfirmation("");
        setError("");
        setInvalid("");
      }}
      className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 sm:gap-4"
    >
      <noscript><a href="mailto:info@notbyte.com">Email · info@notbyte.com</a></noscript>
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
            {contactLimits.messageMin}–{contactLimits.messageMax} {text.unit}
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
          minLength={contactLimits.messageMin}
          maxLength={contactLimits.messageMax}
          rows={3}
          required
          className={fieldStyle}
        />
        {invalid === "message" && alert}
      </div>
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
