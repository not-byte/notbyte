import { textFor, type Locale } from "../i18n";

export function roiMethod(lang: Locale) {
  const t = textFor.bind(null, lang);
  return {
    title: t("Jak liczymy wynik?", "How we calculate the result", "So rechnen wir"),
    lines: [
      t("Odzyskane godziny = sprawy × (minuty przed − minuty po − udział wyjątków × dodatkowe minuty) / 60 − godziny nadzoru.",
        "Hours saved = cases × (minutes before − minutes after − exception rate × extra minutes) / 60 − oversight hours.",
        "Zeitgewinn = Vorgänge × (Minuten vorher − Minuten danach − Ausnahmequote × Zusatzminuten) / 60 − Aufsichtsstunden."),
      t("Miesięczna oszczędność = godziny × koszt godziny × udział realnych oszczędności − opłaty. Jeśli pracy przybywa, liczymy pełen koszt dodatkowych godzin.",
        "Monthly cash savings = hours saved × hourly cost × cash share − monthly fees. Extra hours count at their full cost.",
        "Monatliche Einsparung = Zeitgewinn × Stundenkosten × realer Einsparanteil − monatliche Kosten. Zusätzliche Stunden zählen zum vollen Satz."),
      t("Bilans gotówkowy = 12 × miesięczna oszczędność − wdrożenie. ROI = bilans / (wdrożenie + 12 × opłaty) × 100%. W wariancie czasowym wyceniamy wszystkie odzyskane godziny.",
        "Year-one cash balance = 12 × monthly cash savings − setup. ROI = balance / (setup + 12 × monthly fees) × 100%. Time-based ROI counts all released hours.",
        "Geldbilanz im ersten Jahr = 12 × monatliche Einsparung − Einrichtung. ROI = Bilanz / (Einrichtung + 12 × monatliche Kosten) × 100 %. Beim Zeitwert zählen alle gewonnenen Stunden."),
      t("Czas zwrotu = wdrożenie / miesięczna oszczędność. Gdy oszczędność jest zerowa lub ujemna, wdrożenie się nie zwraca. Pomijamy czas rozruchu i zmiany cen.",
        "Payback in months = setup / monthly cash savings. Zero or negative savings mean no payback. The model excludes ramp-up time and changes in prices.",
        "Amortisationszeit in Monaten = Einrichtung / monatliche Einsparung. Bei null oder negativen Einsparungen erfolgt keine Amortisation. Anlaufzeit und Preisänderungen bleiben unberücksichtigt."),
    ],
  };
}
