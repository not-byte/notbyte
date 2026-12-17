"use client";

import { Button } from "@/UI/Button";
import React from "react";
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
    <Button
      isLoading={pending}
      type="submit"
      className="h-11 rounded-none px-2 hover:bg-royal sm:px-5 dark:bg-[var(--ink)] dark:text-[color:var(--page-bg)] dark:hover:bg-coral"
    >
      {pending ? text.sending : text.idle}
    </Button>
  );
};
