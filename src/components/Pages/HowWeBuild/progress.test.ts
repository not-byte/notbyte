import { describe, expect, it } from "@jest/globals";
import { delivery, getDelivery } from "@/lib/data/delivery";
import { storyPosition } from "./progress";

describe("Scroll-driven walkthrough", () => {
  for (const lang of ["en", "de"] as const) {
    it(`keeps the ${lang} copy in sync with all seven anchors and five client decisions`, () => {
      const chapters = getDelivery(lang);
      expect(chapters.map(({ slug }) => slug)).toEqual(delivery.map(({ slug }) => slug));
      expect(chapters.filter(s => s.slug === s.phase)).toHaveLength(5);
      chapters.forEach(({ scene, phase, heading, body, decision }, index) => {
        const original = delivery[index];
        expect(phase).toBe(original.phase);
        expect(chapters.some(s => s.slug === phase && s.phase === phase)).toBe(true);
        expect(scene).not.toEqual(original.scene);
        expect(heading).not.toEqual(original.heading);
        expect(body).not.toEqual(original.body);
        expect(decision).not.toEqual(original.decision);
      });
    });
  }

  for (const { slug } of delivery) {
    const box = { top: 50, height: 600 };
    it(`keeps ${slug} within its chapter and retraces the same poses on the way back`, () => {
      const offsets = Array.from({ length: 16 }, (_, i) => i * 50);
      const progress = (offset: number) => storyPosition(slug, box, offset, false);
      const forward = offsets.map(progress);
      expect(forward.slice(0, 2)).toEqual([0, 0]);
      expect(forward.slice(-2)).toEqual([1, 1]);
      expect(forward.every(Number.isFinite)).toBe(true);
      expect(forward).toEqual([...forward].sort((a, b) => a - b));
      expect(offsets.reverse().map(progress)).toEqual(forward.reverse());
    });

    it(`holds one meaningful pose throughout ${slug} with reduced motion`, () => {
      const pose = storyPosition(slug, box, 0, true);
      expect(pose).toBeGreaterThan(0);
      expect(storyPosition(slug, box, 600, true)).toBe(pose);
    });
  }
});
