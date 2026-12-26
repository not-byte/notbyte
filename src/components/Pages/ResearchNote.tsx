import { ArrowUpRight } from "lucide-react";
import { evidenceFor } from "@/lib/data/guideEvidence";
import { textFor, type Locale } from "@/lib/i18n";
import styles from "./research.module.css";

export function ResearchNote({ lang, path }: { lang: Locale; path: string }) {
  const evidence = evidenceFor(path, lang);
  if (!evidence) return null;
  const price = path.endsWith("ile-kosztuje-agent-ai") || path.endsWith("mvp-development-cost-poland");
  return (
    <section className={`site-frame ${styles.section}`} id="evidence" aria-labelledby="evidence-title">
      <div>
        <h2 id="evidence-title">{price
          ? textFor(lang, "Ceny na rynku", "Market pricing", "Preise am Markt")
          : textFor(lang, "Co pokazują dane?", "What the data shows", "Was zeigen die Daten?")}</h2>
        <p className={styles.metric}>{evidence.metric}</p>
      </div>
      <div>
        <p>{evidence.finding}</p>
        <p className={styles.action}>{evidence.action}</p>
        <div className={styles.sources}>
          <span>{textFor(lang, "Źródło", "Source", "Quelle")}</span>
          {evidence.sources.map(({ label, url }) => (
            <a href={url} key={url}>{label} <ArrowUpRight size={15} aria-hidden /></a>
          ))}
        </div>
      </div>
    </section>
  );
}
