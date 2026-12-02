import { Onest, Roboto } from "next/font/google";

// Self-hosted at build time (no requests to Google from visitors).
// Onest covers Latin, Estonian and Cyrillic: headings look the same in EN, ET and RU (02.12).
export const onest = Onest({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["600", "700"],
  variable: "--font-onest",
  display: "swap",
});

export const roboto = Roboto({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});
