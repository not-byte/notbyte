import { textFor, type Locale } from "../i18n";
import type { ArticlePath } from "./guideDirectory";

type Source = { label: string; url: string };
type Evidence = { metric: string; finding: string; action: string; sources: Source[] };

const supportStudy = { label: "Brynjolfsson, Li & Raymond · QJE, 2025", url: "https://doi.org/10.1093/qje/qjae044" };
export function supportEvidence(lang: Locale): Evidence {
  const t = textFor.bind(null, lang);
  return {
    metric: "+15%",
    finding: t(
      "W badaniu 5 172 pracowników obsługi klienta osoby ze wsparciem AI rozwiązywały średnio o 15% więcej spraw na godzinę. Wyniki różniły się zależnie od doświadczenia.",
      "In a study of 5,172 customer support agents, staff with AI assistance resolved 15% more issues per hour on average. The effect varied with experience.",
      "In einer Studie mit 5.172 Beschäftigten im Kundenservice löste das Team mit KI-Unterstützung im Schnitt 15 % mehr Fälle pro Stunde. Die Wirkung hing von der Erfahrung ab."
    ),
    action: t(
      "Badanie dotyczyło rozmów na czacie. Dla maili policz osobno czas czytania, sprawdzania załączników i poprawiania szkicu.",
      "The study covered support chats. For email, time the reading, attachment checks and draft edits in your own inbox.",
      "Die Studie erfasste Supportchats. Messen Sie bei E-Mails die Zeit für Lesen, Prüfung der Anhänge und Korrekturen."
    ),
    sources: [supportStudy],
  };
}

