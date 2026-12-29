import Link from "next/link";
import { ArrowDown, ArrowUpRight, Calculator } from "lucide-react";
import { getServices } from "@/lib/data/services";
import { offerScope, roiPath, serviceOrder, solutionList, startingPrice } from "@/lib/data/servicePricing";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { navigation } from "@/components/Navbar/copy";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import ContactLink from "@/components/shared/ContactLink";
import Header from "@/components/Header";
import { OfferArt, PipelineArt } from "./Services/OfferArt";
import styles from "./Services/catalogue.module.css";

export default function ServicesPage({ lang }: { lang: Locale }) {
  const t = textFor.bind(null, lang);
  const services = getServices(lang);
  return (
    <main id="main">
      <header className="site-hero isolate">
        <Header ambient />
        <div className={`site-frame ${styles.hero}`}>
          <div>
            <Breadcrumbs lang={lang} current={navigation[lang].services} />
            <h1>{t("Automatyzacja i oprogramowanie dla firm", "Automation and software services", "Automatisierung und Software für Firmen")}</h1>
            <p>{t("Porównaj, co możemy wdrożyć i ile kosztuje pierwszy etap. Jeśli znasz już problem, przejdź prosto do przykładu.", "Compare the scope and starting cost of each service. Already know where work gets stuck? Try a workflow.", "Vergleichen Sie Leistungen und Einstiegspreise. Sie kennen den Engpass bereits? Testen Sie einen Beispielablauf.")}</p>
            <a href="#services">{t("Porównaj usługi", "Compare services", "Leistungen vergleichen")} <ArrowDown size={17} aria-hidden /></a>
          </div>
          <PipelineArt />
        </div>
      </header>
      <section id="services" aria-label={navigation[lang].services} className={`site-frame ${styles.directory}`}>
        <div>
          <p className={styles.note}>{t("Orientacyjne ceny netto w PLN za pierwszy etap", "Indicative first-stage prices in PLN, excluding VAT", "Richtpreise in PLN für die erste Phase, netto")}</p>
          {serviceOrder.map(path => {
            const service = services.find(item => item.path === path)!;
            return (
              <Link className={styles.row} key={path} href={localize(lang, path)} prefetch={false}>
                <OfferArt path={path} />
                <div>
                  <h2>{service.name}</h2>
                  <p>{service.summary}</p>
                  <span>{startingPrice(lang, path)} <i /> {offerScope(lang, path).weeks} {t("tyg.", "weeks", "Wochen")}
                    {path === "/mvp-prototypy" && t(" · prototyp", " · prototype", " · Prototyp")}</span>
                </div>
                <ArrowUpRight aria-hidden size={21} />
              </Link>
            );
          })}
        </div>
        <aside className={styles.aside}>
          <div>
            <h2>{t("Zobacz, jak to działa", "Try a workflow", "Beispiele testen")}</h2>
            <Link href={localize(lang, "/labs")} prefetch={false}>
              <span>notByte Labs<small>{t("Interaktywne symulacje", "Interactive simulations", "Interaktive Simulationen")}</small></span><ArrowUpRight size={18} aria-hidden />
            </Link>
            {solutionList(lang).map(({ path, name, locale }) => (
              <Link key={path} href={localize(locale, path)} hrefLang={locale} prefetch={false}>
                <span>{name}{locale !== lang && " (EN)"}<small>{startingPrice(lang, path)}</small></span><ArrowUpRight size={18} aria-hidden />
              </Link>
            ))}
            <Link href={localize(lang, roiPath(lang))} className={styles.roi} prefetch={false}>
              <Calculator size={19} aria-hidden />{t("Policz zwrot z inwestycji", "Calculate your return", "ROI berechnen")}
            </Link>
          </div>
        </aside>
      </section>
      <section className={`site-glow ${styles.end}`}>
        <div className="site-frame">
          <h2>{t("Od czego zacząć?", "Which fits your team?", "Was passt zu Ihrem Team?")}</h2>
          <p>{t("Opisz jedno zadanie i narzędzia, których używasz. Wskażemy, co da się uprościć najpierw.", "Tell us about one recurring task and the tools you use. We’ll suggest what to simplify first.", "Nennen Sie eine wiederkehrende Aufgabe und Ihre Tools. Wir schlagen den ersten Schritt vor.")}</p>
          <ContactLink label={t("Opisz zadanie", "Describe your task", "Aufgabe beschreiben")} className="mt-6 px-6 text-sm" />
        </div>
      </section>
    </main>
  );
}
