import type { Stage } from "@/lib/data/delivery";
import { ramp } from "./geometry";

// Pick a complete, legible pose for each scene when the reader opts out of motion.
const still: Record<Stage, number> = {
  brief: .6, build: 1, test: 1, fix: .89, review: .65, deploy: 1, monitor: 1,
};

export function storyPosition(stage: Stage, box: Pick<DOMRect, "top" | "height">, line: number, reduced: boolean) {
  if (reduced) return still[stage];
  // Leave the final state on screen while the reader finishes the paragraph.
  return ramp(line - box.top, 0, Math.max(1, box.height * (stage === "monitor" ? .55 : .86)));
}
