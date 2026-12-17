import { palette, withAlpha } from "@/lib/constants/palette";
import { ease, path, rect, view, type View } from "./geometry";
import { assemblyGuide, base, drawModule, lid, mark, processor } from "./module";

const { coral, violet, purple } = palette;
const darkPlan = {
  edge: violet[100], guide: withAlpha(violet[200], 0.66), accent: coral[300],
  side: withAlpha(violet[500], 0.29), surface: withAlpha(purple[900], 0.87),
};
const lightPlan = {
  edge: purple[800], guide: withAlpha(violet[700], 0.57), accent: coral[700],
  side: withAlpha(violet[600], 0.2), surface: withAlpha(violet[50], 0.85),
};
const chip = withAlpha(coral[400], 0.74);

// Draw a translucent construction drawing with the hidden edges dashed.
function plate(v: View, size: number, bottom: number, top: number, dark: boolean) {
  const { ctx, plane, point } = v;
  const { edge, guide, accent, side, surface } = dark ? darkPlan : lightPlan;
  const outline = rect(0, 0, size, size, 14);
  const lower = plane(outline, bottom);
  const upper = plane(outline, top);
  ctx.setLineDash([4, 5]);
  path(ctx, [...lower, lower[0]], undefined, guide);
  ctx.setLineDash([]);
  for (let i = 0; i < upper.length; i++) {
    const j = (i + 1) % upper.length;
    if (upper[i][0] > upper[j][0]) {
      path(ctx, [upper[i], lower[i], lower[j], upper[j]], side, guide, 1.4);
    }
  }
  path(ctx, upper, surface, edge, 1.7);
  for (let i = -4; i <= 4; i++) {
    const p = i * 24;
    path(ctx, [point(p, -124, top), point(p, 124, top)], undefined, guide, 0.65);
    path(ctx, [point(-124, p, top), point(124, p, top)], undefined, guide, 0.65);
  }
  for (const [x, y] of rect(0, 0, size, size)) {
    path(ctx, [point(x, y * 0.79, top), point(x, y * 1.25, top)], undefined, accent, 1.6);
    path(ctx, [point(x * 0.79, y, top), point(x * 1.25, y, top)], undefined, accent, 1.6);
  }
}

export function brief(v: View, t: number, dark: boolean) {
  if (t >= 1) return drawModule(v, 0);

  const { ctx, camera } = v;
  const spread = 0.55 + 0.45 * ease(t, 0, 0.9);
  const offset = (dx: number, dz: number, angle: number) => view(ctx, {
    ...camera,
    x: camera.x + dx * camera.scale * spread,
    y: camera.y - dz * camera.scale,
    angle: camera.angle + angle * spread,
  });
  const board = offset(65, 63, 0.26);
  const cover = offset(-58, 149, -0.16);
  const pins = offset(0, 134, 0);
  ctx.setLineDash([3, 6]);
  for (const [x, y] of rect(0, 0, 224, 224)) {
    path(ctx, [v.point(x, y, 25), pins.point(x, y, 125)], undefined, assemblyGuide);
  }
  ctx.setLineDash([]);

  function layer(start: number, drawPlan: () => void, drawPart: () => void) {
    const fill = ease(t, start, start + 0.4);
    ctx.save();
    ctx.globalAlpha = 1 - fill;
    if (fill < 1) drawPlan();
    ctx.globalAlpha = fill;
    if (fill > 0) drawPart();
    ctx.restore();
  }

  layer(0, () => {
    plate(v, 270, 0, 37, dark);
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        const tile = v.plane(rect(x * 74, y * 74, 39, 39, 3), x || y ? 71 : 101);
        path(ctx, tile, purple[800], violet[200], 1.3);
      }
    }
  }, () => base(v, 0));
  layer(0.3, () => {
    plate(board, 262, 46, 89, dark);
    path(ctx, board.plane(rect(0, 0, 100, 100, 6), 96), chip, coral[200], 2);
  }, () => processor(board));
  layer(0.6, () => {
    plate(cover, 270, 96, 131, dark);
    path(ctx, cover.plane(rect(0, 0, 158, 158, 10), 140), violet[800], violet[100], 1.7);
    cover.onTop(140, () => mark(cover));
  }, () => lid(cover, false));
}
