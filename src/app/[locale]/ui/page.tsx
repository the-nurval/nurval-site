import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/Button";
import {
  CaseBlock,
  CtaBand,
  DirectionCards,
  Faq,
  PhotoPair,
  Steps,
  Tiles,
} from "@/components/Blocks";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Section, SectionTitle } from "@/components/Section";

// Internal component showcase for checking against the canvas. Not for search engines.
export const metadata: Metadata = { robots: { index: false, follow: false } };

const IMG = "/images/temp"; // temporary photos from the mockups

export default async function UiShowcase() {
  const home = await getTranslations("Home");
  const labels = await getTranslations("Labels");
  const gifts = await getTranslations("Gifts");
  const btn = await getTranslations("Buttons");

  return (
    <>
      <Header active="services" />
      <main>
        <Hero
          title={home("hero.title")}
          lead={home("hero.lead")}
          image={`${IMG}/m-home-hero.jpg`}
          imageAlt={home("hero.imageAlt")}
          actions={
            <>
              <Button href="/contact" arrow>
                {btn("contactUs")}
              </Button>
              <Button href="/work" variant="outline">
                {btn("seeWork")}
              </Button>
            </>
          }
        />

        <Section tone="neutral" id="services">
          <SectionTitle>{home("services.title")}</SectionTitle>
          <DirectionCards
            items={[
              {
                icon: "layers",
                label: home("services.printing"),
                href: "/services/printing",
              },
              {
                icon: "box",
                label: home("services.labels"),
                href: "/services/labels-packaging",
              },
              {
                icon: "tee",
                label: home("services.textile"),
                href: "/services/textile-printing",
              },
              {
                icon: "gift",
                label: home("services.gifts"),
                href: "/corporate-gifts",
              },
            ]}
          />
        </Section>

        <Section tone="tint">
          <SectionTitle>{labels("make.title")}</SectionTitle>
          <Tiles
            items={[
              { icon: "sticker", label: labels("make.selfAdhesive") },
              { icon: "bottle", label: labels("make.bottle") },
              { icon: "box", label: labels("make.boxes") },
              { icon: "bag", label: labels("make.bags") },
              { icon: "layers", label: labels("make.sleeves") },
              { icon: "tray", label: labels("make.inserts") },
            ]}
          />
        </Section>

        <Section tone="neutral">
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

        <Section>
          <CaseBlock
            image={`${IMG}/m-labels-case.jpg`}
            imageAlt={labels("case.imageAlt")}
            title={labels("case.title")}
            rows={[
              {
                icon: "target",
                label: labels("case.taskLabel"),
                text: labels("case.task"),
              },
              {
                icon: "layers",
                label: labels("case.solutionLabel"),
                text: labels("case.solution"),
              },
              {
                icon: "flag",
                label: labels("case.resultLabel"),
                text: labels("case.result"),
              },
            ]}
          />
        </Section>

        <Section tone="tint">
          <SectionTitle>{home("work.title")}</SectionTitle>
          <PhotoPair
            items={[
              { src: `${IMG}/m-print-ex1.jpg`, alt: home("work.printAlt") },
              { src: `${IMG}/m-textile-ex1.jpg`, alt: home("work.textileAlt") },
            ]}
          />
          <div>
            <Button href="/work" variant="outline">
              {btn("allWork")}
            </Button>
          </div>
        </Section>

        <Section tone="neutral">
          <SectionTitle>{gifts("faq.title")}</SectionTitle>
          <Faq
            items={(["minRun", "sample", "choose", "addresses"] as const).map(
              (k) => ({
                q: gifts(`faq.${k}.q`),
                a: gifts(`faq.${k}.a`),
              }),
            )}
          />
        </Section>

        <CtaBand
          title={home("cta.title")}
          action={
            <Button href="/contact" variant="white" arrow>
              {btn("contactUs")}
            </Button>
          }
        />
      </main>
      <Footer />
    </>
  );
}
