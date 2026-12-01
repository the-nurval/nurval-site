import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { CtaBand, PhotoPair, Steps, Tiles } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Hero } from "@/components/Hero";
import { Page } from "@/components/Page";
import { PrintMaterials } from "@/components/PageBlocks";
import { Section, SectionTitle } from "@/components/Section";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

const IMG = "/images/temp";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("printing", params);

export default async function PrintingPage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Printing");
  const b = await getTranslations("Buttons");

  return (
    <Page active="services">
      <PageLd page="printing" />
      <Hero
        title={t("hero.title")}
        lead={t("hero.lead")}
        image={`${IMG}/m-print-hero.jpg`}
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
        <SectionTitle>{t("order.title")}</SectionTitle>
        <Tiles
          items={[
            { icon: "card", label: t("order.cards") },
            { icon: "leaflet", label: t("order.leaflets") },
            { icon: "book", label: t("order.catalogues") },
            { icon: "envelope", label: t("order.postcards") },
            { icon: "calendar", label: t("order.calendars") },
            { icon: "layers", label: t("order.custom") },
          ]}
        />
      </Section>

      <Section>
        <SectionTitle>{t("materials.title")}</SectionTitle>
        <PrintMaterials
          photo={{
            src: `${IMG}/m-print-material.jpg`,
            alt: t("materials.imageAlt"),
          }}
          finishes={[
            {
              src: `${IMG}/m-mat1.jpg`,
              alt: t("materials.texturedAlt"),
              title: t("materials.textured"),
            },
            {
              src: `${IMG}/m-print-material.jpg`,
              alt: t("materials.embossAlt"),
              title: t("materials.emboss"),
            },
            {
              src: `${IMG}/m-mat3.jpg`,
              alt: t("materials.laminationAlt"),
              title: t("materials.lamination"),
            },
          ]}
          features={[
            { icon: "layers", title: t("materials.weights") },
            { icon: "leaf", title: t("materials.eco") },
            { icon: "cutout", title: t("materials.dieCut") },
          ]}
        />
      </Section>

      <Section tone="tint">
        <SectionTitle>{t("examples.title")}</SectionTitle>
        <PhotoPair
          items={[
            { src: `${IMG}/m-print-ex1.jpg`, alt: t("examples.alt1") },
            { src: `${IMG}/m-print-ex2.jpg`, alt: t("examples.alt2") },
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
            { icon: "target", label: t("steps.request") },
            { icon: "layers", label: t("steps.quote") },
            { icon: "cube", label: t("steps.layout") },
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