export function evidenceFor(path: string, lang: Locale): Evidence | undefined {
  const t = textFor.bind(null, lang);
  if (path === "/agent-ai-do-obslugi-maili") return supportEvidence(lang);
  const articles: Record<ArticlePath, Evidence> = {
    "/poradniki/ile-kosztuje-strona-internetowa": {
      metric: "+8%",
      finding: t(
        "W teście A/B Vodafone wariant strony z krótszym o 31% czasem wyświetlania głównego elementu (LCP) przyniósł o 8% więcej sprzedaży.",
        "In Vodafone’s A/B test, the page with a 31% improvement in Largest Contentful Paint (LCP) generated 8% more sales.",
        "Im A/B-Test von Vodafone erzielte die Seite mit einem um 31 % verbesserten Largest Contentful Paint (LCP) 8 % mehr Verkäufe."
      ),
      action: t(
        "To wynik jednej strony. Własną ofertę porównaj na telefonie przed zmianą i po niej. Policz zapytania o wycenę na 100 wizyt z tego samego źródła.",
        "That was one landing page. For your site, compare quote requests per 100 mobile visits from the same source before and after the change.",
        "Das Ergebnis gilt für diese Seite. Vergleichen Sie bei sich die Anfragen je 100 Smartphone-Besuche aus derselben Quelle vor und nach der Änderung."
      ),
      sources: [{ label: "Vodafone · web.dev", url: "https://web.dev/case-studies/vodafone" }],
    },
    "/poradniki/automatyzacja-w-malej-firmie": {
      metric: t("15 h / tydz.", "15 h / week", "15 Std. / Woche"),
      finding: t(
        "Według opisu wdrożenia Techflow.ai niemiecki sprzedawca na Amazonie odzyskał 15 godzin tygodniowo po połączeniu obsługi zamówień, zapasów i wysyłki.",
        "Techflow.ai reports that a German Amazon seller freed up 15 hours a week by connecting order processing, stock checks and shipping.",
        "Laut Techflow.ai sparte ein deutscher Amazon-Händler durch die Verbindung von Auftragsbearbeitung, Bestandsprüfung und Versand 15 Stunden pro Woche."
      ),
      action: t(
        "Dostawca opisuje kilka czynności u jednego sprzedawcy. U siebie zacznij od jednego przekazania danych i zmierz też poprawki po stronie odbiorcy.",
        "The supplier’s case covers several tasks at one business. Start with one handover and count corrections by the person receiving the data too.",
        "Der Anbieter beschreibt mehrere Aufgaben eines Betriebs. Messen Sie zuerst eine Übergabe und zählen Sie Korrekturen auf der Empfängerseite mit."
      ),
      sources: [{ label: "Techflow.ai · Make", url: "https://www.make.com/success-stories/techflow-ai-saves-time-cuts-errors" }],
    },
    "/poradniki/proof-of-concept-a-mvp": {
      metric: t("4–8 osób", "4–8 people", "4–8 Personen"),
      finding: t(
        "Brytyjski poradnik projektowania usług zaleca zwykle od 4 do 8 uczestników na rundę testów użyteczności. W projekcie Health Match 360 zespół thoughtbot sprawdził założenia produktu na klikalnym prototypie z przyszłymi klientami.",
        "The UK Service Manual suggests four to eight participants per round of usability testing. For Health Match 360, thoughtbot tested product assumptions with potential customers using a clickable prototype.",
        "Das britische Service Manual empfiehlt meist vier bis acht Personen pro Usability-Testrunde. Bei Health Match 360 prüfte thoughtbot die Produktidee mit einem klickbaren Prototyp und potenziellen Kunden."
      ),
      action: t(
        "Taka próba pomaga zauważyć problemy z obsługą. Gotowość do zapłaty sprawdzisz dopiero, gdy zaoferujesz prawdziwą usługę w konkretnej cenie.",
        "A small test can reveal confusing steps. To test willingness to pay, offer a real service at a stated price.",
        "So entdecken Sie Hürden bei der Bedienung. Die Zahlungsbereitschaft prüfen Sie mit einer echten Leistung zu einem konkreten Preis."
      ),
      sources: [
        { label: "GOV.UK · Service Manual", url: "https://www.gov.uk/service-manual/user-research/plan-user-research-for-your-service" },
        { label: "Health Match 360 · thoughtbot", url: "https://thoughtbot.com/case-studies/healthmatch360" },
      ],
    },
    "/poradniki/zwrot-z-automatyzacji": {
      metric: t("32,7% / 11,8%", "32.7% / 11.8%", "32,7 % / 11,8 %"),
      finding: t(
        "W badaniu OECD 32,7% małych i średnich firm korzystających z generatywnej AI zgłosiło mniejsze obciążenie pracą. U 11,8% obciążenie wzrosło.",
        "In an OECD survey, 32.7% of small and medium-sized businesses using generative AI reported a lower workload. For 11.8%, the workload increased.",
        "In einer OECD-Befragung berichteten 32,7 % der kleinen und mittleren Unternehmen mit generativer KI von weniger Arbeit. Bei 11,8 % nahm der Aufwand zu."
      ),
      action: t(
        "Firmy oceniały obciążenie pracą. Żeby policzyć zwrot gotówkowy, sprawdź osobno zmiany wydatków na nadgodziny i zewnętrzną obsługę.",
        "These were reported changes in workload. For cash ROI, check what happened to overtime and contractor invoices separately.",
        "Die Betriebe bewerteten den Arbeitsaufwand. Für den finanziellen ROI prüfen Sie zusätzlich Kosten für Überstunden und externe Leistungen."
      ),
      sources: [{ label: "OECD · 2025 · Fig. 3.5", url: "https://doi.org/10.1787/2d08b99d-en" }],
    },
    "/poradniki/ocena-agenta-ai": {
      metric: "76% → 90%",
      finding: t(
        "Zespół GOV.UK Chat podał, że trafność odpowiedzi we własnych testach wzrosła z 76% do 90%. W osobnej ankiecie 73% użytkowników uznało narzędzie za przydatne.",
        "The GOV.UK Chat team reported an increase in answer accuracy from 76% to 90% in its own tests. In a separate survey, 73% of app users found the tool useful.",
        "Das Team von GOV.UK Chat meldete einen Anstieg der Antwortgenauigkeit von 76 % auf 90 % in eigenen Tests. In einer gesonderten Befragung fanden 73 % der App-Nutzer das Werkzeug hilfreich."
      ),
      action: t(
        "Oddziel trafność od przydatności. Sprawdź, ile odpowiedzi da się wykorzystać od razu i ile błędnych decyzji wymaga interwencji.",
        "Track accuracy and usefulness separately. Count drafts people can use as written and wrong decisions that need intervention.",
        "Bewerten Sie Genauigkeit und Nutzen getrennt. Zählen Sie direkt brauchbare Entwürfe und Fehler, bei denen jemand eingreifen muss."
      ),
      sources: [{ label: "GOV.UK Chat · 2026", url: "https://insidegovuk.blog.gov.uk/2026/03/16/5-things-we-learned-testing-gov-uk-chat-an-ai-assistant-for-government/" }],
    },
    "/poradniki/synchronizacja-erp-crm": {
      metric: t("15 h / mies.", "15 h / month", "15 Std. / Monat"),
      finding: t(
        "Zespół finansowy Headspace oszacował, że po połączeniu Salesforce z NetSuite odzyskał 15 godzin miesięcznie. Wcześniej te same dane wprowadzano do obu systemów.",
        "Headspace’s finance team estimated that connecting Salesforce and NetSuite saved 15 hours a month by removing duplicate data entry.",
        "Das Finanzteam von Headspace schätzte die Zeitersparnis nach der Anbindung von Salesforce an NetSuite auf 15 Stunden im Monat. Die doppelte Dateneingabe entfiel."
      ),
      action: t(
        "W tym przykładzie dostawcy chodziło o konkretną parę systemów. Sprawdź, ile czasu u Ciebie zajmuje drugie wpisanie danych i ile później kosztuje poprawienie konfliktów.",
        "That estimate comes from one customer of the connector vendor. Measure re-entry and the time it takes to clear conflicts in your own systems.",
        "Die Angabe stammt von einem Kunden des Anbieters. Messen Sie die erneute Eingabe und den Aufwand für die Klärung widersprüchlicher Angaben."
      ),
      sources: [{ label: "Headspace · Celigo", url: "https://www.celigo.com/customer-stories/headspace-streamlines-sales-and-billing-with-salesforce-netsuite-integration-app/" }],
    },
    "/poradniki/api-czy-robot": {
      metric: "40 → <5 min",
      finding: t(
        "NHS Shared Business Services opisuje robota Ada, który przenosił dane ze skierowań do kolejnego systemu. Średni czas obsługi skierowania spadł z 40 do mniej niż 5 minut.",
        "NHS Shared Business Services reports that its Ada robot moved referral details into a second system. Average processing time fell from 40 minutes to under five per referral.",
        "NHS Shared Business Services berichtet, dass der Roboter Ada Daten aus Überweisungen ins Folgesystem überträgt. Die Bearbeitung dauerte danach im Schnitt weniger als fünf statt 40 Minuten."
      ),
      action: t(
        "To wynik jednego procesu administracyjnego. Porównując interfejs API i robota, dolicz utrzymanie po zmianach portalu i czas potrzebny na ponowienie przerwanych operacji.",
        "This was one administrative process. When comparing an API with a robot, include upkeep after portal changes and time spent recovering stalled jobs.",
        "Das Ergebnis betrifft einen Verwaltungsablauf. Vergleichen Sie auch den Pflegeaufwand bei Portaländerungen und den Neustart abgebrochener Vorgänge."
      ),
      sources: [{ label: "Ada · NHS SBS", url: "https://www.sbs.nhs.uk/case-study/ada-automates-bedfordshire-and-luton-referrals/" }],
    },
    "/poradniki/kontrola-kodu-ai": {
      metric: "+19%",
      finding: t(
        "W eksperymencie METR z początku 2025 r. 16 doświadczonych programistów potrzebowało średnio o 19% więcej czasu na zadania z narzędziami AI. Pracowali nad dobrze znanymi sobie projektami.",
        "In an early 2025 METR experiment, 16 experienced developers took 19% longer on average when using AI tools on projects they knew well.",
        "In einem METR-Experiment von Anfang 2025 brauchten 16 erfahrene Entwickler mit KI-Werkzeugen im Schnitt 19 % mehr Zeit für Aufgaben in vertrauten Projekten."
      ),
      action: t(
        "Badanie mierzyło czas, a narzędzia od tamtej pory się zmieniły. W aktualizacji z 2026 r. autorzy wskazali ograniczenia kolejnego pomiaru. Zapytaj o rzeczywisty czas poprawek w Twoim projekcie.",
        "This measured time with a specific generation of tools. The authors explain limitations of the follow-up in their 2026 update. Ask about actual rework on your project.",
        "Untersucht wurde die Zeit mit damaligen Werkzeugen. Im Update 2026 nennen die Autoren Grenzen der Folgemessung. Fragen Sie nach dem tatsächlichen Aufwand für Korrekturen in Ihrem Projekt."
      ),
      sources: [
        { label: "METR · 2025", url: "https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/" },
        { label: "METR · 2026", url: "https://metr.org/blog/2026-02-24-uplift-update/" },
      ],
    },
    "/poradniki/harness-testowy": {
      metric: "45 → 18 min",
      finding: t(
        "Shopify skróciło czas automatycznej weryfikacji zmian w głównej aplikacji. Wcześniej 95% prób kończyło się w ciągu 45 minut. Po zmianie wystarczało 18 minut.",
        "Shopify reduced the time its automated checks took on its core application. The time within which 95% of runs finished fell from 45 minutes to 18.",
        "Shopify verkürzte die automatischen Prüfungen der Hauptanwendung. Die Zeit, in der 95 % der Durchläufe abgeschlossen waren, sank von 45 auf 18 Minuten."
      ),
      action: t(
        "To czas działania testów w dużej aplikacji. Sprawdź osobno, ile pracownik czeka na wynik i ile czasu poświęca na powtarzanie ręcznej próby.",
        "This measured test runtime in a large application. Track time spent waiting for results separately from time spent repeating manual checks.",
        "Gemessen wurde die Testlaufzeit einer großen Anwendung. Trennen Sie Wartezeit von der aktiven Arbeit bei wiederholten manuellen Prüfungen."
      ),
      sources: [{ label: "Shopify Engineering", url: "https://shopify.engineering/faster-shopify-ci" }],
    },
    "/poradniki/koszt-obslugi-faktury": {
      metric: t("2,5 min", "2.5 min", "2,5 Min."),
      finding: t(
        "Arvato opisuje ponad 17 950 faktur obsłużonych w ciągu pięciu miesięcy dla hrabstwa Hertfordshire. Średni czas obsługi wynosił 2,5 minuty na dokument.",
        "Arvato reports that its system handled over 17,950 invoices for Hertfordshire County Council in five months. Average handling time was 2.5 minutes per document.",
        "Arvato berichtet von über 17.950 Rechnungen für den Hertfordshire County Council in fünf Monaten. Die durchschnittliche Bearbeitungszeit lag bei 2,5 Minuten pro Beleg."
      ),
      action: t(
        "W podanym wyżej przykładzie 2,5 minuty to założenie o kontroli człowieka. Zmierz ją osobno, bo dostawca raportuje czas obsługi w innym procesie.",
        "Our example assumes 2.5 minutes of human review. Measure that step separately. The supplier reported processing time for a different workflow.",
        "Unser Beispiel setzt 2,5 Minuten für die menschliche Prüfung an. Messen Sie diesen Schritt separat. Der Anbieter erfasste die Bearbeitungszeit eines anderen Ablaufs."
      ),
      sources: [{ label: "Hertfordshire County Council · Arvato", url: "https://www.arvatoconnect.co.uk/client-case-studies/hertfordshire-county-council/" }],
    },
    "/poradniki/ile-kosztuje-agent-ai": {
      metric: "7 500 zł",
      finding: "W publicznym cenniku mIT group automatyzacja z AI zaczyna się od 7 500 zł netto, a utrzymanie od 500 zł miesięcznie. To ceny jednego dostawcy. Zakres ich pakietu może różnić się od pilotażu w notByte.",
      action: "Zapytaj, ile kosztują obsługa wyjątku, odczyt PDF i dodatkowa skrzynka. Jeśli utrzymanie kosztuje 500 zł miesięcznie, sam rok opieki zwiększa wydatek o 6 000 zł.",
      sources: [{ label: "mIT group · Cennik", url: "https://mitgroup.pl/oferta/automatyzacja-procesow-biznesowych/" }],
    },
    "/poradniki/mvp-development-cost-poland": {
      metric: "PLN 36k–72k",
      finding: "Polish supplier ZenitUp lists an illustrative MVP at PLN 36,000–72,000 excluding VAT. This is one supplier’s scope and hourly rate. The low end of the range cannot tell you whether calendar sync or payment handling is included.",
      action: "Ask for an estimate with manual confirmations first, then price the calendar and payments separately. Compare the extra cost with the staff time each feature would actually free up.",
      sources: [{ label: "ZenitUp · MVP pricing (PL)", url: "https://zenitup.pl/aplikacje-cennik/" }],
    },
  };
  if (Object.hasOwn(articles, path)) return articles[path as ArticlePath];
}
