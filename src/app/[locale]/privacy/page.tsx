import { getTranslations } from "next-intl/server";
import { Page, PageIntro } from "@/components/Page";
import { Prose } from "@/components/PageBlocks";
import { Section } from "@/components/Section";
import { pageMetadata } from "@/lib/meta";

export const generateMetadata = () => pageMetadata("privacy");

export default async function PrivacyPage() {
  const t = await getTranslations("Privacy");

  return (
    <Page>
      <PageIntro title={t("intro.title")} />
      <Section>
        <Prose paragraphs={t.raw("body") as string[]} />
      </Section>
    </Page>
  );
}
