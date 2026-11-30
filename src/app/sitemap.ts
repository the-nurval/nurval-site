import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getCaseSlugs } from "@/lib/content";
import { PAGE_PATH } from "@/lib/meta";
import { languageAlternates, url } from "@/lib/seo";

/** sitemap.xml: every page in every language, with hreflang alternates. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    ...Object.values(PAGE_PATH),
    ...(await getCaseSlugs()).map((s) => `/work/${s}`),
  ];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: url(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/work/") ? 0.5 : 0.8,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
