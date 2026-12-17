import type { createWaveRenderer, WaveLayout } from "./waves";

export function createSurface(host: HTMLElement) {
  let worker: Worker | undefined;
  let context: CanvasRenderingContext2D | null = null;
  let createLocal: typeof createWaveRenderer | undefined;
  let local: ReturnType<typeof createWaveRenderer>;
  let disposed = false;
  let layout: WaveLayout;
  let busy = false;
  let pending = false;
  let latest = { elapsed: 0, animate: false };

  // A transferred canvas cannot be reused after a worker stops.
  function mountCanvas() {
    const canvas = document.createElement("canvas");
    canvas.className = "size-full";
    host.replaceChildren(canvas);
    return canvas;
  }

  async function fallback() {
    worker?.terminate();
    worker = undefined;
    // The worker has its own renderer. Only load a second copy if it cannot start.
    try {
      const { createWaveRenderer } = await import("./waves");
      if (disposed) return;
      createLocal = createWaveRenderer;
      context = mountCanvas().getContext("2d");
      if (context && layout) {
        local = createLocal(context, layout);
        local?.draw(latest.elapsed, latest.animate);
      }
    } catch {
      // The CSS background remains visible if the chunk is unavailable.
    }
  }

  function prepare(next: WaveLayout) {
    layout = next;
    if (worker) worker.postMessage({ layout });
    else if (context && createLocal) local = createLocal(context, layout);
  }

  function draw(elapsed: number, animate = false) {
    latest = { elapsed, animate };
    if (!worker) return local?.draw(elapsed, animate);
    // Drop intermediate frames when the GPU or worker is still busy.
    if (busy) {
      pending = true;
      return;
    }
    busy = true;
    worker.postMessage(latest);
  }

  try {
    if (typeof Worker !== "undefined" && "transferControlToOffscreen" in HTMLCanvasElement.prototype) {
      worker = new Worker(new URL("./waves.worker.ts", import.meta.url));
      worker.onerror = fallback;
      worker.onmessage = () => {
        busy = false;
        if (pending) {
          pending = false;
          draw(latest.elapsed, latest.animate);
        }
      };
      const canvas = mountCanvas().transferControlToOffscreen();
      worker.postMessage({ canvas }, [canvas]);
    } else {
      fallback();
    }
  } catch {
    fallback();
  }

  return {
    prepare,
    draw,
    dispose() {
      disposed = true;
      worker?.terminate();
      host.replaceChildren();
    },
  };
}
