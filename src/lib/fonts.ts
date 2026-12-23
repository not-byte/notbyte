import localFont from "next/font/local";

// Polish copy uses both subsets. Keep the extended face ahead of system fallbacks.
const inter = localFont({
  src: "../../public/inter-latin.woff2",
  weight: "400 700",
  display: "swap",
  adjustFontFallback: false,
});

const interExtended = localFont({
  src: "../../public/inter-pl.woff2",
  preload: false,
  weight: "400 700",
  display: "swap",
});

export const fontFamily = [inter, interExtended].map(face => face.style.fontFamily.split(',')[0]).join(', ') + ', "Inter", sans-serif';
