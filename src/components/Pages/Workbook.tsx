import { Download } from "lucide-react";
import { textFor, type Locale } from "@/lib/i18n";

export function Workbook({ lang }: { lang: Locale }) {
  return (
    <a className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4" href="/notByte-ROI.xlsx" download>
      <Download size={16} aria-hidden />
      {textFor(lang, "Pobierz arkusz ROI", "Download the ROI workbook", "ROI-Tabelle herunterladen")} (XLSX · PL/EN)
    </a>
  );
}
