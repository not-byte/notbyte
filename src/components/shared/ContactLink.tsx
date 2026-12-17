"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/providers";
import { navigation } from "@/components/Navbar/copy";

export default function ContactLink({ className, label }: { className?: string; label?: string }) {
  const lang = useLocale();
  return (
    <Link
      href="?showDialog=y"
      prefetch={false}
      scroll={false}
      aria-haspopup="dialog"
      className={cn(
        "relative isolate inline-flex h-9 min-h-11 md:min-h-0 items-center justify-center gap-3 whitespace-nowrap bg-[var(--ink)] px-4 text-[13px] font-medium text-[color:var(--page-bg)] outline-offset-4 dark:[&>canvas]:mix-blend-multiply",
        className
      )}
    >
      <GlitchSweep surface="button" />
      <span className="relative">{label ?? navigation[lang].discuss}</span>
      <ArrowUpRight aria-hidden="true" size={16} className="relative" />
    </Link>
  );
}
