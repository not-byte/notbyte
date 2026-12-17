import { company } from "@/lib/data/site";
import type { Locale } from "@/lib/i18n";

const receipt = {
  pl: {
    subject: "Dziękujemy za kontakt z notByte",
    nextStep: "Otrzymaliśmy Twoją wiadomość. Przeczytamy ją i odpiszemy z propozycją kolejnego kroku lub pytaniami o szczegóły projektu.",
    followUp: "Chcesz coś dodać? Odpowiedz na tę wiadomość lub napisz na",
  },
  en: {
    subject: "Thank you for contacting notByte",
    nextStep: "We’ve received your message. We’ll review it and reply with a suggested next step or a few questions about your project.",
    followUp: "Want to add anything? Reply to this message or email us at",
  },
  de: {
    subject: "Vielen Dank für Ihre Anfrage bei notByte",
    nextStep: "Wir haben Ihre Nachricht erhalten. Wir lesen sie und melden uns mit einem Vorschlag für den nächsten Schritt oder mit Fragen zu Ihrem Projekt.",
    followUp: "Möchten Sie etwas ergänzen? Antworten Sie auf diese Nachricht oder schreiben Sie uns an",
  },
};

export function mailToUserTemplate(lang: Locale) {
  const { subject, nextStep, followUp } = receipt[lang];
  return {
    subject,
    text: `${subject}.\n\n${nextStep}\n\n${followUp} ${company.email}.`,
    html: `
      <div lang="${lang}" style="font: 16px/1.5 Arial, sans-serif; max-width: 560px; margin: auto; padding: 24px; color: #fff; background: #1e2024; border-top: 4px solid #f08461;">
        <h1 style="font-size: 24px; margin: 0;">${subject}.</h1>
        <p>${nextStep}</p>
        <p>${followUp} <a href="mailto:${company.email}" style="color: #f08461;">${company.email}</a>.</p>
      </div>
    `,
  };
}
