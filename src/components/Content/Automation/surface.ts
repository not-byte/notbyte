import type { DiagramFrame } from "./diagram";

export function createDiagramSurface(host: HTMLElement) {
  let worker: Worker | undefined;
  let disposed = false;
  let busy = true;
  let latest: DiagramFrame | undefined;
  let sent: DiagramFrame | undefined;
  let local: ((frame: DiagramFrame) => void) | undefined;

  function mount() {
    // A transferred canvas cannot be reused after a worker error.
    const canvas = document.createElement("canvas");
    canvas.width = 680;
    canvas.height = 365;
    host.replaceChildren(canvas);
    return canvas;
  }

  async function fallback() {
    worker?.terminate();
    worker = undefined;
    try {
      const { drawWorkflow } = await import("./diagram");
      if (disposed) return;
      const context = mount().getContext("2d");
      if (!context) return;
      local = frame => drawWorkflow(context, frame);
      if (latest) local(latest);
    } catch {
      // The workflow text and controls remain usable if the renderer fails to load.
    }
  }

  // Keep at most one frame in flight, including while the worker starts.
  function flush() {
    if (worker && !busy && latest && sent !== latest) {
      busy = true;
      sent = latest;
      worker.postMessage(latest);
    }
  }

  try {
    if (typeof Worker === "undefined" || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) {
      void fallback();
    } else {
      worker = new Worker(new URL("./diagram.worker.ts", import.meta.url));
      worker.onerror = fallback;
      worker.onmessage = () => {
        busy = false;
        flush();
      };
      const canvas = mount().transferControlToOffscreen();
      worker.postMessage(canvas, [canvas]);
    }
  } catch {
    void fallback();
  }

  return {
    draw(frame: DiagramFrame) {
      latest = frame;
      if (local) local(frame);
      else flush();
    },
    dispose() {
      disposed = true;
      worker?.terminate();
      host.replaceChildren();
    },
  };
}
