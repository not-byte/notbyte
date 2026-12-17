// Fixed lattice directions keep the first frame consistent across page loads.
const gradients = Array.from({ length: 256 }, (_, i) => {
  const angle = Math.sin(i * 42) * 1000;
  return { x: Math.cos(angle), y: Math.sin(angle) };
});

function dot(x: number, y: number, dx: number, dy: number) {
  const gradient = gradients[(x + y * 37) & 255];
  return gradient.x * dx + gradient.y * dy;
}

function fade(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function perlin(x: number, y: number) {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const dx = x - left;
  const dy = y - top;
  const u = fade(dx);

  const a = dot(left, top, dx, dy);
  const b = dot(left + 1, top, dx - 1, dy);
  const c = dot(left, top + 1, dx, dy - 1);
  const d = dot(left + 1, top + 1, dx - 1, dy - 1);

  return lerp(lerp(a, b, u), lerp(c, d, u), fade(dy));
}
