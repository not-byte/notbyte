import Link from "next/link";
import { ArrowUpRight, UserRound } from "lucide-react";
import { logoPath } from "@/lib/constants/brand";
import { getDeliveryRoles } from "@/lib/data/delivery";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { profiles } from "@/lib/data/profile/profileData";
import TeamMember from "@/components/shared/TeamMember";
import StagePreview from "./StagePreview";
import styles from "./how-we-build.module.css";

export default function HowWeBuild({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  const roles = getDeliveryRoles(lang);
  const responsibilities = [
    {
      id: "development",
      slug: "brief",
      title: t(
        "Plan automatyzacji i wycena",
        "Automation plan and quote",
        "Prozessanalyse und Angebot",
      ),
      client: t(
        "Pokazujesz nam, jak dziś wykonujesz zadanie, ile razy je powtarzasz i gdzie tracisz czas.",
        "You show us where your team loses time and how often the work repeats.",
        "Sie zeigen uns, wie oft eine Aufgabe anfällt und wo Sie dabei Zeit verlieren.",
      ),
      studio: t(
        "Proponujemy, co zautomatyzować i co zostawić człowiekowi. Dostajesz zakres, wycenę i termin do akceptacji.",
        "We suggest what to automate and where to keep a human check. You get a scope, price and timeline to approve.",
        "Wir schlagen vor, was die Software übernimmt und wo Ihr Team entscheidet. Sie erhalten ein Angebot mit Umfang, Preis und Zeitplan.",
      ),
      question: t(
        "Co przygotować na pierwszą rozmowę?",
        "What do you need for the first call?",
        "Was brauchen Sie für das erste Gespräch?",
      ),
      answer: t(
        "Wystarczy przykład z ostatniego tygodnia, bez danych klientów. Pokaż, gdzie praca się zatrzymuje i jak często to się zdarza.",
        "Bring one example from last week with customer details removed. Show us where work gets stuck and how often that happens.",
        "Ein Fall aus der letzten Woche ohne Kundendaten genügt. Zeigen Sie uns, wo es hakt und wie oft das vorkommt.",
      ),
    },
    {
      id: "testing",
      slug: "fix",
      title: t(
        "Budowa i integracja",
        "Development and integration",
        "Entwicklung und Integration",
      ),
      client: t(
        "Próbujesz prototypu na własnych przykładach. Pokazujesz nam, kiedy ma zadziałać inaczej.",
        "You try the first version with real examples and flag anything that needs to work differently.",
        "Sie testen den Prototyp mit eigenen Beispielen und zeigen uns, wo er anders reagieren soll.",
      ),
      studio: t(
        "Budujemy automatyzację i łączymy ją z Twoimi narzędziami. Po każdej poprawce wspólnie sprawdzamy, czy działa tak, jak oczekujesz.",
        "We build the automation and connect it to your tools. After each change, we test it again with your team.",
        "Wir entwickeln die Automatisierung und binden Ihre Tools an. Nach jeder Anpassung testen wir gemeinsam mit Ihrem Team.",
      ),
      question: t(
        "Co, jeśli po pierwszej próbie chcemy coś zmienić?",
        "What if we want changes after trying it?",
        "Was passiert mit Änderungswünschen nach dem Test?",
      ),
      answer: t(
        "Sprawdzamy ten sam przypadek po poprawce. Jeśli trzeba rozszerzyć zakres, podajemy koszt i nowy termin przed rozpoczęciem dodatkowych prac.",
        "We retest the same case with you. If the change falls outside the agreed scope, we check the extra cost and date with you first.",
        "Wir prüfen denselben Fall gemeinsam noch einmal. Geht die Änderung über das Angebot hinaus, klären wir vorab Aufpreis und Termin.",
      ),
    },
    {
      id: "release",
      slug: "monitor",
      title: t(
        "Wdrożenie i stałe wsparcie",
        "Launch and ongoing support",
        "Einführung und laufender Support",
      ),
      client: t(
        "Decydujesz, kiedy uruchamiamy automatyzację dla zespołu. Zgłaszasz nam nowe sytuacje, które pojawiają się w codziennej pracy.",
        "You decide when to go live and tell us about new situations your team encounters.",
        "Sie entscheiden, wann Ihr Team startet, und melden uns neue Fälle aus dem Arbeitsalltag.",
      ),
      studio: t(
        "Wdrażamy rozwiązanie i wspólnie mierzymy oszczędność czasu. Po starcie usuwamy błędy i dostosowujemy reguły do zmian w firmie.",
        "We roll out the automation and measure time saved with your team. We fix issues and update the rules as your business changes.",
        "Wir führen die Lösung ein und messen gemeinsam die Zeitersparnis. Danach beheben wir Fehler und passen die Regeln an neue Abläufe an.",
      ),
      question: t(
        "Kto pomoże nam po wdrożeniu?",
        "Who can we turn to after launch?",
        "Wer hilft uns nach dem Start?",
      ),
      answer: t(
        "Dostajesz kontakt do osoby, która zna projekt. Przed startem uzgadniamy, kto zajmie się zgłoszeniami i ile kosztuje stała opieka.",
        "We give you a contact who knows the project. Before launch, we agree who will handle issues and what ongoing support would cost.",
        "Sie bekommen eine Ansprechperson, die das Projekt kennt. Vor dem Start klären wir, wer sich um Störungen kümmert und was die laufende Betreuung kostet.",
      ),
    },
  ] as const;

  const exchange = (client: string, studio: string, variant: string) => (
    <div className={variant}>
      <p>
        <UserRound size={19} aria-hidden="true" />
        <span><span className="sr-only">{t("Ty", "You", "Sie")}. </span>{client}</span>
      </p>
      <p>
        <svg aria-hidden="true" viewBox="0 0 5 5" width="15" height="15" fill="currentColor">
          <path fillRule="evenodd" d={logoPath} />
        </svg>
        <span><span className="sr-only">notByte. </span>{studio}</span>
      </p>
    </div>
  );

  return (
    <section id="team" aria-labelledby="team-heading" className={`site-glow ${styles.section}`}>
      <div id="first-automation" className={`site-frame ${styles.layout}`}>
        <h2 id="team-heading" className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight tracking-tight">
          {t("Jak wygląda współpraca?", "How we work with you", "So arbeiten wir mit Ihnen zusammen")}
        </h2>
        <fieldset className={styles.switch}>
          <legend className="sr-only">{t("Wybierz widok etapów współpracy", "Choose how to view the stages", "Ansicht der Projektphasen wählen")}</legend>
          <label>
            <input type="radio" name="build-view" value="process" defaultChecked className="sr-only" />
            <span>{t("Etapy", "Stages", "Ablauf")}</span>
          </label>
          <label>
            <input type="radio" name="build-view" value="example" className="sr-only" />
            <span>{t("Wasze pytania", "Your questions", "Ihre Fragen")}</span>
          </label>
        </fieldset>
        <p className={styles.intro}>
          {t(
            "Znasz swój proces najlepiej. Dlatego już w trakcie prac dostajesz działającą wersję. Sprawdzasz ją z zespołem, a my wprowadzamy poprawki.",
            "You know the work best. We put a working version in your hands early, then use your feedback to shape how the automation works.",
            "Sie kennen Ihre Abläufe am besten. Deshalb testen Sie früh eine erste Version. Mit Ihrem Feedback passen wir die Automatisierung an Ihren Alltag an.",
          )}
        </p>
        <ul className={styles.steps}>
          {responsibilities.map(({ id, slug, title, client, studio, question, answer }) => {
            const person = profiles.find(({ stage }) => stage === id);
            return (
              <li key={id} id={`team-${id}`}>
                <Link
                  href={localize(lang, `/how-we-build#${slug}`)}
                  className={styles.stageLink}
                >
                  <StagePreview stage={slug} />
                  <h3 id={`stage-${slug}`}>
                    {title}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </h3>
                  <div className={styles.copy}>
                    {exchange(client, studio, styles.process)}
                    {exchange(question, answer, styles.example)}
                  </div>
                </Link>
                {person && <TeamMember lang={lang} person={person} role={roles[id]} />}
              </li>
            );
          })}
        </ul>
        <div className={styles.action}>
          <div className={`flex flex-wrap items-center justify-center gap-x-7 gap-y-2 ${styles.process}`}>
            <Link href={localize(lang, "/how-we-build")} className={styles.explore}>
              {t("Zobacz, jak pracujemy", "See how we work", "So arbeiten wir")} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <Link className={`${styles.explore} ${styles.example}`} href={localize(lang, "/uslugi")}>
            {t("Sprawdź zakres i ceny usług", "See what’s included and what it costs", "Leistungen und Preise ansehen")} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
