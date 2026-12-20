import { palette, withAlpha } from "@/lib/constants/palette";
import { colorFade, ease, glow, path, rect, view, type DrawingContext, type Point } from "./geometry";

const { coral, periwinkle, purple, violet, "coral-red": red } = palette;
const edge = withAlpha(purple[100], 0.27);
const shadow = withAlpha(purple[900], 0.31);
const highlight = withAlpha(coral[100], 0.4);
const outline = withAlpha(coral[50], 0.31);
const blush = withAlpha(red[500], 0.63);
const heartGlow = colorFade(red[500], 0.59);

const people = [
  { angle: -0.29, skin: "#a65b43", hair: "#281931", shirt: coral[500] },
  { angle: 0.1, skin: "#ffd1a0", hair: "#bb5438", shirt: violet[400] },
  { angle: 0.31, skin: "#e5a078", hair: "#312241", shirt: periwinkle[400] },
];

const heart: Point[] = [
  [-7, -4], [-5, -4], [-5, -6], [-1, -6], [-1, -4], [1, -4], [1, -6],
  [5, -6], [5, -4], [7, -4], [7, 0], [5, 0], [5, 2], [3, 2], [3, 4],
  [1, 4], [1, 6], [-1, 6], [-1, 4], [-3, 4], [-3, 2], [-5, 2], [-5, 0], [-7, 0],
];

export function drawUser(ctx: DrawingContext, x: number, y: number, index: number, joy: number) {
  const { angle, skin, hair, shirt } = people[index];
  const cheer = ease(joy, 0, 0.82);
  const { point, slab } = view(ctx, { x, y, angle, scale: 1, tilt: 0.23 });
  const ink = purple[900];
  const block = (cx: number, cy: number, z: number, w: number, d: number, h: number, color: string) => {
    slab(rect(cx, cy, w, d), z, h, {
      side: [color, color], top: [color, color], edge,
    });
  };

  // Arms rotate at the shoulder and elbow in the vertical plane.
  function arm(side: number) {
    let a = side * 10, b = 39;
    function segment(theta: number, length: number, color: string) {
      const dx = side * Math.cos(theta), dz = Math.sin(theta);
      const endX = a + dx * length, endZ = b + dz * length;
      const face = (depth: number) => [
        point(a - 4 * dz, depth, b + 4 * dx), point(endX - 4 * dz, depth, endZ + 4 * dx),
        point(endX + 4 * dz, depth, endZ - 4 * dx), point(a + 4 * dz, depth, b - 4 * dx),
      ];
      const front = face(5), back = face(-4);
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        const quad = [front[i], front[j], back[j], back[i]];
        path(ctx, quad, color);
        path(ctx, quad, i % 2 ? shadow : highlight);
      }
      path(ctx, front, color, outline, 0.6);
      a = endX;
      b = endZ;
    }
    segment(-1.35 + cheer * 1.99, 13, shirt);
    segment(-1.03 + cheer * 2.18, 11, skin);
    block(a, 1, b - 4, 8, 9, 8, skin);
  }

  const near = Math.sign(angle);
  arm(-near);
  for (const side of [-near, near]) {
    block(side * 5.7, 0, 3, 9, 11, 20, periwinkle[800]);
    block(side * 5.7, 2, 0, 10, 15, 5, periwinkle[100]);
  }
  block(0, 0, 21, 21, 14, 22, shirt);
  block(0, 0, 41, 10, 10, 9, skin);
  arm(near);

  if (index === 1) block(0, -6, 39, 32, 16, 29, hair);
  block(0, 0, 46, 28, 23, 23, skin);
  block(0, -1, 65, 30, 25, 7, hair);
  block(near * 14, -3, 56, 4, 18, 12, hair);
  if (index === 0) {
    for (const k of [-1, 0, 1]) block(k * 10, 2, 65, 12, 22, k === 0 ? 11 : 8, hair);
  } else if (index === 1) {
    block(-6, 10, 62, 18, 6, 7, hair);
    block(9, -5, 70, 13, 14, 6, hair);
  } else {
    block(-5, 0, 70, 20, 21, 5, hair);
    block(-11, 10, 61, 8, 6, 7, hair);
  }

  // The face is painted directly on the front plane of the head.
  const pixel = (cx: number, z: number, w: number, h: number, color: string) =>
    path(ctx, rect(cx, z, w, h).map(([u, v]) => point(u, 11.5, v)), color);
  for (const side of [-1, 1]) {
    pixel(side * 6.5, 57, 3, 4 - cheer, ink);
    pixel(side * 9.5, 54, 4, 2, blush);
    pixel(side * 3.7, 52.3, 2.2, 1 + cheer * 2, ink);
  }
  pixel(0, 52 - cheer * 0.9, 6, 1.2 + cheer * 2.8, ink);
  if (cheer > 0.5) pixel(0, 52, 5, 1.5, palette.white);

  const pop = ease(joy, 0.4, 1);
  if (!pop) return;
  ctx.save();
  ctx.translate(x, y - 78 - pop * 11);
  ctx.scale(pop, pop);
  glow(ctx, [0, 0], 18, heartGlow);
  path(ctx, heart, red[500], coral[200], 0.8);
  path(ctx, rect(-3.5, -3, 2, 2), "white");
  ctx.restore();
}
