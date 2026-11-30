import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export type PageKey =
  | "home"
  | "services"
  | "labels"
  | "printing"
  | "textile"
  | "gifts"
  | "work"
  | "contact"
  | "privacy"
  | "samples";

/** Title and description per page. Full SEO (hreflang, OG, schema) comes in stage 5. */
export async function pageMetadata(page: PageKey): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return {
    title: page === "home" ? t("pages.home") : `${t(`pages.${page}`)} — Nurval`,
    description: t("description"),
  };
}
