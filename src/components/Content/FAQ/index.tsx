import { localize, textFor, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { roiPath } from "@/lib/data/servicePricing";
import { brand } from "@/lib/constants/brand";
import { getFaqs } from "@/lib/data/FAQ";
import { FAQItem } from "./FAQItem";

const FaqSection = ({ lang }: { lang: Locale }) => {
  const faqs = getFaqs(lang);
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
    >
      <div className="site-frame grid gap-y-6 px-[var(--gutter)] py-[clamp(24px,3vw,48px)] md:grid-cols-[42%_58%]">
        <div className="md:pr-8">
          <h2
            id="faq-title"
            className="[text-wrap:balance] text-[clamp(32px,2.85vw,40px)] font-semibold leading-[1.13] tracking-[-0.04em] text-[color:var(--ink)]"
          >
            {textFor(lang, "Pytania przed", "Before we", "Häufige")}{" "}
            <span className="relative inline-block">
              {textFor(lang, "startem", "start", "Fragen")}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 10"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-0 top-[96%] h-[0.24em] w-full dark:brightness-125"
              >
                <defs>
                  <linearGradient id="faq-underline">
                    <stop stopColor={brand.royal} />
                    <stop offset=".45" stopColor={brand.royal} />
                    <stop offset="1" stopColor={brand.coral} />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#faq-underline)"
                  d="M1 8C50 -5 134 8 199 4C165 13 70 0 2 10Q0 10 1 8Z"
                />
              </svg>
            </span>
          </h2>
          <div id="guides" className="mt-4 flex flex-wrap gap-x-6 text-sm font-medium md:flex-col md:items-start">
            <Link prefetch={false} href={localize(lang, roiPath(lang))} className="inline-flex min-h-11 items-center gap-2 hover:underline">
              {textFor(lang, "Kalkulator ROI automatyzacji", "Automation ROI calculator", "ROI-Rechner für Automatisierung")}
              <ArrowUpRight size={16} aria-hidden className="text-[var(--icon)]" />
            </Link>
            <Link prefetch={false} href={localize(lang, "/poradniki")} className="inline-flex min-h-11 items-center gap-2 hover:underline">
              {textFor(lang, "Wszystkie poradniki", "All guides", "Alle Ratgeber")}
              <ArrowUpRight size={16} aria-hidden className="text-[var(--icon)]" />
            </Link>
          </div>
        </div>
        <div className="divide-y divide-[var(--line)] border-t border-[var(--line)] md:-my-4 md:border-t-0">
          {faqs.map(faq => (
            <FAQItem key={faq.id} faq={faq} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
