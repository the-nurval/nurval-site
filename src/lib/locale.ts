import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export type LocaleParams = { params: Promise<{ locale: string }> };

/**
 * Reads the locale from the URL and hands it to next-intl for static rendering.
 * Call at the top of every page, layout and generateMetadata under [locale].
 * (The locale is no longer the root layout segment, so switching language is a soft navigation.)
 */
export async function initLocale(params: LocaleParams["params"]) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return locale;
}
