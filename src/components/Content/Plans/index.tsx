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
          {textFor(lang, "Dlaczego notByte?", "Why notByte?", "Warum notByte?")}
        </h2>
        <Link href={localize(lang, "/realizacje#demo")} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline">
          {textFor(lang, "Zobacz demo Software Factory", "Try our Software Factory demo", "Software-Factory-Demo ansehen")} <ArrowUpRight aria-hidden="true" size={16} className="text-royal dark:text-coral" />
        </Link>
      </div>
      <div className="max-w-[72ch] text-[15px] leading-relaxed text-[color:var(--muted)]">
        <p>{textFor(lang, "W Zabrzu tworzymy oprogramowanie na zamówienie. Od pierwszej rozmowy pracujesz z osobami, które będą projektować, programować i testować Twoje rozwiązanie.", "We build custom software in Zabrze, Poland. From the first conversation you work directly with the people who will design, build and test your software.", "Wir entwickeln in Zabrze maßgeschneiderte Software. Vom ersten Gespräch an arbeiten Sie direkt mit den Menschen, die Ihre Lösung entwerfen, programmieren und testen.")}</p>
        <p className="mt-4">{textFor(lang, "Na przykładzie turnieju koszykówki pokazujemy, jak podchodzimy do jakości. Sam zapis wyniku to jedno. Co się stanie, jeśli ktoś zamieni drużyny miejscami? Takie przypadki zamieniamy w testy, które chronią kolejne wersje przed powtórzeniem błędu.", "Take our basketball tournament example. Saving the score is straightforward. But what happens if someone mixes up the two teams? We turn cases like this into tests that catch the same mistake in later versions.", "Beim Basketballturnier geht es um mehr als das Erfassen des Spielstands. Was passiert, wenn jemand die Teams vertauscht? Aus solchen Fällen entwickeln wir Tests, die den Fehler auch in späteren Versionen erkennen.")}</p>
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
