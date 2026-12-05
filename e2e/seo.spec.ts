import { expect, test } from "@playwright/test";
import { LOCALES } from "./pages";

test("robots.txt allows the agreed bots and closes service URLs", async ({
  request,
}) => {
  const txt = await (await request.get("/robots.txt")).text();
  for (const bot of [
    "Googlebot",
    "Bingbot",
    "OAI-SearchBot",
    "ClaudeBot",
    "PerplexityBot",
    "Google-Extended",
  ]) {
    expect(txt).toContain(`User-Agent: ${bot}`);
  }
  expect(txt).toContain("Disallow: /api/");
  expect(txt).toContain("Disallow: /keystatic");
  expect(txt).toContain("Sitemap: https://nurval.ee/sitemap.xml");
});

test("sitemap lists the one page and the privacy policy in every language", async ({
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const l of LOCALES)
    for (const p of ["", "/privacy"])
      expect(xml).toContain(`<loc>https://nurval.ee/${l}${p}</loc>`);
  expect(xml).not.toContain("/services");
  expect(xml).toContain('hreflang="x-default"');
});

test("llms.txt is served as markdown", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.headers()["content-type"]).toContain("text/markdown");
  expect(await res.text()).toMatch(/^# Nurval/);
});

test("pages carry hreflang and valid JSON-LD", async ({ page }) => {
  await page.goto("/et/services/printing");
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(4);
  const ld = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const types = ld.flatMap((s) =>
    [JSON.parse(s)].flat().map((o: { "@type": string }) => o["@type"]),
  );
  expect(types).toEqual(expect.arrayContaining(["BreadcrumbList", "Service"]));
  await page.goto("/en");
  const home = (
    await page.locator('script[type="application/ld+json"]').allTextContents()
  ).join("");
  expect(home).toContain('"Organization"');
});

test("internal pages are hidden from search", async ({ page }) => {
  await page.goto("/en/ui");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});

test("stage 1: only home and privacy are indexable; home has share cards", async ({
  page,
}) => {
  await page.goto("/en/services/printing");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await page.goto("/en");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://nurval.ee/en",
  );
});

test("llms.txt lists the FAQ answers without placeholders", async ({
  request,
}) => {
  const txt = await (await request.get("/llms.txt")).text();
  expect(txt).toContain("Frequently asked questions");
  expect(txt).not.toContain("[TODO");
});

test("privacy policy has no placeholders or technical names", async ({
  page,
}) => {
  for (const l of ["en", "et", "ru"]) {
    await page.goto(`/${l}/privacy`);
    const text = await page.locator("main").innerText();
    expect(text).not.toContain("TODO");
    expect(text).not.toContain("NEXT_LOCALE");
  }
});
