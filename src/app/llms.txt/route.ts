import { getTranslations } from "next-intl/server";
import { url } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * llms.txt — a short Markdown map of the site for AI assistants (https://llmstxt.org).
 * Stage 1 is a one-page site: the sections of the home page.
 */
export async function GET() {
  const locale = "en";
  const meta = await getTranslations({ locale, namespace: "Meta" });
  const home = await getTranslations({ locale, namespace: "Home" });
  const nav = await getTranslations({ locale, namespace: "Nav" });
  const home_ = url(locale, "");
  const clean = (s: string) => !s.includes("[TODO");
  const services = (["labels", "printing", "textile", "gifts"] as const)
    .map((p) => [meta(`pages.${p}`), meta(`descriptions.${p}`)])
    .filter(([, d]) => clean(d))
    .map(([n, d]) => `- ${n}: ${d}`);

  type Text = { title: string; text: string };
  const facts = (home.raw("facts.items") as Text[])
    .filter((f) => clean(f.title) && clean(f.text))
    .map((f) => `- ${f.title}: ${f.text}`);
  const faq = (home.raw("faq.items") as { q: string; a: string }[])
    .filter((f) => clean(f.a))
    .flatMap((f) => [`### ${f.q}`, "", f.a, ""]);
  const about = (home.raw("about.items") as Text[])
    .filter((f) => clean(f.text))
    .flatMap((f) => [`## ${f.title}`, "", f.text, ""]);

  const body = [
    "# Nurval",
    "",
    `> ${meta("organization")}`,
    "",
    "Nurval OÜ works with businesses (B2B): printing, labels and packaging, textile printing and corporate gifts. The site is one page, available in Estonian (/et), English (/en) and Russian (/ru).",
    "",
    `## ${home("services.title")}`,
    "",
    ...services,
    "",
    `## ${home("facts.label")}`,
    "",
    ...facts,
    "",
    ...about,
    "## Sections",
    "",
    `- [${home("services.title")}](${home_}#services)`,
    `- [${home("work.title")}](${home_}#work)`,
    `- [${nav("gifts")}](${home_}#gifts)`,
    `- [${nav("contact")}](${home_}#contact)`,
    `- [${home("faq.title")}](${home_}#faq)`,
    `- [${home("request.title")}](${home_}#request): ${home("request.lead")}`,
    "",
    `## ${home("faq.title")}`,
    "",
    ...faq,
    "## Contact",
    "",
    "- E-mail: info@nurval.ee",
    `- Hours: ${home("cta.hours")}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
