import { textFor, localize, type Locale } from "@/lib/i18n";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getTimeline } from "./data";

export default function About({ lang }: { lang: Locale }) {
  const timelineData = getTimeline(lang);
  return (
    <section id="o-nas" aria-labelledby="about-title" className="site-frame grid gap-6 px-[var(--gutter)] py-[clamp(36px,4vw,68px)] md:grid-cols-[40%_1fr]">
      <div>
        <h2 id="about-title" className="text-[clamp(30px,2.85vw,44px)] font-medium leading-tight tracking-[-0.045em]">
          {textFor(lang, "Kto odpowiada za projekt?", "How do we work across the EU?", "Warum notByte?")}
        </h2>
        <h3 className="mt-4 text-base font-medium">{textFor(lang,
          "Zespół w Zabrzu i turniej Knury Knurów", "English project reviews and a Polish delivery team", "Unser Team in Zabrze")}</h3>
        <Link href={localize(lang, "/#automation")} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline">
          {textFor(lang, "Zobacz przykłady automatyzacji", "See automation examples", "Automatisierung in der Praxis")} <ArrowUpRight aria-hidden="true" size={16} className="text-royal dark:text-coral" />
        </Link>
      </div>
      <div className="max-w-[72ch] text-[15px] leading-relaxed text-[color:var(--muted)]">
        <p>{textFor(lang, "Od pierwszej rozmowy pracujesz z osobami, które będą projektować, programować i testować Twoje rozwiązanie.", "Work directly with the people in Zabrze who build and test your software. We can review the scope and prototype in English over a video call. Test the agreed cases with your team before you approve the rollout.", "Wir entwickeln in Zabrze maßgeschneiderte Software. Vom ersten Gespräch an arbeiten Sie direkt mit den Menschen, die Ihre Lösung entwerfen, programmieren und testen.")}</p>
        <p className="mt-4">
          <Link className="font-medium text-[color:var(--ink)] underline underline-offset-4" href={localize(lang, "/projects/tournament")}>
            {textFor(lang, "Aplikacja na turniej Knury Knurów", "The Knury Knurów project", "Die App für Knury Knurów")}
          </Link>{" "}
          {textFor(lang, "łączy wyniki spotkań z dwóch boisk. Osobno przygotowaliśmy demonstrację, która wykrywa zamianę drużyn w relacji z meczu.",
            "brings scores from two courts into a shared game log. A separate demo shows how to catch team names swapped in a match report.",
            "führt die Ergebnisse beider Spielfelder zusammen. Eine separate Demo prüft, ob die Mannschaften im Bericht vertauscht wurden.")}
        </p>
        <p className="mt-4">{textFor(lang, "Przed uruchomieniem ustalamy, kto zajmie się utrzymaniem systemu i jak wrócić do poprzedniej wersji, gdy zmiana sprawi problem.", "Before launch we agree who will maintain the system and how to restore the previous version if a change causes problems.", "Vor dem Start klären wir, wer das System betreut und wie wir bei Problemen zur vorherigen Version zurückkehren.")}</p>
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
