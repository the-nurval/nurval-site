import { getTranslations } from "next-intl/server";
import { Page, PageIntro } from "@/components/Page";
import { ContactList, Prose } from "@/components/PageBlocks";
import { Section, SectionTitle } from "@/components/Section";
import { pageMetadata } from "@/lib/meta";

export const generateMetadata = () => pageMetadata("contact");

// No new-style mockup for this page yet. The request form arrives in stage 4.
export default async function ContactPage() {
  const t = await getTranslations("Contact");

  return (
    <Page>
      <PageIntro title={t("intro.title")} lead={t("intro.lead")} />

      <Section tone="neutral">
        <ContactList
          items={[
            {
              label: t("email"),
              value: "info@nurval.ee",
              href: "mailto:info@nurval.ee",
            },
            { label: t("company"), value: t("companyValue") },
            { label: t("response"), value: t("responseValue") },
          ]}
        />
      </Section>

      <Section>
        <SectionTitle>{t("formTitle")}</SectionTitle>
        <Prose paragraphs={[t("formPlaceholder")]} />
      </Section>
    </Page>
  );
}
