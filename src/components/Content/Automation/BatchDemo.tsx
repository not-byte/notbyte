import type { CSSProperties } from "react";
import { CalendarDays, Check, Contact, Mail, Reply, Table2, Trophy, UserRound } from "lucide-react";
import { textFor, type Locale } from "@/lib/i18n";
import styles from "./demo.module.css";

import { getBatch } from "./batches";
import type { Example } from "./examples";

const icons = {
  "order-lookup": Mail, "sales-reporting": Table2, crm: Contact,
  "payment-reminders": CalendarDays, "match-recap": Trophy,
  "invoice-validation": null,
};

export function BatchDemo({ lang, corrected, slug }: { lang: Locale; corrected: boolean; slug: Example["slug"] }) {
  const { size: batchSize, title, source, first, flag, fixed, done } = getBatch(slug, lang);
  const Icon = icons[slug];
  const sales = slug === "sales-reporting";
  const mismatch = sales ? 2 : Math.floor(batchSize * .36);
  const startAt = (index: number) => sales ? [0.62, 1.65, 2.85][index]
    : 0.62 + 2.64 * Math.sqrt(index / (batchSize - 1));
  const count = corrected ? batchSize : batchSize - 1;
  const t = (pl: string, en: string, de: string) => textFor(lang, pl, en, de);
  return (
    <div className={styles.batch} data-fixed={corrected}>
      <svg viewBox="0 0 600 316" fill="none" aria-hidden="true">
        <g stroke="var(--icon)" strokeWidth="1.5" opacity=".45">
          <path d="M170 142 H360" strokeDasharray="3 7" />
          {!corrected && <path d="M215 142 Q270 142 270 200 V225" strokeDasharray="3 7" />}
        </g>

        <g fontSize="19" fontWeight="600" fill="var(--icon)">
          <text x="354" y="39">{title}</text>
          {Array.from({ length: count + 1 }, (_, n) => {
            if (corrected && n < batchSize - 1) return null;
            const at = corrected ? (n === batchSize - 1 ? 0 : 1.14) : n === 0 ? 0 : n === 1 ? 1.75 : startAt(n > mismatch ? n : n - 1) + .69;
            return (
              <g key={n} className={styles.counter} style={{ "--at": at } as CSSProperties}>
                <rect x="463" y="17" width="71" height="29" fill="var(--page-bg)" />
                <text x="527" y="39" textAnchor="end">{n} / {batchSize}</text>
              </g>
            );
          })}
        </g>

        {/* The input tray and the sheets underneath the one being scanned. */}
        <rect x="14" y="67" width="151" height="186" stroke="var(--icon)" strokeDasharray="3 6" opacity=".45" />
        {[4, 3, 2, 1].map(n => (
          <g key={n} className={styles.sheetLayer} style={{ "--at": startAt(Math.floor((5 - n) * batchSize / 5)) } as CSSProperties}>
            <rect x={38 - n * 6} y={43 + n * 6} width="151" height="186" fill="var(--panel)" stroke="var(--icon)" strokeOpacity=".6" />
          </g>
        ))}
        <g className={styles.document}>
          <path d="M38 43H159L189 73V229H38Z" fill="var(--panel)" stroke="var(--icon)" strokeWidth="1.6" />
          <path d="M38 43H159L189 73V229H38Z" fill="var(--icon)" opacity=".09" />
          <path d="M159 43V73H189" fill="var(--icon)" fillOpacity=".25" stroke="var(--icon)" />
          <g fill="var(--ink)">
            <text x="54" y="77" fontSize="18" fontWeight="600">{source[0]}</text>
            {Icon && <Icon x="95" y="126" size={38} color="var(--icon)" />}
            <text x="54" y="112" fontSize="16">{source[1]}</text>
            <text x="173" y="112" fontSize="15" textAnchor="end">{source[2]}</text>
            {!Icon && <path d="M54 131H120 M144 131H173 M54 145H101 M144 145H173 M54 159H111 M144 159H173" stroke="var(--muted)" strokeWidth="4" />}
            <path d="M54 179H173" stroke="var(--icon)" strokeOpacity=".5" />
            <text x="173" y="210" fontSize="20" textAnchor="end" fontWeight="600">{source[3]}</text>
          </g>
          <path className={styles.beam} d="M26 44H201" stroke="var(--icon)" strokeWidth="3" />
        </g>

        <g className={styles.nextSheet}>
          <rect x="38" y="43" width="151" height="186" fill="var(--panel)" stroke="var(--icon)" />
          <path d="M56 75h54 M56 108h114 M56 129h90 M56 150h105 M110 200h60" stroke="var(--muted)" strokeWidth="6" />
        </g>
        {/* One row per accepted document. Keep the first row legible. */}
        <rect x="354" y="52" width="231" height="216" fill="var(--panel)" stroke="var(--icon)" strokeOpacity=".6" />
        <path d="M354 88H585 M451 52V88 M515 52V88" stroke="var(--icon)" strokeOpacity=".22" />
        <g className={styles.firstRow} fill="var(--ink)" fontSize="15" fontWeight="500">
          <text x="368" y="75" style={{ "--x": "-314px", "--y": "37px" } as CSSProperties}>{first[0]}</text>
          <text x="463" y="75" style={{ "--x": "-329px", "--y": "37px" } as CSSProperties}>{first[1]}</text>
          <text x="575" y="75" textAnchor="end" style={{ "--x": "-402px", "--y": "135px" } as CSSProperties}>{first[2]}</text>
        </g>
        {Array.from({ length: count - 1 }, (_, i) => {
          const index = i === batchSize - 2 ? mismatch : i + 1 >= mismatch ? i + 2 : i + 1;
          const y = sales ? 147 + i * 47 : 102 + i * (156 / (batchSize - 2));
          return (
            <g key={index} transform={`translate(0 ${y})`}>
              <g className={index === mismatch ? styles.lastEntry : styles.entry} style={{ "--at": startAt(index), "--y": `${142 - y}px` } as CSSProperties}>
                {sales ? (
                  <g fontSize="16" fill="var(--ink)">
                    <text x="365">{i === 0 ? "Zabrze" : "Gliwice"}</text>
                    <text x="574" textAnchor="end">{i === 0 ? "1 800 €" : "3 200 €"}</text>
                    <path d={i === 0 ? "M365 12h114" : "M365 12h205"} stroke="var(--icon)" strokeWidth="7" />
                  </g>
                ) : <>
                {slug === "order-lookup" && <Reply x="365" y="-8" size={15} color="var(--icon)" />}
                {slug === "crm" && <UserRound x="365" y="-8" size={15} color="var(--icon)" />}
                {slug === "match-recap" ? (
                  <text x="369" y="5" fontSize="15" fill="var(--ink)">{["", "65 : 62", "84 : 79", "82 : 71", "91 : 90", "76 : 68"][index]}</text>
                ) : slug === "payment-reminders" ? (
                  <text x="369" y="4" fontSize="13" fill="var(--muted)">#{1042 + index + 1}</text>
                ) : (
                  <path d={`M${slug === "order-lookup" || slug === "crm" ? 387 : 369} 0h${36 + index * 13 % 34} M464 0h36`} stroke="var(--muted)" strokeWidth="4" />
                )}
                {slug === "match-recap" || slug === "payment-reminders"
                  ? <path d="M552 0l5 5 10-11" stroke="var(--icon)" strokeWidth="3" />
                  : <path d={`M573 0h-${23 + index * 7 % 21}`} stroke="var(--icon)" strokeWidth="4" />}
                </>}
              </g>
            </g>
          );
        })}

        {sales && <g fontSize="15" fill="var(--ink)">
          <path d="M365 101h153" stroke="var(--icon)" strokeWidth="7" className={styles.firstBar} />
          <text x="366" y="249" className={styles.salesNet}>{corrected ? "−250 € → 7 150 €" : "−250 € → …"}</text>
        </g>}
        {corrected ? (
          <g className={styles.returning} style={{ "--land": sales ? "-66px" : "0px" } as CSSProperties}>
            <rect x="208" y="215" width="124" height="91" fill="var(--panel)" stroke="var(--icon)" />
            <text x="270" y="252" fill="var(--ink)" textAnchor="middle">{fixed}</text>
            <text x="270" y="280" fill="var(--icon)" textAnchor="middle">{slug === "invoice-validation" ? "1 440 €" : "✓"}</text>
          </g>
        ) : (
          <g className={styles.flag} style={{ "--at": startAt(mismatch) - .42 } as CSSProperties}>
            <rect x="208" y="215" width="124" height="91" fill="var(--panel)" stroke="var(--accent)" strokeWidth="1.6" />
            <rect x="208" y="215" width="124" height="91" fill="var(--accent)" opacity=".09" />
            <text x="222" y="240" fill="var(--muted)" fontSize="15">{flag[0]}</text>
            <UserRound x="302" y="222" size={21} color="var(--accent)" />
            <text x="270" y="267" fill="var(--accent)" fontWeight="600" fontSize="17" textAnchor="middle">{flag[1]}</text>
            <text x="270" y="290" fill="var(--accent)" fontWeight="700" fontSize="20" textAnchor="middle">{flag[2]}</text>
          </g>
        )}
      </svg>
      <div className={styles.summary}>
        <span><Check size={18} /><b>{count}</b>{corrected || Icon ? done : t("Automatycznie", "Processed automatically", "Automatisch erfasst")}</span>
        <span><UserRound size={17} /><b>{batchSize - count}</b>{t("Do sprawdzenia", "Needs review", "Zur Prüfung")}</span>
      </div>
    </div>
  );
}
