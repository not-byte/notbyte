"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import ContactTarget from "./ContactTarget";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/providers";
import { navigation } from "@/components/Navbar/copy";

export default function ContactLink({ className, label, href, variant }: { className?: string; label?: string; href?: string; variant?: "footer" | "nav" }) {
  const lang = useLocale();
  const classes = cn(
        "relative isolate inline-flex min-h-11 py-2 items-center justify-center gap-3 text-center bg-[var(--ink)] px-4 text-[13px] font-medium text-[color:var(--page-bg)] outline-offset-4 dark:[&>canvas]:mix-blend-multiply",
        variant === "footer" && "bg-white text-purple-600 [&_svg]:hidden",
        className
      );
  const children = <>
      <GlitchSweep surface="button" />
      <span className="relative">{label ?? navigation[lang].discuss}</span>
      <ArrowUpRight aria-hidden="true" size={16} className="relative shrink-0" />
  </>;
  return href ? <Link href={href} prefetch={false} className={classes}>{children}</Link>
    : <ContactTarget className={classes}>{children}</ContactTarget>;
}
