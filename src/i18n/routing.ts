import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "et", "ru"],
  // The site opens in Estonian; a visitor's own choice is remembered (cookie), see proxy.ts.
  defaultLocale: "et",
});

export type Locale = (typeof routing.locales)[number];
