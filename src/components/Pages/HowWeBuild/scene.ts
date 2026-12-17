import { palette, withAlpha } from "@/lib/constants/palette";
import type { Stage } from "@/lib/data/delivery";
import { textFor, type Locale } from "@/lib/i18n";
import { drawModule } from "./module";
import { colorFade, ease, glow, path, ramp, rect, view, type Point, type View } from "./geometry";
import { brief } from "./brief";
import { editorPreview, scan } from "./inspection";
import { repair } from "./repair";
import { drawUser } from "./users";

const { coral, night, periwinkle, purple, violet, "coral-red": red } = palette;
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
const pausedPilot = { tint: red[500], glow: colorFade(red[500], 0.5) };
const activePilot = { tint: coral[400], glow: colorFade(coral[400], 0.5) };
const dockGlow = colorFade(coral[400], 0.48);
const caseFill = withAlpha(violet[200], 0.07);
const caseEdge = withAlpha(coral[200], 0.67);
const caseGlow = colorFade(coral[300], 0.7);
const plugGlow = colorFade(coral[300], 0.67);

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
  const paused = monitor >= 0.1 && monitor < 0.56;
  const label = monitor < 0.1 ? textFor(lang, "TRWA PILOTAŻ", "PILOT ACTIVE", "PILOTBETRIEB")
    : monitor < 0.34 ? textFor(lang, "PILOTAŻ WSTRZYMANY", "PILOT PAUSED", "PILOT PAUSIERT")
      : monitor < 0.56 ? textFor(lang, "CZEKAMY NA WYNIK", "AWAITING SCORE", "WARTE AUF ERGEBNIS")
        : monitor < 0.76 ? textFor(lang, "PILOTAŻ WZNOWIONY", "PILOT RESUMED", "PILOT LÄUFT WIEDER")
          : textFor(lang, "DLA CAŁEGO ZESPOŁU", "WHOLE TEAM", "FÜR DAS GANZE TEAM");
  const { tint, glow: tipGlow } = paused ? pausedPilot : activePilot;
  ctx.fillStyle = dark ? violet[50] : purple[800];
  ctx.font = "600 19px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText(label, focus, 51);
  // A trace grows out on either side as a delayed score interrupts the pilot.
  const length = ease(monitor, 0, 0.24);
  for (const sign of [-1, 1]) {
    const trace: Point[] = [];
    for (let i = 0; i <= 88 * length; i++) {
      const x = focus + sign * (120 + i);
      const pulse = Math.sin(i / 5 - monitor * 16) * Math.exp(-(((i - 45) / 17) ** 2));
      trace.push([x, 44 + pulse * (paused ? 26 : 9)]);
    }
    const tip = trace[trace.length - 1];
    path(ctx, trace, undefined, dark ? tint : violet[700], 2);
    glow(ctx, tip, 17, tipGlow);
    path(ctx, rect(...tip, 8, 8), tint);
  }
}

