import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { CaseBlock, CtaBand, Steps, Tiles } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Hero } from "@/components/Hero";
import { Page } from "@/components/Page";
import { LabelsSolution } from "@/components/PageBlocks";
import { Section, SectionTitle } from "@/components/Section";
import { getDirectionCase } from "@/lib/content";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

const IMG = "/images/temp";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("labels", params);

export default async function LabelsPage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Labels");
  const b = await getTranslations("Buttons");
  const kase = await getDirectionCase("labels");

  return (
    <Page active="services">
      <PageLd page="labels" />
      <Hero
        title={t("hero.title")}
        lead={t("hero.lead")}
        image={`${IMG}/m-labels-hero.jpg`}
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
            { icon: "sticker", label: t("make.selfAdhesive") },
            { icon: "bottle", label: t("make.bottle") },
            { icon: "box", label: t("make.boxes") },
            { icon: "bag", label: t("make.bags") },
            { icon: "layers", label: t("make.sleeves") },
            { icon: "tray", label: t("make.inserts") },
          ]}
        />
      </Section>

      <Section>
        <SectionTitle>{t("solution.title")}</SectionTitle>
        <LabelsSolution
          columns={[
            {
              icon: "cubes",
              title: t("solution.material.title"),
              text: t("solution.material.text"),
            },
            {
              icon: "construct",
              title: t("solution.construction.title"),
              text: t("solution.construction.text"),
            },
            {
              icon: "sparkle",
              title: t("solution.finish.title"),
              text: t("solution.finish.text"),
            },
          ]}
          photo={{
            src: `${IMG}/m-labels-material.jpg`,
            alt: t("solution.madeOf.imageAlt"),
          }}
          madeOfTitle={t("solution.madeOf.title")}
          madeOfText={t("solution.madeOf.text")}
          layers={[
            t("solution.layer1"),
            t("solution.layer2"),
            t("solution.layer3"),
          ]}
        />
      </Section>

      {kase && (
        <Section tone="tint">
          <CaseBlock
            image={kase.image}
            imageAlt={kase.imageAlt}
            title={kase.title}
            rows={kase.rows}
          />
        </Section>
      )}

      <Section tone="neutral">
        <Steps
          title={t("steps.title")}
          items={[
            { icon: "target", label: t("steps.request") },
            { icon: "layers", label: t("steps.construction") },
            { icon: "cube", label: t("steps.sample") },
            { icon: "factory", label: t("steps.production") },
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
