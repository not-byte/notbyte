import { palette, withAlpha } from "@/lib/constants/palette";

export type Point = [number, number];
export type DrawingContext = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Paint = string | CanvasGradient;
export type Camera = {
  x: number;
  y: number;
  scale: number;
  angle: number;
  tilt: number;
};

export function ramp(t: number, start: number, end: number) {
  return Math.max(0, Math.min(1, (t - start) / (end - start)));
}

export function ease(t: number, start: number, end: number) {
  const x = ramp(t, start, end);
  return x * x * (3 - 2 * x);
}

export function rect(x: number, y: number, width: number, depth: number, cut = 0): Point[] {
  const l = x - width / 2, r = l + width, b = y - depth / 2, f = b + depth;
  if (!cut) return [[l, b], [r, b], [r, f], [l, f]];
  return [
    [l + cut, b], [r - cut, b], [r, b + cut], [r, f - cut],
    [r - cut, f], [l + cut, f], [l, f - cut], [l, b + cut],
  ];
}

export function path(ctx: DrawingContext, points: Point[], fill?: Paint, stroke?: Paint, width = 1) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
  if (fill) {
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

// Canvas fades to black when given "transparent". Keep the chosen hue at both stops.
export function colorFade(color: string, opacity: number) {
  return { start: withAlpha(color, opacity), end: withAlpha(color, 0) };
}

export function glow(ctx: DrawingContext, [x, y]: Point, radius: number, color: ReturnType<typeof colorFade>) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color.start);
  g.addColorStop(1, color.end);
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
}

export type Finish = {
  top: [string, string];
  side: [string, string];
  edge: string;
};

// Orthographic projection. XY is the board, Z is height above it.
export function view(ctx: DrawingContext, camera: Camera) {
  const { angle, scale, tilt } = camera;
  const c = Math.cos(angle) * scale, s = Math.sin(angle) * scale;
  const rise = Math.sqrt(1 - tilt * tilt) * scale;
  const point = (x: number, y: number, z: number): Point => [
    camera.x + x * c - y * s,
    camera.y + (x * s + y * c) * tilt - z * rise,
  ];
  const plane = (shape: Point[], z: number) => shape.map(([x, y]) => point(x, y, z));

  function slab(shape: Point[], z: number, height: number, finish: Finish) {
    const top = plane(shape, z + height);
    const bottom = plane(shape, z);
    // Convex sections in clockwise order. Only faces turned towards the camera are visible.
    for (let i = 0; i < shape.length; i++) {
      const j = (i + 1) % shape.length;
      const a = top[i], b = top[j];
      if (a[0] <= b[0]) continue;
      const dx = shape[j][0] - shape[i][0], dy = shape[j][1] - shape[i][1];
      const light = (-dx * c - dy * s) / (Math.hypot(dx, dy) * scale);
      const gradient = ctx.createLinearGradient(...a, ...b);
      gradient.addColorStop(0, finish.side[0]);
      gradient.addColorStop(1, finish.side[1]);
      const face = [a, b, bottom[j], bottom[i]];
      path(ctx, face, gradient, finish.edge, 0.7);
      ctx.save();
      ctx.globalAlpha *= Math.abs(light) * 0.31;
      path(ctx, face, light > 0 ? palette.violet[200] : palette.night[900]);
      ctx.restore();
    }
    const surface = ctx.createLinearGradient(...top[0], ...top[Math.floor(top.length / 2)]);
    surface.addColorStop(0, finish.top[0]);
    surface.addColorStop(1, finish.top[1]);
    path(ctx, top, surface, finish.edge, 1.15);
  }

  // Draw flat details in the local coordinates of a horizontal face.
  function onTop(z: number, draw: () => void) {
    ctx.save();
    ctx.transform(c, s * tilt, -s, c * tilt, camera.x, camera.y - z * rise);
    draw();
    ctx.restore();
  }

  return { ctx, camera, point, plane, slab, onTop };
}

export type View = ReturnType<typeof view>;
