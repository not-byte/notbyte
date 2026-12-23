import { expect, it, jest } from "@jest/globals";
import { createDiagramSurface } from "./surface";

it("keeps the newest frame while the diagram worker is loading or busy", () => {
  const worker = { postMessage: jest.fn(), terminate: jest.fn(), onmessage: () => {} };
  const before = window.Worker;
  const canvas = HTMLCanvasElement.prototype;
  const transfer = canvas.transferControlToOffscreen;
  const host = document.createElement("div");
  try {
    Object.assign(window, { Worker: jest.fn(() => worker) });
    Object.assign(canvas, { transferControlToOffscreen: () => ({}) });
    const surface = createDiagramSurface(host);
    const first = { width: 640, start: "mail", end: "message", blocked: false, progress: 0 } as const;
    surface.draw(first);
    surface.draw({ ...first, progress: 0.1 });
    expect(worker.postMessage).toHaveBeenCalledTimes(1); // canvas only
    worker.onmessage();
    expect(worker.postMessage).toHaveBeenLastCalledWith({ ...first, progress: 0.1 });

    surface.draw({ ...first, progress: 0.2 });
    const latest = { ...first, blocked: true, progress: 1 };
    surface.draw(latest);
    expect(worker.postMessage).toHaveBeenCalledTimes(2);
    worker.onmessage();
    worker.onmessage();
    expect(worker.postMessage).toHaveBeenCalledTimes(3);
    expect(worker.postMessage).toHaveBeenLastCalledWith(latest);
    surface.dispose();
    expect(worker.terminate).toHaveBeenCalledTimes(1);
    expect(host.children).toHaveLength(0);
  } finally {
    if (before) window.Worker = before;
    else Reflect.deleteProperty(window, "Worker");
    if (transfer) canvas.transferControlToOffscreen = transfer;
    else Reflect.deleteProperty(canvas, "transferControlToOffscreen");
  }
});
