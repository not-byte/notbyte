import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { relatedContent } from "@/lib/data/relatedContent";
import { localize, type Locale } from "@/lib/i18n";
import styles from "./Services/service.module.css";

export default function RelatedContent({ lang, path }: { lang: Locale; path: string }) {
  const links = relatedContent(lang, path);
  if (!links.length) return null;
  return (
    <nav className={`site-frame ${styles.links}`} aria-label={lang === "pl" ? "Powiązane tematy" : "Related pages"}>
      {links.map(item => (
        <Link key={item.path} prefetch={false} href={localize(lang, item.path)}>
          {item.label}<ArrowUpRight size={17} aria-hidden />
        </Link>
      ))}
    </nav>
  );
}
