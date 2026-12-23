"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/providers";
import { navigation } from "@/components/Navbar/copy";

export default function ContactLink({ className, label, href }: { className?: string; label?: string; href?: string }) {
  const lang = useLocale();
  return (
    <Link
      href={href ?? "?showDialog=y"}
      prefetch={false}
      scroll={href ? undefined : false}
      aria-haspopup={href ? undefined : "dialog"}
      className={cn(
        "relative isolate inline-flex min-h-11 py-2 items-center justify-center gap-3 text-center bg-[var(--ink)] px-4 text-[13px] font-medium text-[color:var(--page-bg)] outline-offset-4 dark:[&>canvas]:mix-blend-multiply",
        className
      )}
    >
      <GlitchSweep surface="button" />
      <span className="relative">{label ?? navigation[lang].discuss}</span>
      <ArrowUpRight aria-hidden="true" size={16} className="relative shrink-0" />
    </Link>
  );
}
