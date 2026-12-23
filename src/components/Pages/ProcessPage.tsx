import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getDelivery } from "@/lib/data/delivery";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { profiles } from "@/lib/data/profile/profileData";
import TeamMember from "@/components/shared/TeamMember";
import ScoreText from "@/components/shared/ScoreText";
import ContactLink from "@/components/shared/ContactLink";
import Walkthrough from "@/components/Pages/HowWeBuild";
import styles from "@/components/Pages/HowWeBuild/story.module.css";

export default function ProcessPage({ lang }: { lang: Locale }) {
  const delivery = getDelivery(lang);
  const t = textFor.bind(null, lang);
  const stages = delivery.map(({ slug, title, scene }) => ({ slug, title, scene }));
  return (
    <main id="main" className={styles.story}>
      <Walkthrough stages={stages}>
        {delivery.map((chapter, i) => {
          const person = "team" in chapter && profiles.find(({ stage }) => stage === chapter.team);
          return (
            <section id={chapter.slug} key={chapter.slug} aria-labelledby={`${chapter.slug}-title`} className={styles.chapter}>
              {chapter.steps.map((step, j) => {
                const Heading = i === 0 && j === 0 ? "h1" : i === 0 || j === 0 ? "h2" : "h3";
                return (
                  <div key={step.heading} className={styles.beat}>
                    {i === 0 && j === 0 && <Breadcrumbs lang={lang} current={t("Jak pracujemy", "How we work", "Zusammenarbeit")} />}
                    {j === 0 && (
                      <p className={styles.eyebrow}>
                        {i === 0 ? t("Tournament · Przykład rozbudowy", "Tournament · Feature concept", "Tournament · Erweiterungsidee") : `0${i + 1} · ${chapter.title}`}
                      </p>
                    )}
                    <Heading id={j === 0 ? `${chapter.slug}-title` : undefined}>
                      {step.heading}{j === 0 && <span aria-hidden="true">_</span>}
                    </Heading>
                    <p className={styles.body}><ScoreText>{step.body}</ScoreText></p>
                    {"score" in step && (
                      <p className={styles.score}>
                        Falcons <strong>{step.score}</strong> Wolves
                        <span>{step.label}</span>
                      </p>
                    )}
                    {i === 0 && j === 0 && (
                      <p className={styles.hint}>
                        <ArrowDown size={16} aria-hidden="true" />
                        {t("Przewiń, żeby zobaczyć kolejne etapy", "Scroll to see the next steps", "Scrollen Sie zu den nächsten Schritten")}
                      </p>
                    )}
                    {person && "role" in chapter && j === chapter.steps.length - 1 && (
                      <TeamMember lang={lang} person={person} role={chapter.role} />
                    )}
                  </div>
                );
              })}
            </section>
          );
        })}
      </Walkthrough>
      <section className={`site-glow ${styles.handoff}`}>
        <div className={`site-frame ${styles.summary}`}>
          <div>
            <h2>{t("Czy test wykryje błąd w wyniku?", "Will the test catch the wrong score?", "Erkennt der Test den falschen Spielstand?")}</h2>
            <div className={styles.links}>
              <Link href={localize(lang, "/#match-recap")}>
                {t("Sprawdź wynik", "Try the score check", "Ergebnisprüfung ausprobieren")} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href={localize(lang, "/projects/tournament")}>
                {t("Poznaj aplikację Tournament", "Explore the Tournament app", "Die Tournament-App entdecken")} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ContactLink className="h-11 px-5 text-sm" />
        </div>
      </section>
    </main>
  );
}
