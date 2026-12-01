import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { Page, PageIntro } from "@/components/Page";
import { LeadForm } from "@/components/LeadForm";
import { ContactList } from "@/components/PageBlocks";
import { Section, SectionTitle } from "@/components/Section";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("contact", params);

// No new-style mockup for this page yet.
export default async function ContactPage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Contact");

  return (
    <Page>
      <PageLd page="contact" />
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
        <LeadForm kind="request" />
      </Section>
    </Page>
  );
}
