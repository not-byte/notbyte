import { palette } from "@/lib/constants/palette";
import { colorFade, ease, glow, path, ramp, rect, view, type Finish, type View } from "./geometry";
import { base, drawModule, energy, lid, processor } from "./module";

const { coral, night, purple, "coral-red": red } = palette;
const faultyGlow = colorFade(red[600], 0.61);
const replacementGlow = colorFade(coral[300], 0.68);

const faulty: Finish = {
  top: [red[400], red[600]], side: [red[900], red[700]], edge: red[200],
};

// Travel out from the socket. The replacement follows the mirrored path in reverse.
function chip(v: View, distance: number, broken: boolean) {
  if (distance >= 1) return;
  const { ctx, camera } = v;
  const side = broken ? -1 : 1;
  const slide = ease(distance, 0.18, 1);
  const part = view(ctx, {
    ...camera,
    x: camera.x + side * slide * 218 * camera.scale,
    y: camera.y - 20 * ease(distance, 0, 0.24) * camera.scale,
    angle: camera.angle + side * slide * 0.26,
  });
  ctx.save();
  ctx.globalAlpha *= 1 - ease(distance, 0.66, 1);
  glow(ctx, part.point(0, 0, 93), 90, broken ? faultyGlow : replacementGlow);
  part.slab(rect(0, 0, 100, 100, 6), 89, 7, broken ? faulty : energy);
  part.onTop(96, () => {
    if (broken) {
      for (const sign of [-1, 1]) path(ctx, [[-19, sign * 19], [19, -sign * 19]], undefined, purple[900], 9);
    } else {
      path(ctx, [[-23, 0], [-7, 17], [23, -18]], undefined, purple[900], 9);
    }
  });
  ctx.restore();
}

export function repair(v: View, t: number) {
  if (t <= 0 || t >= 1) return drawModule(v);

  const { ctx, camera } = v;
  const open = ease(Math.min(t, 1 - t), 0, 0.24);
  const board = view(ctx, {
    ...camera,
    y: camera.y + 44 * open * camera.scale,
    tilt: camera.tilt - 0.1 * open,
  });
  const cover = view(ctx, { ...board.camera, y: board.camera.y - 132 * open * camera.scale });
  base(board, 1);
  processor(board, false);
  board.onTop(89, () => {
    path(ctx, rect(0, 0, 100, 100, 6), night[900], coral[200], 2);
    ctx.fillStyle = coral[200];
    for (let x = -36; x <= 36; x += 12) {
      for (let y = -36; y <= 36; y += 12) ctx.fillRect(x - 2, y - 2, 4, 4);
    }
  });
  chip(board, ramp(t, 0.2, 0.61), true);
  chip(board, ramp(1 - t, 0.2, 0.61), false);
  lid(cover, false);
}
