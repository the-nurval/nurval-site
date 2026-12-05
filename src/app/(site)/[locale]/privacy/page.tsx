import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { Page, PageIntro } from "@/components/Page";
import { LegalText } from "@/components/PageBlocks";
import { Section } from "@/components/Section";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("privacy", params);

export default async function PrivacyPage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Privacy");

  return (
    <Page>
      <PageLd page="privacy" />
      <PageIntro title={t("intro.title")} />
      <Section>
        <LegalText
          updated={t("updated")}
          lead={t("lead")}
          sections={
            t.raw("sections") as Parameters<typeof LegalText>[0]["sections"]
          }
        />
      </Section>
    </Page>
  );
}
