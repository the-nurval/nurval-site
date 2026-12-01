import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import { CaseBlock, CtaBand, Faq, Steps, Tiles } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Hero } from "@/components/Hero";
import { Page } from "@/components/Page";
import { Section, SectionTitle } from "@/components/Section";
import { getDirectionCase, getFaq } from "@/lib/content";
import { faqPage, PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

const IMG = "/images/temp";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("gifts", params);

export default async function GiftsPage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Gifts");
  const b = await getTranslations("Buttons");
  const kase = await getDirectionCase("gifts");
  const faq = await getFaq("gifts");

  return (
    <Page active="gifts">
      <PageLd page="gifts" extra={[faqPage(faq)]} />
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

      <Section>
        <SectionTitle>{t("faq.title")}</SectionTitle>
        <Faq items={faq} />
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
