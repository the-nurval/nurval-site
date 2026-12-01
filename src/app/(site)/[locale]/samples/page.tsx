import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { LeadForm } from "@/components/LeadForm";
import { Page, PageIntro } from "@/components/Page";
import { Section } from "@/components/Section";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("samples", params);

// No mockup for this page: intro + form from existing components.
export default async function SamplesPage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Samples");
  return (
    <Page active="work">
      <PageLd page="samples" />
      <PageIntro title={t("intro.title")} lead={t("intro.lead")} />
      <Section tone="neutral">
        <LeadForm kind="samples" />
      </Section>
    </Page>
  );
}
