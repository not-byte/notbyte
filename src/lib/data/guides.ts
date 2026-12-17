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
    title: "Ile kosztuje strona internetowa dla firmy?",
    topic: "Strony internetowe",
    description: "Jak porównać dwie wyceny strony firmowej? Rozdziel koszt projektu, treści, integracji i późniejszego utrzymania. Skorzystaj z listy pytań do wykonawcy.",
    lead: "Dwie firmy mogą zaproponować tę samą liczbę podstron i wycenić zupełnie inny zakres pracy. Żeby porównać oferty, opisz najpierw, co ma zrobić klient i kto będzie aktualizował stronę.",
    sections: [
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
    example: { path: "/tworzenie-stron#demo", name: "Wypróbuj sprawdzanie długości wiadomości w formularzu" },
  },
  {
    path: "/poradniki/automatyzacja-w-malej-firmie" as const,
    title: "Automatyzacja procesów w małej firmie. Od czego zacząć?",
    topic: "Automatyzacja",
    description: "Na przykładzie raportu sprzedaży policz czas pracy, uwzględnij wyjątki i zaplanuj małą próbę automatyzacji bez zmiany wszystkich systemów.",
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
    services: ["/automatyzacja-procesow", "/integracje-systemow", "/agenci-ai"],
    example: { path: "/#sales-reporting", name: "Sprawdź, co się stanie po odłączeniu sklepu" },
  },
  {
    path: "/poradniki/proof-of-concept-a-mvp" as const,
    title: "Proof of concept a MVP. Co zbudować najpierw?",
    topic: "Aplikacje",
    description: "Makieta, próba techniczna czy pierwsza wersja aplikacji? Zobacz, jak dobrać zakres pracy do pytania na przykładzie aplikacji do obsługi turnieju.",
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
