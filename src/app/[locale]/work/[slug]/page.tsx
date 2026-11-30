import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { CaseBlock, CtaBand } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Page, PageIntro } from "@/components/Page";
import { Section } from "@/components/Section";
import { getCase, getCaseSlugs } from "@/lib/content";

export async function generateStaticParams() {
  return (await getCaseSlugs()).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCase(slug);
  if (!item) notFound();
  const meta = await getTranslations("Meta");
  return { title: `${item.title} — Nurval`, description: meta("description") };
}

// Case template. No new-style mockup yet: built from existing components.
export default async function CasePage({
  params,
}: PageProps<"/[locale]/work/[slug]">) {
  const { slug } = await params;
  const item = await getCase(slug);
  if (!item) notFound();
  const w = await getTranslations("Work");
  const home = await getTranslations("Home");
  const b = await getTranslations("Buttons");
  const category = home(`services.${item.category}`);

  return (
    <Page active="work">
      <PageIntro
        title={item.title}
        lead={item.example ? `${category} · ${w("exampleNote")}` : category}
      />

      <Section tone="neutral">
        <CaseBlock
          image={item.image}
          imageAlt={item.imageAlt}
          title={item.title}
          rows={item.rows}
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
          <Button href="/samples" variant="white" arrow>
            {b("orderSamples")}
          </Button>
        }
      />
    </Page>
  );
}
