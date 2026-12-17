import { createBrush, sample } from "@/UI/Glitch/brush";

type GlitchOptions = {
  cell: number;
  cols: number;
  dark: boolean;
};

export function createGlitch(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  { cell, cols, dark }: GlitchOptions
) {
  const brush = createBrush(ctx, cell, dark);

  // Keep the outline intact during a brief pass over the settled logo.
  function sweep(index: number, x: number, y: number, dx: number, progress: number, fade: number) {
    const seed = sample(index);
    const row = Math.floor(index / cols);
    const front = progress * 1.6 - 0.8 + (sample(row >> 1) - 0.5) * 0.15;
    const distance = Math.abs(dx - front);
    if (distance > 0.22 || seed < 0.26) return;
    const alpha = (1 - distance / 0.22) * seed * 0.36 * fade;
    const tick = Math.floor(progress * 12);
    if (seed > 0.96) {
      const end = y + cell * (sample(index + 11) - 0.5) * 15;
      brush.streak(x, y, end - y, alpha);
    }
    brush.mark(x, y, index, tick, sample(row + tick), alpha);
  }

  return { sweep };
}
