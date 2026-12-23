import { drawWorkflow, type DiagramFrame } from "./diagram";

let context: OffscreenCanvasRenderingContext2D;

self.onmessage = ({ data }: MessageEvent<OffscreenCanvas | DiagramFrame>) => {
  if (data instanceof OffscreenCanvas) {
    const ctx = data.getContext("2d");
    if (!ctx) throw new Error("Offscreen 2D context unavailable");
    context = ctx;
  } else {
    drawWorkflow(context, data);
  }
  self.postMessage(null);
};
