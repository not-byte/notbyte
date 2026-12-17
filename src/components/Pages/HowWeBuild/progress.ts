import type { Stage } from "@/lib/data/delivery";
import { ramp } from "./geometry";

type Beat = Pick<DOMRect, "top" | "height" | "bottom">;

// The first pose lines up with the chapter anchor. Subsequent poses line up
// with paragraph centres, so the important moments survive text wrapping.
const poses = {
  brief: [0, 0.62],
  build: [0, 0.75],
  test: [0, 1],
  fix: [0, 0.89],
  review: [0, 0.64],
  deploy: [0, 0.74],
  monitor: [0, 0.48, 1],
};

export function storyPosition(stage: Stage, beats: Beat[], origin: number, viewport: number, reduced: boolean) {
  const first = beats[0];
  const readingOffset = Math.min((viewport - origin) * 0.39, first.height / 2);
  const position = origin - first.top;
  const frames = poses[stage];
  let from = 0;
  for (let i = 1; i < beats.length; i++) {
    const next = beats[i];
    const to = next.top - first.top + next.height / 2 - readingOffset;
    if (position < to) return interpolate(frames[i - 1], frames[i], from, to);
    from = to;
  }
  return interpolate(frames[frames.length - 1], 1, from, beats[beats.length - 1].bottom - first.top);

  function interpolate(start: number, end: number, top: number, bottom: number) {
    const fraction = ramp(position, top, bottom);
    return start + (end - start) * (reduced ? Math.round(fraction) : fraction);
  }
}
