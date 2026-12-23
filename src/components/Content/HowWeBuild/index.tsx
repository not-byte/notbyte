import Link from "next/link";
import { ArrowUpRight, UserRound } from "lucide-react";
import { logoPath } from "@/lib/constants/brand";
import { delivery, getDeliveryRoles } from "@/lib/data/delivery";
import { startingPrice } from "@/lib/data/servicePricing";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { profiles } from "@/lib/data/profile/profileData";
import ContactLink from "@/components/shared/ContactLink";
import TeamMember from "@/components/shared/TeamMember";
import StagePreview from "./StagePreview";
import styles from "./how-we-build.module.css";

export default function HowWeBuild({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  const roles = getDeliveryRoles(lang);
  const offers = [
    {
      href: "/agenci-ai",
      name: t("Pilotaż agenta AI", "AI agent pilot", "Pilotprojekt mit KI-Agent"),
      detail: t(
        "Agent czyta zapytania z jednej skrzynki i przygotowuje odpowiedzi na podstawie Twoich materiałów. Testujemy go na przykładach z zespołem. Ty zatwierdzasz wysyłkę.",
        "An agent reads requests from one inbox and drafts replies using your reference materials. We test it with your team on sample emails. You approve each reply.",
        "Ein KI-Agent liest Anfragen aus einem Postfach und erstellt Antwortentwürfe anhand Ihrer Unterlagen. Wir testen ihn gemeinsam an Beispielen. Ihr Team gibt die Antworten frei.",
      ),
    },
    {
      href: "/automatyzacja-procesow",
      name: t("Automatyzacja procesu", "Workflow automation services", "Eine Aufgabe automatisieren"),
      detail: t(
        "Łączymy dwa narzędzia. Na przykład każde zgłoszenie z formularza trafia do arkusza, a gdy brakuje danych, zespół dostaje powiadomienie. Razem sprawdzamy oba przypadki.",
        "We connect two tools. For example, each form submission goes into a spreadsheet. If details are missing, your team gets an alert. We test both cases together.",
        "Wir verbinden zwei Tools. Zum Beispiel landet jede Formularanfrage in einer Tabelle. Fehlen Angaben, bekommt Ihr Team einen Hinweis. Wir testen beide Fälle gemeinsam.",
      ),
    },
  ] as const;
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
      exampleClient: t(
        "„Przepisujemy wyniki do relacji. Czasem mylą nam się drużyny.”",
        "“We copy scores into match reports. Sometimes we mix up the teams.”",
        "„Wir übertragen Spielergebnisse in Berichte. Manchmal verwechseln wir die Teams.“",
      ),
      exampleStudio: t(
        "Proponujemy porównać obie liczby z protokołem. O publikacji nadal decyduje redaktor.",
        "We suggest checking both scores against the official record. The editor still decides when to publish.",
        "Wir schlagen vor, beide Punktzahlen mit dem Spielbericht abzugleichen. Die Freigabe bleibt bei der Redaktion.",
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
      exampleClient: t(
        "„Zmieniłem wynik gości, a aplikacja nadal pozwala zatwierdzić wpis.”",
        "“I changed the away score and the app still lets me approve the post.”",
        "„Ich habe die Gastpunkte geändert und kann den Beitrag trotzdem freigeben.“",
      ),
      exampleStudio: t(
        "Dodajemy brakującą kontrolę. Redaktor sprawdza ponownie błędny wpis i poprawną relację.",
        "We add the missing check. The editor tries both the incorrect post and a correct one again.",
        "Wir ergänzen die fehlende Prüfung. Die Redaktion testet einen fehlerhaften und einen korrekten Beitrag erneut.",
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
      exampleClient: t(
        "„Oficjalny wynik przyszedł później. Aplikacja zablokowała poprawną relację.”",
        "“The official score arrived late. The app blocked a correct post.”",
        "„Das offizielle Ergebnis kam später. Die App hat einen korrekten Beitrag blockiert.“",
      ),
      exampleStudio: t(
        "Zmieniamy regułę, by aplikacja czekała na wynik. Po kolejnej próbie redaktor daje zielone światło całemu zespołowi.",
        "We make the app wait for the score. After another trial, the editor approves the rollout to the team.",
        "Die App wartet jetzt auf das Ergebnis. Nach einem weiteren Test gibt die Redaktion die Funktion für das Team frei.",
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
            <span>{t("Przykład z turnieju", "Tournament example", "Turnierbeispiel")}</span>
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
          {responsibilities.map(({ id, slug, title, client, studio, exampleClient, exampleStudio }) => {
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
                    {exchange(exampleClient, exampleStudio, styles.example)}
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
          </div>
          <Link className={`${styles.explore} ${styles.example}`} href={localize(lang, "/#match-recap")}>
            {t("Wypróbuj sprawdzanie wyników", "Try the score check", "Ergebnisprüfung ausprobieren")} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <section id="pricing" className={styles.offer} aria-labelledby="pricing-heading">
          <div className={styles.lead}>
            <h2 id="pricing-heading">{t("Od czego zacząć współpracę?", "Which service fits?", "Was kostet der Einstieg?")}</h2>
            <h3 className="mt-3 text-base">{t("Wdrożenie automatyzacji i pilotaż AI", "Automation, AI or a custom application", "Automatisierung oder KI-Pilot")}</h3>
            <p>{t(
              "Orientacyjne ceny jednorazowe netto. Przed startem potwierdzamy zakres, cenę i ewentualne koszty narzędzi.",
              "Indicative one-time fees, excluding VAT. We confirm the scope, price and any ongoing tool costs before work begins.",
              "Einmalige Richtpreise netto. Vor dem Start klären wir Umfang, Preis und mögliche laufende Kosten für die Tools.",
            )}</p>
            <ContactLink label={t("Poproś o wycenę", "Get an estimate", "Angebot anfragen")} className="h-11" />
          </div>
          {offers.map(({ href, name, detail }) => (
            <div key={href}>
              <h3><Link href={localize(lang, href)}>{name}<ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
              <p className={styles.price}>{startingPrice(lang, href)}</p>
              <p>{detail}</p>
            </div>
          ))}
        </section>
        <nav className={styles.other} aria-label={t("Pozostałe usługi", "Other services", "Weitere Leistungen")}>
          {[
            ["/integracje-systemow", t("Integracja systemów i API", "API integration services", "Systemintegration")],
            ["/tworzenie-aplikacji", t("Oprogramowanie na zamówienie", "Custom software development", "Individuelle Software")],
            ["/mvp-prototypy", t("Wycena MVP", "MVP development in Poland", "MVP-Entwicklung")],
            ["/tworzenie-stron", t("Strony internetowe w Zabrzu", "Web design in Poland", "Webdesign in Polen")],
          ].map(([href, label]) => (
            <Link href={localize(lang, href)} prefetch={false} key={href}>
              {label}<ArrowUpRight size={16} aria-hidden />
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
