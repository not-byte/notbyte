import localFont from "next/font/local";

// Polish copy uses both subsets. Keep the extended face ahead of system fallbacks.
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

const interExtended = localFont({
  src: "../../public/inter-pl.woff2",
  preload: false,
  weight: "100 900",
  display: "swap",
});

export const fontFamily = [inter, interExtended].map(face => face.style.fontFamily.split(',')[0]).join(', ') + ', "Inter", sans-serif';
