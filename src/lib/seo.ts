import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

/** Canonical origin. TODO(owner): www vs non-www is an open question — update both here and the redirect. */
export const SITE_URL = "https://nurval.ee";

const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  et: "et_EE",
  ru: "ru_RU",
};

export const url = (locale: string, path = "") =>
  `${SITE_URL}/${locale}${path}`;

/** hreflang alternates for one path, x-default → Estonian (default locale). */
export function languageAlternates(path = "") {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, url(l, path)])),
    "x-default": url(routing.defaultLocale, path),
  };
}

/** Full page metadata: title, description, canonical, hreflang, Open Graph. */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  noindex,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  image?: string;
  /** Kept out of search results, links still followed. */
  noindex?: boolean;
}): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    alternates: {
      canonical: url(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      type: "website",
      siteName: "Nurval",
      title,
      description,
      url: url(locale, path),
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}
