import { ComparisonTable } from "./ComparisonTable";
import { orderMap } from "@/lib/data/orderMap";
import { demoNotes } from "@/lib/data/demoNotes";
import { textFor, type Locale } from "@/lib/i18n";

export function DemoNotes({ lang, path }: { lang: Locale; path: string }) {
  const note = demoNotes(lang, path);
  if (!note) return null;
  const fields = path === "/integracje-systemow" ? orderMap(lang) : null;
  return (
    <details className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
      <summary className="cursor-pointer py-3 hover:text-[color:var(--ink)]">
        {fields ? textFor(lang, "Mapa pól i pytania do dostawcy API", "Field map and API provider checklist", "Felder und Fragen an den API-Anbieter") :
          textFor(lang, "Dane przykładowe · opis działania", "Sample data · read the walkthrough", "Beispieldaten · Ablauf nachlesen")}
      </summary>
      <p className="pb-3">{note}</p>
      {fields && <>
        <ComparisonTable caption={fields.caption} columns={fields.columns} rows={fields.rows} />
        <strong className="text-[var(--ink)]">{fields.questions}</strong>
        <ul className="mt-2 list-disc space-y-2 pl-4">{fields.checklist.map(item => <li key={item}>{item}</li>)}</ul>
      </>}
    </details>
  );
}
