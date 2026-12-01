import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { CtaBand, PhotoPair, Steps, Tiles } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Hero } from "@/components/Hero";
import { Page } from "@/components/Page";
import { Techniques } from "@/components/PageBlocks";
import { Section, SectionTitle } from "@/components/Section";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

const IMG = "/images/temp";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("textile", params);

export default async function TextilePage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Textile");
  const b = await getTranslations("Buttons");

  return (
    <Page active="services">
      <PageLd page="textile" />
      <Hero
        title={t("hero.title")}
        lead={t("hero.lead")}
        image={`${IMG}/m-textile-hero.jpg`}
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
        <SectionTitle>{t("printOn.title")}</SectionTitle>
        <Tiles
          items={[
            { icon: "tee", label: t("printOn.tees") },
            { icon: "hoodie", label: t("printOn.hoodies") },
            { icon: "tote", label: t("printOn.totes") },
            { icon: "vest", label: t("printOn.workwear") },
            { icon: "flag", label: t("printOn.events") },
            { icon: "layers", label: t("printOn.custom") },
          ]}
        />
      </Section>

      <Section>
        <SectionTitle>{t("tech.title")}</SectionTitle>
        <Techniques
          photo={{ src: `${IMG}/m-textile-dtf.jpg`, alt: t("tech.dtfAlt") }}
          photoLabel={t("tech.dtf")}
          items={[
            {
              icon: "squeegee",
              title: t("tech.screen.title"),
              text: t("tech.screen.text"),
            },
            {
              icon: "needle",
              title: t("tech.embroidery.title"),
              text: t("tech.embroidery.text"),
            },
            {
              icon: "drop",
              title: t("tech.sublimation.title"),
              text: t("tech.sublimation.text"),
            },
          ]}
        />
      </Section>

      <Section tone="tint">
        <SectionTitle>{t("examples.title")}</SectionTitle>
        <PhotoPair
          items={[
            { src: `${IMG}/m-textile-ex1.jpg`, alt: t("examples.alt1") },
            { src: `${IMG}/m-textile-ex2.jpg`, alt: t("examples.alt2") },
          ]}
        />
        <div className="actions-end">
          <Button href="/work" variant="outline">
            {b("allWork")}
          </Button>
        </div>
      </Section>

      <Section tone="neutral">
        <Steps
          title={t("steps.title")}
          items={[
            { icon: "bulb", label: t("steps.idea") },
            { icon: "layers", label: t("steps.layout") },
            { icon: "cube", label: t("steps.sample") },
            { icon: "factory", label: t("steps.run") },
          ]}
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
