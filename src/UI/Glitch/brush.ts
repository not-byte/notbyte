import { brand } from "@/lib/constants/brand";
import { withAlpha } from "@/lib/constants/palette";

const CODE = "01ABCDEF37#%/<>+";

// Keep the pattern anchored to the grid between animation frames.
export function sample(key: number) {
  let n = Math.imul(key ^ (key >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function createBrush(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  cell: number,
  dark: boolean
) {
  const bright = dark ? brand.coral : brand.royal;
  const tail = dark ? brand.royal : brand.coral;
  const transparentTail = withAlpha(tail, 0);

  function streak(x: number, y: number, length: number, alpha: number) {
    const gradient = ctx.createLinearGradient(x, y, x, y + length);
    gradient.addColorStop(0, bright);
    gradient.addColorStop(0.26, brand.indian);
    gradient.addColorStop(0.62, tail);
    gradient.addColorStop(1, transparentTail);
    ctx.fillStyle = gradient;
    ctx.globalAlpha = alpha * 0.16;
    ctx.fillRect(x - cell / 2, y, cell, length);
    ctx.globalAlpha = alpha;
    ctx.fillRect(x - cell * 0.08, y, cell * 0.16, length);
    ctx.fillRect(x + cell * 0.32, y, cell * 0.08, length * 0.46);
  }

  function mark(
    x: number,
    y: number,
    index: number,
    tick: number,
    block: number,
    alpha: number
  ) {
    const seed = sample(index);
    ctx.fillStyle = seed > 0.92 || block < 0.28
      ? bright
      : block < 0.68 ? tail : brand.indian;
    ctx.globalAlpha = alpha;
    if (block > 0.88 && seed < 0.46) {
      ctx.fillRect(x - cell / 2, y - cell * 0.28, cell, cell * 0.56);
    } else {
      const code = CODE[Math.floor(sample(index + tick * 37) * CODE.length)];
      ctx.fillText(code, x, y);
    }
  }

  return { streak, mark };
}
