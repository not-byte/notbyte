"use client";

import ContactTarget from "./ContactTarget";
import { ArrowUpRight } from "lucide-react";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import { useLocale } from "@/lib/providers";
import { navigation } from "@/components/Navbar/copy";

const variants = {
  nav: "h-9 px-4 text-[13px] bg-[var(--ink)] text-[color:var(--page-bg)]",
  footer: "h-9 px-5 text-xs bg-white text-purple-600 shadow-[inset_0_0_0_1px_var(--line)] dark:bg-periwinkle-50 dark:shadow-none [&_svg]:hidden",
  content: "bg-[var(--ink)] text-[color:var(--page-bg)]",
};

type Props = { className?: string; label?: string; variant?: keyof typeof variants };

export default function ContactLink({ className = "", label, variant = "content" }: Props) {
  const lang = useLocale();
  return (
    <ContactTarget
      className={`relative isolate inline-flex min-h-11 md:min-h-0 items-center justify-center gap-3 whitespace-nowrap font-medium outline-offset-4 dark:[&>canvas]:mix-blend-multiply ${variants[variant]} ${className}`}
    >
      <GlitchSweep surface="button" />
      <span className="relative">{label ?? navigation[lang].discuss}</span>
      <ArrowUpRight aria-hidden="true" size={16} className="relative" />
    </ContactTarget>
  );
}
