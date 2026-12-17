import { palette, withAlpha } from "@/lib/constants/palette";
import { colorFade, ease, glow, path, rect, view, type Finish, type Point, type View } from "./geometry";

const { coral, night, periwinkle, violet, "light-gray": metalGray, "coral-red": red } = palette;
const portEdge = withAlpha(violet[200], 0.4);
const portGlow = colorFade(coral[400], 0.53);
const reflection = withAlpha(violet[100], 0.5);
const rim = withAlpha(violet[50], 0.6);
export const assemblyGuide = withAlpha(violet[200], 0.53);

const metal: Finish = {
  top: [metalGray[500], metalGray[700]],
  side: [metalGray[900], metalGray[700]],
  edge: withAlpha(violet[200], 0.6),
};
const black: Finish = {
  top: [metalGray[800], night[800]],
  side: [night[900], metalGray[800]],
  edge: metalGray[500],
};
const glass: Finish = {
  top: [withAlpha(violet[200], 0.66), withAlpha(violet[600], 0.75)],
  side: [withAlpha(violet[700], 0.74), withAlpha(violet[400], 0.58)],
  edge: withAlpha(violet[100], 0.81),
};
export const energy: Finish = {
  top: [coral[200], coral[500]],
  side: [red[700], coral[400]],
  edge: coral[100],
};

function lightStrip(v: View, size: number, z: number, color: string) {
  const { ctx, plane } = v;
  const line = plane(rect(0, 0, size, size, 12), z);
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  path(ctx, [...line, line[0]], undefined, color, 2.4);
  ctx.restore();
}

function ports({ ctx, camera, point }: View, z: number, lit: boolean) {
  // Both visible sides have recessed vents and a short status strip.
  for (const sign of [-1, 1]) {
    const sx = Math.sin(camera.angle) * sign, sy = Math.cos(camera.angle) * sign;
    for (const front of [true, false]) {
      if ((front ? sy : sx) <= 0.06) continue;
      const p = (t: number, h: number) => front
        ? point(t, sign * 135, z + h)
        : point(sign * 135, t, z + h);

      for (let i = 0; i < 12; i++) {
        const x = -100 + 7 * i;
        path(ctx, [p(x, 6), p(x + 3, 6), p(x + 3, 16), p(x, 16)], night[800], portEdge, 0.65);
      }
      for (let i = 0; i < 3; i++) {
        const x = 68 + 14 * i;
        path(ctx, [p(x, 11), p(x + 9, 11)], undefined, lit ? coral[100] : metalGray[600], 3);
        if (lit) glow(ctx, p(x + 4, 11), 9, portGlow);
      }
    }
  }
}

export function base(v: View, t: number) {
  const { ctx, slab, onTop } = v;
  slab(rect(0, 0, 256, 256, 15), 0, 8, black);
  slab(rect(0, 0, 270, 270, 14), 8, 22, metal);
  ports(v, 8, t > 0.18);
  slab(rect(0, 0, 248, 248, 10), 30, 7, black);
  lightStrip(v, 250, 34, violet[300]);
  onTop(37, () => {
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      for (let j = -4; j <= 4; j++) {
        const x = j * 8;
        path(ctx, [[x, 45], [x, 70], [x * 1.5, 95], [x * 1.5, 115]], undefined, violet[200], 1.2);
        ctx.fillStyle = coral[300];
        ctx.fillRect(x * 1.5 - 2, 112, 4, 6);
      }
    }
  });
  const tiles = Array.from({ length: 9 }, (_, i) => [i % 3 - 1, Math.floor(i / 3) - 1]);
  const { angle } = v.camera;
  const depth = ([x, y]: number[]) => x * Math.sin(angle) + y * Math.cos(angle);
  tiles.sort((a, b) => depth(a) - depth(b));
  for (const [x, y] of tiles) {
    const outside = Math.abs(x) + Math.abs(y);
    const apart = 1 - ease(t, outside * 0.035, 0.24 + outside * 0.03);
    const spacing = 42 + apart * 32;
    slab(rect(x * spacing, y * spacing, 39, 39, 3), 37 + apart * (outside ? 24 : 54), 10, outside ? metal : energy);
  }
}

