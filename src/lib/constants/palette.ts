// Shared by the Tailwind configuration, SVG illustrations and canvas workers.
const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
type Scale = Record<(typeof shades)[number], string>;

function scale(hue: number, saturation: number, lightness: number[] & { length: 10 }): Scale {
  return Object.fromEntries(shades.map((shade, index) => [
    shade, `hsla(${hue}, ${saturation}%, ${lightness[index]}%, 1)`,
  ])) as Scale;
}

export const palette = {
  night:         scale(230, 13, [95, 88, 76, 62, 46, 32, 22, 15, 11, 9]),
  periwinkle:    scale(220, 20, [98, 94, 88, 78, 66, 54, 42, 32, 22, 14]),
  gray:          scale(227, 10, [95, 88, 76, 62, 48, 36, 28, 21, 17, 11]),
  "gray-stroke": scale(240, 2,  [95, 88, 76, 64, 52, 42, 34, 26, 16, 10]),
  "light-gray":  scale(240, 16, [96, 90, 82, 75, 69, 56, 44, 34, 24, 16]),
  violet:        scale(281, 58, [96, 90, 80, 70, 62, 55, 45, 36, 27, 18]),
  white: "hsla(0, 0%, 100%, 1)",
  coral:         scale(15, 88, [96, 90, 80, 72, 66, 61, 50, 40, 30, 20]),
  "coral-red":   scale(0, 85,  [96, 90, 82, 74, 68, 64, 52, 42, 32, 22]),
  purple:        scale(293, 41, [95, 88, 76, 64, 52, 44, 39, 30, 22, 14]),
} as const;

export function withAlpha(color: string, opacity: number) {
  return color.replace(/, 1\)$/, `, ${opacity})`);
}
