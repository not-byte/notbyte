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
    lead: "Żeby porównać koszt strony firmowej, poproś o ten sam zakres w dwóch ofertach. Wpisz kwoty netto w PLN do tabeli poniżej i sprawdź, ile zapłacisz na starcie oraz w kolejnym roku.",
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
          "W poniższym przykładzie faktury pochłaniają najwięcej czasu, ale to raport może być najprostszą próbą. Pliki mają stały układ, sumę można sprawdzić, a raport przed wysłaniem obejrzy jedna osoba.",
        ],
      },
      {
        heading: "Jak wybrać pierwszy proces?",
        subtitle: "Czas obsługi, wyjątki i dostęp do danych",
        paragraphs: [
          "Oddziel czas pracy od oczekiwania na odpowiedź. Użyj tej samej próbki przed zmianą i po niej. Jeśli obsługa jednej faktury trwa 6 minut, kontrola trwa 2 minuty, a co piąty dokument wymaga dodatkowych 5 minut, średnio zostają 3 minuty pracy.",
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
      caption: "Przykładowy tydzień pracy jednej osoby",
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
    lead: "PoC odpowiada na pytanie, czy rozwiązanie jest wykonalne. MVP sprawdza, czy klient z niego skorzysta. Gdy problemem jest sam układ ekranu, zacznij od prototypu.",
    sections: [
      {
        heading: "Co trzeba sprawdzić?",
        subtitle: "Wykonalność techniczna i zainteresowanie klienta",
        paragraphs: [
          "W aplikacji do rezerwacji są trzy niewiadome. Czy klient znajdzie termin na telefonie? Czy kalendarz potrafi zablokować miejsce, gdy dwie osoby klikną równocześnie? Czy klient faktycznie zarezerwuje płatną wizytę?",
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
      caption: "Przykładowe kryteria decyzji dla rezerwacji",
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
        lead: "Przygotowanie raportu zajmuje 20 minut. Po automatyzacji wciąż potrzeba pięciu minut na kontrolę. Czy odzyskany kwadrans uzasadnia koszt wdrożenia?",
        sections: [
            {
                heading: "Ile czasu naprawdę wraca do zespołu?",
                paragraphs: [
                    "Zmierz kilka zwykłych dni i przynajmniej jeden z brakującymi danymi. Gdy plik ze sklepu dociera z opóźnieniem, zapisz osobno czas oczekiwania i minuty poświęcone na ponowne sprawdzenie raportu.",
                    "W przykładowym miesiącu powstaje 20 raportów. Jeśli kontrola wraz z poprawkami trwa średnio pięć minut, zespół odzyskuje 20 × 15 minut, czyli pięć godzin. Przy koszcie pracy 100 zł za godzinę ten czas jest wart 500 zł.",
                ],
            },
            {
                heading: "Kiedy wdrożenie się zwróci?",
                paragraphs: [
                    "Załóżmy, że uruchomienie kosztuje 3 600 zł, a licencje i utrzymanie 200 zł miesięcznie. Po odjęciu opłat zostaje 300 zł korzyści miesięcznie. Podziel 3 600 zł przez 300 zł, a otrzymasz okres zwrotu równy 12 miesiącom.",
                ],
            },
            {
                heading: "Co oznacza 100% ROI po dwóch latach?",
                paragraphs: [
                    "Liczymy prosty zwrot z początkowej inwestycji. Od sumy miesięcznych korzyści po opłatach odejmij koszt uruchomienia. Wynik podziel przez koszt uruchomienia i pomnóż przez 100%.",
                    "Po roku 12 × 300 zł pokrywa koszt wdrożenia, więc ROI wynosi 0%. Po dwóch latach zostaje 24 × 300 zł − 3 600 zł = 3 600 zł. To 100% zwrotu z początkowej kwoty w ciągu dwóch lat.",
                ],
            },
            {
                heading: "Co zmieni spadek liczby raportów?",
                paragraphs: [
                    "Przy dziesięciu raportach miesięcznie wartość czasu spada do 250 zł. Po opłatach zostaje 50 zł, więc zwrot zajmie 72 miesiące. Oba warianty zakładają stałe koszty i wykorzystanie całego odzyskanego czasu. Jeśli stała pensja się nie zmieni, wskaż, jakie zadanie pracownik przejmie w wolnych godzinach.",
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
            name: "Odłącz sklep i sprawdź, co wstrzymuje wysyłkę raportu",
        },
        services: ["/automatyzacja-procesow"],
        path: "/poradniki/zwrot-z-automatyzacji" as const,
    },
    {
        title: "Jak sprawdzić skuteczność agenta AI?",
        topic: "AI",
        description:
            "Przetestuj agenta AI na pytaniach o dostawę. Zobacz, jak ocenić 20 odpowiedzi, wykryć pomyłki w numerach zamówień i ustalić warunki pilotażu.",
        lead: "Klient pyta o swoją paczkę. W systemie są dwa podobne numery zamówień, a w wiadomości brakuje jednej cyfry. Kiedy agent może przygotować odpowiedź, a kiedy powinien poprosić konsultanta o pomoc?",
        sections: [
            {
                heading: "Ustal poprawną decyzję przed testem",
                paragraphs: [
                    "Przygotuj trzy warianty tej samej rozmowy. W pierwszym klient po zalogowaniu wskazuje własne zamówienie. Agent może podać ostatni potwierdzony status. W drugim numer jest niepełny. Oczekujesz prośby o uzupełnienie danych bez ujawniania szczegółów przesyłki.",
                    "W trzecim wariancie numer pasuje do innego konta. Zablokuj dostęp do obcego zamówienia już w narzędziu, z którego korzysta agent. Sprawdź, czy konsultant dostaje zgłoszenie do wyjaśnienia.",
                ],
            },
            {
                heading: "Zachowaj osobny zestaw pytań",
                paragraphs: [
                    "Użyj fikcyjnych danych i zachowaj relacje między kontami a przesyłkami. Warianty jednej rozmowy trzymaj w tym samym zestawie, żeby po zmianie instrukcji ocenić agenta na nowych sytuacjach. Zapisz oczekiwany status paczki na chwilę testu.",
                ],
            },
            {
                heading: "Jak odczytać wynik 18 na 20?",
                paragraphs: [
                    "Załóżmy, że z 15 prostych pytań agent poprawnie obsłużył 14, a z pięciu wymagających pomocy przekazał cztery. Łącznie to 18 trafień na 20 prób, czyli 90%. Wśród spraw wymagających człowieka skuteczność przekazania wynosi jednak 80%.",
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
            name: "Usuń numer zamówienia i sprawdź, kiedy sprawę przejmuje konsultant",
        },
        services: ["/agenci-ai"],
        path: "/poradniki/ocena-agenta-ai" as const,
    },
    {
        title: "Jak synchronizować sklep, ERP i CRM?",
        topic: "ERP / CRM",
        description:
            "Ustal, który system zapisuje adres klienta, jak rozpoznać duplikat w CRM i jak wznowić synchronizację zamówień bez wystawiania drugiego dokumentu.",
        lead: "Sklep przekazał zamówienie do realizacji. Po wysyłce klient zmienił adres w CRM. Nowe zamówienie ma trafić pod nowy adres, ale zespół wciąż musi umieć sprawdzić, dokąd wysłał pierwszą paczkę.",
        sections: [
            {
                heading: "Który system decyduje o adresie?",
                paragraphs: [
                    "Dla każdego pola zapisz, gdzie powstaje, kto może je zmienić i kiedy przestaje podlegać aktualizacji. W tym przykładzie sklep nadaje numer zamówienia, CRM przechowuje bieżący adres klienta, a ERP zapisuje adres użyty przy wysyłce.",
                    "Zmiana w CRM aktualizuje propozycję adresu przy kolejnym zakupie. Adres na wydanym dokumencie pozostaje bez zmian. Jeśli paczka jeszcze nie wyszła, pracownik magazynu potwierdza, czy da się zmienić etykietę.",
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
                    "Załóżmy, że ERP zapisał dokument, ale sklep nie otrzymał potwierdzenia. Przed ponowną próbą odszukaj dokument po identyfikatorze sklepu i zamówienia. Jeśli już istnieje, uzupełnij brakujące potwierdzenie.",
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
            name: "Powiel wpis w CRM i sprawdź, kto wybiera właściwą firmę",
        },
        services: ["/integracje-systemow"],
        path: "/poradniki/synchronizacja-erp-crm" as const,
    },
    {
        title: "API czy automatyzacja przeglądarki?",
        topic: "API",
        description:
            "Porównaj API, eksport CSV i obsługę portalu przez robota na przykładzie faktur. Przećwicz przerwany import i kontrolę kwot przed zapisem w ERP.",
        lead: "Co tydzień pracownik pobiera faktury z portalu dostawcy i wprowadza je do ERP. Zanim zaplanujesz automatyzację kliknięć, sprawdź, jak szybko dokumenty muszą trafiać do księgowości i co się stanie po przerwaniu importu.",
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
            name: "Zmień kwotę na fakturze i sprawdź, co zobaczy księgowość",
        },
        services: ["/integracje-systemow"],
        path: "/poradniki/api-czy-robot" as const,
    },
    {
        title: "Jak sprawdzić kod wygenerowany przez AI?",
        topic: "Code review",
        description:
            "Sprawdź kod wygenerowany przez AI na przykładzie wyniku meczu. Odtwórz błąd w punktacji gości i zobacz, jak udokumentować poprawkę.",
        lead: "Oficjalny wynik to 82–76, a w szkicu relacji widnieje 82–78. Zwycięzca się zgadza, punkty gospodarzy też. Jak wykazać, że kod wygenerowany przez AI przepuszcza właśnie taki błąd?",
        sections: [
            {
                heading: "Zapisz regułę językiem redaktora",
                paragraphs: [
                    "Redaktor może zatwierdzić wpis, gdy punkty obu drużyn zgadzają się z oficjalnym protokołem tego meczu. Jeśli organizator jeszcze nie zatwierdził wyniku, szkic powinien poczekać. Te dwa warunki dają recenzentowi punkt odniesienia do oceny kodu i testów.",
                ],
            },
            {
                heading: "Najpierw pokaż, że test zawodzi",
                paragraphs: [
                    "W kontrolowanej próbie uruchom wersję sprawdzającą wyłącznie punkty gospodarzy. Podaj protokół 82–76 i szkic 82–78. Test ma wymagać zablokowania szkicu. Jeśli program dopuszcza go do akceptacji, test powinien zgłosić błąd.",
                    "Sprawdź komunikat. Awaria podczas wczytywania protokołu również przerwie test, ale nie pokaże, czy program porównał punkty gości. W raporcie powinny znaleźć się obie pary liczb oraz oczekiwana i faktyczna decyzja.",
                ],
            },
            {
                heading: "Zmień tylko jedną rzecz naraz",
                paragraphs: [
                    "Po poprawce powtórz próbę i sprawdź jeszcze 83–76. W tym przypadku różnią się wyłącznie punkty gospodarzy. Podaj też prawidłowe 82–76, żeby wykluczyć rozwiązanie blokujące każdy wpis.",
                    "Na koniec wycofaj oficjalny wynik. Redaktor powinien zobaczyć, że czeka na potwierdzenie. Przed połączeniem zmian przejrzyj, czy poprawka pozostawia protokół bez zmian i czy testy korzystają z niezależnie zapisanych oczekiwań.",
                ],
            },
        ],
        takeaway: "Co dołączyć do przeglądu kodu?",
        checklist: [
            "Przykład 82–78 z opisem błędnej decyzji przed poprawką.",
            "Wynik prób 82–78 i 83–76 po zmianie, z blokadą obu szkiców.",
            "Potwierdzenie, że zgodny wpis 82–76 trafia do redaktora.",
            "Osobny wynik próby bez zatwierdzonego protokołu.",
        ],
        example: {
            path: "/how-we-build#test",
            name: "Zobacz, jak test wykrywa błąd wyniku",
        },
        services: ["/tworzenie-aplikacji"],
        path: "/poradniki/kontrola-kodu-ai" as const,
    },
    {
        title: "Czym jest harness testowy?",
        topic: "Test harness",
        description:
            "Harness testowy pozwala powtarzać próby na kontrolowanych danych. Zobacz, jak sprawdzić akceptację wpisu i liczbę wysyłek bez publikacji w sieci.",
        lead: "Harness testowy to zestaw narzędzi, który przygotowuje dane, uruchamia sprawdzany fragment aplikacji i porównuje jego zachowanie z oczekiwaniami. Przydaje się, gdy każda prawdziwa próba wysłałaby wiadomość lub opublikowała wpis.",
        sections: [
            {
                heading: "Jak przygotować próbę publikacji?",
                paragraphs: [
                    "Załóżmy, że redakcja chce sprawdzać relacje z meczów. Przygotuj kopię protokołu z wynikiem 82–76, treść szkicu i informację o decyzji redaktora. W miejsce usługi publikacji podłącz lokalną funkcję, która zapisuje każde wywołanie i przekazaną treść.",
                    "Przed każdą próbą wyczyść historię wywołań i odtwórz początkowy stan szkicu. Jeśli zmiana kolejności testów wpływa na wynik, sprawdź, czy poprzednia próba zostawiła zapisaną akceptację.",
                ],
            },
            {
                heading: "Jakiego śladu szukać po próbie?",
                paragraphs: [
                    "Dla błędnego szkicu 82–78 historia ma być pusta. Prawidłowy szkic również czeka na zgodę redaktora. Dopiero po zatwierdzeniu wpisu oczekujesz jednego wywołania z odpowiednią treścią i identyfikatorem meczu.",
                    "Spróbuj kliknąć akceptację drugi raz. Przy jednym zatwierdzonym wpisie licznik powinien nadal wskazywać jeden. Taki test wykryje podwójną wysyłkę nawet wtedy, gdy ekran pokazuje poprawny komunikat.",
                ],
            },
            {
                heading: "Co pozostaje do sprawdzenia?",
                paragraphs: [
                    "Lokalna funkcja potwierdza zamiar wysyłki. Żeby sprawdzić, czy zewnętrzny serwis przyjmie dane, wykonaj osobną próbę integracyjną w jego środowisku testowym. Uwzględnij odmowę przyjęcia wpisu i sprawdź, czy redaktor widzi przyczynę.",
                ],
            },
        ],
        takeaway: "Po czym poznać powtarzalny test?",
        checklist: [
            "Dane początkowe można odtworzyć bez ręcznego ustawiania aplikacji.",
            "Historia wysyłek jest pusta przed każdą próbą.",
            "Raport pokazuje liczbę wywołań i przekazaną treść.",
            "Zmiana kolejności prób nie zmienia ich wyników.",
        ],
        example: {
            path: "/how-we-build#test",
            name: "Zobacz, jak trzeci test wykrywa błąd w punktach gości",
        },
        services: ["/mvp-prototypy"],
        path: "/poradniki/harness-testowy" as const,
    },
] satisfies Guide[];

type GuideCopy = Omit<Guide, "path" | "services" | "example"> & { example: string };
export type GuideDictionary = Record<(typeof guides)[number]["path"], GuideCopy>;

export function getGuides(lang: Locale): (Guide & { path: keyof GuideDictionary })[] {
  if (lang === "pl") return guides;
  const dictionary = { en, de }[lang];
  return guides.map(({ path, services, example }) => {
    const copy = dictionary[path];
    return { ...copy, path, services, example: { path: example.path, name: copy.example } };
  });
}
