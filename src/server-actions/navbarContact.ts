"use server";

import { createTransport } from "nodemailer";
import { validateContact } from "@/lib/validators/contact";
import { mailToUserTemplate } from "@/lib/templates/mailtoUserTemplate";
import { mailToSelfTemplate } from "@/lib/templates/mailToSelfTemplate";
import { company } from "@/lib/data/site";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

const messages = {
  pl: {
    subject: "Nowe zapytanie z formularza notByte",
    failure: `Nie udało się wysłać wiadomości. Napisz do nas na ${company.email}.`,
    sent: "Dziękujemy za kontakt. Otrzymaliśmy Twoją wiadomość.",
    noReceipt: "Otrzymaliśmy Twoją wiadomość, ale nie udało się wysłać potwierdzenia na Twój adres e-mail.",
  },
  en: {
    subject: "New enquiry from the notByte website",
    failure: `We couldn’t send your message. Email us at ${company.email}.`,
    sent: "Thanks for getting in touch. We’ve received your message.",
    noReceipt: "We’ve received your message, but we couldn’t send you a confirmation email.",
  },
  de: {
    subject: "Neue Anfrage über die notByte-Website",
    failure: `Wir konnten Ihre Nachricht nicht senden. Schreiben Sie uns an ${company.email}.`,
    sent: "Vielen Dank für Ihre Anfrage. Wir haben Ihre Nachricht erhalten.",
    noReceipt: "Wir haben Ihre Nachricht erhalten, konnten Ihnen aber keine Bestätigung per E-Mail senden.",
  },
};

export async function send(formData: FormData, locale: Locale = defaultLocale) {
  const lang = isLocale(locale) ? locale : defaultLocale;
  const text = messages[lang];
  const source = formData.get("sourcePath");
  const sourcePath = typeof source === "string" && source.length <= 120 &&
    /^\/(pl|en|de)(?:\/[a-z0-9-]+){0,3}$/.test(source) ? source : "";
  const contact = validateContact(formData, lang);
  if (!contact.success) {
    return {
      success: false,
      message: contact.error.issues[0].message,
      error: true,
      fieldValues: null,
    };
  }

  const team = process.env.EMAIL_USER;
  const transporter = createTransport({
    host: process.env.EMAIL_HOST,
    port: 465,
    secure: true,
    auth: {
      user: team,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: team,
      to: team,
      replyTo: contact.data.email,
      subject: sourcePath ? `${text.subject} · ${sourcePath}` : text.subject,
      ...mailToSelfTemplate(contact.data),
    });
  } catch {
    return {
      message: text.failure,
      error: true,
      success: false,
      fieldValues: null,
    };
  }

  let message = text.sent;
  try {
    await transporter.sendMail({
      from: team,
      to: contact.data.email,
      replyTo: company.email,
      ...mailToUserTemplate(lang),
    });
  } catch {
    message = text.noReceipt;
  }

  return {
    message,
    error: false,
    success: true,
    fieldValues: { name: "", email: "", message: "" },
  };
}
