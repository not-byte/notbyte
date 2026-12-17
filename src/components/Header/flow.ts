import { perlin } from "./perlin";

export const GLYPHS = "..::+*x#";

export function smoothstep(start: number, end: number, value: number) {
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function mix(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function waveAt(x: number, y: number, time: number) {
  const u = x - y * 0.8;
  const wave = perlin(u + time * 0.1, y * 1.5 - time * 0.08);
  const detail = perlin(u * 2.5 - time * 0.12, y * 3.5 + time * 0.09);
  return wave + detail * 0.3;
}
