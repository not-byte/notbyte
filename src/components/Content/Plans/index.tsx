import { textFor, localize, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getTimeline } from "./data";

export default function About({ lang }: { lang: Locale }) {
  const timelineData = getTimeline(lang);
  return (
    <section id="o-nas" aria-labelledby="about-title" className="grid gap-4 pt-[clamp(28px,3vw,48px)] md:grid-cols-[40%_1fr] md:gap-6">
      <div>
        <h2 id="about-title" className="text-[clamp(30px,2.85vw,44px)] font-medium leading-tight tracking-[-0.045em]">
          {textFor(lang, "Kto odpowiada za projekt?", "How do we work across the EU?", "Warum notByte?")}
        </h2>
        <h3 className="mt-4 text-base font-medium">{textFor(lang,
          "Zespół w Zabrzu i turniej Knury Knurów", "English project reviews and a Polish delivery team", "Unser Team in Zabrze")}</h3>
        <Link href={localize(lang, "/labs#inside")} prefetch={false} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline">
          {textFor(lang, "Automatyzacje wewnątrz notByte", "Inside notByte Labs", "Automatisierung bei notByte")} <ArrowUpRight aria-hidden="true" size={16} className="text-royal dark:text-coral" />
        </Link>
      </div>
      <div className="max-w-[72ch] text-[15px] leading-relaxed text-[color:var(--muted)]">
        <p>{textFor(lang, "Jesteśmy małym zespołem z Zabrza. Od pierwszej rozmowy do wdrożenia masz bezpośredni kontakt z osobami, które piszą i testują kod.", "We’re a small team in Zabrze, Poland. Speak directly to the engineers who write and test your code. We run project reviews and handovers in English.", "Wir sind ein kleines Team aus Zabrze. Vom ersten Gespräch bis zum Start sprechen Sie direkt mit den Menschen, die Ihre Software entwickeln und testen.")}</p>
        <p className="mt-4">
          <Link className="font-medium text-[color:var(--ink)] underline underline-offset-4" href={localize(lang, "/projects/tournament")}>
            {textFor(lang, "Aplikacja na turniej Knury Knurów", "The Knury Knurów project", "Die App für Knury Knurów")}
          </Link>{" "}
          {textFor(lang, "łączy wyniki z dwóch boisk. Dla Eureki w Gliwicach przygotowaliśmy stronę, na której rodzice wybierają zajęcia.",
            "brings scores from two courts into one log. For Eureka in Gliwice, we built a website where parents can choose classes.",
            "führt die Ergebnisse beider Spielfelder zusammen. Für Eureka in Gliwice haben wir eine Website zur Kursauswahl entwickelt.")}
        </p>
      </div>
      <details className="group border-t border-[var(--line)] md:col-span-2">
        <summary className="flex cursor-pointer list-none items-center justify-between pt-5 text-sm font-medium hover:text-royal dark:hover:text-coral [&::-webkit-details-marker]:hidden">
          {textFor(lang, "Historia notByte", "Our story", "Unsere Geschichte")}
          <span aria-hidden="true" className="text-base text-[color:var(--muted)]">
            <span className="group-open:hidden">+</span><span className="hidden group-open:block">−</span>
          </span>
        </summary>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {timelineData.map(({ date, title, description }) => (
            <li key={date}>
              <span className="text-xs text-[color:var(--muted)]">{date}</span>
              <h3 className="mt-2 text-base font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">{description}</p>
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
