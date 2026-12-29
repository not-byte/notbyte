/** A text node so the disclosure survives copying, reader mode and server rendering. */
export function ExampleLabel() {
  return (
    <span lang="en" className="mr-2 inline-block font-mono text-[12px] font-medium tracking-wide text-[color:var(--icon)]">
      {"[EXAMPLE] "}
    </span>
  );
}

// Keep the marker in the source text for Markdown and copied guide passages.
export function ExampleText({ text }: { text: string }) {
  const marker = "[EXAMPLE] ";
  if (!text.startsWith(marker)) return text;
  return <span data-nosnippet><ExampleLabel />{text.slice(marker.length)}</span>;
}
