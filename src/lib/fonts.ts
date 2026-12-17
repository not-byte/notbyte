import localFont from "next/font/local";

// Polish copy uses both subsets. Keep the extended face ahead of system fallbacks.
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

const interExtended = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2",
  weight: "100 900",
  display: "swap",
});

export const fontFamily = `${inter.style.fontFamily}, ${interExtended.style.fontFamily}, "Inter", sans-serif`;