function production(v: View, t: number, monitor: number, dark: boolean, lang: Locale) {
  const { ctx, camera } = v;
  const arrival = ease(t, 0.22, 0.54);
  const release = ease(t, 0.6, 0.69);
  const base = view(ctx, { ...camera, angle: Math.PI / 4, scale: 0.7, tilt: 0.46, x: focus, y: 241 });

  // Keep the inspection grid under the module until lift-off.
  ctx.save();
  ctx.globalAlpha = 1 - ease(t, 0.18, 0.32);
  if (ctx.globalAlpha) floor(v, dark);
  ctx.globalAlpha = arrival;
  floor(base, dark);
  base.slab(rect(0, 0, 356, 356, 22), -18, 19, {
    top: [violet[700], periwinkle[800]], side: [purple[800], night[800]], edge: violet[200],
  });
  const socket = base.plane(rect(0, 0, 325, 325, 14), 2);
  path(ctx, socket, periwinkle[900], violet[300], 2);
  ctx.globalAlpha = arrival * release;
  path(ctx, [...socket, socket[0]], undefined, coral[400], 2);
  ctx.globalAlpha = arrival;
  glow(ctx, [focus, 242], 175, dockGlow);
  ctx.restore();

  // The packaged build lifts off, then docks in the production platform.
  const launch = ease(t, 0.22, 0.43);
  const flight = (1 - ease(t, 0.43, 0.65)) * launch;
  const docked = view(ctx, {
    ...camera,
    y: camera.y + (237 - camera.y) * launch - 68 * flight,
    scale: camera.scale + (0.66 - camera.scale) * launch,
    angle: camera.angle + (base.camera.angle - restingAngle) * launch + 0.11 * flight,
  });

  if (flight > 0) {
    for (let i = 0; i < 30; i++) {
      const r = (i * 0.618 + t * 4) % 1;
      const x = focus + Math.sin(i * 12.35) * 112;
      ctx.save();
      ctx.globalAlpha = flight * Math.sin(r * Math.PI);
      path(ctx, [[x, 260 - r * 190], [x, 230 - r * 190]], undefined, i % 2 ? coral[400] : violet[200], 1.7);
      ctx.restore();
    }
  }
  drawModule(docked);
  if (t > 0.08 && t < 0.33) {
    // Close a wireframe shipping case around the tested module before lift-off.
    const height = ease(t, 0.08, 0.27) * 157;
    const rim = rect(0, 0, 306, 306, 9);
    ctx.save();
    ctx.globalAlpha = ease(t, 0.08, 0.14) * (1 - ease(t, 0.26, 0.33));
    for (const z of [-8, height]) {
      path(ctx, docked.plane(rim, z), caseFill, coral[400], 1.8);
    }
    for (const [x, y] of rim) {
      const end = docked.point(x, y, height);
      path(ctx, [docked.point(x, y, -8), end], undefined, caseEdge);
      glow(ctx, end, 12, caseGlow);
    }
    ctx.restore();
  }
  if (!release) return;

  ctx.save();
  ctx.globalAlpha = release;
  pilotStatus(ctx, monitor, dark, lang);
  const pause = ease(monitor, 0.05, 0.2) - ease(monitor, 0.53, 0.66);
  const targets: Point[] = [[101, 370], [320, 458], [539, 370]];
  targets.forEach(([x, y], i) => {
    const pilot = i === 1;
    const signal = pilot ? ramp(t, 0.66, 0.84) : ramp(monitor, 0.7 + 0.04 * i, 0.86 + 0.04 * i);
    const connected = signal * (1 - pause);
    const plug = i === 1 ? base.point(166, 166, -8) : base.point(i === 0 ? -70 : 178, i === 0 ? 178 : -70, -8);
    const cable: Point[] = [plug, [x, y - 50], [x, y]];
    path(ctx, cable, undefined, violet[400], 2);
    ctx.save();
    ctx.globalAlpha *= connected;
    ctx.setLineDash([5, 6]);
    ctx.lineDashOffset = -connected * 110;
    path(ctx, cable, undefined, coral[300], 2.5);
    glow(ctx, plug, 10, plugGlow);
    path(ctx, rect(...plug, 5, 5), coral[50]);
    ctx.restore();
    const pad = view(ctx, { x, y, angle: Math.PI / 4, tilt: 0.4, scale: 1 });
    pad.slab(rect(0, 0, 83, 83, 7), -9, 9, {
      top: [violet[400], purple[800]], side: [violet[800], purple[900]], edge: connected === 1 ? coral[400] : violet[200],
    });
    const appear = ease(signal, 0.33, 1);
    if (!appear) return;
    ctx.save();
    ctx.globalAlpha *= appear;
    ctx.translate(x, y);
    ctx.scale(appear, appear);
    const joy = ramp(monitor, 0.8 + i * 0.02, 0.96 + i * 0.02);
    drawUser(ctx, 0, -Math.sin(joy * Math.PI) * 12, i, joy);
    ctx.restore();
  });
  ctx.restore();
}

export function paintScene(ctx: CanvasRenderingContext2D, stage: Stage, t: number, rotation: number, dark: boolean, lang: Locale) {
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
    production(v, stage === "deploy" ? t : 1, stage === "monitor" ? t : 0, dark, lang);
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
