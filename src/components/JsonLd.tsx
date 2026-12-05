import { getLocale, getTranslations } from "next-intl/server";
import { PAGE_PATH, type PageKey } from "@/lib/meta";
import { SITE_URL, url } from "@/lib/seo";

/** schema.org structured data as JSON-LD. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const ORG_ID = `${SITE_URL}/#organization`;
const SERVICE_PAGES: PageKey[] = ["labels", "printing", "textile", "gifts"];

export async function organization() {
  const t = await getTranslations("Meta");
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Nurval OÜ",
    alternateName: "Nurval",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    email: "info@nurval.ee",
    description: t("organization"),
    // Estonian business register code.
    identifier: "16762373",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Peterburi tee 2",
      addressLocality: "Tallinn",
      addressCountry: "EE",
    },
    areaServed: { "@type": "Country", name: "Estonia" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "info@nurval.ee",
      availableLanguage: ["et", "en", "ru"],
    },
    sameAs: ["https://www.instagram.com/nurval.ee/"],
    // What we do, so search engines and AI assistants can name the services.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t("pages.services"),
      itemListElement: SERVICE_PAGES.map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: t(`pages.${p}`),
          description: t(`descriptions.${p}`),
        },
      })),
    },
  };
}

export async function service(
  page: PageKey,
  name: string,
  description: string,
) {
  const locale = await getLocale();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: url(locale, PAGE_PATH[page]),
    provider: { "@id": ORG_ID, "@type": "Organization", name: "Nurval OÜ" },
  };
}

/** Breadcrumbs: Home → (parents…) → current page. */
export async function breadcrumbs(items: { name: string; path: string }[]) {
  const locale = await getLocale();
  const t = await getTranslations("Meta");
  const all = [{ name: t("breadcrumbHome"), path: "" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: url(locale, it.path),
    })),
  };
}

/** FAQPage — only when every answer is real text (no [TODO] placeholders). */
export function faqPage(items: { q: string; a: string }[]) {
  if (!items.length || items.some((it) => it.a.includes("[TODO"))) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

const PARENT: Partial<Record<PageKey, PageKey>> = {
  labels: "services",
  printing: "services",
  textile: "services",
};

/** Structured data for a page: breadcrumbs, plus Service on direction pages and Organization on Home. */
export async function PageLd({
  page,
  extra = [],
}: {
  page: PageKey;
  extra?: (object | null)[];
}) {
  const t = await getTranslations("Meta");
  const data: object[] = [];
  if (page === "home") {
    data.push(await organization());
  } else {
    const chain: PageKey[] = PARENT[page] ? [PARENT[page]!, page] : [page];
    data.push(
      await breadcrumbs(
        chain.map((p) => ({ name: t(`pages.${p}`), path: PAGE_PATH[p] })),
      ),
    );
  }
  if (SERVICE_PAGES.includes(page)) {
    data.push(
      await service(page, t(`pages.${page}`), t(`descriptions.${page}`)),
    );
  }
  data.push(...(extra.filter(Boolean) as object[]));
  return <JsonLd data={data} />;
}
