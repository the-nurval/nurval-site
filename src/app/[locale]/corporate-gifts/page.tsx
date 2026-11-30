import { getTranslations } from "next-intl/server";
import { CaseBlock, CtaBand, Faq, Steps, Tiles } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Hero } from "@/components/Hero";
import { Page } from "@/components/Page";
import { Section, SectionTitle } from "@/components/Section";
import { pageMetadata } from "@/lib/meta";

const IMG = "/images/temp";

export const generateMetadata = () => pageMetadata("gifts");

export default async function GiftsPage() {
  const t = await getTranslations("Gifts");
  const b = await getTranslations("Buttons");

  return (
    <Page active="gifts">
      <Hero
        title={t("hero.title")}
        lead={t("hero.lead")}
        image={`${IMG}/m-gifts-hero.jpg`}
        imageAlt={t("hero.imageAlt")}
        actions={
          <>
            <Button href="/contact" arrow>
              {b("sendRequest")}
            </Button>
            <Button href="/work" variant="outline">
              {b("seeWork")}
            </Button>
          </>
        }
      />

      <Section tone="neutral">
        <SectionTitle>{t("make.title")}</SectionTitle>
        <Tiles
          items={[
            { icon: "gift", label: t("make.sets") },
            { icon: "tee", label: t("make.merch") },
            { icon: "box", label: t("make.boxes") },
            { icon: "calendar", label: t("make.events") },
            { icon: "people", label: t("make.employees") },
            { icon: "bulb", label: t("make.special") },
          ]}
        />
      </Section>

      <Section>
        <Steps
          title={t("steps.title")}
          items={[
            { icon: "target", label: t("steps.occasion") },
            { icon: "layers", label: t("steps.proposal") },
            { icon: "cube", label: t("steps.sample") },
            { icon: "factory", label: t("steps.delivery") },
          ]}
        />
      </Section>

      <Section tone="tint">
        <CaseBlock
          image={`${IMG}/m-gifts-case.jpg`}
          imageAlt={t("case.imageAlt")}
          title={t("case.title")}
          rows={[
            {
              icon: "target",
              label: t("case.taskLabel"),
              text: t("case.task"),
            },
            {
              icon: "gift",
              label: t("case.contentsLabel"),
              text: t("case.contents"),
            },
            {
              icon: "box",
              label: t("case.packagingLabel"),
              text: t("case.packaging"),
            },
          ]}
        />
      </Section>

      <Section>
        <SectionTitle>{t("faq.title")}</SectionTitle>
        <Faq
          items={(["minRun", "sample", "choose", "addresses"] as const).map(
            (k) => ({
              q: t(`faq.${k}.q`),
              a: t(`faq.${k}.a`),
            }),
          )}
        />
      </Section>

      <CtaBand
        title={t("cta.title")}
        action={
          <Button href="/contact" variant="white" arrow>
            {b("sendRequest")}
          </Button>
        }
      />
    </Page>
  );
}
