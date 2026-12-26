import { palette, withAlpha } from "@/lib/constants/palette";
import type { Stage } from "@/lib/data/delivery";
import { textFor, type Locale } from "@/lib/i18n";
import { drawModule } from "./module";
import { colorFade, ease, glow, path, ramp, rect, view, type Point, type View } from "./geometry";
import { brief } from "./brief";
import { editorPreview, scan } from "./inspection";
import { repair } from "./repair";

const { coral, night, periwinkle, purple, violet } = palette;
const darkFloor = {
  grid: colorFade(violet[200], 0.36),
  shadow: colorFade(night[900], 1),
  glow: colorFade(violet[400], 0.34),
};
const lightFloor = {
  grid: colorFade(violet[700], 0.35),
  shadow: colorFade(violet[900], 0.4),
  glow: colorFade(violet[400], 0.21),
};
const dockGlow = colorFade(coral[400], .62);
const plugGlow = colorFade(violet[400], .64);

const focus = 320;
const restingAngle = 0.65;

function floor(v: View, dark: boolean) {
  const { ctx } = v;
  const floorColors = dark ? darkFloor : lightFloor;
  v.onTop(-18, () => {
    const grid = ctx.createRadialGradient(0, 0, 30, 0, 0, 322);
    grid.addColorStop(0, floorColors.grid.start);
    grid.addColorStop(1, floorColors.grid.end);
    for (let i = -10; i <= 10; i++) {
      const n = 30 * i;
      path(ctx, [[n, -330], [n, 330]], undefined, grid, 0.9);
      path(ctx, [[-330, n], [330, n]], undefined, grid, 0.9);
    }
    glow(ctx, [0, 0], 236, floorColors.shadow);
  });
}

function pilotStatus(ctx: CanvasRenderingContext2D, monitor: number, dark: boolean, lang: Locale) {
  const label = monitor < 0.1 ? textFor(lang, "TRWA PILOTAŻ", "PILOT ACTIVE", "PILOTBETRIEB")
    : monitor < 0.34 ? textFor(lang, "PILOTAŻ WSTRZYMANY", "PILOT PAUSED", "PILOT PAUSIERT")
      : monitor < 0.56 ? textFor(lang, "SPRAWDZAMY UWAGI", "REVIEWING FEEDBACK", "FEEDBACK PRÜFEN")
        : monitor < 0.96 ? textFor(lang, "PILOTAŻ WZNOWIONY", "PILOT RESUMED", "PILOT LÄUFT WIEDER")
          : textFor(lang, "DLA CAŁEGO ZESPOŁU", "WHOLE TEAM", "FÜR DAS GANZE TEAM");
  ctx.fillStyle = dark ? violet[50] : purple[800];
  ctx.font = "600 19px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText(label, focus, 51);
}

function workstation(ctx: CanvasRenderingContext2D, [x, y]: Point, signal: number, paused: boolean) {
  const pad = view(ctx, { x, y, angle: Math.PI / 4, tilt: 0.43, scale: 1 });
  const ink = paused ? coral[400] : violet[200];
  const lit = ease(signal, .8, 1);
  pad.slab(rect(0, 0, 105, 105, 11), -10, 10, {
    top: [periwinkle[700], night[800]], side: [violet[800], night[900]], edge: violet[400],
  });
  pad.slab(rect(0, 0, 91, 91, 9), 0, 3, {
    top: [night[800], periwinkle[800]], side: [night[900], violet[800]], edge: lit || paused ? ink : periwinkle[500],
  });
  ctx.save();
  ctx.translate(x, y - 10);
  ctx.transform(1, (x - focus) * .00063, 0, 1, 0, 0);
  path(ctx, [[-28, 16], [28, 16], [22, 8], [-22, 8]], periwinkle[700], violet[300]);
  path(ctx, rect(0, -4, 12, 14), periwinkle[600], violet[300]);
  path(ctx, rect(-3, -44, 99, 65, 5), purple[800], violet[300]);
  path(ctx, rect(0, -46, 99, 65, 5), night[900], lit || paused ? ink : periwinkle[400], 1.6);
  path(ctx, rect(0, -65, 84, 2), periwinkle[700]);
  for (let i = 0; i < 3; i++) path(ctx, rect(-38 + i * 6, -71, 3, 3), i ? periwinkle[600] : ink);
  ctx.globalAlpha *= paused ? 1 : lit;
  glow(ctx, [0, -40], 68, paused ? dockGlow : plugGlow);
  if (paused) {
    for (const sign of [-1, 1]) path(ctx, rect(sign * 6, -41, 6, 21), ink);
  } else {
    path(ctx, [[-34, -42], [-27, -35], [-14, -50]], undefined, ink, 4);
    for (const [i, width] of [37, 28, 33].entries())
      path(ctx, rect(width / 2, -51 + i * 9, width, 4), i ? violet[300] : violet[100]);
  }
  ctx.restore();
}

function circuit(ctx: CanvasRenderingContext2D, points: Point[], signal: number, paused: boolean) {
  path(ctx, points, undefined, violet[600], 3);
  const ink = paused ? coral[400] : violet[200];
  const tip = signal * (points.length - 1);
  for (let i = 0; i < tip; i++) {
    const [x, y] = points[i], [u, v] = points[i + 1];
    const f = Math.min(1, tip - i);
    const end: Point = [x + f * (u - x), y + f * (v - y)];
    path(ctx, [points[i], end], undefined, ink, 2);
    if (i + 1 >= tip) {
      glow(ctx, end, 23, paused ? dockGlow : plugGlow);
      path(ctx, rect(...end, 7, 7, 1), ink);
    }
  }
}

