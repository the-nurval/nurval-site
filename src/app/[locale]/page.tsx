import { getTranslations } from "next-intl/server";
import { CtaBand, DirectionCards, Steps } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Hero } from "@/components/Hero";
import { Page } from "@/components/Page";
import { WorkCollage } from "@/components/PageBlocks";
import { Section, SectionTitle } from "@/components/Section";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

const IMG = "/images/temp";

export const generateMetadata = () => pageMetadata("home");

export default async function HomePage() {
  const t = await getTranslations("Home");
  const b = await getTranslations("Buttons");

  return (
    <Page>
      <PageLd page="home" />
      <Hero
        title={t("hero.title")}
        lead={t("hero.lead")}
        image={`${IMG}/m-home-hero.jpg`}
        imageAlt={t("hero.imageAlt")}
        actions={
          <>
            <Button href="/contact" arrow>
              {b("contactUs")}
            </Button>
            <Button href="/work" variant="outline">
              {b("seeWork")}
            </Button>
          </>
        }
      />

      <Section tone="neutral" id="services">
        <SectionTitle>{t("services.title")}</SectionTitle>
        <DirectionCards
          items={[
            {
              icon: "layers",
              label: t("services.printing"),
              href: "/services/printing",
            },
            {
              icon: "box",
              label: t("services.labels"),
              href: "/services/labels-packaging",
            },
            {
              icon: "tee",
              label: t("services.textile"),
              href: "/services/textile-printing",
            },
            {
              icon: "gift",
              label: t("services.gifts"),
              href: "/corporate-gifts",
            },
          ]}
        />
      </Section>

      <Section>
        <SectionTitle>{t("work.title")}</SectionTitle>
        <WorkCollage
          items={[
            {
              src: `${IMG}/m-work-big.jpg`,
              alt: t("work.bigAlt"),
              caption: t("work.big"),
            },
            {
              src: `${IMG}/m-work-print.jpg`,
              alt: t("work.printAlt"),
              caption: t("work.print"),
            },
            {
              src: `${IMG}/m-work-textile.jpg`,
              alt: t("work.textileAlt"),
              caption: t("work.textile"),
            },
          ]}
        />
        <div>
          <Button href="/work" variant="outline">
            {b("allWork")}
          </Button>
        </div>
      </Section>

      <Section tone="tint">
        <Steps
          title={t("steps.title")}
          items={[
            { icon: "target", label: t("steps.task") },
            { icon: "layers", label: t("steps.proposal") },
            { icon: "cube", label: t("steps.sample") },
            { icon: "factory", label: t("steps.production") },
          ]}
        />
      </Section>

      <CtaBand
        title={t("cta.title")}
        action={
          <Button href="/contact" variant="white" arrow>
            {b("contactUs")}
          </Button>
        }
      />
    </Page>
  );
}
