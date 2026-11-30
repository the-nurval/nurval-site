import { getTranslations } from "next-intl/server";
import { CtaBand } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Page, PageIntro } from "@/components/Page";
import { CaseCards } from "@/components/PageBlocks";
import { Section } from "@/components/Section";
import { WORK } from "@/content/work";
import { pageMetadata } from "@/lib/meta";

export const generateMetadata = () => pageMetadata("work");

// No new-style mockup for this page yet: built only from existing components.
export default async function WorkPage() {
  const t = await getTranslations("Work");
  const b = await getTranslations("Buttons");
  const home = await getTranslations("Home");
  const labels = await getTranslations("Labels");
  const gifts = await getTranslations("Gifts");
  const ns = { Labels: labels, Gifts: gifts };

  return (
    <Page active="work">
      <PageIntro title={t("intro.title")} lead={t("intro.lead")} />

      <Section tone="neutral">
        <CaseCards
          items={WORK.map((w) => ({
            href: `/work/${w.slug}`,
            src: w.image,
            alt: ns[w.namespace]("case.imageAlt"),
            title: ns[w.namespace]("case.title"),
            category: home(`services.${w.category}`),
          }))}
        />
      </Section>

      <CtaBand
        title={t("cta.title")}
        action={
          <Button href="/contact" variant="white" arrow>
            {b("orderSamples")}
          </Button>
        }
      />
    </Page>
  );
}
