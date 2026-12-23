import { textFor, type Locale } from "../i18n";

export function orderMap(lang: Locale) {
  const t = textFor.bind(null, lang);
  const shop = t("Sklep", "Shop", "Shop");
  const warehouse = t("Magazyn", "Warehouse", "Lager");
  const courier = t("Kurier", "Courier", "Kurier");
  const rows: [string, string, string][] = [
    [t("Numer zamówienia", "Order ID", "Bestellnummer") + " · #318", shop + " → " + warehouse,
      t("Przed ponowieniem sprawdź, czy wpis już istnieje.", "Check for the existing order before retrying.", "Vor dem erneuten Versuch die Bestellung prüfen.")],
    [t("Adres dostawy", "Shipping address", "Lieferadresse"), shop + " → " + warehouse + " → " + courier,
      t("Po nadaniu przekaż zmianę obsłudze.", "After dispatch, ask support to reroute it.", "Nach Versand an den Service weiterleiten.")],
    [t("Status przesyłki", "Tracking status", "Sendungsstatus"), courier + " → " + shop,
      t("Przy braku odpowiedzi zachowaj ostatni potwierdzony stan.", "Keep the last confirmed state during an outage.", "Bei Ausfall den letzten bestätigten Stand behalten.")],
  ];
  return {
    caption: t("Pola zamówienia #318", "Fields for order #318", "Felder der Bestellung #318"),
    columns: [
      t("Pole", "Field", "Feld"),
      t("Źródło → cel", "Source → target", "Quelle → Ziel"),
      t("Wyjątek", "Exception", "Ausnahme"),
    ],
    rows,
    questions: t("O co zapytać dostawcę API?", "What should we ask the API provider?", "Fragen an den API-Anbieter"),
    checklist: [
      t("Czy możemy sprawdzić odczyt i zapis na danych testowych?", "Can we test read and write access in a sandbox?", "Können wir Lese- und Schreibzugriff mit Testdaten prüfen?"),
      t("Jak rozpoznać ponowienie tego samego zamówienia?", "How does the API recognise retries for the same order?", "Wie erkennt die API einen erneuten Aufruf für dieselbe Bestellung?"),
      t("Jakie są limity, koszty dostępu i zasady zgłaszania awarii?", "What are the rate limits, fees and outage reporting procedures?", "Welche Limits, Gebühren und Meldewege bei Ausfällen gibt es?"),
    ],
  };
}
