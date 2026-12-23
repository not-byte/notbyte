import { colorFade, ease, glow, path, rect, view, type DrawingContext as Context, type Point } from "@/components/Pages/HowWeBuild/geometry";
import { drawModule } from "@/components/Pages/HowWeBuild/module";
import { drawUser } from "@/components/Pages/HowWeBuild/users";
import { palette, withAlpha } from "@/lib/constants/palette";
import type { Example } from "./examples";

const { coral, periwinkle, purple, violet, "coral-red": red } = palette;
const inactiveLine = withAlpha(violet[300], 0.53);
const signalGlow = colorFade(coral[400], 0.81);
const moduleGlow = colorFade(violet[400], 0.26);
const warningGlow = colorFade(coral[400], 0.6);

export type DiagramFrame = Pick<Example, "start" | "end"> & {
  width: number;
  blocked: boolean;
  progress: number;
};
type Screen = Example["start"] | Example["end"];

const input: Point = [91, 150];
const chip: Point = [302, 197];
const output: Point = [575, 103];
const review: Point = [575, 294];
const camera = { angle: Math.PI / 4, tilt: 0.48, scale: 1 };

function connector(ctx: Context, points: Point[], active: boolean, t: number) {
  ctx.save();
  if (!active) ctx.setLineDash([6, 8]);
  path(ctx, points, undefined, active ? violet[400] : inactiveLine, 2);
  if (active) {
    if (points.length === 4) {
      const [, y] = points[1];
      path(ctx, [[449, y - 6], [461, y], [449, y + 6]], violet[400]);
    }
    // The paths run left to right, so X selects the current segment.
    const x = points[0][0] + (points[points.length - 1][0] - points[0][0]) * t;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1], [x1, y1] = points[i];
      if (x > x1) continue;
      const y = y0 + (y1 - y0) * (x - x0) / (x1 - x0);
      glow(ctx, [x, y], 19, signalGlow);
      path(ctx, [[x - 7, y], [x, y - 4], [x + 7, y], [x, y + 4]], coral[400], coral[100]);
      break;
    }
  }
  ctx.restore();
}

function platform(ctx: Context, [x, y]: Point, active: boolean) {
  const { slab } = view(ctx, { ...camera, x, y });
  slab(rect(0, 0, 96, 96, 9), 0, 10, {
    top: [violet[700], periwinkle[800]], side: [periwinkle[900], periwinkle[700]], edge: violet[200],
  });
  slab(rect(0, 0, 80, 80, 7), 10, 3, {
    top: [periwinkle[800], periwinkle[700]], side: [violet[700], violet[300]], edge: active ? coral[300] : violet[300],
  });
}

// Draw each document on a standing display, aligned with its plinth.
function screen(ctx: Context, [x, y]: Point, icon: Screen, lift: number) {
  ctx.save();
  ctx.translate(x, y - 47 - lift);
  ctx.transform(1, -0.21, 0, 1, 0, 0);
  const surface = ctx.createLinearGradient(-38, -26, 38, 26);
  surface.addColorStop(0, violet[50]);
  surface.addColorStop(1, violet[200]);
  const ink = purple[800];
  path(ctx, rect(-4, -2, 76, 52, 4), violet[700], violet[200]);
  path(ctx, rect(0, 0, 76, 52, 4), surface, palette.white, 1.6);
  switch (icon) {
  case "mail":
    path(ctx, [[-36, -22], [0, 5], [36, -22]], undefined, ink, 3);
    path(ctx, [[-36, 22], [-10, -2]], undefined, ink, 2);
    path(ctx, [[36, 22], [10, -2]], undefined, ink, 2);
    break;
  case "table":
    for (let i = 0; i < 3; i++) {
      path(ctx, rect(-20, i * 12 - 12, 12, 7), i === 0 ? coral[500] : ink);
      path(ctx, rect(10, i * 12 - 12, 34, 7), ink);
    }
    break;
  case "message":
  case "file":
    path(ctx, rect(-13, -12, 28, 5), red[700]);
    path(ctx, rect(0, 0, 54, 4), ink);
    path(ctx, rect(-6, 11, 42, 4), ink);
    if (icon === "message") path(ctx, [[-26, 25], [-26, 36], [-11, 25]], violet[100]);
    break;
  case "chart":
    [16, 25, 20, 34].forEach((height, i) => {
      path(ctx, rect(i * 14 - 21, 17 - height / 2, 9, height), i === 3 ? coral[600] : ink);
    });
  }
  ctx.restore();
}

export function drawWorkflow(ctx: Context, frame: DiagramFrame) {
  const { width, blocked, progress, start, end } = frame;
  if (ctx.canvas.width !== width) {
    ctx.canvas.width = width;
    ctx.canvas.height = Math.round(width * 365 / 680);
  }
  ctx.setTransform(ctx.canvas.width / 680, 0, 0, ctx.canvas.height / 365, 0, 0);
  ctx.clearRect(0, 0, 680, 365);
  ctx.lineJoin = "round";
  const first = ease(progress, 0, 0.45);
  const second = ease(progress, 0.4, 1);
  connector(ctx, [input, [150, 121], chip], true, first);
  connector(ctx, [chip, [413, 141], [499, 141], output], !blocked, second);
  connector(ctx, [chip, [413, 253], [493, 253], review], blocked, second);

  platform(ctx, input, true);
  screen(ctx, input, start, 6 * Math.sin(first * Math.PI));
  glow(ctx, [302, 166], 150, moduleGlow);
  drawModule(view(ctx, { ...camera, x: chip[0], y: chip[1], scale: 0.44 }), 0.7 + 0.3 * first);

  ctx.save();
  ctx.globalAlpha = blocked ? 0.58 : 1;
  platform(ctx, output, !blocked);
  screen(ctx, output, end, blocked ? 0 : 6 * Math.sin(second * Math.PI));
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = blocked ? 1 : 0.72;
  platform(ctx, review, blocked);
  drawUser(ctx, review[0], review[1] - 12, 1, 0);
  if (blocked) {
    glow(ctx, [609, 207], 24, warningGlow);
    path(ctx, rect(609, 207, 22, 24, 4), coral[400], coral[100]);
    path(ctx, rect(609, 204, 4, 9), purple[900]);
    path(ctx, rect(609, 213, 4, 4), purple[900]);
  }
  ctx.restore();
}
