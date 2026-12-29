import { ComparisonTable } from "./ComparisonTable";
import { orderMap } from "@/lib/data/orderMap";
import { demoNotes } from "@/lib/data/demoNotes";
import { localize, textFor, type Locale } from "@/lib/i18n";
import { labForService } from "@/lib/data/labs";
import { ExampleLabel } from "@/components/shared/ExampleLabel";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function DemoNotes({ lang, path }: { lang: Locale; path: string }) {
  const note = demoNotes(lang, path);
  if (!note) return null;
  const fields = path === "/integracje-systemow" ? orderMap(lang) : null;
  const lab = labForService(path);
  return (
    <div className="mt-2 flex flex-wrap items-start justify-between gap-x-4 text-sm leading-relaxed text-[color:var(--muted)]">
      <details>
        <summary className="cursor-pointer py-3 hover:text-[color:var(--ink)]">
          {fields ? textFor(lang, "Mapa pól i pytania do dostawcy API", "Field map and API provider checklist", "Felder und Fragen an den API-Anbieter") :
            textFor(lang, "Dane przykładowe · opis działania", "Sample data · read the walkthrough", "Beispieldaten · Ablauf nachlesen")}
        </summary>
        <div data-nosnippet className="pb-3"><ExampleLabel />{note}</div>
        {fields && <>
          <ComparisonTable caption={fields.caption} columns={fields.columns} rows={fields.rows} />
          <strong className="text-[var(--ink)]">{fields.questions}</strong>
          <ul className="mt-2 list-disc space-y-2 pl-4">{fields.checklist.map(item => <li key={item}>{item}</li>)}</ul>
        </>}
      </details>
      {lab && <Link prefetch={false} href={localize(lang, "/labs#" + lab)} className="inline-flex min-h-11 items-center gap-2 font-medium text-[color:var(--ink)] hover:underline">
        {textFor(lang, "Przetestuj w Labs", "Try it in Labs", "In Labs testen")} <ArrowUpRight size={16} aria-hidden className="text-[var(--icon)]" />
      </Link>}
    </div>
  );
}
