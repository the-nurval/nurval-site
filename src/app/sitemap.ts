import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { PAGE_PATH } from "@/lib/meta";
import { languageAlternates, url } from "@/lib/seo";

/**
 * sitemap.xml with hreflang alternates. Stage 1 is a one-page site: only the home page and
 * the privacy policy are linked, so only they are listed (the other pages come back in stage 2).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [PAGE_PATH.home, PAGE_PATH.privacy];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: url(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.3,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
