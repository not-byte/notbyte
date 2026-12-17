import { localize, type Locale } from "@/lib/i18n";
import type { Faq } from "@/lib/model/FAQ";

type Props = {
  faq: Faq;
  lang: Locale;
  defaultOpen?: boolean;
};

export const FAQItem = ({ faq, lang, defaultOpen = false }: Props) => {
  return (
    <details className="group" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-sm font-medium leading-6 text-[color:var(--ink)] hover:text-royal focus-visible:outline-2 focus-visible:outline-royal dark:hover:text-coral [&::-webkit-details-marker]:hidden">
        {faq.question}
        <span aria-hidden="true" className="text-base text-[color:var(--muted)]">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:block">−</span>
        </span>
      </summary>
      <div id={faq.id} className="-mt-1 scroll-mt-24 pb-4 pr-6 text-sm leading-relaxed">
        <p className="text-[color:var(--muted)]">{faq.answer}</p>
        {faq.example && (
          <a
            href={localize(lang, faq.example.href)}
            className="mt-2 inline-flex min-h-10 items-center font-medium underline decoration-royal underline-offset-4 hover:decoration-coral"
          >
            {faq.example.label}
          </a>
        )}
      </div>
    </details>
  );
};
