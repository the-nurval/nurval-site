import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { HtmlLang } from "@/components/HtmlLang";
import { routing } from "@/i18n/routing";
import { initLocale, type LocaleParams } from "@/lib/locale";
import { SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  await initLocale(params);
  const t = await getTranslations("Meta");
  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const locale = await initLocale(params);
  return (
    <>
      <HtmlLang locale={locale} />
      <NextIntlClientProvider>{children}</NextIntlClientProvider>
    </>
  );
}
