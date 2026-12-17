import { z } from "zod";
import type { Locale } from "@/lib/i18n";

export const contactLimits = {
  name: 50,
  email: 100,
  messageMin: 20,
  messageMax: 400,
};

const errors = {
  pl: {
    name: "Podaj imię.",
    longName: `Imię może mieć do ${contactLimits.name} znaków.`,
    invalidName: "Wpisz imię, używając liter, spacji, kropek, łączników lub apostrofów.",
    email: "Podaj poprawny adres e-mail.",
    longEmail: `Adres e-mail może mieć do ${contactLimits.email} znaków.`,
    shortMessage: `Wiadomość musi mieć co najmniej ${contactLimits.messageMin} znaków.`,
    longMessage: `Skróć wiadomość do ${contactLimits.messageMax} znaków lub napisz do nas e-mail.`,
  },
  en: {
    name: "Enter your name.",
    longName: `Your name can have up to ${contactLimits.name} characters.`,
    invalidName: "Use letters, spaces, full stops, hyphens or apostrophes in your name.",
    email: "Enter a valid email address.",
    longEmail: `Your email address can have up to ${contactLimits.email} characters.`,
    shortMessage: `Write at least ${contactLimits.messageMin} characters in your message.`,
    longMessage: `Shorten your message to ${contactLimits.messageMax} characters or email us instead.`,
  },
  de: {
    name: "Geben Sie Ihren Namen ein.",
    longName: `Ihr Name darf höchstens ${contactLimits.name} Zeichen enthalten.`,
    invalidName: "Verwenden Sie im Namen nur Buchstaben, Leerzeichen, Punkte, Bindestriche oder Apostrophe.",
    email: "Geben Sie eine gültige E-Mail-Adresse ein.",
    longEmail: `Ihre E-Mail-Adresse darf höchstens ${contactLimits.email} Zeichen enthalten.`,
    shortMessage: `Ihre Nachricht muss mindestens ${contactLimits.messageMin} Zeichen enthalten.`,
    longMessage: `Kürzen Sie Ihre Nachricht auf ${contactLimits.messageMax} Zeichen oder schreiben Sie uns eine E-Mail.`,
  },
};

function contactSchema(lang: Locale) {
  const text = errors[lang];
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, text.name)
      .max(contactLimits.name, text.longName)
      .regex(/^\p{L}[\p{L}\p{M}\p{Zs}\p{Pd}.'’]*$/u, text.invalidName),
    email: z
      .string()
      .trim()
      .email(text.email)
      .max(contactLimits.email, text.longEmail),
    message: z
      .string()
      .trim()
      .min(contactLimits.messageMin, text.shortMessage)
      .max(contactLimits.messageMax, text.longMessage),
  });
}

export const ContactSchema = contactSchema("pl");
export type Contact = z.infer<typeof ContactSchema>;

export function validateContact(formData: FormData, lang: Locale = "pl") {
  const field = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };
  return contactSchema(lang).safeParse({
    name: field("name"),
    email: field("email"),
    message: field("message"),
  });
}
