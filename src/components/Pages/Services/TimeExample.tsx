import { ArrowDown, ArrowRight } from "lucide-react";
import { regionalLocale, textFor, type Locale } from "@/lib/i18n";
import { scenarios, type WorkflowKey } from "@/lib/data/roiScenarios";
import styles from "./offer.module.css";
import { ExampleLabel } from "@/components/shared/ExampleLabel";

type Props = {
  lang: Locale;
  note: string;
  // Some demos compare a rule or an alternative flow outside the monthly batch.
  basis: WorkflowKey | { before: number; after: number };
  exception?: boolean;
  manual?: boolean;
  alternative?: number;
};

export default function TimeExample({ lang, basis, note, exception, manual, alternative }: Props) {
  const t = textFor.bind(null, lang);
  const model = typeof basis === "string" ? scenarios[basis] : basis;
  const after = manual ? model.before : alternative ?? model.after + (exception && "minutes" in model ? model.minutes : 0);
  const minutes = (n: number) => n.toLocaleString(regionalLocale[lang]) + " min";
  return (
    <div className={styles.timeExample} aria-live="polite" data-nosnippet>
      <div>
        <span><ExampleLabel />{t("Czas pracy", "Staff time", "Arbeitszeit")}</span>
        {manual ? <strong>{t("Ręcznie", "Manual", "Manuell")} · {minutes(model.before)}</strong>
          : after === 0 ? <strong>{t("Bez dodatkowej pracy", "No extra work", "Kein Mehraufwand")}</strong>
          : after === model.before ? <strong>{minutes(after)} · {t("bez zmian", "unchanged", "unverändert")}</strong>
          : <strong>
            <span className="sr-only">{t("Ręcznie", "Manual", "Manuell")} </span>{minutes(model.before)}
            <ArrowRight size={16} aria-hidden />
            <span className="sr-only">{t("W tym wariancie", "This case", "Diese Variante")} </span>{minutes(after)}
          </strong>}
      </div>
      <p>{note}</p>
      {typeof basis === "string" && <a href="#impact">
        {t("Zobacz cały miesiąc", "See a full month", "Monatsbeispiel ansehen")} <ArrowDown size={14} aria-hidden />
      </a>}
    </div>
  );
}
