// Keep both teams' scores together when the surrounding sentence wraps.
export default function ScoreText({ children }: { children: string }) {
  return children.split(/(\d+–\d+)/).map((part, i) =>
    i % 2 ? <bdi className="whitespace-nowrap" key={i}>{part}</bdi> : part
  );
}
