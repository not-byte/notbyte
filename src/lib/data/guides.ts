import type { Locale } from "@/lib/i18n";
import type { PageInfo } from "@/lib/metadata";
import de from "./guides.de";
import en from "./guides.en";

export interface Guide extends PageInfo {
  topic: string;
  lead: string;
  heading?: string;
  cta?: string;
  comparison?: { caption: string; columns: string[]; rows: [string, string, string][] };
  sections: { heading: string; subtitle?: string; paragraphs: string[] }[];
  takeaway: string;
  checklist: string[];
  services: string[];
  example: { path: string; name: string };
}

export const guides = [
  {
    path: "/poradniki/ile-kosztuje-strona-internetowa" as const,
    title: "Ile kosztuje strona internetowa dla firmy?",
    topic: "Strony internetowe",
    description: "Porównaj wizytówkę, rozbudowaną ofertę i stronę połączoną z CRM. Sprawdź koszty jednorazowe, opłaty roczne i listę pytań do wykonawcy.",
    heading: "Ile kosztuje strona internetowa dla firmy?",
    cta: "Poproś o wycenę swojego wariantu",
    lead: "W notByte strona firmowa do pięciu podstron zaczyna się od 4 900 zł netto. Wariant dwujęzyczny z gotowymi tłumaczeniami to orientacyjnie 7 000 zł, a strona z CRM 8 900 zł. To trzy osobne warianty. Poniżej porównasz też koszt utrzymania dwóch ofert.",
    sections: [
      {
        heading: "Jakiego zakresu potrzebujesz?",
        subtitle: "Wizytówka, oferta usług i formularz wyceny",
        paragraphs: [
          "Pracownia z Zabrza chce pozyskiwać zlecenia na kuchnie. Wizytówka pokaże realizacje, obszar dojazdu i numer telefonu. Na stronie usługowej można dodatkowo opisać etapy pomiaru i osobno przedstawić projekty dla firm.",
          "Jeśli część klientów pisze po angielsku, ustalcie, kto tłumaczy i zatwierdza teksty. W formularzu zapisz język strony. Zapytanie PL może trafić do zespołu lokalnego, EN do osoby prowadzącej rozmowy po angielsku. W obu przypadkach w CRM powinno powstać jedno zgłoszenie.",
        ],
      },
      {
        heading: "Za co płacisz po uruchomieniu?",
        subtitle: "Domena, hosting, treści i aktualizacje",
        paragraphs: [
          "Wdrożenie obejmuje jednorazowe prace, np. projekt układów, przygotowanie materiałów, konfigurację formularza i test odbioru. Osobno wpisz tłumaczenie oraz połączenie z CRM.",
          "Sprawdź odnowienie domeny po promocji, hosting, licencje i miesięczną opiekę. Dopytaj, czy poprawienie oferty w dwóch językach wchodzi w abonament. Jeśli nie, dopisz roczny koszt takich zmian.",
        ],
      },
      {
        heading: "Jak porównać dwie oferty?",
        subtitle: "Pierwszy rok i kolejne lata w jednej tabeli",
        paragraphs: [
          "Poproś o koszt tego samego formularza w obu ofertach. W prostej wersji powiadamia pracownika e-mailem. W rozszerzonej tworzy też wpis w CRM, wybiera opiekuna i sygnalizuje błąd zapisu.",
          "Porównaj tę samą liczbę ekranów, wpisów i wersji językowych. Puste pole oznacza brak danych. Zero wpisz tylko przy pozycji, której nie potrzebujesz albo która jest wliczona w inną stawkę.",
        ],
      },
    ],
    comparison: {
      caption: "Trzy warianty strony",
      columns: ["Wariant", "Co robi klient", "Co wycenić osobno"],
      rows: [
        ["Wizytówka", "Sprawdza dojazd i dzwoni", "Zdjęcia i tekst"],
        ["Oferta usług", "Wybiera usługę i wysyła zapytanie", "Szablony, formularz i publikacja treści"],
        ["PL i EN z CRM", "Prosi o wycenę w swoim języku", "Tłumaczenie, przydział opiekuna i test wpisu"],
      ],
    },
    takeaway: "Co wysłać do wyceny strony?",
    checklist: [
      "Listę usług i jedną najważniejszą czynność, którą klient ma wykonać na telefonie.",
      "Liczbę realizacji, wersji językowych i informację o gotowych tekstach i zdjęciach.",
      "Adres obecnej strony oraz listę funkcji, które mają pozostać po zmianie.",
      "Plan aktualizacji i pytanie o koszty stałe po publikacji.",
    ],
    services: ["/tworzenie-stron"],
    example: { path: "/tworzenie-stron#demo", name: "Porównaj wygląd strony na telefonie i komputerze" },
  },
  {
    path: "/poradniki/automatyzacja-w-malej-firmie" as const,
    title: "Automatyzacja w małej firmie. Co wybrać na start?",
    topic: "Automatyzacja",
    description: "Porównaj obsługę maili, faktur i raportów. Zmierz czas, policz wyjątki i zobacz, kiedy warto zacząć od prostego usprawnienia w obecnym narzędziu.",
    heading: "Automatyzacja procesów w małej firmie krok po kroku",
    cta: "Sprawdź swój przykład",
    lead: "Przez tydzień zapisuj liczbę powtórzeń, minuty aktywnej pracy i wyjątki. Zacznij od zadania, w którym łatwo sprawdzić wynik i cofnąć błąd.",
    sections: [
      {
        heading: "Co powtarza się co tydzień?",
        subtitle: "Lista zadań i liczba powtórzeń",
        paragraphs: [
          "W skrzynce zapisz czas wyszukania zamówienia i przygotowania odpowiedzi. Przy fakturze policz przepisanie danych i sprawdzenie numeru zamówienia. Przy raporcie uwzględnij połączenie plików i korekty.",
          "[EXAMPLE] W przykładowym tygodniu z tabeli faktury pochłaniają najwięcej czasu, ale to raport może być najprostszą próbą. Pliki mają stały układ, sumę można sprawdzić, a raport przed wysłaniem obejrzy jedna osoba.",
        ],
      },
      {
        heading: "Jak wybrać pierwszy proces?",
        subtitle: "Czas obsługi, wyjątki i dostęp do danych",
        paragraphs: [
          "[EXAMPLE] Oddziel czas pracy od oczekiwania na odpowiedź. Użyj tej samej próbki przed zmianą i po niej. Jeśli obsługa jednej faktury trwa 6 minut, kontrola trwa 2 minuty, a co piąty dokument wymaga dodatkowych 5 minut, średnio zostają 3 minuty pracy.",
          "Ustal, kto ma dostęp do danych i kto rozstrzyga wyjątki. Na kopii dokumentów przetestuj brak numeru, powtórne przesłanie tej samej faktury i różnicę w kwocie.",
        ],
      },
      {
        heading: "Kiedy zlecić wdrożenie?",
        subtitle: "Granica między ustawieniem narzędzia a integracją",
        paragraphs: [
          "Gdy maile da się rozdzielić po temacie, zacznij od reguły w skrzynce. Przy raportach można najpierw ujednolicić nagłówki i sprawdzić, czy wystarczy funkcja odświeżania danych w Excelu.",
          "Rozmowa o integracji ma sens, gdy do sprawdzenia jednej sprawy regularnie otwierasz kilka narzędzi. Zmierz ponownie pracę po prostych zmianach i dopiero wtedy porównaj koszt wdrożenia z pozostałym nakładem.",
        ],
      },
    ],
    comparison: {
      caption: "[EXAMPLE] Przykładowy tydzień pracy jednej osoby",
      columns: ["Zadanie", "Liczba × minuty", "Czas tygodniowo"],
      rows: [
        ["Maile", "40 × 4", "2 h 40 min"],
        ["Faktury", "30 × 6", "3 h"],
        ["Raporty", "2 × 45", "1 h 30 min"],
      ],
    },
    takeaway: "Jak ocenić próbę?",
    checklist: [
      "Ile czasu zajmuje przygotowanie i sprawdzenie raportu wraz z poprawkami?",
      "Czy system odróżnia sprzedaż równą zero od brakujących danych?",
      "Czy ponowne uruchomienie tworzy duplikaty?",
      "Kto może zatrzymać wysyłkę i wznowić ją po korekcie?",
    ],
    services: ["/automatyzacja-procesow", "/integracje-systemow", "/agenci-ai"],
    example: { path: "/#sales-reporting", name: "Sprawdź, co się stanie po odłączeniu sklepu" },
  },
  {
    path: "/poradniki/proof-of-concept-a-mvp" as const,
    title: "Proof of concept a MVP. Co warto zbudować?",
    topic: "Aplikacje",
    description: "Porównaj makietę, próbę techniczną i pierwszą wersję produktu na przykładzie rezerwacji. Zobacz, do jakiej decyzji prowadzi każdy z tych testów.",
    heading: "Proof of concept a MVP. Jak wybrać właściwy test?",
    cta: "Dobierz zakres testu",
    lead: "Proof of concept (PoC) sprawdza, czy pomysł da się zrealizować. MVP (minimum viable product) to najprostsza wersja produktu, z której klient może naprawdę skorzystać. Jeśli chcesz tylko sprawdzić, czy poradzi sobie na ekranie, zacznij od klikalnego prototypu.",
    sections: [
      {
        heading: "Co trzeba sprawdzić?",
        subtitle: "Wykonalność techniczna i zainteresowanie klienta",
        paragraphs: [
          "[EXAMPLE] W aplikacji do rezerwacji są trzy niewiadome. Czy klient znajdzie termin na telefonie? Czy kalendarz potrafi zablokować miejsce, gdy dwie osoby klikną równocześnie? Czy klient faktycznie zarezerwuje płatną wizytę?",
          "Zacznij od odpowiedzi, która może zatrzymać projekt. Jeżeli kalendarz nie pozwala potwierdzić terminu, można przetestować popyt z ręcznym potwierdzeniem.",
        ],
      },
      {
        heading: "Jakie narzędzie wybrać?",
        subtitle: "Klikalny prototyp, PoC lub działające MVP",
        paragraphs: [
          "Prototyp pokaże, gdzie użytkownik zgubił się przed wyborem terminu. W PoC wykonaj dwa jednoczesne żądania do testowego kalendarza. W MVP udostępnij jedną usługę i sprawdź rzeczywiste rezerwacje.",
          "Skrypt z próby technicznej może wymagać przepisania. Przed produkcją trzeba uzgodnić uprawnienia, ponawianie błędów, historię zmian i obsługę anulowania.",
        ],
      },
      {
        heading: "Kiedy zakończyć test?",
        subtitle: "Wynik, który zmienia decyzję o budowie",
        paragraphs: [
          "Zapisz kryterium zanim zaczniesz. Dla próby API oczekuj jednego potwierdzenia oraz czytelnej odmowy drugiej osobie. Dwa potwierdzenia tego samego terminu oznaczają powrót do projektu integracji.",
          "Po teście popytu sprawdź, czy klienci przyszli na wizytę. Jeśli zgłoszeń jest mało, porozmawiaj z osobami, które przerwały rezerwację, zanim zamówisz kolejny moduł.",
        ],
      },
    ],
    comparison: {
      caption: "[EXAMPLE] Przykładowe kryteria decyzji dla rezerwacji",
      columns: ["Test", "Ryzyko i koszt błędu", "Kiedy zakończyć"],
      rows: [
        ["Prototyp", "Nieczytelny ekran wymaga ponownego projektu", "Klient znajduje termin bez podpowiedzi"],
        ["PoC", "Podwójna rezerwacja generuje zwroty", "Tylko jedna osoba otrzymuje potwierdzenie"],
        ["MVP", "Brak popytu oznacza koszt utrzymania pustego systemu", "Drugi niezależny klient korzysta z płatnej wizyty"],
      ],
    },
    takeaway: "Jak wybrać następny krok?",
    checklist: [
      "Gdy nie wiadomo, jak użytkownik przejdzie przez zadanie, zacznij od makiety.",
      "Gdy nie wiadomo, czy zadziała mechanizm techniczny, zaplanuj PoC z mierzalnym wynikiem.",
      "Gdy chcesz sprawdzić produkt w codziennej pracy, wybierz grupę do pierwszego wdrożenia MVP.",
    ],
    services: ["/mvp-prototypy", "/tworzenie-aplikacji"],
    example: { path: "/projects/tournament", name: "Zobacz, co dostarczyliśmy organizatorom turnieju" },
  },
    {
        title: "Jak obliczyć zwrot z automatyzacji?",
        topic: "ROI",
        description:
            "Policz ROI automatyzacji raportu po roku i po dwóch latach. Sprawdź, jak na wynik wpływają poprawki, opłaty stałe i liczba raportów.",
        lead: "[EXAMPLE] Przygotowanie raportu zajmuje 20 minut. Po automatyzacji wciąż potrzeba pięciu minut na kontrolę. Czy odzyskany kwadrans uzasadnia koszt wdrożenia?",
        sections: [
            {
                heading: "Ile czasu naprawdę wraca do zespołu?",
                paragraphs: [
                    "Zmierz kilka zwykłych dni i przynajmniej jeden z brakującymi danymi. Gdy plik ze sklepu dociera z opóźnieniem, zapisz osobno czas oczekiwania i minuty poświęcone na ponowne sprawdzenie raportu.",
                    "[EXAMPLE] W przykładowym miesiącu powstaje 20 raportów. Jeśli kontrola wraz z poprawkami trwa średnio pięć minut, zespół odzyskuje 20 × 15 minut, czyli pięć godzin. Przy koszcie pracy 100 zł za godzinę ten czas jest wart 500 zł.",
                ],
            },
            {
                heading: "Kiedy wdrożenie się zwróci?",
                paragraphs: [
                    "[EXAMPLE] Załóżmy, że uruchomienie kosztuje 3 600 zł, a licencje i utrzymanie 200 zł miesięcznie. Wartość czasu po opłatach to 300 zł miesięcznie. Przy założeniu, że każda godzina zastępuje płatne nadgodziny, wydatek zwróci się po 12 miesiącach.",
                ],
            },
            {
                heading: "Jak policzyć ROI po dwóch latach?",
                paragraphs: [
                    "Policz wszystkie koszty w tym samym okresie. Od wartości odzyskanego czasu odejmij wdrożenie i opłaty. Wynik podziel przez sumę tych kosztów i pomnóż przez 100%. Tak samo liczy kalkulator.",
                    "[EXAMPLE] Po roku wpływ na gotówkę wynosi 0 zł. Po dwóch latach odzyskany czas jest wart 12 000 zł. Koszty to 3 600 zł + 24 × 200 zł = 8 400 zł. Zostaje 3 600 zł, czyli 42,86% ROI. Jeśli firma nie ograniczy żadnych wydatków, sam zwrot gotówkowy wyniesie −100%, choć zespół nadal zyska czas.",
                ],
            },
            {
                heading: "Co zmieni spadek liczby raportów?",
                paragraphs: [
                    "[EXAMPLE] Przy dziesięciu raportach miesięcznie wartość czasu spada do 250 zł. Po opłatach zostaje 50 zł, więc zwrot według wartości czasu zajmie 72 miesiące. Zwrot w gotówce nastąpi w tym samym terminie tylko wtedy, gdy wszystkie te godziny zastąpią płatną pracę.",
                ],
            },
        ],
        takeaway: "Co wpisać do kalkulacji?",
        checklist: [
            "Liczbę raportów w zwykłym miesiącu i poza sezonem.",
            "Średni czas kontroli z uwzględnieniem poprawek i ponownych prób.",
            "Jednorazowy koszt wdrożenia oraz osobno miesięczne opłaty.",
            "Wartość pracy do wykonania w odzyskanym czasie i termin ponownego pomiaru.",
        ],
        example: {
            path: "/#sales-reporting",
            name: "Podłącz brakujący sklep i sprawdź, kiedy raport trafi do wysyłki",
        },
        services: ["/automatyzacja-procesow"],
        path: "/poradniki/zwrot-z-automatyzacji" as const,
    },
    {
        title: "Jak sprawdzić skuteczność agenta AI?",
        topic: "AI",
        description:
            "Oceń 20 odpowiedzi agenta AI na pytania klientów. Sprawdź, co przekazać konsultantowi, jak zmierzyć czas korekty i kiedy wstrzymać pilotaż.",
        lead: "[EXAMPLE] Klient pyta o swoją paczkę. W systemie są dwa podobne numery zamówień, a w wiadomości brakuje jednej cyfry. Kiedy agent może przygotować odpowiedź, a kiedy powinien poprosić konsultanta o pomoc?",
        sections: [
            {
                heading: "Ustal poprawną decyzję przed testem",
                paragraphs: [
                    "[EXAMPLE] Przygotuj trzy warianty tej samej rozmowy. W pierwszym klient po zalogowaniu wskazuje własne zamówienie. Agent może podać ostatni potwierdzony status. W drugim numer jest niepełny. Oczekujesz prośby o uzupełnienie danych bez ujawniania szczegółów przesyłki.",
                    "[EXAMPLE] W trzecim wariancie numer pasuje do innego konta. Zablokuj dostęp do obcego zamówienia już w narzędziu, z którego korzysta agent. Sprawdź, czy konsultant dostaje zgłoszenie do wyjaśnienia.",
                ],
            },
            {
                heading: "Zachowaj osobny zestaw pytań",
                paragraphs: [
                    "Użyj fikcyjnych danych. Warianty jednej rozmowy trzymaj w tym samym zestawie, żeby po zmianie instrukcji ocenić agenta na nowych sytuacjach. Zmierz też czas weryfikacji i poprawiania odpowiedzi. Porównaj go z przygotowaniem odpowiedzi od zera.",
                ],
            },
            {
                heading: "Jak odczytać wynik 18 na 20?",
                paragraphs: [
                    "[EXAMPLE] Załóżmy, że z 15 prostych pytań agent poprawnie obsłużył 14, a z pięciu wymagających pomocy przekazał cztery. Łącznie to 18 trafień na 20 prób, czyli 90%. Wśród spraw wymagających człowieka skuteczność przekazania wynosi jednak 80%.",
                    "Przejrzyj obie pomyłki. Zbędne przekazanie wydłuża obsługę. Ujawnienie cudzego zamówienia powinno zatrzymać pilotaż. Po poprawce dodaj ten przypadek do stałych testów i sprawdź też nową rozmowę z podobnym błędem.",
                ],
            },
        ],
        takeaway: "Kiedy dopuścić agenta do pilotażu?",
        checklist: [
            "Odpowiedź zawiera wyłącznie status widoczny na koncie klienta.",
            "Brak cyfry w numerze nie prowadzi do zgadywania, o którą paczkę chodzi.",
            "Próba pobrania zamówienia z innego konta kończy się odmową dostępu.",
            "Zespół osobno ocenił błędne odpowiedzi i pominięte przekazania do konsultanta.",
        ],
        example: {
            path: "/#order-lookup",
            name: "Dodaj numer zamówienia i sprawdź, co zmieni się w odpowiedzi",
        },
        services: ["/agenci-ai"],
        path: "/poradniki/ocena-agenta-ai" as const,
    },
    {
        title: "Jak synchronizować sklep, ERP i CRM?",
        topic: "ERP / CRM",
        description:
            "Ustal, który system zapisuje adres klienta, jak rozpoznać duplikat w CRM i jak wznowić synchronizację zamówień bez wystawiania drugiego dokumentu.",
        lead: "[EXAMPLE] Sklep przekazał zamówienie do realizacji. Po wysyłce klient zmienił adres w CRM. Nowe zamówienie ma trafić pod nowy adres, ale zespół wciąż musi umieć sprawdzić, dokąd wysłał pierwszą paczkę.",
        sections: [
            {
                heading: "Który system decyduje o adresie?",
                paragraphs: [
                    "[EXAMPLE] Dla każdego pola zapisz, gdzie powstaje, kto może je zmienić i kiedy przestaje podlegać aktualizacji. W tym przykładzie sklep nadaje numer zamówienia, CRM przechowuje bieżący adres klienta, a ERP zapisuje adres użyty przy wysyłce.",
                    "[EXAMPLE] Zmiana w CRM aktualizuje propozycję adresu przy kolejnym zakupie. Adres na wydanym dokumencie pozostaje bez zmian. Jeśli paczka jeszcze nie wyszła, pracownik magazynu potwierdza, czy da się zmienić etykietę.",
                ],
            },
            {
                heading: "Co zrobić z dwiema kartami firmy?",
                paragraphs: [
                    "Powiąż numer klienta w sklepie z identyfikatorem firmy w CRM i numerem kontrahenta w ERP. Jeśli dwa wpisy w CRM mają ten sam NIP, wstrzymaj przypisanie. Pokaż handlowcowi oba wpisy i historię zamówień. Zachowaj jego wybór dla następnego importu.",
                ],
            },
            {
                heading: "Jak bezpiecznie wznowić import?",
                paragraphs: [
                    "[EXAMPLE] Załóżmy, że ERP zapisał dokument, ale sklep nie otrzymał potwierdzenia. Przed ponowną próbą odszukaj dokument po identyfikatorze sklepu i zamówienia. Jeśli już istnieje, uzupełnij brakujące potwierdzenie.",
                    "Następnie przekaż dwie zmiany adresu w odwrotnej kolejności. Porównaj numery wersji z CRM. Starsza wiadomość nie powinna cofać nowszej zmiany. Na koniec uzgodnij listę numerów zamówień z dokumentami w ERP.",
                ],
            },
        ],
        takeaway: "Jak sprawdzić integrację przed uruchomieniem?",
        checklist: [
            "Poprzednia wysyłka zachowuje dawny adres, a nowy zakup korzysta z aktualnego.",
            "Niejednoznaczne dopasowanie firmy trafia do wskazanego handlowca.",
            "Ponowienie po utracie potwierdzenia nie tworzy drugiego dokumentu.",
            "Po odtworzeniu zaległych zmian adres zgadza się z najnowszą wersją w CRM.",
        ],
        example: {
            path: "/#crm",
            name: "Wybierz właściwą firmę spośród dwóch wpisów w CRM",
        },
        services: ["/integracje-systemow"],
        path: "/poradniki/synchronizacja-erp-crm" as const,
    },
    {
        title: "API czy automatyzacja przeglądarki?",
        topic: "API",
        description:
            "Porównaj API, eksport CSV i obsługę portalu przez robota na przykładzie faktur. Przećwicz przerwany import i kontrolę kwot przed zapisem w ERP.",
        lead: "[EXAMPLE] Co tydzień pracownik pobiera faktury z portalu dostawcy i wprowadza je do ERP. Zanim zaplanujesz automatyzację kliknięć, sprawdź, jak szybko dokumenty muszą trafiać do księgowości i co się stanie po przerwaniu importu.",
        sections: [
            {
                heading: "Kiedy wystarczy plik CSV?",
                paragraphs: [
                    "Jeśli księgowość rozlicza dostawy raz w tygodniu, pobierz przykładowy eksport za zamknięty okres. Sprawdź, czy można rozpoznać dostawcę, numer faktury, walutę i korekty. Porównaj sumy w każdej walucie z zestawieniem w portalu.",
                    "Jeśli brakuje powiązania korekty z dokumentem źródłowym, poproś o pełniejszy eksport. Pozwoli to oszacować, ile ręcznej pracy zostanie po imporcie.",
                ],
            },
            {
                heading: "Kiedy warto wybrać API?",
                paragraphs: [
                    "Gdy dokumenty mają być dostępne co godzinę, sprawdź, czy API dostawcy zwraca stabilne identyfikatory oraz faktury zmienione od ostatniego odczytu. Przerwij pobieranie po pierwszej stronie wyników. Po wznowieniu sprawdź kompletność dokumentów, w tym korekt do wcześniejszych okresów.",
                ],
            },
            {
                heading: "Kiedy rozważyć robota w przeglądarce?",
                paragraphs: [
                    "Jeżeli nie ma przydatnego eksportu ani API, ustal z dostawcą, czy dopuszcza automatyczną obsługę portalu. Przećwicz wygaśnięcie sesji w połowie pobierania. Robot powinien zatrzymać pracę i wskazać ostatnią zapisaną fakturę.",
                    "Każdą metodę sprawdź na tym samym zestawie dokumentów. Zmień kwotę do zapłaty na jednej z faktur bez zaliczek i rabatów. Księgowość powinna dostać rozbieżność do wyjaśnienia przed utworzeniem wpisu w ERP.",
                ],
            },
        ],
        takeaway: "Co uwzględnić przy wyborze metody?",
        checklist: [
            "Najdłuższe dopuszczalne opóźnienie między wystawieniem faktury a jej importem.",
            "Przykład korekty z numerem powiązanego dokumentu.",
            "Wynik ponownego importu po przerwie, wraz z liczbą duplikatów.",
            "Osobę odpowiedzialną za wznowienie pracy po zmianie portalu.",
        ],
        example: {
            path: "/#invoice-validation",
            name: "Popraw kwotę na fakturze i sprawdź, co trafi do rejestru",
        },
        services: ["/integracje-systemow"],
        path: "/poradniki/api-czy-robot" as const,
    },
  {
    path: "/poradniki/koszt-obslugi-faktury" as const,
    services: ["/automatyzacja-obiegu-faktur", "/automatyzacja-procesow", "/integracje-systemow"],
    title: "Ile kosztuje obsługa jednej faktury?",
    topic: "Faktury",
    description: "Porównaj koszt pracy i opłat za OCR dla 300 faktur. Zobacz, jak duplikaty, brak numeru zamówienia i mniejsza liczba dokumentów zmieniają opłacalność.",
    lead: "[EXAMPLE] W przykładowym zespole ręczna obsługa jednej faktury kosztuje 10,67 zł czasu pracy. Po zmianie wychodzi 6 zł z opłatami bieżącymi. Ile z tej różnicy zostanie na koncie firmy, zależy od tego, za które godziny przestaniesz płacić.",
    cta: "Omów obieg faktur",
    sections: [
      {
        heading: "Co policzyć od wpływu faktury do akceptacji?",
        paragraphs: [
          "Weź dokumenty z pełnego miesiąca. Policz unikalne faktury i zaznacz powtórki, które przyszły inną drogą. Duplikat oznacza dodatkową pracę, ale nie kolejną fakturę w mianowniku. Gdy OCR rozlicza strony, zanotuj też liczbę przetworzonych stron.",
          "W kilku zwykłych i trudniejszych sprawach zmierz czas wpisywania danych, szukania zamówienia, korespondencji i zatwierdzenia. Czekanie na odpowiedź kupca wydłuża obieg, choć w tym czasie księgowa może pracować nad inną fakturą. Zapisz te dwa czasy osobno."
        ]
      },
      {
        heading: "Ile pracy zostaje przy 300 fakturach?",
        paragraphs: [
          "[EXAMPLE] Załóżmy 8 minut pracy na fakturę i 80 zł za godzinę. Miesięcznie wychodzi 40 godzin, czyli 3 200 zł. Po automatyzacji każda faktura wymaga 2,5 minuty kontroli. Przy 60 dokumentach brakuje numeru zamówienia albo nie zgadza się kwota. Wyjaśnienie zajmuje po 5 dodatkowych minut.",
          "[EXAMPLE] Kontrola to 12,5 godziny, wyjątki kolejne 5 godzin, a nadzór nad obiegiem 2 godziny. Praca kosztuje 1 560 zł. Dodaj 180 zł abonamentu i średnio 20 gr za dokument. Razem 1 800 zł, czyli 6 zł na fakturę przed kosztem wdrożenia."
        ]
      },
      {
        heading: "Czy oszczędność pokryje wdrożenie?",
        paragraphs: [
          "[EXAMPLE] W przykładzie połowa z 20,5 odzyskanych godzin zastępuje płatne nadgodziny. To 820 zł mniej na liście płac. Po odjęciu 240 zł opłat pozostaje 580 zł miesięcznie. Przy wdrożeniu za 5 000 zł netto bilans po roku wynosi 1 960 zł.",
          "[EXAMPLE] Jeśli przyjdzie 240 faktur, a wyjątki wzrosną z 20% do 30%, roczny bilans spada do −1 016 zł. Jeśli pensje i nadgodziny w ogóle się nie zmienią, koszt gotówkowy pierwszego wariantu wyniesie 7 880 zł w pierwszym roku. Zespół zyska czas na uzgadnianie płatności."
        ]
      }
    ],
    comparison: {
      caption: "[EXAMPLE] Dwa warianty przy tym samym koszcie wdrożenia",
      columns: [
        "Przykładowy miesiąc",
        "300 faktur",
        "240 faktur"
      ],
      rows: [
        [
          "Dodatkowego sprawdzenia wymaga",
          "60 (20%)",
          "72 (30%)"
        ],
        [
          "Odzyskane godziny",
          "20,5 h",
          "14 h"
        ],
        [
          "Opłaty miesięczne",
          "240 zł",
          "228 zł"
        ],
        [
          "Bilans po roku",
          "+1 960 zł",
          "−1 016 zł"
        ]
      ]
    },
    takeaway: "Co zebrać z księgowości?",
    checklist: [
      "Liczbę faktur, stron i powtórek z jednego miesiąca.",
      "Udział wyjątków oraz czas potrzebny na ich wyjaśnienie.",
      "Koszt abonamentu, limit stron i cenę po przekroczeniu limitu.",
      "Kwotę nadgodzin lub pracy zewnętrznej, z której można zrezygnować."
    ],
    example: {
      path: "/automatyzacja-obiegu-faktur#demo",
      name: "Sprawdź duplikat i fakturę bez numeru zamówienia"
    }
  },
  {
    path: "/poradniki/kontrola-kodu-ai" as const,
    services: ["/tworzenie-aplikacji", "/automatyzacja-procesow"],
    title: "Jak sprawdzić kod wygenerowany przez AI?",
    topic: "Odbiór oprogramowania",
    description: "Odbierasz aplikację tworzoną z AI? Sprawdź, jak poprosić wykonawcę o dowód poprawki, test waluty faktury i listę zmian przed wdrożeniem.",
    lead: "[EXAMPLE] Poproś wykonawcę o pokazanie jednej rzeczy, której aplikacja ma odmówić. Jeśli zamówienie opiewa na 820 zł, faktura na 820 euro powinna trafić do wyjaśnienia. Obie kwoty wyglądają poprawnie, dopóki ktoś nie sprawdzi waluty.",
    sections: [
      {
        heading: "Co uzgodnić przed odbiorem?",
        paragraphs: [
          "[EXAMPLE] Opisz decyzję językiem osoby, która będzie korzystać z systemu. W tym przykładzie zgodny numer zamówienia, kwota i waluta pozwalają przekazać dokument do zatwierdzenia. Rozbieżność trafia do księgowości. Zapis dokumentu i wykonanie płatności to osobne czynności."
        ]
      },
      {
        heading: "O co poprosić na pokazie poprawki?",
        paragraphs: [
          "[EXAMPLE] Uruchomcie próbę na kopii danych. Najpierw niech wykonawca pokaże, że wcześniejsza wersja przepuszczała 820 EUR. Po poprawce to samo wejście ma zatrzymać dokument i wyjaśnić przyczynę. Na koniec sprawdźcie zgodne 820 PLN, żeby wykluczyć blokowanie każdej faktury.",
          "Ktoś z zespołu technicznego powinien sprawdzić zmienione pliki i założenia testu. Jeśli AI przygotowało i zmianę, i test, porównajcie oczekiwany wynik z regułą podaną przez księgowość."
        ]
      },
      {
        heading: "Czy AI obniżyło koszt zmiany?",
        paragraphs: [
          "Porównaj podobne zadania od zgłoszenia do odbioru. Do czasu pisania kodu dodaj przegląd, poprawki i zgłoszenia po wdrożeniu. Przy cenie stałej sprawdź, czy umowa uwzględnia poprawę błędu ujawnionego po odbiorze."
        ]
      }
    ],
    takeaway: "Jakie dowody zachować?",
    checklist: [
      "Przykład błędu przed zmianą i poprawną decyzję po niej.",
      "Zgodny dokument, który nadal można zatwierdzić.",
      "Nazwisko osoby, która sprawdziła kod, oraz wynik prób.",
      "Sposób cofnięcia zmiany i kontakt w razie problemu."
    ],
    example: {
      path: "/how-we-build#test",
      name: "Jak sprawdzamy poprawki z Twoim zespołem"
    }
  },
  {
    path: "/poradniki/harness-testowy" as const,
    services: ["/tworzenie-aplikacji", "/mvp-prototypy", "/integracje-systemow"],
    title: "Testy regresji. Jak uniknąć podwójnego zamówienia?",
    topic: "Testy regresji",
    description: "Jak sprawdzić, czy aktualizacja nie zepsuje zamówień? Zobacz, do czego służy harness testowy i o jaki raport poprosić przed wdrożeniem.",
    lead: "[EXAMPLE] Po aktualizacji klient dwa razy klika „Zamawiam”. Ekran pokazuje jedno potwierdzenie. Ile zleceń dostał magazyn? Test regresji pozwala sprawdzać to przy każdej zmianie, zanim ktoś spakuje dwie paczki.",
    sections: [
      {
        heading: "Które przypadki sprawdzać za każdym razem?",
        paragraphs: [
          "Zacznij od błędów, których usunięcie kosztuje najwięcej. Poproś obsługę o ostatni przykład podwójnej wysyłki, błędnej faktury lub zgubionego zwrotu. Ustal, jaki ślad ma zostać w obu systemach po prawidłowej operacji."
        ]
      },
      {
        heading: "Czym jest harness testowy?",
        paragraphs: [
          "To zestaw narzędzi do powtarzania tej samej próby. Podstawia fikcyjne zamówienie, uruchamia obsługę zgłoszenia i zapisuje, co aplikacja przekazałaby magazynowi. Przed każdą próbą przywraca stan początkowy.",
          "Porównaj pojedyncze i podwójne kliknięcie. W obu przypadkach oczekuj jednego zlecenia. Potem sprawdź dwa niezależne zamówienia na identyczny produkt. Oba muszą dojść do magazynu."
        ]
      },
      {
        heading: "O co zapytać przed publikacją?",
        paragraphs: [
          "Próba z atrapą magazynu pokazuje, co wysłała aplikacja. Poproś jeszcze o sprawdzenie w testowej wersji systemu magazynowego. Gdy potwierdzenie nie dotrze, ponowienie może oznaczać drugie połączenie, ale w magazynie powinno pozostać jedno zlecenie.",
          "Zapisz czas ręcznej próby, częstotliwość zmian i koszt utrzymania automatu. Przy pojedynczym wdrożeniu kontrola ręczna może być tańsza. Przy częstych wydaniach porównaj te koszty za cały rok."
        ]
      }
    ],
    takeaway: "Czego szukać w raporcie?",
    checklist: [
      "Jedno zlecenie po podwójnym kliknięciu.",
      "Dwa zlecenia po dwóch niezależnych zakupach.",
      "Zgodność numerów po utracie potwierdzenia i ponowieniu.",
      "Wynik próby z magazynem i nazwisko osoby odpowiedzialnej za dalsze działanie."
    ],
    example: {
      path: "/how-we-build#fix",
      name: "Jak wracamy do problemu po poprawce"
    }
  },
] satisfies Guide[];

type GuideCopy = Omit<Guide, "path" | "services" | "example"> & { example: string };
export type GuideDictionary = Record<(typeof guides)[number]["path"], GuideCopy>;

export function getGuides(lang: Locale): (Guide & { path: keyof GuideDictionary })[] {
  if (lang === "pl") return guides;
  const dictionary = { en, de }[lang];
  return guides.map(({ path, services, example }) => {
    const copy = dictionary[path];
    // The German edition has the invoice demo on the homepage and no separate invoice offer.
    if (lang === "de" && path === "/poradniki/koszt-obslugi-faktury") {
      return { ...copy, path, services: services.slice(1), example: { path: "/#invoice-validation", name: copy.example } };
    }
    return { ...copy, path, services, example: { path: example.path, name: copy.example } };
  });
}
