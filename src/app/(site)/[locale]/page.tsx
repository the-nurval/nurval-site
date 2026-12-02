import { initLocale, type LocaleParams } from "@/lib/locale";
import { getTranslations } from "next-intl/server";
import {
  CtaBand,
  DirectionCards,
  PhotoVideo,
  Tiles,
} from "@/components/Blocks";
import { Button } from "@/components/Button";
import { LeadForm } from "@/components/LeadForm";
import { Hero } from "@/components/Hero";
import { ScrollCue } from "@/components/ScrollCue";
import { Page } from "@/components/Page";
import { WorkCollage } from "@/components/PageBlocks";
import { Section, SectionTitle } from "@/components/Section";
import { SectionDots } from "@/components/SectionDots";
import { PageLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/meta";

const IMG = "/images/temp";

export const generateMetadata = ({ params }: LocaleParams) =>
  pageMetadata("home", params);

export default async function HomePage({ params }: LocaleParams) {
  await initLocale(params);
  const t = await getTranslations("Home");
  const b = await getTranslations("Buttons");
  const nav = await getTranslations("Nav");
  const gifts = await getTranslations("Gifts");
  const footer = await getTranslations("Footer");

  return (
    <Page>
      <PageLd page="home" />
      <ScrollCue
        targets={[
          { id: "services", label: t("services.title") },
          { id: "work", label: t("work.title") },
          { id: "gifts", label: nav("gifts") },
          { id: "contact", label: nav("contact") },
          { id: "request", label: t("request.title") },
        ]}
      />
      <SectionDots
        label={t("sections.label")}
        items={[
          { id: "services", label: t("services.title") },
          { id: "work", label: t("work.title") },
          { id: "gifts", label: nav("gifts") },
          { id: "contact", label: nav("contact") },
          { id: "request", label: t("request.title") },
        ]}
      />
      <Hero
        title={t("hero.title")}
        lead={t("hero.lead")}
        image={`${IMG}/m-home-hero.jpg`}
        imageAlt={t("hero.imageAlt")}
        actions={
          <>
            <Button href="#request" arrow>
              {b("askPrice")}
            </Button>
            <Button href="#work" variant="outline">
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
              image: `${IMG}/m-print-hero.jpg`,
            },
            {
              icon: "box",
              label: t("services.labels"),
              href: "/services/labels-packaging",
              image: `${IMG}/m-labels-hero.jpg`,
            },
            {
              icon: "tee",
              label: t("services.textile"),
              href: "/services/textile-printing",
              image: `${IMG}/m-textile-hero.jpg`,
            },
            {
              icon: "gift",
              label: t("services.gifts"),
              href: "/corporate-gifts",
              image: `${IMG}/m-gifts-hero.jpg`,
            },
          ]}
        />
      </Section>

      <Section id="work">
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
        <div className="actions-end">
          <Button href="/work" variant="outline">
            {b("allWork")}
          </Button>
        </div>
      </Section>

      <Section tone="neutral" id="gifts">
        <SectionTitle>{nav("gifts")}</SectionTitle>
        <PhotoVideo
          photo={{
            src: `${IMG}/m-gifts-box.jpg`,
            alt: t("gifts.photoAlt"),
            position: "50% 75%",
          }}
          video={{
            src: `${IMG}/m-gifts-packing.mp4`,
            poster: `${IMG}/m-gifts-packing.jpg`,
            label: t("gifts.videoLabel"),
          }}
        />
        <Tiles
          items={[
            { icon: "gift", label: gifts("make.sets") },
            { icon: "tee", label: gifts("make.merch") },
            { icon: "box", label: gifts("make.boxes") },
            { icon: "calendar", label: gifts("make.events") },
            { icon: "people", label: gifts("make.employees") },
            { icon: "bulb", label: gifts("make.special") },
          ]}
        />
        <div className="actions-end">
          <Button href="/corporate-gifts" variant="outline">
            {b("aboutGifts")}
          </Button>
        </div>
      </Section>

      <CtaBand
        id="contact"
        title={t("cta.title")}
        text={t("cta.text")}
        contacts={
          <>
            <a href="mailto:info@nurval.ee">info@nurval.ee</a>
            <span>{footer("phone")}</span>
            <span>{t("cta.hours")}</span>
          </>
        }
      />

      <Section id="request">
        <SectionTitle>{t("request.title")}</SectionTitle>
        <p className="section-lead">{t("request.lead")}</p>
        <LeadForm kind="request" />
      </Section>
    </Page>
  );
}
