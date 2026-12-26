import { textFor, type Locale } from "../i18n";

export function roiMethod(lang: Locale) {
  const t = textFor.bind(null, lang);
  return {
    title: t("Jak liczymy wynik?", "How we calculate the result", "So rechnen wir"),
    lines: [
      t("Odzyskane godziny = sprawy × (minuty przed − minuty po − udział wyjątków × dodatkowe minuty) / 60 − godziny nadzoru.",
        "Hours saved = cases × (minutes before − minutes after − exception rate × extra minutes) / 60 − oversight hours.",
        "Zeitgewinn = Vorgänge × (Minuten vorher − Minuten danach − Ausnahmequote × Zusatzminuten) / 60 − Aufsichtsstunden."),
      t("Opłaty miesięczne = koszty stałe + liczba spraw × opłata za sprawę. W arkuszu wpisz sumę jako opłaty miesięczne.",
        "Monthly fees = fixed costs + cases × usage cost per case. Enter the total as monthly fees in the workbook.",
        "Monatliche Kosten = Fixkosten + Vorgänge × Gebühr je Vorgang. In der Tabelle tragen Sie die Summe als Monatskosten ein."),
      t("Miesięczna oszczędność = godziny × koszt godziny × udział realnych oszczędności − opłaty. Jeśli pracy przybywa, liczymy pełen koszt dodatkowych godzin.",
        "Monthly cash savings = hours saved × hourly cost × cash share − monthly fees. Extra hours count at their full cost.",
        "Monatliche Einsparung = Zeitgewinn × Stundenkosten × realer Einsparanteil − monatliche Kosten. Zusätzliche Stunden zählen zum vollen Satz."),
      t("Bilans gotówkowy = 12 × miesięczna oszczędność − wdrożenie. ROI = bilans / (wdrożenie + 12 × opłaty) × 100%. W wariancie czasowym wyceniamy wszystkie odzyskane godziny.",
        "Year-one cash balance = 12 × monthly cash savings − setup. ROI = balance / (setup + 12 × monthly fees) × 100%. Time-based ROI counts all released hours.",
        "Geldbilanz im ersten Jahr = 12 × monatliche Einsparung − Einrichtung. ROI = Bilanz / (Einrichtung + 12 × monatliche Kosten) × 100 %. Beim Zeitwert zählen alle gewonnenen Stunden."),
      t("W wyniku po dwóch latach liczymy 24 miesiące oszczędności i opłat przy tych samych stawkach. Wdrożenie płacisz raz.",
        "The two-year figures cover 24 months of savings and fees at the same rates. Setup is charged once.",
        "Nach zwei Jahren zählen wir 24 Monate Einsparungen und Gebühren bei gleichen Sätzen. Die Einrichtung fällt nur einmal an."),
      t("Czas zwrotu = wdrożenie / miesięczna oszczędność. Gdy oszczędność jest zerowa lub ujemna, wdrożenie się nie zwraca. Pomijamy czas rozruchu i zmiany cen.",
        "Payback in months = setup / monthly cash savings. Zero or negative savings mean no payback. The model excludes ramp-up time and changes in prices.",
        "Amortisationszeit in Monaten = Einrichtung / monatliche Einsparung. Bei null oder negativen Einsparungen erfolgt keine Amortisation. Anlaufzeit und Preisänderungen bleiben unberücksichtigt."),
      t("Próg liczby spraw uwzględnia opłatę za każdą kolejną sprawę. Maksymalny budżet wdrożenia to 12 miesięcznych oszczędności po opłatach.",
        "The volume threshold includes the usage fee for each additional case. The setup ceiling is 12 months of cash savings after all running costs.",
        "Die Mengenschwelle berücksichtigt die Gebühr für jeden zusätzlichen Vorgang. Die Obergrenze für die Einrichtung entspricht der jährlichen Einsparung nach Betriebskosten."),
      t("Płatne godziny do zastąpienia = (wdrożenie / 12 + opłaty miesięczne) / koszt godziny. Porównaj je z nadgodzinami lub zleceniami, za które przestaniesz płacić.",
        "Paid hours to replace = (setup / 12 + monthly fees) / hourly cost. Compare that with overtime or contractor hours you can actually remove from the bill.",
        "Einzusparende bezahlte Stunden = (Einrichtung / 12 + monatliche Gebühren) / Stundenkosten. Vergleichen Sie den Wert mit den Überstunden oder Fremdleistungen, die tatsächlich entfallen."),
      t("Wariant ostrożny zakłada o 20% mniej spraw (minimum jedna) i o 10 punktów procentowych więcej wyjątków (maks. 100%). To próba wrażliwości wyniku na zmianę założeń.",
        "The cautious case models 20% fewer cases (at least one) and 10 percentage points more exceptions (up to 100%). It tests how sensitive the result is to your assumptions.",
        "Die vorsichtige Variante rechnet mit 20 % weniger Vorgängen (mindestens einer) und 10 Prozentpunkten mehr Ausnahmen (höchstens 100 %). So erkennen Sie, wie stark das Ergebnis von den Annahmen abhängt."),
    ],
  };
}
