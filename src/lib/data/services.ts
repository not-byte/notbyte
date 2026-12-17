import type { Locale } from "@/lib/i18n";
import type { PageInfo } from "@/lib/metadata";
import de from "./services.de";
import en from "./services.en";

export interface Service extends PageInfo {
  name: string;
  summary: string;
  heading: string;
  lead: string;
  problem: string;
  solution: string;
  uses: [string, string][];
  scope: string;
  options: string;
  technology: string;
  estimate: string;
  launch: string;
  proof: { href: string; label: string; detail: string };
  questions: [string, string][];
  related: string;
}

export const services = [
  {
    path: "/tworzenie-aplikacji" as const,
    name: "Aplikacje dedykowane",
    summary: "Gdy zespołowi przestaje wystarczać arkusz, budujemy aplikację do obsługi zleceń, rezerwacji lub pracy w terenie.",
    title: "Tworzenie aplikacji dedykowanych dla firm",
    description: "Tworzymy aplikacje webowe, systemy wewnętrzne i prototypy oprogramowania na zamówienie. Od analizy wymagań po wdrożenie.",
    heading: "Aplikacje dedykowane i oprogramowanie na zamówienie",
    lead: "W jednym miejscu widzisz, kto przyjął zlecenie, co jest już gotowe i na czyją decyzję czeka zespół.",
    problem: "Handlowiec obiecuje klientowi piątkowy odbiór. Produkcja przesuwa termin w swoim arkuszu. Kto i kiedy powiadomi klienta?",
    solution: "Projektujemy wspólny widok sprawy dla obu zespołów. Ustalamy, kto może zmienić termin, komu pokazać powiadomienie i jak odtworzyć historię ustaleń.",
    uses: [
      ["Serwis", "Technik dołącza zdjęcia i protokół do zlecenia. Biuro widzi, które naprawy czekają na części."],
      ["Wynajem", "Pracownik sprawdza dostępność sprzętu i rezerwuje konkretny egzemplarz na wybrany termin."],
      ["Sport", "Obsługa kilku boisk zapisuje wyniki spotkań we wspólnej historii turnieju."],
    ],
    scope: "Ustalamy role użytkowników, projektujemy ekrany i bazę danych. Budujemy uzgodnione funkcje, testujemy je i uruchamiamy aplikację w przeglądarce.",
    options: "Import historii z arkuszy, integracja z ERP, praca bez sieci lub opieka po wdrożeniu.",
    technology: "W aplikacji turniejowej użyliśmy Nuxt do budowy interfejsu i Go do obsługi danych. Przy rozbudowie istniejącego systemu zaczynamy od jego technologii.",
    estimate: "Pokaż nam jedno zlecenie i opisz, kto z nim pracuje. Osobno wycenimy pierwszą wersję, migrację danych i połączenia z innymi programami.",
    launch: "Najpierw pokażemy działający fragment zespołowi. Po sprawdzeniu uprawnień i wyjątków wspólnie zdecydujemy, komu udostępnić aplikację.",
    proof: { href: "/projects/tournament", label: "Zobacz aplikację Tournament", detail: "Na turnieju Knury Knurów organizatorzy potrzebowali wspólnego zapisu wyników z dwóch boisk. Wypróbuj dodanie meczu do historii." },
    questions: [
      ["Czy musimy wymienić obecny system?", "Czasem wystarczy dodatkowy panel korzystający z danych przez API. Zaczynamy od sprawdzenia, co da się zrobić w obecnym narzędziu."],
      ["Czy dostaniemy kod źródłowy?", "Zakres przekazania kodu, dostęp do repozytorium i dokumentację ustalamy przed rozpoczęciem prac. Możemy też przygotować instrukcję uruchomienia dla Twojego zespołu."],
    ],
    related: "/mvp-prototypy",
  },
  {
    path: "/automatyzacja-procesow" as const,
    name: "Automatyzacja procesów",
    summary: "Łączymy skrzynkę, CRM i księgowość. System przepisuje dane i sprawdza dokumenty, a zespół zajmuje się wyjątkami.",
    title: "Automatyzacja procesów biznesowych dla firm",
    description: "Automatyzujemy powtarzalne procesy, przepływ dokumentów i wymianę danych między systemami. Sprawdź, co można usprawnić w Twojej firmie.",
    heading: "Automatyzacja procesów biznesowych dopasowana do Twojej firmy",
    lead: "Zamiast co rano kopiować dane do raportu, otwierasz gotowe zestawienie albo widzisz, których danych brakuje.",
    problem: "W poniedziałek rano ktoś pobiera wyniki sprzedaży z kilku sklepów. Jeden plik nie dotarł. W arkuszu brak danych łatwo pomylić z zerową sprzedażą.",
    solution: "Ustalamy, które źródła są wymagane. System pobiera dane, rozlicza zwroty i sprawdza kompletność raportu. Gdy brakuje pliku, prosi o niego właściwą osobę przed wysyłką.",
    uses: [
      ["Sprzedaż", "Integracja CRM z formularzem pozwala przypisać zapytanie do opiekuna i wychwycić duplikat."],
      ["Księgowość", "System porównuje pozycje faktury z kwotą do zapłaty i przekazuje rozbieżności do weryfikacji."],
      ["Raportowanie", "Automatyczne generowanie raportów obejmuje pobranie danych, sprawdzenie braków i wysyłkę do ustalonej grupy."],
    ],
    scope: "Opisujemy reguły i wyjątki, łączymy uzgodnione narzędzia i konfigurujemy monitorowanie procesu. Ustalamy, kto dostaje zgłoszenie błędu i jak wznowić pracę.",
    options: "Odczyt skanów, klasyfikacja wiadomości za pomocą AI, dodatkowe działy i stały nadzór nad działaniem procesu.",
    technology: "Do automatycznej wymiany danych między systemami wykorzystujemy dostępne API, powiadomienia o zdarzeniach lub eksporty CSV. Stałe reguły sprawdzamy w testach.",
    estimate: "Policz, ile razy w tygodniu zespół wykonuje zadanie i ile czasu zajmują poprawki. Porównamy ten nakład z kosztem połączenia narzędzi, obsługi błędów i utrzymania.",
    launch: "Na próbce danych porównujemy pracę ręczną z wynikiem automatyzacji. Po próbie z brakującym lub błędnym dokumentem uruchamiamy proces dla wybranego zespołu.",
    proof: { href: "/#sales-reporting", label: "Wypróbuj raport sprzedaży", detail: "Odłącz jeden sklep w interaktywnym przykładzie. Zobacz, kto dostanie informację o brakujących danych i co stanie się z raportem." },
    questions: [
      ["Czy potrzebujemy AI?", "Przy stałych polach i jasnych zasadach wystarczą zwykłe reguły. AI warto przetestować na przykład wtedy, gdy tę samą prośbę klienci opisują na wiele sposobów."],
      ["Co się stanie po awarii jednego z narzędzi?", "Dla każdego kroku określamy, czy można ponowić próbę automatycznie. Jeśli system mógł już zapisać zamówienie, najpierw sprawdzamy jego stan, żeby uniknąć drugiego wpisu."],
    ],
    related: "/integracje-systemow",
  },
  {
    path: "/tworzenie-stron" as const,
    name: "Strony internetowe",
    summary: "Projektujemy strony dla firm, na których klient szybko znajdzie właściwą usługę, zobaczy realizacje i zapyta o wycenę.",
    title: "Tworzenie stron internetowych – Zabrze, Śląsk",
    description: "Projektujemy strony internetowe dla firm z Zabrza, Gliwic i całego Śląska. Czytelna oferta, szybkie ładowanie i wygodny kontakt na telefonie.",
    heading: "Tworzenie stron internetowych dla firm na Śląsku",
    lead: "Prowadzisz lokalną firmę? Zacznij od prostej strony z ofertą, przykładami prac i numerem, pod który klient zadzwoni jednym dotknięciem.",
    problem: "Klient trafia na stronę z telefonu. Chce sprawdzić, czy dojeżdżasz do jego miasta i jak zamówić usługę. Zamiast tego musi przeszukać kilka zakładek.",
    solution: "Układamy treść wokół pytań klientów. Przy usłudze pokazujemy obszar działania, przykład wykonanej pracy i prosty sposób, żeby zapytać o termin.",
    uses: [
      ["Lokalne usługi", "Jedna strona z zakresem usług, zdjęciami realizacji w regionie i numerem telefonu."],
      ["Produkcja", "Katalog produktów z parametrami i zapytaniem o konkretny model."],
      ["Usługi dla firm", "Osobne podstrony dla różnych odbiorców, opis współpracy i formularz wyceny."],
    ],
    scope: "Porządkujemy ofertę, projektujemy widok na telefon i komputer, wdrażamy stronę, tytuły i opisy podstron. Sprawdzamy szybkość, linki oraz formularz przed publikacją.",
    options: "Panel do edycji treści, drugi język, migracja starej witryny, integracja z CRM i opieka nad stroną.",
    technology: "Strony budujemy w Next.js i Tailwind CSS. Do samodzielnego publikowania realizacji możemy dobrać system zarządzania treścią.",
    estimate: "Wyślij listę usług i zaznacz, czy masz teksty i zdjęcia. Porównamy koszt jednej strony z kosztem serwisu z podstronami. Domenę, hosting i utrzymanie pokażemy osobno.",
    launch: "Po akceptacji układu wdrażamy treść. Przed podpięciem domeny sprawdzamy na telefonie drogę od wejścia na stronę do wysłania zapytania.",
    proof: { href: "/#kontakt", label: "Porozmawiajmy o Twojej stronie", detail: "W przykładowej wiadomości brakuje jednego znaku. Dodaj go i zobacz, jak zmienia się komunikat w formularzu. Demo nie wysyła e-maili." },
    questions: [
      ["Czy wystarczy jedna strona?", "Jeśli oferujesz jedną usługę i zależy Ci głównie na telefonach od klientów, często tak. Gdy usługi mają różne ceny, odbiorców i przykłady, warto opisać je oddzielnie."],
      ["Czy pracujecie poza Zabrzem?", "Tak. Pracujemy z firmami z Gliwic i całego Śląska. Projekt i odbiór strony możemy też przeprowadzić zdalnie w całej Polsce."],
      ["Czy zachowam obecną domenę?", "Tak, jeśli masz do niej dostęp. Przed zmianą witryny spisujemy dotychczasowe adresy i ustalamy przekierowania dla podstron, które zmienią miejsce."],
    ],
    related: "/tworzenie-aplikacji",
  },
  {
    path: "/integracje-systemow" as const,
    name: "Integracje systemów",
    summary: "Łączymy sklep, magazyn i CRM, żeby jeden wpis aktualizował dane w pozostałych narzędziach.",
    title: "Integracja systemów informatycznych i API",
    description: "Połącz CRM, sklep i system magazynowy. Ustalimy źródło danych, zasady synchronizacji i sposób odzyskania brakujących wpisów po awarii.",
    heading: "Integracja systemów informatycznych w firmie",
    lead: "Klient zmienia adres w sklepie. Ustalamy, jak ta informacja ma trafić do magazynu i co zrobić, jeśli paczka jest już w drodze.",
    problem: "Sklep zna numer zamówienia, magazyn posługuje się numerem wysyłki, a w CRM są dwie firmy o tej samej nazwie. Samo przeniesienie pól może przypisać paczkę do złego odbiorcy.",
    solution: "Dla każdego pola wskazujemy źródło i identyfikator łączący rekordy. Określamy reguły aktualizacji, obsługę konfliktów i sposób ponowienia operacji bez tworzenia duplikatów.",
    uses: [
      ["Sklep i magazyn", "Po wydaniu paczki numer przesyłki wraca do zamówienia w sklepie."],
      ["CRM i sprzedaż", "Podpisana oferta zakłada sprawę w systemie realizacji, wraz z ustalonym terminem."],
      ["Księgowość", "Potwierdzenie płatności zmienia status faktury i zatrzymuje przypomnienia."],
    ],
    scope: "Sprawdzamy dokumentację, dostępne uprawnienia i limity. Uzgadniamy mapowanie pól, budujemy połączenie oraz rejestr błędów i testujemy powtórną wysyłkę.",
    options: "Przeniesienie starszych danych, uzgodnienie istniejących duplikatów, synchronizacja w dwóch kierunkach lub monitoring po wdrożeniu.",
    technology: "Korzystamy z API systemów i powiadomień o zdarzeniach. Tam, gdzie program udostępnia tylko eksport plików, sprawdzamy możliwość okresowego importu CSV lub XML.",
    estimate: "Podaj nazwy i wersje systemów, kierunek przesyłania danych i oczekiwaną częstotliwość. Sprawdzimy koszt dostępu do API i oszacujemy pracę dla każdego rodzaju rekordu.",
    launch: "Wysyłamy serię przykładowych rekordów, w tym duplikat i wpis z brakującym polem. Przed włączeniem pełnego ruchu porównujemy dane po obu stronach.",
    proof: { href: "/#order-lookup", label: "Sprawdź wyszukiwanie zamówienia", detail: "W demonstracji połączenia poczty z zamówieniami usuń numer zamówienia. Sprawdź, kiedy zgłoszenie trafia do pracownika." },
    questions: [
      ["Czy wymiana danych będzie natychmiastowa?", "Jeżeli oba systemy obsługują powiadomienia i przyjmują zmiany na bieżąco, możemy reagować po zdarzeniu. Przy eksporcie plików uzgadniamy harmonogram."],
      ["Co jeśli dostawca zmieni API?", "W zakresie utrzymania możemy uwzględnić wykrywanie błędów i aktualizacje połączenia. Przed startem ustalamy osobę odpowiedzialną za kontakt z dostawcą."],
    ],
    related: "/automatyzacja-procesow",
  },
  {
    path: "/mvp-prototypy" as const,
    name: "MVP i prototypy",
    summary: "Sprawdzamy ryzykowne założenie techniczne lub budujemy pierwszą wersję produktu dla małej grupy użytkowników.",
    title: "Tworzenie MVP, prototypów aplikacji i proof of concept",
    description: "Sprawdź pomysł, zanim zlecisz pełną aplikację. Dobierzemy makietę, próbę techniczną lub MVP i wspólnie ustalimy kryteria oceny.",
    heading: "Tworzenie MVP i prototypów aplikacji",
    lead: "Chcesz sprawdzić, czy system odczyta dokument, czy raczej to, czy zespół zechce z niego korzystać? Każde z tych pytań wymaga innej próby.",
    problem: "Pomysł na produkt obejmuje kilkanaście funkcji, ale o jego sensie decyduje jedna niewiadoma. Na przykład to, czy operator zdąży wpisać wynik w przerwie między meczami.",
    solution: "Wybieramy jedno zadanie i ustalamy, po czym poznamy, że się powiodło. Dobieramy najprostszą wersję, która daje wiarygodną odpowiedź.",
    uses: [
      ["Prototyp ekranów", "Recepcjonistka przechodzi przez rezerwację na klikalnej makiecie i wskazuje, których informacji brakuje."],
      ["Próba techniczna (PoC)", "Na przykładowych dokumentach sprawdzamy, z którymi układami faktur radzi sobie odczyt danych."],
      ["Pierwsza wersja produktu (MVP)", "Jedna grupa serwisantów przyjmuje i zamyka prawdziwe zgłoszenia w aplikacji."],
    ],
    scope: "Wybieramy założenie, przygotowujemy materiał do próby, budujemy uzgodnioną wersję i opisujemy wnioski. Wskazujemy, co zachować, co zmienić i kiedy przerwać prace.",
    options: "Kolejne rundy testów, rozbudowa o dodatkowe role, migracja danych i przygotowanie do szerszego wdrożenia.",
    technology: "Do sprawdzenia nawigacji wystarczy makieta. Do próby integracji używamy testowego API. Dla MVP dobieramy aplikację webową z bazą danych i kontrolą dostępu.",
    estimate: "Opisz decyzję, którą chcesz podjąć po próbie. Wyceniamy konkretny eksperyment, liczbę ekranów lub jedną pełną ścieżkę użytkownika oraz sposób jej oceny.",
    launch: "Przeprowadzamy próbę z ustaloną grupą. Porównujemy obserwacje z kryteriami i dopiero wtedy proponujemy zakres kolejnej wersji.",
    proof: { href: "/how-we-build", label: "Prześledź powstawanie prototypu", detail: "Na przykładzie kontroli wyniku meczu zobaczysz, jak jeden błąd w danych zmienia projekt funkcji i plan testów." },
    questions: [
      ["Czy z prototypu można zrobić gotowy produkt?", "Czasem wykorzystamy konkretne elementy. Makieta opisuje zachowanie interfejsu, a kod z próby technicznej może wymagać przebudowy pod obciążenie i prawdziwe dane."],
      ["Co dostanę, jeśli próba się nie powiedzie?", "Pokażemy przypadki, w których rozwiązanie zawiodło, i ograniczenia, które odkryliśmy. Możesz wtedy zmienić podejście lub zakończyć prace na tym etapie."],
    ],
    related: "/tworzenie-aplikacji",
  },
  {
    path: "/agenci-ai" as const,
    name: "Agenci AI dla firm",
    summary: "Sprawdzamy na przykładowych sprawach, gdzie AI może przygotować odpowiedź, a kiedy potrzebna jest decyzja człowieka.",
    title: "Agenci AI dla firm – prototypy i automatyzacja pracy",
    description: "Zaplanuj pilotaż agenta AI do obsługi zgłoszeń lub przygotowania treści. Określ uprawnienia, kryteria jakości i moment przekazania sprawy człowiekowi.",
    heading: "Agenci AI dla firm. Od przykładu do pilotażu",
    lead: "Zacznijmy od szkicu odpowiedzi na zgłoszenie. Agent może odszukać dane zamówienia i przygotować tekst, który pracownik sprawdzi przed wysłaniem.",
    problem: "Klienci pytają o tę samą rzecz na wiele sposobów. Gotowy szablon nie wystarcza, a pojedyncza błędna odpowiedź może trafić do niewłaściwej osoby.",
    solution: "Ograniczamy dostęp do potrzebnych narzędzi i pól. Określamy sytuacje, w których agent ma przerwać zadanie. Podczas pilotażu człowiek zatwierdza działania wychodzące poza system.",
    uses: [
      ["Obsługa klienta", "Szkic odpowiedzi na podstawie potwierdzonego statusu przesyłki."],
      ["Biuro", "Rozpoznanie tematu wiadomości i wskazanie działu, który powinien się nią zająć."],
      ["Redakcja", "Przygotowanie relacji z meczu i niezależne porównanie wyniku z oficjalnym zapisem."],
    ],
    scope: "Przygotowujemy ograniczony prototyp, zestaw przykładów i reguły kontroli. Wspólnie oceniamy poprawność odpowiedzi, liczbę poprawek i koszt pojedynczej sprawy.",
    options: "Kolejne źródła wiedzy, integracje z systemami firmy i uruchomienie dla większej grupy po ocenie pilotażu.",
    technology: "Model językowy pracuje na dozwolonych danych. Dostęp do narzędzi odbywa się przez API. Kwoty, identyfikatory i inne jednoznaczne wartości sprawdzamy osobnymi regułami.",
    estimate: "Na początek wystarczy kilka zanonimizowanych przykładów i opis poprawnego wyniku. Oddzielamy koszt budowy prototypu od opłat za model, integracje i późniejsze monitorowanie.",
    launch: "Na danych testowych sprawdzamy także błędne i niepełne zgłoszenia. Porównujemy czas weryfikacji z pracą ręczną, zanim zaproponujemy pilotaż w zespole.",
    proof: { href: "/realizacje#demo", label: "Wypróbuj kontrolę wyniku", detail: "W demonstracji zobaczysz, jak zwykła reguła blokuje publikację błędnego wyniku. To symulacja kontroli szkicu na przykładowych danych." },
    questions: [
      ["Czy agent może działać bez zatwierdzenia?", "Zakres samodzielnych czynności ustalamy dla konkretnego zadania. Na początku agent przygotowuje propozycję, a pracownik decyduje o wysłaniu lub zmianie danych."],
      ["Czy trzeba udostępnić całą bazę klientów?", "Do pierwszej próby wystarczą zanonimizowane lub fikcyjne przypadki. Przed połączeniem z systemami firmy ustalamy zakres odczytu, dostawcę modelu i sposób przetwarzania danych."],
    ],
    related: "/automatyzacja-procesow",
  },
] satisfies Service[];

type ServiceCopy = Omit<Service, "path" | "related" | "proof"> & {
  proof: Omit<Service["proof"], "href">;
};

export type ServiceDictionary = Record<(typeof services)[number]["path"], ServiceCopy>;

export function getServices(lang: Locale): (Service & { path: keyof ServiceDictionary })[] {
  if (lang === "pl") return services;
  const dictionary = { en, de }[lang];
  return services.map(({ path, related, proof }) => {
    const copy = dictionary[path];
    return { ...copy, path, related, proof: { ...copy.proof, href: proof.href } };
  });
}
