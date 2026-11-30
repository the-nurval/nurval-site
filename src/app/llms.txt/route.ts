import { getTranslations } from "next-intl/server";
import { getCases } from "@/lib/content";
import { PAGE_PATH, type PageKey } from "@/lib/meta";
import { url } from "@/lib/seo";

export const dynamic = "force-static";

/** llms.txt — a short Markdown map of the site for AI assistants (https://llmstxt.org). */
export async function GET() {
  const locale = "en";
  const meta = await getTranslations({ locale, namespace: "Meta" });
  const home = await getTranslations({ locale, namespace: "Home" });
  const line = (p: PageKey) =>
    `- [${meta(`pages.${p}`)}](${url(locale, PAGE_PATH[p])}): ${meta(`descriptions.${p}`)}`;
  const clean = (s: string) =>
    s.includes("[TODO") ? s.split(": [TODO")[0] : s;
  const cases = await getCases(locale);

  const body = [
    "# Nurval",
    "",
    `> ${meta("organization")}`,
    "",
    "Nurval OÜ works with businesses (B2B): printing, labels and packaging, textile printing and corporate gifts. Contact: info@nurval.ee. The site is available in English (/en), Estonian (/et) and Russian (/ru).",
    "",
    `## ${home("services.title")}`,
    "",
    ...(["labels", "printing", "textile", "gifts"] as PageKey[]).map((p) =>
      clean(line(p)),
    ),
    "",
    "## Work",
    "",
    clean(line("work")),
    ...cases.map((c) => `- [${c.title}](${url(locale, `/work/${c.slug}`)})`),
    "",
    "## Contact",
    "",
    clean(line("contact")),
    clean(line("samples")),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
