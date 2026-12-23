import { palette, withAlpha } from "@/lib/constants/palette";
import { fontFamily } from "@/lib/fonts";
import { textFor, type Locale } from "@/lib/i18n";
import { previewPost, testBuild } from "@/lib/scoreCheck";
import { colorFade, ease, glow, path, rect, type Point, type View } from "./geometry";

const { coral, periwinkle, night, purple, violet, "coral-red": red } = palette;
const failureGlow = colorFade(red[600], 0.39);
const scanFill = withAlpha(coral[400], 0.11);
const scanGrid = withAlpha(coral[200], 0.4);
const scanGlow = colorFade(coral[400], 0.65);
const cornerGuide = withAlpha(violet[300], 0.62);
const passGlow = colorFade(coral[400], 0.45);
const failGlow = colorFade(red[600], 0.86);
const panelGlow = colorFade(violet[500], 0.59);

const firstRun = testBuild(true).checks;
const rerun = testBuild(false).checks;
const original = previewPost(true);
const corrected = previewPost(false);

export function scan(v: View, t: number, failedRun: boolean, opacity: number) {
  if (opacity <= 0) return;
  const { ctx, plane, point } = v;
  const checks = failedRun ? firstRun : rerun;
  const sweep = t * checks.length;
  const failure = failedRun ? ease(t, 0.88, 1) : 0;
  ctx.save();
  ctx.globalAlpha *= opacity;
  if (failure) {
    ctx.save();
    ctx.globalAlpha *= failure;
    glow(ctx, [320, 258], 263, failureGlow);
    ctx.restore();
  }
  const height = 70 + 90 * Math.cos(Math.PI * sweep);
  const corners = plane(rect(0, 0, 318, 318, 9), height);
  const fade = 1 - ease(t, 0.93, 1);
  ctx.save();
  ctx.globalAlpha *= fade;
  path(ctx, corners, scanFill, coral[400], 1.4);
  v.onTop(height, () => {
    for (let i = -144; i <= 144; i += 12) {
      path(ctx, [[i, -155], [i, 155]], undefined, scanGrid, 0.8);
      path(ctx, [[-155, i], [155, i]], undefined, scanGrid, 0.8);
    }
  });
  // Only the front rim glows. The rear rim is behind the enclosure.
  ctx.shadowBlur = 14;
  ctx.shadowColor = coral[400];
  for (let i = 0; i < corners.length; i++) {
    const a = corners[i], b = corners[(i + 1) % corners.length];
    if (b[0] < a[0]) {
      path(ctx, [a, b], undefined, coral[400], 5);
      path(ctx, [a, b], undefined, coral[50], 1.7);
      glow(ctx, a, 17, scanGlow);
    }
  }
  ctx.restore();
  for (const [x, y] of rect(0, 0, 318, 318)) {
    const a = point(x, y, -16), b = point(x, y, 156);
    ctx.setLineDash([2, 6]);
    path(ctx, [a, b], undefined, cornerGuide);
    ctx.setLineDash([]);
    for (const z of [-16, 156]) {
      path(ctx, [point(x * 0.88, y, z), point(x, y, z), point(x, y * 0.88, z)], undefined, failure ? red[500] : coral[400], 1.8);
    }
  }
  // Show the actual result of each example in the harness.
  checks.forEach(({ passed }, i) => {
    const x = 320 + 46 * (i - (checks.length - 1) / 2);
    const shown = ease(sweep, i + 0.85, i + 1);
    const pos: Point = [x, 43];
    const badge = rect(...pos, 32, 32, 5);
    path(ctx, badge, periwinkle[900], violet[300]);
    path(ctx, rect(...pos, 4, 4), violet[200]);
    if (!shown) return;
    ctx.save();
    ctx.globalAlpha *= shown;
    glow(ctx, pos, 30, passed ? passGlow : failGlow);
    path(ctx, badge, passed ? coral[400] : red[600], coral[50]);
    if (passed) {
      path(ctx, [[x - 8, 43], [x - 3, 49], [x + 8, 37]], undefined, purple[900], 3);
    } else {
      for (const sign of [-1, 1]) {
        path(ctx, [[x - 7, 43 - 7 * sign], [x + 7, 43 + 7 * sign]], undefined, coral[50], 3.5);
      }
    }
    ctx.restore();
  });
  ctx.restore();
}

export function editorPreview(ctx: CanvasRenderingContext2D, t: number, reveal: number, lang: Locale) {
  if (!reveal) return;
  const draft = t < 0.52 ? original : corrected;
  const accent = draft.blocked ? red[400] : coral[300];
  ctx.save();
  ctx.globalAlpha = reveal;
  const y = 206 + 96 * (1 - reveal);
  const beam = ctx.createLinearGradient(255, 249, 441, y);
  beam.addColorStop(0, withAlpha(violet[200], .42));
  beam.addColorStop(1, withAlpha(violet[400], .02));
  path(ctx, [[230, 239], [365, y - 120], [589, y + 100]], beam);
  glow(ctx, [230, 239], 34, panelGlow);
  ctx.translate(474, y);
  ctx.transform(1, -.13, 0, 1, 0, 0);
  glow(ctx, [0, 0], 193, panelGlow);
  path(ctx, rect(-6, 6, 248, 280, 12), withAlpha(violet[300], .12), violet[400]);
  path(ctx, rect(0, 0, 248, 280, 12), withAlpha(night[900], .86), violet[200], 1.6);
  for (const sign of [-1, 1]) {
    path(ctx, [[sign * 124, -108], [sign * 124, -128], [sign * 112, -140], [sign * 91, -140]], undefined, violet[50], 3);
  }
  ctx.textAlign = "center";
  ctx.fillStyle = violet[200];
  ctx.font = "600 16px ui-monospace, monospace";
  ctx.fillText(textFor(lang, "PODGLĄD WPISU", "POST PREVIEW", "BEITRAGSVORSCHAU"), 0, -109);
  path(ctx, [[-99, -90], [99, -90]], undefined, periwinkle[500]);
  ctx.fillStyle = palette.white;
  ctx.font = `500 18px ${fontFamily}`;
  ctx.fillText("Falcons – Wolves", 0, -62);
  ctx.font = "bold 48px ui-monospace, monospace";
  ctx.fillStyle = accent;
  ctx.fillText(draft.score, 0, 4);
  for (const [i, width] of [162, 146, 98].entries()) {
    path(ctx, rect(-81 + width / 2, 25 + i * 12, width, 5), periwinkle[500]);
  }
  path(ctx, rect(0, 94, 194, 40, 4), accent);
  ctx.fillStyle = purple[900];
  ctx.font = `600 16px ${fontFamily}`;
  const action = draft.blocked
    ? textFor(lang, "Sprawdź wynik", "Check score", "Ergebnis prüfen")
    : textFor(lang, "Do akceptacji", "For approval", "Zur Freigabe");
  ctx.fillText(action, 0, 100);
  ctx.restore();
}
