"use client";

import { useEffect } from "react";

/**
 * Keeps <html lang> in step with the page language.
 * The inline script runs while the HTML is parsed (before paint); the effect covers
 * client-side language switches, where <html> itself is not re-rendered.
 */
export function HtmlLang({ locale }: { locale: string }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return (
    <script
      // Static string from the locale list, no user input.
      dangerouslySetInnerHTML={{
        __html: `document.documentElement.lang=${JSON.stringify(locale)}`,
      }}
    />
  );
}
