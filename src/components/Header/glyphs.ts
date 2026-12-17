import { palette } from "@/lib/constants/palette";
import { GLYPHS } from "./flow";

// Rasterize each character once. Store only its ink pixels, with offsets in
// the destination bitmap, so changing a shade never invokes the text engine.
function rasterize(cell: number, stride: number, dark: boolean) {
  const atlas = typeof document === "undefined"
    ? new OffscreenCanvas(1, 1)
    : document.createElement("canvas");
  // Reserve one pixel outside the glyphs to resolve the palette to sRGB.
  atlas.width = cell * GLYPHS.length + 1;
  atlas.height = cell;
  const brush = atlas.getContext("2d", { willReadFrequently: true });
  if (!brush) return null;
  brush.font = `${cell * 10 / 9}px monospace`;
  brush.textAlign = "center";
  brush.textBaseline = "middle";
  for (let i = 0; i < GLYPHS.length; i++) {
    brush.fillText(GLYPHS[i], (i + 0.5) * cell, cell / 2);
  }
  brush.fillStyle = dark ? palette["light-gray"][200] : palette["light-gray"][700];
  brush.fillRect(atlas.width - 1, 0, 1, 1);
  const pixels = brush.getImageData(0, 0, atlas.width, cell).data;
  const inkOffset = (atlas.width - 1) * 4;
  const ink = pixels.subarray(inkOffset, inkOffset + 3);
  const glyphs = Array.from(GLYPHS, (_, i) => {
    const offsets: number[] = [];
    const alpha: number[] = [];
    for (let y = 0; y < cell; y++) {
      for (let x = 0; x < cell; x++) {
        const coverage = pixels[(y * atlas.width + i * cell + x) * 4 + 3];
        if (!coverage) continue;
        offsets.push(y * stride + x);
        alpha.push(coverage);
      }
    }
    return { offsets, alpha };
  });
  return { glyphs, ink };
}

export function createGlyphBuffer(ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D, cell: number, dark: boolean) {
  const { width, height } = ctx.canvas;
  const atlas = rasterize(cell, width, dark);
  if (!atlas) return null;
  const { glyphs, ink } = atlas;

  const frame = ctx.createImageData(width, height);
  const pixels = new Uint32Array(frame.data.buffer);
  const rgba = new Uint8Array(256 * 4);
  for (let i = 0; i < 256; i++) {
    rgba.set(ink, i * 4);
    rgba[i * 4 + 3] = i;
  }
  const colors = new Uint32Array(rgba.buffer);

  const paint = (x: number, y: number, before: number, after: number, opacity: number) => {
    const origin = (y - cell / 2) * width + x - cell / 2;
    const previous = before % GLYPHS.length;
    const next = after % GLYPHS.length;
    if (before && (!after || previous !== next)) {
      const { offsets } = glyphs[previous];
      for (let i = 0; i < offsets.length; i++) pixels[origin + offsets[i]] = 0;
    }
    if (!after) return;
    const { offsets, alpha } = glyphs[next];
    for (let i = 0; i < offsets.length; i++) {
      pixels[origin + offsets[i]] = colors[Math.round(alpha[i] * opacity)];
    }
  };

  return { paint, present: () => ctx.putImageData(frame, 0, 0) };
}
