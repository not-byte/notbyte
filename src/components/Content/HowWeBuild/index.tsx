import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { delivery, getDeliveryRoles } from "@/lib/data/delivery";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { profiles } from "@/lib/data/profile/profileData";
import ContactLink from "@/components/shared/ContactLink";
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
      title: t("Analiza i wycena", "Scope and estimate", "Analyse und Angebot"),
      description: t(
        "Pokazujesz nam, co zajmuje czas w Twojej firmie. Proponujemy rozwiązanie, ustalamy zakres pierwszej wersji i podajemy koszt oraz termin.",
        "Show us what takes up your team’s time. We propose a solution, agree what the first version will include and give you a cost estimate and a timeline.",
        "Sie zeigen uns, was in Ihrem Betrieb Zeit kostet. Wir schlagen eine Lösung vor, klären den Umfang der ersten Version und nennen Ihnen Kosten und Termin.",
      ),
      example: t(
        "Na turnieju łatwo o pomyłkę przy przepisywaniu wyniku do wpisu. Proponujemy sprawdzać obie liczby przed publikacją. Decyzję zostawiamy redaktorowi.",
        "It’s easy to mistype a score in a tournament post. We suggest checking both teams’ scores before publication. The editor makes the final call.",
        "Beim Übertragen eines Spielstands in einen Beitrag passieren schnell Fehler. Wir schlagen vor, beide Punktzahlen vor der Veröffentlichung zu prüfen. Die Redaktion entscheidet.",
      ),
    },
    {
      id: "testing",
      slug: "fix",
      title: t("Budowa i testy", "Build and test", "Entwicklung und Tests"),
      description: t(
        "Na prototypie sprawdzamy z Tobą, czy pomysł działa. Następnie piszemy kod, testujemy typowe sytuacje i wyjątki. Dostajesz wersję do sprawdzenia.",
        "We test the idea with you using a prototype. Then we write the code, test everyday scenarios and edge cases, and give you a version to try.",
        "Gemeinsam prüfen wir die Idee an einem Prototyp. Dann schreiben wir den Code, testen typische Abläufe und Sonderfälle und geben Ihnen eine Version zum Ausprobieren.",
      ),
      example: t(
        "W prototypie celowo zmieniamy punkty gości. Test ujawnia, że aplikacja sprawdza tylko wynik gospodarzy. Poprawiamy kod i powtarzamy próbę.",
        "We deliberately change the away team’s score in the prototype. The test reveals that the app only checks the home team. We fix the code and run the test again.",
        "Wir ändern im Prototyp absichtlich die Punkte der Gäste. Der Test zeigt, dass die App nur die Punkte der Heimmannschaft prüft. Wir korrigieren den Code und testen erneut.",
      ),
    },
    {
      id: "release",
      slug: "monitor",
      title: t("Wdrożenie i opieka", "Launch and support", "Start und Betreuung"),
      description: t(
        "Po Twojej akceptacji uruchamiamy rozwiązanie. Ustalamy, kto reaguje na błędy, jak je zgłaszać i kiedy warto wrócić do poprzedniej wersji.",
        "Once you approve the release, we go live. We agree who responds to issues, how to report them and when to go back to an earlier version.",
        "Nach Ihrer Freigabe geht die Lösung in Betrieb. Wir klären, wie Sie Fehler melden, wer reagiert und wann wir zur vorherigen Version zurückkehren.",
      ),
      example: t(
        "W naszym scenariuszu pierwszy redaktor trafia na opóźniony wynik. Zmieniamy regułę tak, by aplikacja czekała na potwierdzenie zamiast zgłaszać błąd.",
        "In our example, a score comes in late during the first editor’s trial. We update the rule so the app waits for confirmation instead of reporting an error.",
        "In unserem Beispiel trifft ein Ergebnis beim ersten Probelauf in der Redaktion verspätet ein. Wir ändern die Regel, damit die App auf die Bestätigung wartet, statt einen Fehler zu melden.",
      ),
    },
  ] as const;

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
            <span>{t("Przykład z turnieju", "Tournament example", "Turnierbeispiel")}</span>
          </label>
        </fieldset>
        <ul className={styles.steps}>
          {responsibilities.map(({ id, slug, title, description, example }) => {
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
                    <p className={styles.process}>{description}</p>
                    <p className={styles.example}>{example}</p>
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
              {t(
                `Zobacz ${delivery.length} etapów pracy nad funkcją`,
                `See all ${delivery.length} steps of feature development`,
                `In ${delivery.length} Schritten zur neuen Funktion`,
              )} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <ContactLink className="h-10 px-5 text-sm" />
          </div>
          <Link className={`${styles.explore} ${styles.example}`} href={localize(lang, "/realizacje#demo")}>
            {t("Wypróbuj sprawdzanie wyników", "Try the score check", "Ergebnisprüfung ausprobieren")} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