function production(v: View, t: number, monitor: number, dark: boolean, lang: Locale, compact: boolean) {
  const { ctx, camera } = v;
  const zoom = ease(t, 0, .35);
  const lift = zoom * (1 - ease(t, .35, .58));
  const arrival = ease(t, .12, .38);
  const release = ease(t, .59, .73);
  const angle = camera.angle + (Math.PI / 4 - restingAngle) * zoom;
  const base = view(ctx, { ...camera, angle, scale: .74, tilt: .46, x: focus, y: 233 });
  const docked = view(ctx, {
    ...camera, angle, y: camera.y + (229 - camera.y) * zoom - 78 * lift,
    scale: camera.scale + (.7 - camera.scale) * zoom,
  });
  ctx.save();
  ctx.globalAlpha = 1 - arrival;
  if (ctx.globalAlpha) floor(v, dark);
  ctx.globalAlpha = arrival;
  floor(base, dark);
  base.slab(rect(0, 0, 366, 366, 20), -19, 19, {
    top: [violet[700], periwinkle[800]], side: [purple[800], night[800]], edge: violet[200],
  });
  const socket = base.plane(rect(0, 0, 322, 322, 14), 2);
  path(ctx, socket, night[900], violet[300], 2);
  glow(ctx, [focus, 225], 163, plugGlow);
  const waiting = monitor > .1 && monitor < .56;
  if (release) {
    ctx.globalAlpha = release;
    path(ctx, [...socket, socket[0]], undefined, waiting ? coral[400] : violet[200], 2);
    const pilot = ease(t, .69, .94) - .69 * (ease(monitor, .04, .16) - ease(monitor, .55, .68));
    circuit(ctx, [[320, 305], [320, 344], [320, 395], [320, 446]], pilot, waiting);
    for (const sign of [-1, 1]) {
      const start = sign < 0 ? .68 : .78;
      const signal = ease(monitor, start, start + .21);
      const x = 320 + sign * 226;
      circuit(ctx, [[320 + sign * 107, 258], [320 + sign * 153, 281], [x, 281], [x, 360]], signal, false);
      workstation(ctx, [x, 360], signal, false);
    }
    workstation(ctx, [320, 446], pilot, waiting);
    if (!compact) pilotStatus(ctx, monitor, dark, lang);
  }
  ctx.restore();

  // Draw the far catches behind the module, then lock the front pair over its rim.
  const catches = [[-1,-1], [1,-1], [-1,1], [1,1]].map(([x,y], i) => {
    const lock = ease(t, .54 + i * .04, .63 + i * .04);
    const r = 166 - lock * 22;
    return { x: x*r, y: y*r, lock, depth: base.point(x*r, y*r, 0)[1] };
  });
  function clamps(front: boolean) {
    ctx.save();
    ctx.globalAlpha = arrival;
    for (const {x,y,lock,depth} of catches) {
      if ((depth >= 233) !== front) continue;
      base.slab(rect(x,y,38,38,6), 0, 19, {
        top: [periwinkle[500], periwinkle[800]], side: [night[900], violet[800]], edge: violet[200],
      });
      path(ctx, base.plane(rect(x,y,18,6),20), lock === 1 ? violet[100] : coral[400]);
    }
    ctx.restore();
  }
  clamps(false);
  drawModule(docked);
  clamps(true);
}

export function paintScene(ctx: CanvasRenderingContext2D, stage: Stage, t: number, rotation: number, dark: boolean, lang: Locale, compact = false) {
  ctx.setTransform(ctx.canvas.width / 640, 0, 0, ctx.canvas.height / 500, 0, 0);
  ctx.clearRect(0, 0, 640, 500);
  ctx.lineJoin = "round";
  // Neighbouring chapters share a pose. Every change follows scroll position.
  const expand = stage === "brief" ? 1 : stage === "build" ? 1 - ease(t, 0.3, 0.98) : 0;
  const beforeTests = stage === "brief" || stage === "build";
  const inspected = beforeTests ? 0 : stage === "test" ? ease(t, 0, 0.1) : 1;
  const turn = stage === "test" ? ease(t, 0, 0.3) - 2 * ease(t, 0.3, 0.7) + ease(t, 0.7, 1) : 0;
  const preview = stage === "review" ? ease(t, 0.06, 0.32) - ease(t, 0.82, 1) : 0;
  const v = view(ctx, {
    x: focus - preview * 111,
    y: 315 + expand * 65 + inspected * 6,
    scale: 1.14 - 0.18 * expand - 0.11 * inspected - 0.19 * preview,
    angle: restingAngle + rotation - 0.34 * expand + 0.17 * turn - 0.25 * preview,
    tilt: 0.51 - expand * 0.15,
  });
  glow(ctx, [focus, 235], 235, (dark ? darkFloor : lightFloor).glow);
  if (stage === "deploy" || stage === "monitor") {
    production(v, stage === "deploy" ? t : 1, stage === "monitor" ? t : 0, dark, lang, compact);
    return;
  }
  floor(v, dark);
  switch (stage) {
  case "brief":
    brief(v, t, dark);
    break;
  case "build":
    drawModule(v, t);
    break;
  case "test":
    drawModule(v);
    scan(v, t, true, ease(t, 0.04, 0.11));
    break;
  case "fix": {
    const swap = (ease(t, 0.06, 0.36) + ease(t, 0.45, 0.68)) / 2;
    repair(v, swap);
    scan(v, 1, true, 1 - ease(t, 0, 0.13));
    scan(v, ramp(t, 0.68, 0.89), false, ease(t, 0.66, 0.74));
    break;
  }
  case "review":
    drawModule(v);
    scan(v, 1, false, 1 - ease(t, 0, 0.1));
    editorPreview(ctx, t, preview, lang);
    break;
  }
}
