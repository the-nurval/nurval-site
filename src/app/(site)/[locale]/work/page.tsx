import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { CtaBand } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Page, PageIntro } from "@/components/Page";
import { CaseCards } from "@/components/PageBlocks";
import { Section } from "@/components/Section";
import { getCases } from "@/lib/content";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("work", params);

// No new-style mockup for this page yet: built only from existing components.
export default async function WorkPage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Work");
  const b = await getTranslations("Buttons");
  const home = await getTranslations("Home");
  const cases = await getCases();

  return (
    <Page active="work">
      <PageLd page="work" />
      <PageIntro title={t("intro.title")} lead={t("intro.lead")} />

      <Section tone="neutral">
        <CaseCards
          items={cases.map((c) => ({
            href: `/work/${c.slug}`,
            src: c.image,
            alt: c.imageAlt,
            title: c.title,
            category: home(`services.${c.category}`),
          }))}
        />
      </Section>

      <CtaBand
        title={t("cta.title")}
        action={
          <Button href="/samples" variant="white" arrow>
            {b("orderSamples")}
          </Button>
        }
      />
    </Page>
  );
}
