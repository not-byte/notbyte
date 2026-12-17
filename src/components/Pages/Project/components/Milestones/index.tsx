import type { Milestone } from "@/lib/model/project";
import { regionalLocale, type Locale } from "@/lib/i18n";

export function Milestones({ lang, milestones }: { lang: Locale; milestones: Milestone[] }) {
  const fullDate = new Intl.DateTimeFormat(regionalLocale[lang], {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
  return (
    <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-[color:var(--muted)]">
      {milestones.map(({ name, date }) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd className="font-medium tabular-nums text-[color:var(--ink)]">
            <time dateTime={date}>{fullDate.format(new Date(date))}</time>
          </dd>
        </div>
      ))}
    </dl>
  );
}
