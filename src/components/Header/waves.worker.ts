import { createWaveRenderer, type WaveLayout } from "./waves";

type Message = { canvas: OffscreenCanvas } | { layout: WaveLayout } | { elapsed: number; animate: boolean };

let context: OffscreenCanvasRenderingContext2D;
let renderer: ReturnType<typeof createWaveRenderer>;

self.onmessage = ({ data }: MessageEvent<Message>) => {
  if ("canvas" in data) {
    const ctx = data.canvas.getContext("2d");
    if (!ctx) throw new Error("Offscreen 2D context unavailable");
    context = ctx;
  } else if ("layout" in data) {
    renderer = createWaveRenderer(context, data.layout);
    if (!renderer) throw new Error("Glyph buffer unavailable");
  } else {
    renderer?.draw(data.elapsed, data.animate);
    self.postMessage(null);
  }
};
