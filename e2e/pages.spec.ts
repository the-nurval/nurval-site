import { expect, test } from "@playwright/test";
import { LOCALES, PAGES } from "./pages";

/** Scroll through the page so lazy images load. */
async function scrollThrough(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
  });
}

for (const locale of LOCALES) {
  for (const path of PAGES) {
    test(`${locale}${path || "/"} renders`, async ({ page }) => {
      // Turnstile is a third-party script; serve a stub so runs don't depend on the network.
      await page.route("https://challenges.cloudflare.com/**", (r) =>
        r.fulfill({
          contentType: "text/javascript",
          body: "window.turnstile={render(){return '1'},remove(){},reset(){}};",
        }),
      );
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        // Turnstile can't load in offline/sandboxed runs; everything else is a real error.
        if (
          m.type() === "error" &&
          !m.text().includes("challenges.cloudflare.com")
        )
          errors.push(m.text());
      });

      const res = await page.goto(`/${locale}${path}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://nurval.ee/${locale}${path}`,
      );

      await scrollThrough(page);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, "horizontal scroll").toBeLessThanOrEqual(0);

      const broken = await page.evaluate(() =>
        [...document.images]
          .filter((i) => i.complete && i.naturalWidth === 0)
          .map((i) => i.src),
      );
      expect(broken, "broken images").toEqual([]);
      expect(errors, "console errors").toEqual([]);
    });
  }
}

test("unknown case → 404", async ({ page }) => {
  const res = await page.goto("/en/work/does-not-exist");
  expect(res?.status()).toBe(404);
});

test("start page opens in Estonian, whatever the browser language", async ({
  browser,
}) => {
  const ctx = await browser.newContext({ locale: "en-US" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/et$/);
  await ctx.close();
});

test("start page remembers the chosen language", async ({ page }) => {
  await page.goto("/ru");
  await page.goto("/");
  await expect(page).toHaveURL(/\/ru$/);
});
