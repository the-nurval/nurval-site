import type { ReactNode } from "react";
import { routing } from "@/i18n/routing";
import { onest, roboto } from "../fonts";
import "../globals.css";

/*
 * Root layout of the site. The language segment ([locale]) sits below it, so switching
 * language is a client-side navigation: no page reload, no flash.
 * <html lang> is set per language: by an inline script before paint (see [locale]/layout),
 * and in the HTML itself by the Cloudflare worker (worker.ts) for crawlers.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={routing.defaultLocale}
      className={`${onest.variable} ${roboto.variable}`}
      // Lets Next.js switch smooth scrolling off while it moves to the top of a new page.
      data-scroll-behavior="smooth"
      // Main design since 05.12: the colour design after speedy-print.ru (styles keyed on this attribute).
      data-palette="color"
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
