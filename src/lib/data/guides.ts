import type { Locale } from "@/lib/i18n";
import type { PageInfo } from "@/lib/metadata";
import de from "./guides.de";
import en from "./guides.en";

export interface Guide extends PageInfo {
    topic: string;
    lead: string;
    sections: { heading: string; paragraphs: string[] }[];
    takeaway: string;
    checklist: string[];
    services: string[];
    example: { path: string; name: string };
}

export const guides = [
    {
        path: "/poradniki/ile-kosztuje-strona-internetowa" as const,
        title: "Jak porównać wyceny strony firmowej?",
        topic: "Strony internetowe",
        description:
            "Jak porównać dwie wyceny strony firmowej? Rozdziel koszt projektu, treści, integracji i późniejszego utrzymania. Skorzystaj z listy pytań do wykonawcy.",
        lead: "Dwie firmy mogą zaproponować tę samą liczbę podstron i wycenić zupełnie inny zakres pracy. Żeby porównać oferty, opisz najpierw, co ma zrobić klient i kto będzie aktualizował stronę.",
        sections: [
            {
                heading: "Która oferta kosztuje mniej po roku?",
                paragraphs: [
                    "Przykład obliczeniowy, nie cennik notByte. Wariant A kosztuje 6 000 zł na start i 350 zł miesięcznie. Wariant B kosztuje 8 000 zł na start i 150 zł miesięcznie. Przy identycznym zakresie w pierwszym roku zapłacisz odpowiednio 10 200 zł i 9 800 zł. Po dziesięciu miesiącach koszty się zrównują. Sprawdź jeszcze, czy obie kwoty obejmują hosting, aktualizacje i tę samą liczbę godzin wsparcia.",
                ],
            },
            {
                heading: "Zacznij od jednego zapytania",
                paragraphs: [
                    "Wyobraź sobie zakład stolarski, który wykonuje kuchnie na wymiar. Klient chce obejrzeć podobną realizację, sprawdzić, czy ekipa dojeżdża do Gliwic, i umówić pomiar. Prosta strona z galerią, opisem obszaru pracy i linkiem do telefonu pozwoli mu to zrobić.",
                    "Teraz dodaj możliwość przesłania rzutu kuchni i wybrania wolnego terminu. Trzeba ustalić, jakie pliki będzie można przesłać, gdzie trafią, jak pobrać dostępne terminy i co zrobić, gdy dwie osoby wybiorą tę samą godzinę. Liczba podstron może pozostać taka sama.",
                ],
            },
            {
                heading: "Policz różne układy i materiały",
                paragraphs: [
                    "Dwanaście realizacji może korzystać z jednego szablonu. Projektant przygotowuje układ raz, ale ktoś nadal musi wybrać zdjęcia, opisać zakres prac i uzupełnić każdą realizację. Zapytaj, ile wpisów obejmuje oferta i kto przygotowuje treść.",
                    "Jeśli co tydzień dochodzi nowa kuchnia, przyda się panel do samodzielnej edycji. Jeśli zmiany robisz raz w roku, porównaj koszt panelu z jednorazową aktualizacją przez wykonawcę.",
                ],
            },
            {
                heading: "Porównaj koszt pierwszego roku",
                paragraphs: [
                    "Do ceny projektu i wdrożenia dodaj przygotowanie materiałów, domenę, hosting, płatne dodatki oraz zaplanowane aktualizacje. Opłaty miesięczne przelicz na dwanaście miesięcy. Sprawdź też cenę odnowienia domeny po promocji.",
                    "Poproś o osobną wycenę podstawowej strony i dodatków. Gdy budżet jest ograniczony, można najpierw uruchomić galerię oraz kontakt, a rezerwacje dołożyć po sprawdzeniu, jak często klienci pytają o pomiar online.",
                ],
            },
        ],
        takeaway: "Co wysłać do wyceny strony?",
        checklist: [
            "Listę usług i jedną najważniejszą czynność, którą klient ma wykonać na telefonie.",
            "Liczbę realizacji, wersji językowych i informację o gotowych tekstach i zdjęciach.",
            "Adres obecnej strony oraz listę funkcji, które mają pozostać po zmianie.",
            "Plan aktualizacji i pytanie o koszty stałe po publikacji.",
        ],
        services: ["/tworzenie-stron"],
        example: {
            path: "/tworzenie-stron#demo",
            name: "Wypróbuj sprawdzanie długości wiadomości w formularzu",
        },
    },
    {
        path: "/poradniki/automatyzacja-w-malej-firmie" as const,
        title: "Automatyzacja procesów w małej firmie. Od czego zacząć?",
        topic: "Automatyzacja",
        description:
            "Na przykładzie raportu sprzedaży policz czas pracy, uwzględnij wyjątki i zaplanuj małą próbę automatyzacji bez zmiany wszystkich systemów.",
        lead: "Wybierz zadanie, którego początek i wynik da się jednoznacznie opisać. Zbieranie sprzedaży z kilku sklepów to dobry przykład. Wiadomo, jakie dane mają przyjść i jak sprawdzić gotowy raport.",
        sections: [
            {
                heading: "Przez tydzień zapisuj także poprawki",
                paragraphs: [
                    "Pracownik otwiera pliki ze sklepów, ujednolica nazwy kolumn, odejmuje zwroty, sprawdza sumy i wysyła raport. W środę brakuje pliku z jednego sklepu, więc wraca do zadania po południu. Zapisz czas obu podejść. Zaznacz też, ile trwało samo oczekiwanie na plik.",
                    "Oddziel czynności, które można opisać regułą, od decyzji wymagających rozmowy. Program może sprawdzić, czy wpłynęły wszystkie pliki. To kierownik decyduje, czy wyjątkowo wysłać niepełne zestawienie.",
                ],
            },
            {
                heading: "Oszacuj, ile pracy faktycznie zostanie",
                paragraphs: [
                    "Załóżmy, że zespół przygotowuje 20 raportów miesięcznie. Przy 30 minutach na raport poświęca na nie 10 godzin. Jeśli po automatyzacji nadal potrzeba 5 minut na sprawdzenie każdego raportu i 20 minut miesięcznie na wyjątki, zostają 2 godziny pracy.",
                    "Różnica to 8 godzin miesięcznie w tym scenariuszu. Podstaw własny koszt godziny pracy i odejmij opłaty za narzędzia oraz utrzymanie. Jeżeli różnica jest niewielka, zacznij od wspólnego szablonu plików i powtórz pomiar.",
                ],
            },
            {
                heading: "Przetestuj sytuację, której nie ma w instrukcji",
                paragraphs: [
                    "Uruchom próbę na kopii danych. Sprawdź zwykły dzień, brak pliku i ponowne przesłanie tej samej sprzedaży. Dla każdej sytuacji zapisz oczekiwany wynik oraz osobę, która dostanie powiadomienie.",
                    "Przez pierwsze cykle porównuj oba raporty przed wysyłką. Jeśli sumy się różnią, znajdź konkretną pozycję i uzupełnij regułę. Dopiero po wyjaśnieniu różnic zdecyduj o automatycznej wysyłce.",
                ],
            },
        ],
        takeaway: "Jak ocenić próbę?",
        checklist: [
            "Ile czasu zajmuje przygotowanie i sprawdzenie raportu wraz z poprawkami?",
            "Czy system odróżnia sprzedaż równą zero od brakujących danych?",
            "Czy ponowne uruchomienie tworzy duplikaty?",
            "Kto może zatrzymać wysyłkę i wznowić ją po korekcie?",
        ],
        services: ["/automatyzacja-procesow"],
        example: {
            path: "/#sales-reporting",
            name: "Sprawdź, co się stanie po odłączeniu sklepu",
        },
    },
    {
        path: "/poradniki/proof-of-concept-a-mvp" as const,
        title: "Proof of concept a MVP. Co zbudować najpierw?",
        topic: "Aplikacje",
        description:
            "Makieta, próba techniczna czy pierwsza wersja aplikacji? Zobacz, jak dobrać zakres pracy do pytania na przykładzie aplikacji do obsługi turnieju.",
        lead: "Proof of concept (PoC) sprawdza, czy da się rozwiązać konkretny problem techniczny. MVP to najmniejsza wersja produktu, z którą użytkownik może wykonać prawdziwe zadanie. Możesz potrzebować tylko jednej z tych rzeczy.",
        sections: [
            {
                heading: "Makieta sprawdza, czy wiadomo, co kliknąć",
                paragraphs: [
                    "Weźmy przykład organizatora turnieju koszykówki. Osoba przy stoliku sędziowskim ma zapisać wynik, zanim rozpocznie się kolejne spotkanie. Jeśli zastanawiasz się, czy rozpozna właściwe drużyny, wystarczy klikalny ekran z nazwami, wynikiem i przyciskiem zatwierdzenia.",
                    "Daj makietę komuś, kto jej nie projektował. Poproś o wpisanie wyniku i poprawienie pomyłki. Obserwuj, gdzie się zatrzyma. Do tej próby nie potrzebujesz jeszcze serwera.",
                ],
            },
            {
                heading: "PoC sprawdza najtrudniejsze założenie",
                paragraphs: [
                    "Załóżmy, że na hali czasem zanika sieć. Czy po ponownym połączeniu wynik zapisze się dokładnie raz? Do takiej próby wystarczy mały program wysyłający ten sam zapis dwukrotnie. Kryterium powodzenia to jedna zgodna pozycja w historii.",
                    "Jeżeli próba ujawni problem, zmieniasz sposób synchronizacji przed projektowaniem reszty panelu. Jeśli mechanizm jest już sprawdzony i ryzyko jest niewielkie, można pominąć osobny PoC.",
                ],
            },
            {
                heading: "MVP pozwala rozegrać prawdziwe spotkanie",
                paragraphs: [
                    "Pierwsza wersja dla obsługi jednego boiska może obejmować wybór meczu, zapis punktów, korektę i wgląd w historię. Powinna umożliwić bezpieczne dokończenie pracy nawet wtedy, gdy operator popełni błąd. Automatyczna relacja do mediów społecznościowych może poczekać.",
                    "Po próbie zapytaj obsługę, w którym miejscu musiała wrócić do papieru. To konkretna wskazówka do kolejnej wersji. Ten scenariusz służy do planowania zakresu. Faktycznie dostarczone funkcje Tournament opisujemy w realizacjach.",
                ],
            },
        ],
        takeaway: "Jak wybrać następny krok?",
        checklist: [
            "Gdy nie wiadomo, jak użytkownik przejdzie przez zadanie, zacznij od makiety.",
            "Gdy nie wiadomo, czy zadziała mechanizm techniczny, zaplanuj PoC z mierzalnym wynikiem.",
            "Gdy chcesz sprawdzić produkt w codziennej pracy, wybierz grupę do pierwszego wdrożenia MVP.",
        ],
        services: ["/mvp-prototypy", "/tworzenie-aplikacji"],
        example: {
            path: "/projects/tournament",
            name: "Zobacz, co dostarczyliśmy organizatorom turnieju",
        },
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
            path: "/realizacje?demo=failed-test#demo",
            name: "Odtwórz nieudany test i uruchom go po poprawce",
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

type GuideCopy = Omit<Guide, "path" | "services" | "example"> & {
    example: string;
};
export type GuideDictionary = Record<
    (typeof guides)[number]["path"],
    GuideCopy
>;

export function getGuides(
    lang: Locale,
): (Guide & { path: keyof GuideDictionary })[] {
    if (lang === "pl") return guides;
    const dictionary = { en, de }[lang];
    return guides.map(({ path, services, example }) => {
        const copy = dictionary[path];
        return {
            ...copy,
            path,
            services,
            example: { path: example.path, name: copy.example },
        };
    });
}
