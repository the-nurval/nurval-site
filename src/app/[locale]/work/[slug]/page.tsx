import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { CaseBlock, CtaBand } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Page, PageIntro } from "@/components/Page";
import { Section } from "@/components/Section";
import { WORK } from "@/content/work";

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

async function load(slug: string) {
  const item = WORK.find((w) => w.slug === slug);
  if (!item) notFound();
  return { item, t: await getTranslations(item.namespace) };
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { t } = await load(slug);
  const meta = await getTranslations("Meta");
  return {
    title: `${t("case.title")} — Nurval`,
    description: meta("description"),
  };
}

// Case template. No new-style mockup yet: built from existing components.
export default async function CasePage({
  params,
}: PageProps<"/[locale]/work/[slug]">) {
  const { slug } = await params;
  const { item, t } = await load(slug);
  const w = await getTranslations("Work");
  const home = await getTranslations("Home");
  const b = await getTranslations("Buttons");

  return (
    <Page active="work">
      <PageIntro
        title={t("case.title")}
        lead={`${home(`services.${item.category}`)} · ${w("exampleNote")}`}
      />

      <Section tone="neutral">
        <CaseBlock
          image={item.image}
          imageAlt={t("case.imageAlt")}
          title={t("case.title")}
          rows={item.rows.map((r) => ({
            icon: r.icon,
            label: t(r.labelKey),
            text: t(r.textKey),
          }))}
        />
        <div>
          <Button href="/work" variant="outline">
            {w("back")}
          </Button>
        </div>
      </Section>

      <CtaBand
        title={w("cta.title")}
        action={
          <Button href="/contact" variant="white" arrow>
            {b("orderSamples")}
          </Button>
        }
      />
    </Page>
  );
}
