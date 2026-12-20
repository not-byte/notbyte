"use client";

import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { useLocale } from "@/lib/providers";

const labels = {
  pl: { idle: "Wyślij wiadomość", sending: "Wysyłanie…" },
  en: { idle: "Send message", sending: "Sending…" },
  de: { idle: "Nachricht senden", sending: "Wird gesendet…" },
};

export const FormButton = () => {
  const text = labels[useLocale()];
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      type="submit"
      className="inline-flex h-11 items-center justify-center bg-night-900 px-2 py-2 text-sm font-medium text-periwinkle-50 transition-colors hover:bg-royal focus:outline-none focus:ring-2 focus:ring-periwinkle-400 focus:ring-offset-2 active:scale-95 disabled:pointer-events-none disabled:opacity-50 sm:px-5 dark:bg-[var(--ink)] dark:text-[color:var(--page-bg)] dark:hover:bg-coral dark:focus:ring-offset-night-900"
    >
      {pending && <Loader2 aria-hidden="true" className="mr-2 h-4 w-4 motion-safe:animate-spin" />}
      {pending ? text.sending : text.idle}
    </button>
  );
};
