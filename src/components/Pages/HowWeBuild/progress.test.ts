import { describe, expect, it } from "@jest/globals";
import { delivery, getDelivery, type Stage } from "@/lib/data/delivery";
import { storyPosition } from "./progress";

const origin = 136;
const viewport = origin + 800;

function position(stage: Stage, scroll: number, reduced = false, heights = [600, 400]) {
  let bottom = origin - scroll;
  const beats = heights.map((height) => {
    const top = bottom;
    bottom += height;
    return { top, bottom, height };
  });
  return storyPosition(stage, beats, origin, viewport, reduced);
}

describe("Scroll-driven walkthrough", () => {
  for (const lang of ["en", "de"] as const) {
    it(`keeps the ${lang} copy in sync with the scene anchors and scores`, () => {
      const chapters = getDelivery(lang);
      expect(chapters.map(({ slug }) => slug)).toEqual(delivery.map(({ slug }) => slug));
      chapters.forEach(({ scene, steps }, index) => {
        const original = delivery[index];
        expect(scene).not.toEqual(original.scene);
        expect(steps).toHaveLength(original.steps.length);
        steps.forEach((step, i) => {
          const source = original.steps[i];
          expect(step.heading).not.toEqual(source.heading);
          expect(step.body).not.toEqual(source.body);
          if ("score" in source) {
            expect(step).toMatchObject({ score: source.score, label: expect.any(String) });
            expect(step).not.toMatchObject({ label: source.label });
          }
        });
      });
    });
  }

  for (const { slug, steps } of delivery) {
    it(`keeps ${slug} within its chapter and retraces the same poses on the way back`, () => {
      const heights = steps.map((_, i) => 600 - 50 * i);
      const offsets = Array.from({ length: 42 }, (_, i) => (i - 1) * 50);
      const progress = (offset: number) => position(slug, offset, false, heights);
      const forward = offsets.map(progress);
      expect(forward.slice(0, 2)).toEqual([0, 0]);
      expect(forward.slice(-2)).toEqual([1, 1]);
      expect(forward.every(Number.isFinite)).toBe(true);
      expect(forward).toEqual([...forward].sort((a, b) => a - b));
      expect(offsets.reverse().map(progress)).toEqual(forward.reverse());
    });
  }

  it("keeps the editor preview aligned with the second paragraph when text wraps", () => {
    const preview = position("review", 500);
    expect(preview).toBeGreaterThan(0);
    expect(preview).toBeLessThan(1);
    expect(position("review", 600, false, [600, 600])).toBe(preview);
  });

  it("shows discrete poses with reduced motion and interpolates otherwise", () => {
    expect(position("build", 200, true)).toBe(0);
    expect(position("build", 300, true)).toBe(position("build", 500));
    expect(position("build", 200)).toBeGreaterThan(0);
    expect(position("build", 200)).toBeLessThan(position("build", 300));
  });

  it("holds the failed check until the reader reaches the fix", () => {
    expect(position("test", 500)).toBe(1);
    expect(position("test", 999)).toBe(1);
    expect(position("fix", 0)).toBe(0);
  });

  it("holds the final rollout while the reader finishes the last paragraph", () => {
    expect(position("monitor", 950, false, [600, 400, 500])).toBe(1);
    expect(position("monitor", 1250, false, [600, 400, 500])).toBe(1);
  });
});
