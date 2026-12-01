import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { CtaBand, DirectionCards, Steps } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Page, PageIntro } from "@/components/Page";
import { Section } from "@/components/Section";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

// Temporary photos from the mockups.
const IMG = "/images/temp";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("services", params);

// No mockup for this page yet: built only from existing components.
export default async function ServicesPage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Services");
  const home = await getTranslations("Home");
  const b = await getTranslations("Buttons");

  return (
    <Page active="services">
      <PageLd page="services" />
      <PageIntro title={t("intro.title")} lead={t("intro.lead")} />

      <Section tone="neutral">
        <DirectionCards
          items={[
            {
              icon: "layers",
              label: home("services.printing"),
              href: "/services/printing",
              image: `${IMG}/m-print-hero.jpg`,
            },
            {
              icon: "box",
              label: home("services.labels"),
              href: "/services/labels-packaging",
              image: `${IMG}/m-labels-hero.jpg`,
            },
            {
              icon: "tee",
              label: home("services.textile"),
              href: "/services/textile-printing",
              image: `${IMG}/m-textile-hero.jpg`,
            },
            {
              icon: "gift",
              label: home("services.gifts"),
              href: "/corporate-gifts",
              image: `${IMG}/m-gifts-hero.jpg`,
            },
          ]}
        />
      </Section>

      <Section tone="tint">
        <Steps
          title={home("steps.title")}
          items={[
            { icon: "target", label: home("steps.task") },
            { icon: "layers", label: home("steps.proposal") },
            { icon: "cube", label: home("steps.sample") },
            { icon: "factory", label: home("steps.production") },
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
