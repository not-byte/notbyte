import type { Locale } from "@/lib/i18n";
import type { PageInfo } from "@/lib/metadata";
import de from "./services.de";
import en from "./services.en";

export interface Service extends PageInfo {
  name: string;
  summary: string;
  heading: string;
  lead: string;
  cta: string;
  deliverables: [string, string, string?][];
  usesTitle: string;
  uses: [string, string][];
  scope: string;
  options: string;
  technology: string;
  estimate: string;
  questions: [string, string][];
  related: string;
}

export const services = [
  {
    path: "/agenci-ai" as const,
    name: "Agenci AI dla firm",
    summary: "Sprawdzamy na przykładowych sprawach, gdzie AI może przygotować odpowiedź, a kiedy potrzebna jest decyzja człowieka.",
    title: "Agenci AI dla firm. Pilotaż od 7 500 zł",
    description: "Agent AI przygotowuje odpowiedzi w jednej skrzynce. Twój zespół je zatwierdza. Sprawdź koszt pilotażu i sposób oceny jakości na przykładowych sprawach.",
    heading: "Agenci AI dla firm z kontrolą po stronie zespołu",
    cta: "Omów pilotaż agenta",
    lead: "Klient pyta o przesyłkę. Zobacz, co odczyta prosta reguła, co zaproponuje agent i co warto sprawdzić u kuriera przed wysłaniem odpowiedzi.",
    scope: "Co obejmuje pilotaż?",
    deliverables: [
      ["Stałe pole formularza czy niejednoznaczny e-mail", "Numer zamówienia sprawdzimy regułą. Przy swobodnym pytaniu model może rozpoznać intencję i przygotować szkic. Termin dostawy musi pochodzić ze sprawdzonego źródła.", "Kiedy wystarczą zwykłe reguły?"],
      ["Jedna skrzynka, wersje robocze i akceptacja", "Na jednej skrzynce wybieramy typ sprawy i dozwolone materiały. Agent proponuje odpowiedź, a pracownik decyduje o wysyłce. Kolejne źródła i zapis do CRM wyceniamy osobno.", "Co obejmuje pilotaż od 7 500 zł netto?"],
      ["Odsetek korekt i spraw oddanych człowiekowi", "Na tych samych wiadomościach policz poprawki i przekazania do człowieka. Gdy agent dodaje niepotwierdzoną cenę albo pokazuje dane innego klienta, zatrzymaj próbę i popraw zasady dostępu.", "Jak sprawdzić jakość?"],
    ],
    usesTitle: "Gdzie jeszcze sprawdzi się agent AI?",
    uses: [
      ["Biuro", "Rozpoznanie tematu wiadomości i wskazanie działu, który powinien się nią zająć."],
      ["Redakcja", "Przygotowanie relacji z meczu i niezależne porównanie wyniku z oficjalnym zapisem."],
    ],
    options: "Kolejne źródła wiedzy, integracje z systemami firmy i uruchomienie dla większej grupy po ocenie pilotażu.",
    technology: "Model językowy pracuje na dozwolonych danych. Dostęp do narzędzi odbywa się przez API. Kwoty, identyfikatory i inne jednoznaczne wartości sprawdzamy osobnymi regułami.",
    estimate: "Podaj typ wiadomości, skalę i źródło odpowiedzi. Koszt uruchomienia oddzielimy od opłat za model, integracje, nadzór nad jakością i utrzymanie.",
    questions: [
      ["Kiedy warto zacząć?", "Gdy pytania różnią się językiem i formą, ale odpowiedź można zweryfikować w jednym wiarygodnym miejscu. Potrzebny będzie też opiekun sprawdzający szkice."],
      ["Kiedy lepiej poczekać?", "Do kierowania formularza według wybranej kategorii wystarczy reguła. Jeśli zespół nie ma aktualnego źródła odpowiedzi, zacznijmy od uporządkowania materiałów."],
      ["Jak agent AI obsłuży zapytanie ofertowe z PDF?", "Przykład z działu sprzedaży. Klient prosi o wycenę K-27, ale w załączniku brakuje liczby sztuk. Agent przygotowuje pytanie o ilość. Gdy klient odpowiada „24 sztuki”, agent proponuje zmianę w tej samej sprawie i wskazuje wiadomość źródłową. Handlowiec sprawdza cenę, termin i wysyłkę. Zapis do CRM wyceniamy osobno."],
      ["Czy agent może działać bez zatwierdzenia?", "Zakres samodzielnych czynności ustalamy dla konkretnego zadania. Na początku agent przygotowuje propozycję, a pracownik decyduje o wysłaniu lub zmianie danych."],
      ["Czy trzeba udostępnić całą bazę klientów?", "Do pierwszej próby wystarczą zanonimizowane lub fikcyjne przypadki. Przed połączeniem z systemami firmy ustalamy zakres odczytu, dostawcę modelu i sposób przetwarzania danych."],
    ],
    related: "/automatyzacja-procesow",
  },
  {
    path: "/automatyzacja-procesow" as const,
    name: "Automatyzacja procesów",
    summary: "Łączymy skrzynkę, CRM i księgowość. System przepisuje dane i sprawdza dokumenty, a zespół zajmuje się wyjątkami.",
    title: "Automatyzacja procesów biznesowych od 3 000 zł",
    description: "Zamów automatyzację jednego zadania między dwoma narzędziami. Sprawdź, co obejmuje cena od 3 000 zł netto i które wyjątki zostają do decyzji zespołu.",
    heading: "Automatyzacja procesów biznesowych w Twojej firmie",
    cta: "Wyceń jeden proces",
    lead: "Zamówienie przychodzi mailem. System tworzy wpis w rejestrze, a przy braku numeru prosi pracownika o sprawdzenie wiadomości.",
    scope: "Co przejmuje system?",
    deliverables: [
      ["Od maila po wpis w systemie", "Pokaż nam wiadomość i rekord, który tworzysz na jej podstawie. Zaznacz, gdzie trzeba zajrzeć do drugiego systemu. Na tej parze przykładów ustalamy pola do przeniesienia.", "Co dziś przepisujecie ręcznie?"],
      ["Dwa narzędzia, jeden proces i uzgodnione wyjątki", "Łączymy skrzynkę z jednym rejestrem. Ustalamy, jak rozpoznać ponowną wysyłkę oraz komu oddać sprawę bez numeru. Ty zatwierdzasz reguły przed startem.", "Co obejmuje pierwsze wdrożenie?"],
      ["Pomiar na próbce przed uruchomieniem i po nim", "Porównaj minuty pracy na tych samych zamówieniach przed wdrożeniem i po nim. Dolicz poprawki, obsługę braków i nadzór. Odzyskany czas może pomóc obsłużyć więcej zleceń.", "Ile czasu da się odzyskać?"],
    ],
    usesTitle: "Co jeszcze możemy zautomatyzować?",
    uses: [
      ["Sprzedaż", "Integracja CRM z formularzem pozwala przypisać zapytanie do opiekuna i wychwycić duplikat."],
      ["Księgowość", "System porównuje pozycje faktury z kwotą do zapłaty i przekazuje rozbieżności do weryfikacji."],
    ],
    options: "Odczyt skanów, klasyfikacja wiadomości za pomocą AI, dodatkowe działy i stały nadzór nad działaniem procesu.",
    technology: "Do automatycznej wymiany danych między systemami wykorzystujemy dostępne API, powiadomienia o zdarzeniach lub eksporty CSV. Stałe reguły sprawdzamy w testach.",
    estimate: "Opisz powtarzalne zadanie, liczbę spraw i oba narzędzia. Próg dotyczy jednego procesu. Osobno wyceniamy dodatkowe połączenia, licencje, monitoring i wsparcie po uruchomieniu.",
    questions: [
      ["Kiedy warto zacząć?", "Przy powtarzalnym zadaniu ze stałym wejściem, jasnym wynikiem i częstymi ręcznymi poprawkami. Zacznijmy od jednego zespołu i próbki zwykłych oraz niepełnych spraw."],
      ["Kiedy lepiej poczekać?", "Jeśli kilka razy w miesiącu kopiujesz te same dane, sprawdź najpierw eksport lub reguły w obecnym narzędziu. Uporządkuj też proces, w którym za każdym razem ktoś inny ustala wynik."],
      ["Jak sprawdzimy, czy automatyzacja się opłaca?", "Porównamy czas ręcznej pracy i czas kontroli na tej samej partii spraw. Od wartości odzyskanych godzin odejmiemy koszt narzędzi i obsługi wyjątków. Jeśli brakuje raportu z jednego sklepu, sprawdzimy też, czy system zatrzyma wysyłkę i wskaże brakujące dane."],
      ["Czy potrzebujemy AI?", "Przy stałych polach i jasnych zasadach wystarczą zwykłe reguły. AI warto przetestować na przykład wtedy, gdy tę samą prośbę klienci opisują na wiele sposobów."],
      ["Co się stanie, jeśli zabraknie danych ze sklepu?", "System wstrzyma wysyłkę i powiadomi osobę odpowiedzialną za sklep. Gdy wrócą dane, sprawdzi sumy i wyśle kompletny raport."],
    ],
    related: "/integracje-systemow",
  },
  {
    path: "/tworzenie-stron" as const,
    name: "Strony internetowe",
    summary: "Projektujemy strony dla firm, na których klient szybko znajdzie właściwą usługę, zobaczy realizacje i zapyta o wycenę.",
    title: "Strony internetowe Zabrze – oferta dla firm",
    description: "Tworzymy strony firmowe w Zabrzu i na Śląsku. Zobacz, co obejmuje strona z formularzem wyceny, jak ją rozbudować i które koszty wracają co roku.",
    heading: "Strony internetowe dla firm z Zabrza i okolic",
    cta: "Poproś o wycenę strony",
    lead: "Projektujemy strony firmowe w Zabrzu. Klient na telefonie sprawdzi obszar działania i poprosi o wycenę, a zapytanie trafi do właściwej osoby.",
    scope: "Co obejmuje nowa strona?",
    deliverables: [
      ["Oferta, przykłady pracy i kontakt z telefonu", "Pokażmy jedną usługę, obszar dojazdu i przykład realizacji. Sprawdzamy, czy na telefonie można zadzwonić albo opisać zlecenie bez powiększania ekranu.", "Jak klient ma trafić do wyceny?"],
      ["Treści, formularz, publikacja i utrzymanie", "Ustalamy, kto przygotuje teksty i zdjęcia. Testujemy formularz od wysłania po odebranie zapytania. Połączenie z CRM, tłumaczenia i aktualizacje mają oddzielny zakres.", "Co wchodzi w zakres strony?"],
      ["Zabrze, Gliwice i obsługa zdalna", "Pracujemy z Zabrza dla firm z Gliwic, Katowic i całego Śląska. Zdalnie omawiamy makietę, wprowadzamy uwagi i wspólnie sprawdzamy gotową wersję na telefonie.", "Jak pracujemy na Śląsku?"],
    ],
    usesTitle: "Jakie strony projektujecie?",
    uses: [
      ["Lokalne usługi", "Jedna strona z zakresem usług, zdjęciami realizacji w regionie i numerem telefonu."],
      ["Produkcja", "Katalog produktów z parametrami i zapytaniem o konkretny model."],
      ["Usługi dla firm", "Osobne podstrony dla różnych odbiorców, opis współpracy i formularz wyceny."],
    ],
    options: "Panel do edycji treści, drugi język, migracja starej witryny, integracja z CRM i opieka nad stroną.",
    technology: "Strony budujemy w Next.js i Tailwind CSS. Do samodzielnego publikowania realizacji możemy dobrać system zarządzania treścią.",
    estimate: "Podaj usługi, języki i dostępne materiały. Porównamy wizytówkę z serwisem usługowym. Oddzielimy projekt, wdrożenie i integrację od domeny, hostingu oraz aktualizacji.",
    questions: [
      ["Kiedy warto zacząć?", "Gdy każda usługa wymaga innych przykładów, pytań do wyceny lub osobnego zespołu. Wersje językowe przydają się, jeśli potraficie odpowiedzieć w języku klienta."],
      ["Kiedy lepiej poczekać?", "Przy jednej lokalnej usłudze i jednym sposobie kontaktu zacznij od prostej strony. Jeśli kłopotem są zgubione zapytania, najpierw sprawdź obecną skrzynkę i formularz."],
      ["Jak wyceniacie stronę dla firmy z Zabrza lub Gliwic?", "Dla lokalnej firmy usługowej zaczynamy od oferty, obszaru dojazdu i kontaktu z telefonu. Jeśli przy wycenie potrzebujesz zdjęć lub wymiarów, pokażemy osobno koszt formularza z załącznikiem, przekazania zgłoszenia do CRM i rocznego utrzymania."],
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
    description: "Połącz sklep, CRM i magazyn. Ustal, skąd brać dane, jak wykrywać duplikaty i co zrobić po awarii. Podaj dwa systemy, a omówimy zakres integracji.",
    heading: "Integracja systemów informatycznych w firmie",
    cta: "Opisz dwa systemy",
    lead: "Klient zmienia adres po złożeniu zamówienia. Sprawdź, co zobaczy magazyn przed wysyłką, po niej i po chwilowej awarii połączenia.",
    scope: "Jak łączymy Twoje narzędzia?",
    deliverables: [
      ["Karta klienta, zamówienie i stan magazynowy", "Zaczynamy od jednej operacji. Sklep przekazuje identyfikator i adres, magazyn zwraca status wysyłki. Ustalamy, gdzie sprawdzić dostępność przed potwierdzeniem zamówienia.", "Które systemy trzeba połączyć?"],
      ["Mapowanie pól i reguły rozstrzygania konfliktu", "Dla każdego pola wybieramy źródło i kierunek. Nowszy adres klienta nie może sam zmienić zamkniętego zamówienia. Rozbieżność trafia do opiekuna.", "Skąd pochodzi poprawna wartość?"],
      ["Ponowienie operacji bez drugiego zamówienia", "Po powrocie API sprawdzamy identyfikator i wynik poprzedniej próby. Wznawiamy brakujący krok, zapisujemy historię i kierujemy nierozstrzygnięte przypadki do operatora.", "Co po przerwie w synchronizacji?"],
    ],
    usesTitle: "Jakie systemy możecie połączyć?",
    uses: [
      ["Sklep i magazyn", "Po wydaniu paczki numer przesyłki wraca do zamówienia w sklepie."],
      ["CRM i sprzedaż", "Podpisana oferta zakłada sprawę w systemie realizacji, wraz z ustalonym terminem."],
      ["Księgowość", "Potwierdzenie płatności zmienia status faktury i zatrzymuje przypomnienia."],
    ],
    options: "Przeniesienie starszych danych, uzgodnienie istniejących duplikatów, synchronizacja w dwóch kierunkach lub monitoring po wdrożeniu.",
    technology: "Korzystamy z API systemów i powiadomień o zdarzeniach. Tam, gdzie program udostępnia tylko eksport plików, sprawdzamy możliwość okresowego importu CSV lub XML.",
    estimate: "Podaj nazwy i wersje systemów, operacje oraz częstotliwość zmian. Oddzielnie pokażemy konfigurację, koszt dostępu do API i obsługę zmian po wdrożeniu.",
    questions: [
      ["Kiedy warto zacząć?", "Gdy to samo zamówienie przechodzi przez kilka narzędzi, a pracownicy muszą ręcznie sprawdzać, czy po drodze zmienił się adres lub status."],
      ["Kiedy lepiej poczekać?", "Jeśli gotowy łącznik obsługuje potrzebne pola, kierunek, limity i błędy, zacznij od jego konfiguracji. Przed budową sprawdźmy dokumentację, dostęp testowy i koszt API."],
      ["Co się stanie po zerwaniu połączenia CRM z ERP?", "Ustalamy, który system odpowiada za każde pole. Po przerwie sprawdzamy identyfikator zamówienia przed ponowieniem zapisu. Jeśli obie strony zmieniły ten sam adres, konflikt trafia do osoby odpowiedzialnej za zamówienie."],
      ["Czy wymiana danych będzie natychmiastowa?", "Jeżeli oba systemy obsługują powiadomienia i przyjmują zmiany na bieżąco, możemy reagować po zdarzeniu. Przy eksporcie plików uzgadniamy harmonogram."],
      ["Co jeśli dostawca zmieni API?", "W zakresie utrzymania możemy uwzględnić wykrywanie błędów i aktualizacje połączenia. Przed startem ustalamy osobę odpowiedzialną za kontakt z dostawcą."],
    ],
    related: "/automatyzacja-procesow",
  },
  {
    path: "/mvp-prototypy" as const,
    name: "MVP i prototypy",
    summary: "Sprawdzamy ryzykowne założenie techniczne lub budujemy pierwszą wersję produktu dla małej grupy użytkowników.",
    title: "Tworzenie MVP aplikacji i prototypów",
    description: "Masz pomysł na aplikację? Ustal, jaką hipotezę sprawdzić, co zmieścić w pierwszej wersji i co wpływa na wycenę MVP dla pierwszych użytkowników.",
    heading: "Tworzenie MVP aplikacji dla pierwszych użytkowników",
    cta: "Omów zakres MVP",
    lead: "Czy klienci samodzielnie wybiorą termin? Najpierw przetestuj ścieżkę rezerwacji. Zdecyduj, kiedy potrzebna będzie synchronizacja kalendarza.",
    scope: "Co dostajesz po pierwszej próbie?",
    deliverables: [
      ["Jedna grupa i jedna decyzja zakupowa", "Wybierz konkretną grupę i decyzję. Przykładowo sprawdź, czy nowy klient sam wybierze termin i poprosi o płatną wizytę. Kliknięcie w makietę sprawdza jedynie czytelność interfejsu.", "Co ma potwierdzić pierwsza wersja?"],
      ["Rezerwacja terminu bez rozbudowanego panelu", "Możesz przyjąć zgłoszenie, a termin potwierdzić ręcznie. Synchronizację i płatności dodaj dopiero wtedy, gdy są potrzebne do testu lub obsługa ręczna blokuje kolejne rezerwacje.", "Jak ograniczyć zakres?"],
      ["Integracje, ręczna obsługa i kryteria odbioru", "Poza ekranami wyceniamy obsługę błędów, dostęp do kalendarza i wdrożenie. Przed budową uzgadniamy próbę odbioru oraz warunek dalszej inwestycji.", "Ile kosztuje MVP aplikacji?"],
    ],
    usesTitle: "Kiedy wybrać makietę, PoC lub MVP?",
    uses: [
      ["Prototyp ekranów", "Recepcjonistka przechodzi przez rezerwację na klikalnej makiecie i wskazuje, których informacji brakuje."],
      ["Próba techniczna (PoC)", "Na przykładowych dokumentach sprawdzamy, z którymi układami faktur radzi sobie odczyt danych."],
      ["Pierwsza wersja produktu (MVP)", "Jedna grupa serwisantów przyjmuje i zamyka prawdziwe zgłoszenia w aplikacji."],
    ],
    options: "Kolejne rundy testów, rozbudowa o dodatkowe role, migracja danych i przygotowanie do szerszego wdrożenia.",
    technology: "Do sprawdzenia nawigacji wystarczy makieta. Do próby integracji używamy testowego API. Dla MVP dobieramy aplikację webową z bazą danych i kontrolą dostępu.",
    estimate: "Podaj najważniejszą czynność użytkownika i decyzję, którą chcesz podjąć. Rozdzielimy koszt prototypu, testu API i wersji dla pierwszych klientów. Późniejsze wsparcie ustalimy osobno.",
    questions: [
      ["Kiedy warto zacząć?", "Kiedy masz grupę do testów i chcesz sprawdzić faktyczne użycie usługi. Ty organizujesz próbę z klientami, my przygotowujemy uzgodniony zakres i naprawiamy błędy przed odbiorem."],
      ["Kiedy lepiej poczekać?", "Jeśli nie wiesz, czy dostawca pozwala blokować termin, zacznij od próby technicznej. Jeśli pytanie dotyczy układu ekranu, wystarczy klikalna makieta."],
      ["Co wpływa na koszt MVP aplikacji?", "Przy rezerwacjach pierwszy test może obejmować wybór terminu i ręczne potwierdzenie przez recepcję. Osobno wycenimy synchronizację kalendarza i płatności, jeśli są potrzebne do sprawdzenia popytu."],
      ["Czy z prototypu można zrobić gotowy produkt?", "Czasem wykorzystamy konkretne elementy. Makieta opisuje zachowanie interfejsu, a kod z próby technicznej może wymagać przebudowy pod obciążenie i prawdziwe dane."],
      ["Co dostanę, jeśli próba się nie powiedzie?", "Pokażemy przypadki, w których rozwiązanie zawiodło, i ograniczenia, które odkryliśmy. Możesz wtedy zmienić podejście lub zakończyć prace na tym etapie."],
    ],
    related: "/tworzenie-aplikacji",
  },
  {
    path: "/tworzenie-aplikacji" as const,
    name: "Aplikacje dedykowane",
    summary: "Gdy zespołowi przestaje wystarczać arkusz, budujemy aplikację do obsługi zleceń, rezerwacji lub pracy w terenie.",
    title: "Oprogramowanie na zamówienie dla firm",
    description: "Kiedy arkusz przestaje wystarczać, zaprojektujemy aplikację do zleceń, rezerwacji lub pracy w terenie. Sprawdź sposób wyceny i przykład z Knurowa.",
    heading: "Oprogramowanie na zamówienie dla Twojego zespołu",
    cta: "Wyceń aplikację",
    lead: "Biuro zleca wizytę, technik zamyka ją na telefonie. Porównaj taki obieg pracy z arkuszem i gotowym systemem, zanim zdecydujesz się na własną aplikację.",
    scope: "Aplikacja dla całego zespołu",
    deliverables: [
      ["Kilka wersji pliku i brak historii zmian", "Dopóki jedna osoba prowadzi prostą listę, zwykle wystarczy wspólny szablon. Przy kilku edytorach sprawdź, czy widać historię zmian i czy stawki są dostępne tylko dla uprawnionych osób.", "Kiedy arkusz przestaje wystarczać?"],
      ["Zlecenie, odpowiedzialna osoba i status", "Wybieramy jedno zlecenie od zgłoszenia po odbiór. Koordynator ustala termin, technik dodaje wynik, biuro widzi historię. Klient testuje role na przykładowych danych.", "Jak wygląda aplikacja w pracy?"],
      ["Role, migracja danych i integracje", "Osobno określamy liczbę widoków, import, połączenia z narzędziami oraz wdrożenie użytkowników. Przed startem zapisujemy zasady odbioru i zakres dokumentacji.", "Od czego zależy koszt?"],
    ],
    usesTitle: "Jakie aplikacje tworzycie?",
    uses: [
      ["Serwis", "Technik dołącza zdjęcia i protokół do zlecenia. Biuro widzi, które naprawy czekają na części."],
      ["Wynajem", "Pracownik sprawdza dostępność sprzętu i rezerwuje konkretny egzemplarz na wybrany termin."],
      ["Sport", "Obsługa kilku boisk zapisuje wyniki spotkań we wspólnej historii turnieju."],
    ],
    options: "Import historii z arkuszy, integracja z ERP, praca bez sieci lub opieka po wdrożeniu.",
    technology: "W aplikacji turniejowej użyliśmy Nuxt do budowy interfejsu i Go do obsługi danych. Przy rozbudowie istniejącego systemu zaczynamy od jego technologii.",
    estimate: "Opisz jedno zlecenie i osoby, które je obsługują. Wycena rozdzieli pierwszą wersję, migrację i integracje od utrzymania, hostingu i kolejnych zmian.",
    questions: [
      ["Kiedy warto zacząć?", "Kiedy gotowe produkty nie obsługują kluczowych zasad firmy, na przykład przekazania jednego zlecenia między oddziałami z osobnymi uprawnieniami i historią."],
      ["Kiedy lepiej poczekać?", "Jeśli obecny system obsłuży proces po zmianie ustawień lub dodaniu małego panelu, sprawdźmy tę drogę przed wyceną większego projektu."],
      ["Jak przenieść zlecenia z Excela do aplikacji?", "Na kopii arkusza sprawdzamy numery zleceń, duplikaty i uprawnienia. Po próbnym imporcie porównujemy liczbę pozycji i sumy. Zespół testuje jedno zlecenie od przydzielenia technikowi do zamknięcia w biurze."],
      ["Czy musimy wymienić obecny system?", "Czasem wystarczy dodatkowy panel korzystający z danych przez API. Zaczynamy od sprawdzenia, co da się zrobić w obecnym narzędziu."],
      ["Czy dostaniemy kod źródłowy?", "Zakres przekazania kodu, dostęp do repozytorium i dokumentację ustalamy przed rozpoczęciem prac. Możemy też przygotować instrukcję uruchomienia dla Twojego zespołu."],
    ],
    related: "/mvp-prototypy",
  },
] satisfies Service[];

type ServiceCopy = Omit<Service, "path" | "related">;
export type ServiceDictionary = Record<(typeof services)[number]["path"], ServiceCopy>;
export type LocalizedService = Service & { path: keyof ServiceDictionary };

export function getServices(lang: Locale): LocalizedService[] {
  if (lang === "pl") return services;
  const dictionary = { en, de }[lang];
  return services.map(({ path, related }) => ({ ...dictionary[path], path, related }));
}
