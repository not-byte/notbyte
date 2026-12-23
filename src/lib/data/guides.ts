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
