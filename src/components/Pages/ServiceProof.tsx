import { ArrowUpRight } from "lucide-react";
import { getExamples } from "@/components/Content/Automation/examples";
import { demoText } from "@/components/Content/HarnessDemo/messages";
import type { Service } from "@/lib/data/services";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { previewPost, testBuild } from "@/lib/scoreCheck";
import { ValidationExample } from "./Project/components/ValidationExample";
import ServiceCheck from "./ServiceCheck";
import content from "@/app/content.module.css";
import styles from "./serviceProof.module.css";

async function Preview({ path, lang }: { path: string; lang: Locale }) {
  if (path === "/tworzenie-aplikacji") {
    const { Banner } = await import("./Project/components/Banner");
    return <Banner id="tournament" />;
  }
  if (path === "/tworzenie-stron") return <ValidationExample />;

  if (path === "/agenci-ai" || path === "/mvp-prototypy") {
    const text = demoText[lang];
    const { score } = previewPost(false);
    if (path === "/agenci-ai") {
      const wrong = previewPost(true).score;
      return (
        <ServiceCheck
          label={text.draftTitle}
          initial={{ value: score, message: text.ready(score), action: text.changeScore }}
          changed={{ value: wrong, message: text.blocked(wrong, score), action: text.resetScore }}
        />
      );
    }

    const { total, invalidScores } = testBuild(false);
    const { failedScore, checks } = testBuild(true);
    return (
      <ServiceCheck
        label={text.buildSteps[2]}
        initial={{
          value: `${total}/${total}`,
          message: [
            textFor(lang, "Testy zakończone pomyślnie", "All tests passed", "Alle Tests bestanden"),
            text.testsPassed(total, score, invalidScores)[1],
          ],
          action: text.introduceError,
        }}
        changed={{
          value: `${checks.filter(check => check.passed).length}/${total}`,
          message: text.testFailed(failedScore!, score),
          action: text.resetCode,
        }}
      />
    );
  }

  const stores = path === "/automatyzacja-procesow";
  const slug = stores ? "sales-reporting" : "order-lookup";
  const example = getExamples(lang).find(item => item.slug === slug)!;
  return (
    <ServiceCheck
      label={stores
        ? textFor(lang, "Połączone sklepy", "Connected shops", "Verbundene Filialen")
        : textFor(lang, "Numer zamówienia", "Order number", "Bestellnummer")}
      initial={{
        value: stores ? "3/3" : "#2048",
        message: [example.output, example.result],
        action: example.issue,
      }}
      changed={{
        value: stores ? "2/3" : "—",
        message: [example.reviewer, example.exception],
        action: example.reset,
      }}
    />
  );
}

export default function ServiceProof({ service, lang }: { service: Service; lang: Locale }) {
  return (
    <section id="demo" className="site-glow">
      <div className={`site-frame ${content.row} ${styles.proof}`}>
        <div>
          <h2>{textFor(lang, "Sprawdź, jak to działa", "See how it works", "So funktioniert es")}</h2>
          <p className="mb-3 mt-5">{service.proof.detail}</p>
          <a href={localize(lang, service.proof.href)} className={content.link}>
            {service.proof.label} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <Preview key={service.path} path={service.path} lang={lang} />
      </div>
    </section>
  );
}
