import "server-only";
import { createReader } from "@keystatic/core/reader";
import { getLocale } from "next-intl/server";
import type { IconName } from "@/components/Icon";
import config from "../../keystatic.config";

/** Content from Keystatic (content/*). Read at build time — pages stay static. */
const reader = createReader(process.cwd(), config);

type I18n = { en: string; et: string; ru: string };

/** Missing ET/RU text falls back to EN so the page never shows an empty block. */
function pick(v: I18n, locale: string): string {
  const s = v[locale as keyof I18n];
  return s && s.trim() ? s : v.en;
}

export type WorkCase = {
  slug: string;
  category: "printing" | "labels" | "textile" | "gifts";
  example: boolean;
  showOnDirectionPage: boolean;
  title: string;
  image: string;
  imageAlt: string;
  rows: { icon: IconName; label: string; text: string }[];
};

export async function getCases(forLocale?: string): Promise<WorkCase[]> {
  const locale = forLocale ?? (await getLocale());
  const all = await reader.collections.work.all();
  return all
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map(({ slug, entry }) => ({
      slug,
      category: entry.category,
      example: entry.example,
      showOnDirectionPage: entry.showOnDirectionPage,
      title: pick(entry.title, locale),
      image: entry.image,
      imageAlt: pick(entry.imageAlt, locale),
      rows: entry.rows.map((r) => ({
        icon: r.icon as IconName,
        label: pick(r.label, locale),
        text: pick(r.text, locale),
      })),
    }));
}

export async function getCaseSlugs(): Promise<string[]> {
  return reader.collections.work.list();
}

export async function getCase(slug: string): Promise<WorkCase | undefined> {
  return (await getCases()).find((c) => c.slug === slug);
}

/** First case marked for the direction page (Labels, Gifts…). */
export async function getDirectionCase(category: WorkCase["category"]) {
  return (await getCases()).find(
    (c) => c.category === category && c.showOnDirectionPage,
  );
}

export async function getFaq(page: "gifts" | "services") {
  const locale = await getLocale();
  const all = await reader.collections.faq.all();
  return all
    .filter(({ entry }) => entry.page === page)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map(({ entry }) => ({
      q: pick(entry.question, locale),
      a: pick(entry.answer, locale),
    }));
}
