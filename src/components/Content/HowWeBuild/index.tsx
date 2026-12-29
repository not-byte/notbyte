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
        "Pokazujesz jedno zadanie i mówisz, jak często je powtarzasz.",
        "Show us one task and how often it comes up.",
        "Sie zeigen uns eine Aufgabe und wie oft sie anfällt.",
      ),
      studio: t(
        "Wybieramy pierwszy test. Dostajesz zakres, cenę i termin.",
        "We agree on a first test, scope, price and date.",
        "Wir vereinbaren Test, Umfang, Preis und Termin.",
      ),
      question: t(
        "Co przygotować na rozmowę?",
        "What should we bring?",
        "Was brauchen wir?",
      ),
      answer: t(
        "Wystarczy typowa sprawa i jeden wyjątek, bez danych klientów.",
        "A routine case and an exception, without customer data.",
        "Einen Standardfall und eine Ausnahme, ohne Kundendaten.",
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
        "Testujesz wersję próbną i pokazujesz nam, co poprawić.",
        "Try the prototype and show us what to change.",
        "Sie testen den Prototyp und geben uns Feedback.",
      ),
      studio: t(
        "Łączymy narzędzia. Poprawki sprawdzamy razem na tych samych sprawach.",
        "We connect your tools and retest the same cases together.",
        "Wir verbinden Ihre Tools und prüfen dieselben Fälle erneut.",
      ),
      question: t(
        "Co, jeśli zmieni się zakres?",
        "What if the scope changes?",
        "Was ist bei Änderungen?",
      ),
      answer: t(
        "Przed dodatkową pracą uzgadniamy z Tobą koszt i nowy termin.",
        "We agree on any extra cost and the new date before we start.",
        "Wir klären Mehrkosten und Termin vorab mit Ihnen.",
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
        "Decydujesz o starcie i zgłaszasz nowe wyjątki.",
        "Choose when to go live and flag new exceptions.",
        "Sie entscheiden über den Start und melden neue Ausnahmen.",
      ),
      studio: t(
        "Porównujemy czas obsługi przed i po. Uzgadniamy, kto reaguje na błędy.",
        "We compare handling times and agree on who responds to issues.",
        "Wir vergleichen Bearbeitungszeiten und klären die Betreuung.",
      ),
      question: t(
        "Kto pomoże po wdrożeniu?",
        "Who handles support?",
        "Wer hilft nach dem Start?",
      ),
      answer: t(
        "Masz kontakt do inżyniera. Zakres i koszt opieki znasz przed startem.",
        "Talk to your engineer directly. We price ongoing support before launch.",
        "Sie haben direkten Kontakt zur Entwicklung. Die Kosten klären wir vorab.",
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
            "Rozmawiasz bezpośrednio z inżynierami. Decyzję o wdrożeniu podejmujesz po teście.",
            "Talk directly to the engineers. Test the workflow together before you decide on a rollout.",
            "Sie sprechen direkt mit der Entwicklung und testen den Ablauf vor der Freigabe.",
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
