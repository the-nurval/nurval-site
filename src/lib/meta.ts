import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { initLocale, type LocaleParams } from "./locale";
import { buildMetadata } from "./seo";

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

/** URL path (without locale) of each page. */
export const PAGE_PATH: Record<PageKey, string> = {
  home: "",
  services: "/services",
  labels: "/services/labels-packaging",
  printing: "/services/printing",
  textile: "/services/textile-printing",
  gifts: "/corporate-gifts",
  work: "/work",
  contact: "/contact",
  privacy: "/privacy",
  samples: "/samples",
};

/**
 * Stage 1 (one-page site, 02.12): only the home page and the privacy policy are in search.
 * The other pages stay reachable by URL for stage 2 but are kept out of search results.
 */
const INDEXED: PageKey[] = ["home", "privacy"];

/** Share images: the page's hero photo where there is one (temporary photos for now). */
const PAGE_IMAGE: Partial<Record<PageKey, string>> = {
  home: "/images/temp/m-home-hero.jpg",
  labels: "/images/temp/m-labels-hero.jpg",
  printing: "/images/temp/m-print-hero.jpg",
  textile: "/images/temp/m-textile-hero.jpg",
  gifts: "/images/temp/m-gifts-hero.jpg",
};

export async function pageMetadata(
  page: PageKey,
  params: LocaleParams["params"],
): Promise<Metadata> {
  await initLocale(params);
  const t = await getTranslations("Meta");
  const locale = await getLocale();
  return buildMetadata({
    locale,
    path: PAGE_PATH[page],
    title: page === "home" ? t("pages.home") : `${t(`pages.${page}`)} — Nurval`,
    description: t(`descriptions.${page}`),
    image: PAGE_IMAGE[page],
    noindex: !INDEXED.includes(page),
  });
}
