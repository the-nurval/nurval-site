import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { initLocale } from "@/lib/locale";
import { notFound } from "next/navigation";
import { CaseBlock, CtaBand } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Page, PageIntro } from "@/components/Page";
import { ReadingProgress } from "@/components/ReadingProgress";
import { ScrollCue } from "@/components/ScrollCue";
import { Section } from "@/components/Section";
import { getCase, getCaseSlugs } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbs, JsonLd } from "@/components/JsonLd";

export async function generateStaticParams() {
  return (await getCaseSlugs()).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  await initLocale(params);
  const { slug } = await params;
  const item = await getCase(slug);
  if (!item) notFound();
  const locale = await getLocale();
  return buildMetadata({
    locale,
    path: `/work/${slug}`,
    title: `${item.title} — Nurval`,
    description: item.rows[0]?.text ?? item.title,
    image: item.image,
  });
}

// Case template. No new-style mockup yet: built from existing components.
export default async function CasePage({
  params,
}: PageProps<"/[locale]/work/[slug]">) {
  await initLocale(params);
  const { slug } = await params;
  const item = await getCase(slug);
  if (!item) notFound();
  const w = await getTranslations("Work");
  const home = await getTranslations("Home");
  const b = await getTranslations("Buttons");
  const meta = await getTranslations("Meta");
  const category = home(`services.${item.category}`);

  return (
    <Page active="work">
      <ReadingProgress />
      <ScrollCue
        targets={[
          { id: "case", label: w("details") },
          { id: "cta", label: w("cta.title") },
        ]}
      />
      <JsonLd
        data={await breadcrumbs([
          { name: meta("pages.work"), path: "/work" },
          { name: item.title, path: `/work/${item.slug}` },
        ])}
      />
      <PageIntro
        title={item.title}
        lead={item.example ? `${category} · ${w("exampleNote")}` : category}
      />

      <Section tone="neutral" id="case">
        <CaseBlock
          image={item.image}
          imageAlt={item.imageAlt}
          title={item.title}
          rows={item.rows}
        />
        <div className="actions-end">
          <Button href="/work" variant="outline">
            {w("back")}
          </Button>
        </div>
      </Section>

      <CtaBand
        id="cta"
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
