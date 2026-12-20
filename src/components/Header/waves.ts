import { createGlitch } from "./glitch";
import { logoPath } from "@/lib/constants/brand";
import { createGlyphBuffer } from "./glyphs";
import { perlin } from "./perlin";
import { GLYPHS, mix, smoothstep, waveAt } from "./flow";

const MAX_CELLS = 22000;
const SHADES = 32;
const LOGO_MODULES = 5;
const HERO_NOISE_OPACITY = 0.55;
const LOGO_OPACITY = 0.768;
const CROSS_WEIGHT = (GLYPHS.indexOf("x") + 0.5) / GLYPHS.length;

function markInfluence(x: number, y: number) {
  return 1 - smoothstep(0.5, 0.74, Math.max(Math.abs(x), Math.abs(y)));
}

let mask: ImageData | undefined;

function readLogo() {
  const side = 280;
  if (!mask) {
    const canvas = typeof document === "undefined"
      ? new OffscreenCanvas(side, side)
      : document.createElement("canvas");
    canvas.width = canvas.height = side;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.scale(side / LOGO_MODULES, side / LOGO_MODULES);
    ctx.fill(new Path2D(logoPath), "evenodd");
    mask = ctx.getImageData(0, 0, side, side);
  }
  const { data } = mask;
  return (x: number, y: number) => {
    const col = Math.floor((x + 0.5) * side);
    const row = Math.floor((y + 0.5) * side);
    if (col < 0 || col >= side || row < 0 || row >= side) return 0;
    return data[(row * side + col) * 4 + 3] / 255;
  };
}

export interface WaveLayout {
  bounds: DOMRect;
  anchor: DOMRect;
  hero: number;
  dpr: number;
  dark: boolean;
  ambient: boolean;
}

export function createWaveRenderer(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  { bounds, anchor, hero, dpr, dark, ambient }: WaveLayout
) {
  const { canvas } = ctx;
  const cssCell = Math.max(bounds.width < 768 ? 10 : 9, Math.sqrt(bounds.width * bounds.height / MAX_CELLS));
  // Keep the grid density independent of the screen's pixel ratio. A larger
  // backing store adds little detail to these tiny monospace characters.
  const cell = Math.max(6, Math.min(12, Math.round(cssCell * dpr)));
  const cols = Math.max(1, Math.round(bounds.width / cssCell));
  const rows = Math.max(1, Math.round(bounds.height / cssCell));
  canvas.width = cols * cell;
  canvas.height = rows * cell;
  const { width, height } = canvas;
  const horizontalScale = width / bounds.width;
  const verticalScale = height / bounds.height;
  const buffer = createGlyphBuffer(ctx, cell, dark);
  if (!buffer) return null;
  const stamps = new Uint16Array(cols * rows);
  const scale = Math.max(width, height) / 2.15;
  const logo = ambient ? null : readLogo();
  const noiseOpacity = (dark ? 0.24 : 0.18) * (ambient ? 1 : HERO_NOISE_OPACITY);

  // Fit the square mark inside the slot with a whole number of cells per module.
  const unit = LOGO_MODULES * cell;
  const available = Math.min(anchor.width * horizontalScale, anchor.height * verticalScale);
  const size = unit * Math.max(1, Math.floor(available / unit));
  const snap = (center: number) =>
    Math.round((center - size / 2) / cell) * cell + size / 2;
  const cx = snap((anchor.left - bounds.left + anchor.width / 2) * horizontalScale);
  const cy = snap((anchor.top - bounds.top + anchor.height / 2) * verticalScale);
  // The canvas extends beyond the hero, but the headline stays in place.
  const heroHeight = hero * verticalScale;
  const textWidth = Math.max(width * 0.42, 250 * horizontalScale);

  ctx.font = `${cell + horizontalScale}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const glitch = createGlitch(ctx, { cell, cols, dark });
  const fadeStarts = Array.from({ length: cols }, (_, col) =>
    0.64 + 0.12 * perlin((2 * (col + 0.5) * cell) / scale, 0.5)
  );

  const grid = Array.from({ length: cols * rows }, (_, i) => {
    const x = ((i % cols) + 0.5) * cell;
    const y = (Math.floor(i / cols) + 0.5) * cell;
    const dx = (x - cx) / size;
    const dy = (y - cy) / size;
    const bottom = 1 - smoothstep(0.55, 1, y / height);
    // Fade after shade quantization so the faintest rows blend into the page.
    const edgeFade = 1 - smoothstep(fadeStarts[i % cols], 1, y / height);
    const textX = (x - width / 2) / textWidth;
    const textY = (y / heroHeight - 0.5) / 0.46;
    const textFade = Math.min(1, 0.08 + textX * textX + textY * textY);
    const backdrop = 1 - 0.85 * smoothstep(0.84, 1.22, y / heroHeight);
    // Keep faint waves in the open spaces of the mark.
    const attenuation = logo ? 1 - 0.65 * markInfluence(dx, dy) : 1;
    return {
      x,
      y,
      dx,
      u: (x - width / 2) / scale,
      v: (y - height / 2) / scale,
      opacity: textFade * backdrop * noiseOpacity * bottom * attenuation,
      logoFade: LOGO_OPACITY * mix(0.36, 1, textFade),
      edgeFade,
      ink: logo?.(dx, dy) ?? 0,
    };
  });

  const logoCells: number[] = [];
  grid.forEach(({ ink }, index) => {
    if (ink) logoCells.push(index);
  });

  const draw = (elapsed: number, animate = false) => {
    const time = 2.5 + elapsed;

    for (let i = 0; i < grid.length; i++) {
      const { x, y, u, v, ink, opacity, logoFade, edgeFade } = grid[i];
      const field = waveAt(u, v, time);
      const density = Math.max(0, 1 - Math.abs(field) * 3.85);
      const light = (0.29 + 0.08 * density) * logoFade;
      const alpha = mix(density * opacity, light, ink);
      const weight = mix(density, CROSS_WEIGHT, ink);
      const shade = Math.round(alpha * SHADES);
      const glyph = Math.min(
        GLYPHS.length - 1,
        Math.floor(weight * GLYPHS.length)
      );
      const stamp = shade ? shade * GLYPHS.length + glyph : 0;
      const before = stamps[i];
      if (before === stamp) continue;
      stamps[i] = stamp;
      buffer.paint(x, y, before, stamp, (shade / SHADES) * edgeFade);
    }

    // The full bitmap restores the previous sweep before drawing a new one.
    buffer.present();
    const progress = ((elapsed - 7.5) % 12) / 1.4;
    if (!animate || !logo || progress < 0 || progress >= 1) return;
    ctx.save();
    for (const index of logoCells) {
      const { x, y, dx, logoFade } = grid[index];
      glitch.sweep(index, x, y, dx, progress, logoFade);
    }
    ctx.restore();
  };

  return { draw };
}
