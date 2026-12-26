import type { Locale } from "../i18n";
import type { PageInfo } from "../metadata";

export interface Topic extends PageInfo {
  lang: "pl" | "en";
  kind: "mail" | "invoice" | "sync" | "report" | "migration" | "roi" | "agentCost" | "mvpCost";
  topic: string;
  heading: string;
  lead: string;
  sections: [heading: string, subheading: string, copy: string][];
  question: string;
  cta: string;
}

export const topics: Topic[] = [
  {
    path: "/automatyzacja-obiegu-faktur",
    lang: "en",
    kind: "invoice",
    topic: "Accounts payable",
    title: "Invoice processing automation for finance teams",
    description: "Keep your accounting system. Route invoices for review, flag duplicates and check missing purchase orders before sending approved records to your ERP.",
    heading: "Invoice processing automation with human approval",
    lead: "Route supplier invoices to the right reviewer. Flag duplicates, missing purchase orders and currency mismatches before an approved record reaches your accounting system.",
    sections: [
      ["Where do invoices enter?", "Shared inbox and accounting exports", "We start with one input, such as a shared inbox or a supplier export. Each item retains a reference to its original document. If an amount on a scan is uncertain, a reviewer checks it before the workflow continues."],
      ["What gets checked?", "Duplicate numbers and purchase order mismatches", "We compare the invoice number within a supplier’s records and match the amount and currency against the purchase order. A EUR invoice against a PLN order needs a decision even if the numbers happen to match. We agree how to handle credit notes separately."],
      ["Who decides what to post?", "An exception queue and approval history", "The purchaser resolves missing order details. Finance sees the reason for the hold and the history of changes before approval. Posting to an ERP is a separate permission. Compare minutes per invoice and the share that needed a second review on the same batch."],
    ],
    question: "How many invoices need manual checks and which system receives them?",
    cta: "Map an invoice workflow",
  },
  {
    path: "/agent-ai-do-obslugi-maili",
    lang: "en",
    kind: "mail",
    topic: "Sales enquiries",
    title: "AI email automation for B2B sales enquiries",
    description: "Turn an email and PDF into a draft reply and suggested CRM fields. See how your sales team checks missing details and approves the message before sending.",
    heading: "AI email automation for your shared sales inbox",
    lead: "A buyer attaches a PDF but leaves the quantity blank. Your team gets a draft question and a proposed record update when the buyer replies.",
    sections: [
      ["What arrives by email?", "A quote request with a missing quantity", "A shared inbox can contain several versions of a request in two languages. We agree which fields your sales team needs for a quote. In request Z-041 the part code and delivery location are clear, but the quantity is missing. The first draft asks for that one detail in the buyer’s language."],
      ["What does the agent prepare?", "A draft and a CRM update after the customer replies", "When the buyer confirms 24 units, your team can trace the suggested quantity to the second email. A repeated message should leave the count unchanged. A new enquiry about the same part with a different reference needs a separate record."],
      ["What needs a person?", "Prices, commitments and approval to send", "Your sales rep checks pricing and delivery commitments before sending. We test drafts against anonymised English and Polish examples and count corrections and duplicate records. Writing approved changes to your CRM is a separate integration."],
    ],
    question: "How many enquiries arrive in each language?",
    cta: "Discuss your sales inbox",
  },
  {
    path: "/excel-to-web-app",
    lang: "en",
    kind: "migration",
    topic: "Spreadsheet migration",
    title: "Convert Excel to a web app for your team",
    description: "Compare a shared workbook with a custom web app. Plan the import, permissions and a parallel test before moving a live process out of Excel.",
    heading: "When to convert an Excel workflow to a web app",
    lead: "A shared spreadsheet works well until dispatch, technicians and finance need to change the same job. See how one row becomes a record with different permissions.",
    sections: [
      ["What breaks in the workbook?", "Overwrites, roles and missing history", "Follow a job through a busy day. If only one person refreshes a read-only report, a better import may be enough. If dispatch overwrites a technician’s update or everyone sees private rates, list the fields each person should be allowed to change."],
      ["How do you move the data?", "Trial import and checks against the original", "We import a copy and compare row counts, totals and missing IDs. We test formulas on known cases, including cancelled jobs and empty cells. A report of rejected rows lets your team resolve differences before any live switch."],
      ["How can the team switch safely?", "Parallel use, sign-off and rollback", "Run one complete cycle alongside the workbook and agree which copy is authoritative. Name the person who signs off, define when to switch back and keep an export you can reopen. Expand to other teams only after the first group can complete a job."],
    ],
    question: "How many people need different levels of access?",
    cta: "Discuss a spreadsheet migration",
  },
  {
    path: "/poradniki/mvp-development-cost-poland",
    lang: "en",
    kind: "mvpCost",
    topic: "MVP budget",
    title: "MVP development cost in Poland for EU startups",
    description: "Compare two scopes for a booking MVP in Poland. See how integrations, user roles and ongoing support affect a quote and what to send to a development team.",
    heading: "How much does MVP development cost in Poland?",
    lead: "At notByte, a booking MVP for one location with manual confirmation starts at an indicative PLN 36,000 excluding VAT. Compare it with a version that also takes payments and syncs calendars.",
    sections: [
      ["What belongs in the first release?", "One user journey and a manual back office", "Define the decision the first release must support. For example, will a customer choose a slot and request a booking? The first scope includes available times, a request form and a staff queue. A person confirms the visit."],
      ["What moves the estimate?", "Permissions, third-party tools and maintenance", "A second scope adds live calendar updates and payment confirmation. It also needs rules for simultaneous bookings, failed payments and cancellations. Ask for the extra work and recurring fees as separate lines."],
      ["Are the offers comparable?", "Scope, assumptions and post-launch costs", "Ask both suppliers for the same deliverables, acceptance tests, handover and support period. Enter estimates excluding VAT in one currency. The comparison covers twelve months from launch and excludes your internal staff costs. A fixed price needs an agreed scope."],
    ],
    question: "What has to be in the first release and what can wait?",
    cta: "Request a scoped estimate",
  },
  {
    path: "/kalkulator-roi-automatyzacji",
    lang: "en",
    kind: "roi",
    topic: "Business case",
    title: "Automation ROI calculator for business workflows",
    description: "Estimate hours saved and payback time. Include review work, exceptions and monthly fees, then compare two scenarios in one currency without signing up.",
    heading: "Automation ROI calculator for your workflow",
    lead: "Compare the value of time saved with changes in cash spending. Test how review time, exceptions and recurring fees affect your first year.",
    sections: [
      ["How many hours could you save?", "Monthly cases, checks and exceptions", "Start with a representative month. Measure active work on the same cases before and after the change. Add the expected share of cases needing extra checks and the time someone spends supervising the workflow."],
      ["How much will the workflow cost?", "Setup, software and cost per transaction", "Include implementation once. Put subscriptions under fixed fees and enter the average usage charge for one case separately. The calculator multiplies it by monthly volume. Use one currency for every input. Changing currency labels does not convert your figures."],
      ["What is the payback period?", "Capacity released and cash savings", "First-year costs include setup and twelve monthly fees. Subtract these costs from the value of time saved or the actual reduction in spending, then divide each balance by first-year costs. If the team takes on more work without cutting expenses, set the cash share to zero. Cash payback divides setup by monthly cash savings after fees."],
    ],
    question: "Which costs actually fall when hours are released?",
    cta: "Review my estimate",
  },
  {
    path: "/integracja-crm-z-erp",
    lang: "en",
    kind: "sync",
    topic: "CRM and ERP",
    title: "CRM and ERP integration for sales and operations",
    description: "Map customers, orders and payment status across your CRM and ERP. Compare one-way and two-way sync and learn what we need for a project estimate.",
    heading: "CRM and ERP integration for European teams",
    lead: "Sales needs the latest customer details. Finance needs the correct billing record. Pick a field to see which system can change it and what happens when two edits disagree.",
    sections: [
      ["Where does each record start?", "Customer IDs and sales ownership", "A stable customer ID connects the records even after a company changes its name. In our example the CRM owns contact details and the ERP owns billing details. We check for duplicate accounts before enabling updates."],
      ["Which updates should flow back?", "Conflicting edits and order status", "If both systems change a delivery address between syncs, the order owner sees both versions. A shipment already in transit keeps its original destination. Payment status comes back from the ERP and stays read-only for sales."],
      ["What changes integration cost?", "API access, sync frequency and recovery", "Share the software versions, records per day and acceptable delay. We check whether an existing connector supports the fields and retry rules first. Custom conflict handling, API access and ongoing monitoring are separate items in the estimate."],
    ],
    question: "Which system owns customers and order status?",
    cta: "Share your CRM and ERP names",
  },
  {
    path: "/poradniki/ile-kosztuje-agent-ai",
    lang: "pl",
    kind: "agentCost",
    topic: "Koszty AI",
    title: "Ile kosztuje agent AI dla firmy? Koszty pilotażu",
    description: "Pilotaż jednej skrzynki w notByte zaczyna się od 7 500 zł netto. Zobacz, jak liczba spraw, integracje i opieka wpływają na koszt pierwszego roku.",
    heading: "Ile kosztuje agent AI i jego utrzymanie?",
    lead: "Pilotaż jednej skrzynki zaczyna się orientacyjnie od 7 500 zł netto. Żeby porównać oferty, policz także koszt pracy po uruchomieniu i sprawdź, co zmienia integracja z CRM.",
    sections: [
      ["Co obejmuje pilotaż jednej skrzynki?", "Szkic odpowiedzi, kontrola człowieka i odbiór", "Wybieramy jeden rodzaj wiadomości, źródło wiedzy i zasady przekazywania spraw człowiekowi. Przed startem uzgadniamy próbkę i kryteria odbioru. Oprócz czasu przygotowania odpowiedzi mierzymy liczbę błędnych propozycji i poprawek."],
      ["Za co płacisz po wdrożeniu?", "Wykorzystanie modelu, narzędzia i utrzymanie", "Koszt użycia modelu zależy od długości korespondencji, liczby załączników i liczby prób. Poproś o rozdzielenie stałej opieki, opłat za narzędzia i kosztu jednej sprawy. Osobno oszacuj czas pracownika na zatwierdzanie."],
      ["Jak oszacować koszt roczny?", "Jedna skrzynka albo skrzynka połączona z CRM", "W pierwszym wariancie handlowiec dostaje szkic w skrzynce. W drugim dodajemy zapis do CRM, kontrolę duplikatów i obsługę przerw w połączeniu. Wprowadź własne stawki w kalkulatorze i porównaj oba warianty przy tej samej liczbie spraw."],
    ],
    question: "Ile szkiców i które dodatkowe połączenia ma obejmować kosztorys?",
    cta: "Poproś o kosztorys pilotażu",
  },
  {
    path: "/automatyzacja-obiegu-faktur",
    lang: "pl",
    kind: "invoice",
    topic: "Faktury kosztowe",
    title: "Automatyzacja obiegu faktur kosztowych",
    description: "Połącz skrzynkę, akceptację i księgowość. Zobacz, gdzie zatrzymać duplikat albo dokument bez numeru zamówienia i jak ustalić zakres integracji.",
    heading: "Automatyzacja obiegu faktur od odbioru do akceptacji",
    lead: "Faktury z poczty i eksportów trafiają do jednego rejestru. Księgowość widzi, które dokumenty wymagają wyjaśnienia i kto może je zatwierdzić.",
    sections: [
      ["Skąd wpływają dokumenty?", "Skrzynka, skan i eksport z programu", "Zaczynamy od jednej ścieżki, na przykład skrzynki na faktury kosztowe. Dla każdej pozycji zachowujemy źródło dokumentu, numer dostawcy i powiązanie z zamówieniem. Jeśli dane pochodzą ze skanu, niepewny odczyt wymaga sprawdzenia z oryginałem."],
      ["Co można sprawdzić przed akceptacją?", "Duplikat, kwota i brak numeru zamówienia", "Ten sam numer u dwóch dostawców może być prawidłowy. Dlatego porównujemy również dostawcę, okres i rodzaj dokumentu. Następnie zestawiamy walutę i kwotę z zamówieniem oraz tolerancją ustaloną przez finanse."],
      ["Kiedy oddać sprawę księgowości?", "Lista rozbieżności i historia decyzji", "Dokument z rozbieżnością zatrzymuje się z opisem przyczyny. Właściciel zamówienia uzupełnia dane, a księgowość zatwierdza wynik. Sam odczyt faktury nie powoduje jej zaksięgowania. Podczas próby porównujemy czas obsługi oraz liczbę spraw wymagających powrotu do dostawcy."],
    ],
    question: "Ile faktur, skąd przychodzą i kto je akceptuje?",
    cta: "Wyceń obieg faktur",
  },
  {
    path: "/agent-ai-do-obslugi-maili",
    lang: "pl",
    kind: "mail",
    topic: "Zapytania ofertowe",
    title: "Agent AI do obsługi maili i zapytań ofertowych",
    description: "Zobacz, jak agent porządkuje zapytanie z PDF, sprawdza braki i przygotowuje szkic odpowiedzi. Wybierz, kiedy sprawę ma przejąć handlowiec.",
    heading: "Agent AI do obsługi maili z zapytaniami ofertowymi",
    lead: "Kupiec przesyła PDF bez liczby sztuk. Agent prosi o uzupełnienie w szkicu, a po odpowiedzi proponuje zmianę w jednej sprawie. Ty decydujesz o wysyłce.",
    sections: [
      ["Co trafia na wspólną skrzynkę?", "Przykładowe zapytanie z załącznikiem PDF", "W jednym wątku potrafią spotkać się formularz, wiadomość od kupca i kilka wersji załącznika. Zaczynamy od ustalenia, które pola są potrzebne do wyceny. W przykładzie Z-041 znamy kod K-27 i miejsce dostawy, ale pole ilości w PDF jest puste. Brak danych nie oznacza zamówienia zera sztuk."],
      ["Co przygotowuje agent?", "Szkic i zmiana pola po odpowiedzi klienta", "Pierwszy szkic zawiera jedno pytanie o liczbę sztuk. Po odpowiedzi kupca agent wskazuje wiadomość, z której odczytał 24 sztuki. Zespół widzi poprzednią i proponowaną wartość. Identyfikator sprawy pozwala odróżnić odpowiedź od nowego zapytania o ten sam produkt."],
      ["Co zatwierdza handlowiec?", "Cena, nietypowe warunki i wysyłka", "W pilotażu ustalamy, jakie informacje można pobrać i kiedy potrzebna jest weryfikacja. Sprawdzamy również, czy ponowne odebranie tego samego maila utworzy duplikat. Mierzymy czas do gotowego szkicu i liczbę korekt. Zapis danych do CRM wyceniamy osobno."],
    ],
    question: "Ile zapytań z załącznikami obsługujecie w tygodniu?",
    cta: "Omów obsługę skrzynki",
  },
  {
    path: "/automatyzacja-raportow-excel",
    lang: "pl",
    kind: "report",
    topic: "Raporty sprzedaży",
    title: "Automatyzacja raportów Excel dla działu sprzedaży",
    description: "Zastąp ręczne scalanie plików powtarzalnym raportem sprzedaży. Zobacz, jak wykryć brak danych, sprawdzić sumy i zdecydować, czy pozostać przy Excelu.",
    heading: "Automatyzacja raportów sprzedaży w Excelu",
    lead: "Połącz eksport zamówień ze zwrotami. Zanim raport trafi do zespołu, sprawdź, czy każdy zwrot ma odpowiednik w sprzedaży.",
    sections: [
      ["Z jakich źródeł powstaje raport?", "Eksport z CRM i plik z zamówieniami", "W przykładzie pierwszy plik zawiera identyfikatory zamówień i kwoty sprzedaży. Drugi to eksport zwrotów z CRM. Uzgadniamy format dat, walutę oraz sposób przypisania zwrotu do okresu. Łączenie po numerze wiersza zawiedzie po zmianie kolejności danych."],
      ["Co zrobić, jeśli brakuje pliku?", "Kontrola sum i wstrzymanie wysyłki", "Jeśli nie ma eksportu lub zwrot wskazuje nieznane zamówienie, raport czeka. Osoba odpowiedzialna widzi nazwę pliku i błędny identyfikator. Po korekcie sprawdzamy sumę zamówień i zwrotów z plikami źródłowymi i dopiero wtedy wznawiamy wysyłkę."],
      ["Kiedy Excel wystarcza?", "Odświeżanie danych a aplikacja z rolami", "Jeżeli jeden zespół tylko odświeża raport w stałym układzie, często wystarczy zapytanie w Excelu. Kiedy kilka działów koryguje rekordy równolegle, przydają się osobne role, historia zmian i zatwierdzanie w aplikacji."],
    ],
    question: "Ile plików trzeba połączyć i jak często?",
    cta: "Wyceń raport cykliczny",
  },
  {
    path: "/kalkulator-roi-automatyzacji",
    lang: "pl",
    kind: "roi",
    topic: "Opłacalność",
    title: "Kalkulator ROI automatyzacji i czasu zwrotu",
    description: "Wpisz czas zadania, liczbę powtórzeń i koszty wdrożenia. Sprawdź odzyskane godziny, wpływ wyjątków oraz próg opłacalności automatyzacji.",
    heading: "Kalkulator ROI automatyzacji procesów",
    lead: "Sprawdź, ile czasu zostanie po uwzględnieniu kontroli i wyjątków. Porównaj wartość odzyskanych godzin ze zmianą rzeczywistych wydatków.",
    sections: [
      ["Ile czasu zajmuje proces?", "Liczba spraw, czas kontroli i wyjątki", "Wybierz pełny miesiąc. Dla spraw typowych zmierz czas od otwarcia do zakończenia. Wpisz czas zwykłej kontroli, a osobno odsetek wyjątków i dodatkowe minuty na poprawki. Kalkulator sam je doliczy. Uwzględnij również stały nadzór."],
      ["Ile kosztuje utrzymanie?", "Wdrożenie, opłaty stałe i koszt jednej operacji", "Wpisz jednorazową cenę wdrożenia i stałe koszty miesięczne. Osobno wpisz średnią opłatę za jedną sprawę, np. koszt odczytu faktury. Kalkulator pomnoży ją przez liczbę spraw. Porównuj kwoty w jednej walucie."],
      ["Kiedy nakład się zwróci?", "Scenariusz ostrożny i próg rentowności", "Koszt pierwszego roku to wdrożenie i dwanaście opłat miesięcznych. Odejmij go od wartości czasu albo od faktycznego spadku wydatków. Każdy z tych bilansów dzielimy przez koszt pierwszego roku. Jeśli zespół tylko zyska czas, ustaw udział gotówki na zero. Okres zwrotu to koszt wdrożenia podzielony przez miesięczną oszczędność po opłatach."],
    ],
    question: "Jaki udział oszczędzonego czasu obniża wydatki?",
    cta: "Omów założenia wyniku",
  },
  {
    path: "/integracja-crm-z-erp",
    lang: "pl",
    kind: "sync",
    topic: "CRM i ERP",
    title: "Integracja CRM z ERP. Zakres i koszty wdrożenia",
    description: "Sprawdź, który system ma aktualizować klienta, zamówienie i status płatności. Porównaj synchronizację w jedną i dwie strony przed wyceną integracji.",
    heading: "Integracja CRM z ERP bez podwójnego wpisywania danych",
    lead: "Sprzedaż zmienia adres w CRM, magazyn przygotowuje wysyłkę w ERP. Ustalamy, kiedy można przenieść zmianę, a kiedy trzeba zatrzymać zamówienie.",
    sections: [
      ["Który system prowadzi kartę klienta?", "Identyfikator, adres i odpowiedzialność za zmianę", "Łączymy rekordy po stałym identyfikatorze, nawet gdy firma zmieni nazwę. W przykładowej konfiguracji CRM prowadzi dane kontaktowe, a ERP przechowuje nazwę rozliczeniową. Wybierz pole w przykładzie, żeby sprawdzić, skąd ma pochodzić jego wartość."],
      ["Jak działa synchronizacja?", "Jeden kierunek, dwa kierunki i konflikty", "Jeśli oba zespoły edytują adres po ostatniej synchronizacji, obie wersje zostają do porównania. Po wysyłce zmiana na karcie klienta nie powinna przepisać adresu na zamkniętym zamówieniu. Przy ponowieniu sprawdzamy identyfikator, żeby uniknąć drugiego zamówienia."],
      ["Co podać do wyceny?", "Wersje narzędzi, dostęp do API i skala zmian", "Podaj wersje systemów, liczbę zmian dziennie i dopuszczalne opóźnienie. Najpierw sprawdzimy gotowy łącznik. Gdy potrzebne są własne reguły lub obsługa wyjątków, oddzielimy koszt ich przygotowania od utrzymania i opłat za dostęp do API."],
    ],
    question: "Gdzie tworzony jest klient i gdzie zmienia się status zamówienia?",
    cta: "Podaj nazwę CRM i ERP",
  },
];

export function getTopics(lang: Locale, articles = false) {
  return topics.filter(item => item.lang === lang && item.path.startsWith("/poradniki/") === articles);
}
