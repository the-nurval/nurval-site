import { Outfit, Roboto } from "next/font/google";

// Self-hosted at build time (no requests to Google from visitors).
// Outfit has no Cyrillic: RU headings fall back to Roboto via --font-display.
export const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-outfit",
  display: "swap",
  // No metric-adjusted Arial fallback here: missing glyphs (Cyrillic) must fall through to Roboto.
  adjustFontFallback: false,
});

export const roboto = Roboto({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});
