import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getDelivery } from "@/lib/data/delivery";
import { localize, textFor, type Locale } from "@/lib/i18n";
import ContactLink from "@/components/shared/ContactLink";
import Walkthrough from "@/components/Pages/HowWeBuild";
import styles from "@/components/Pages/HowWeBuild/story.module.css";

export default function ProcessPage({ lang }: { lang: Locale }) {
  const delivery = getDelivery(lang);
  const t = textFor.bind(null, lang);
  const stages = delivery.map(({ slug, phase, title, scene }) => ({ slug, phase, title, scene }));
  return (
    <main id="main" className={styles.story}>
      <Walkthrough stages={stages}>
        {delivery.map(({ slug, phase, title, heading, body, decision }, index) => {
          const Heading = index === 0 ? "h1" : phase === slug ? "h2" : "h3";
          return (
            <section id={slug} key={slug} aria-labelledby={`${slug}-title`} className={styles.chapter}>
              {index === 0 && <Breadcrumbs lang={lang} current={t("Jak pracujemy", "How we work", "Zusammenarbeit")} />}
              <p className={styles.eyebrow}>{title}</p>
              <Heading id={`${slug}-title`}>{heading}</Heading>
              <p className={styles.body}>{body}</p>
              <p className={styles.decision}>{decision}</p>
              {index === 0 && (
                <p className={styles.hint}>
                  <ArrowDown size={16} aria-hidden="true" />
                  {t("Przewiń, żeby zobaczyć kolejne etapy", "Scroll to see the next steps", "Scrollen Sie zu den nächsten Schritten")}
                </p>
              )}
            </section>
          );
        })}
      </Walkthrough>
      <section className={`site-glow ${styles.handoff}`}>
        <div className={`site-frame ${styles.summary}`}>
          <div>
            <h2>{t("O czym chcesz porozmawiać?", "What would you like to change?", "Worüber möchten Sie sprechen?")}</h2>
            <div className={styles.links}>
              <Link href={localize(lang, "/labs#inside")} prefetch={false}>
                {t("Wewnątrz notByte Labs", "Inside notByte Labs", "Einblick in notByte Labs")} <ArrowUpRight size={16} aria-hidden />
              </Link>
              <Link href={localize(lang, "/uslugi")}>
                {t("Usługi i ceny", "Services and prices", "Leistungen und Preise")} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href={localize(lang, "/realizacje")}>
                {t("Nasze realizacje", "See our work", "Unsere Projekte")} <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ContactLink className="h-11 px-5 text-sm" />
        </div>
      </section>
    </main>
  );
}