export function processor(v: View, hasChip = true) {
  const { slab, onTop, ctx } = v;
  slab(rect(0, 0, 240, 240, 12), 46, 11, black);
  slab(rect(0, 0, 246, 246, 12), 57, 14, energy);
  lightStrip(v, 249, 62, coral[400]);
  slab(rect(0, 0, 262, 262, 13), 71, 8, glass);
  slab(rect(0, 0, 228, 228, 8), 79, 10, black);
  onTop(89, () => {
    for (let j = 0; j < 4; j++) {
      ctx.rotate(Math.PI / 2);
      for (let i = -7; i <= 7; i++) {
        path(ctx, [[i * 6, 42], [i * 6, 64], [i * 10, 93], [i * 10, 106]], undefined, violet[300], 1);
        ctx.fillStyle = coral[200];
        ctx.fillRect(i * 10 - 1.5, 100, 3, 7);
      }
    }
  });
  if (hasChip) slab(rect(0, 0, 100, 100, 6), 89, 7, energy);
  for (const x of [-99, 99]) {
    for (const y of [-99, 99]) slab(rect(x, y, 15, 15, 2), 89, 7, metal);
  }
}

// Five-unit notByte mark with a recessed counter in the lower bowl of the B.
export function mark({ ctx }: View) {
  const shapes = [
    [[0, 0], [1, 0], [1, 4], [0, 3]],
    [[0, 4], [1, 4], [1, 5], [0, 5]],
    [[2, 0], [4, 0], [5, 1], [5, 2], [4, 2], [4, 1], [3, 1], [3, 2], [4, 2], [5, 3], [5, 5], [2, 5]],
    [[3, 3], [4, 3], [4, 4], [3, 4]],
  ];
  ctx.save();
  ctx.scale(23, 23);
  ctx.translate(-2.5, -2.5);
  ctx.beginPath();
  for (const shape of shapes) {
    shape.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
  }
  ctx.fillStyle = palette.white;
  ctx.shadowColor = violet[200];
  ctx.shadowBlur = 8;
  ctx.fill("evenodd");
  ctx.restore();
}

export function lid(v: View, locked: boolean) {
  const { ctx, slab, onTop } = v;
  slab(rect(0, 0, 260, 260, 13), 96, 7, black);
  slab(rect(0, 0, 270, 270, 14), 103, 22, metal);
  ports(v, 103, locked);
  slab(rect(0, 0, 270, 270, 14), 125, 6, glass);
  onTop(131, () => {
    // Registration dots and corner fasteners are part of the rotating surface.
    ctx.fillStyle = reflection;
    for (let y = -110; y <= 110; y += 10) {
      for (let x = -110; x <= 110; x += 10) {
        if (Math.max(Math.abs(x), Math.abs(y)) >= 90) ctx.fillRect(x, y, 1.8, 1.8);
      }
    }
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      path(ctx, [[-69, 123], [100, 123], [123, 100], [123, 70]], undefined, rim);
      path(ctx, rect(104, 104, 10, 10, 3), periwinkle[800], violet[200]);
      path(ctx, [[102, 106], [106, 102]], undefined, periwinkle[300], 1.2);
      path(ctx, [[-12, 123], [12, 123]], undefined, coral[100], 3);
    }
  });
  slab(rect(0, 0, 164, 164, 12), 131, 7, black);
  slab(rect(0, 0, 158, 158, 10), 138, 2, glass);
  onTop(140, () => mark(v));
}

export function drawModule(v: View, assembly = 1) {
  const { ctx, camera } = v;
  const spread = 1 - ease(assembly, 0.25, 0.64);
  const cover = 1 - ease(assembly, 0.58, 0.94);
  const offset = (dx: number, dz: number, angle: number) => view(ctx, {
    ...camera, x: camera.x + dx * camera.scale, y: camera.y - dz * camera.scale, angle: camera.angle + angle,
  });

  if (cover) {
    for (const x of [-112, 112]) {
      for (const y of [-112, 112]) {
        const line: Point[] = [v.point(x, y, 25), offset(0, cover * 134, 0).point(x, y, 125)];
        ctx.setLineDash([3, 6]);
        path(ctx, line, undefined, assemblyGuide);
        ctx.setLineDash([]);
      }
    }
  }
  base(v, assembly);
  processor(offset(65 * spread, 63 * spread, spread * 0.26));
  lid(offset(-58 * cover, 72 * spread + 77 * cover, -cover * 0.16), cover === 0);
}
