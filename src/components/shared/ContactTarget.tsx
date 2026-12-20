"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { localize } from "@/lib/i18n";
import { useLocale } from "@/lib/providers";
import type { ReactNode } from "react";

export default function ContactTarget({ children, className }: { children: ReactNode; className: string }) {
  const router = useRouter();
  const lang = useLocale();
  return <Link href={localize(lang, "/#kontakt")} prefetch={false} className={className}
    aria-haspopup="dialog" onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const url = new URL(location.href);
      url.searchParams.set("showDialog", "y");
      router.push(url.pathname + url.search + url.hash, {scroll:false});
    }}>{children}</Link>;
}
