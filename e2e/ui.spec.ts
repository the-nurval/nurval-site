import { expect, test } from "@playwright/test";

test("mobile menu opens and closes", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "mobile only");
  await page.goto("/et");
  const burger = page.locator('button[aria-controls="mobile-menu"]');
  await expect(burger).toHaveAttribute("aria-expanded", "false");
  const box = await burger.boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
  await burger.click();
  await expect(burger).toHaveAttribute("aria-expanded", "true");
  const links = page.locator("#mobile-menu nav a");
  await expect(links).toHaveText([
    "Avaleht",
    "Teenused",
    "Tööd",
    "Ärikingitused",
    "Kontakt",
  ]);
  await expect(page.locator("#mobile-menu [role=group] a")).toHaveText([
    "EN",
    "ET",
    "RU",
  ]);
  // One-page site: menu items scroll to sections of the home page.
  await links.nth(1).click();
  await expect(page).toHaveURL(/\/et#services$/);
  await expect(burger).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#services h2")).toBeInViewport();
});

test("header links stay on the one page and scroll to sections", async ({
  page,
}, info) => {
  test.skip(info.project.name === "mobile", "desktop and tablet nav");
  await page.goto("/en");
  await page.waitForLoadState("networkidle");
  const nav = page.getByRole("navigation", { name: /main/i }).first();
  await nav.getByRole("link", { name: "Corporate gifts" }).click();
  await expect(page).toHaveURL(/\/en#gifts$/);
  await expect(page.locator("#gifts h2")).toBeInViewport();
  await page.locator("header").getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/en#contact$/);
  await expect(page.locator("#contact h2")).toBeInViewport();
  // No link on the home page leads to another page, except the privacy policy.
  const hrefs = await page.$$eval("a[href^='/']", (as) =>
    as.map((a) => a.getAttribute("href")!),
  );
  for (const h of hrefs) expect(h).toMatch(/^\/(en|et|ru)(#\w+|\/privacy)?$/);
});

test("language switch keeps the page", async ({ page }, info) => {
  test.skip(
    info.project.name === "mobile",
    "footer switch is hidden on phones",
  );
  await page.goto("/en/services/printing");
  await page
    .locator("footer")
    .getByRole("link", { name: "RU", exact: true })
    .click();
  await expect(page).toHaveURL(/\/ru\/services\/printing$/);
  await expect(page.locator("h1")).toHaveText(
    "Полиграфия, которая работает на ваш бренд",
  );
});

test("FAQ opens", async ({ page }) => {
  await page.goto("/en/corporate-gifts");
  const item = page.locator("details").first();
  await item.locator("summary").click();
  await expect(item).toHaveAttribute("open", "");
});

test("header stays on top while scrolling", async ({ page }) => {
  await page.goto("/en");
  await page.evaluate(() => window.scrollTo(0, 2000));
  await expect(page.locator("header").first()).toBeInViewport();
});

test("mobile header: menu left, logo centre, no Contact button", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "mobile only");
  await page.goto("/en");
  const burger = await page
    .locator('button[aria-controls="mobile-menu"]')
    .boundingBox();
  const logo = await page.locator("header a[aria-label]").first().boundingBox();
  expect(burger!.x).toBeLessThan(40);
  expect(Math.abs(logo!.x + logo!.width / 2 - 195)).toBeLessThan(8);
  await expect(
    page.locator("header").getByRole("link", { name: "Contact", exact: true }),
  ).toBeHidden();
});

test("scroll cue moves to the services section", async ({ page }) => {
  await page.goto("/en");
  await page.waitForLoadState("networkidle");
  const cue = page.getByTestId("scroll-cue");
  await expect(cue).toBeInViewport();
  await expect(cue).toHaveAccessibleName("Services");
  await cue.click();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.locator("#services h2")).toBeInViewport();
});

test("language switch in the mobile menu keeps the menu open", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "mobile only");
  await page.goto("/en/services");
  // Marker survives only if the page is not reloaded.
  await page.evaluate(
    () => ((window as { noReload?: boolean }).noReload = true),
  );
  await page.locator('button[aria-controls="mobile-menu"]').click();
  await page.locator("#mobile-menu [role=group]").getByText("RU").click();
  await expect(page).toHaveURL(/\/ru\/services$/);
  expect(
    await page.evaluate(() => (window as { noReload?: boolean }).noReload),
  ).toBe(true);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  const burger = page.locator('button[aria-controls="mobile-menu"]');
  await expect(burger).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#mobile-menu nav a").nth(1)).toHaveText("Услуги");
  await expect(page.locator("#mobile-menu nav a").nth(1)).toBeInViewport();
});

test("language switch keeps the scroll position", async ({ page }, info) => {
  test.skip(
    info.project.name === "mobile",
    "footer switch is hidden on phones",
  );
  await page.goto("/en/services/printing");
  const footer = page.locator("footer");
  await footer.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  await footer.getByRole("link", { name: "ET", exact: true }).click();
  await expect(page).toHaveURL(/\/et\/services\/printing$/);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(before - 80);
});

test("case page: scroll cue and reading progress", async ({ page }) => {
  await page.goto("/en/work");
  await page.locator("main a[href*='/work/']").first().click();
  await expect(page).toHaveURL(/\/en\/work\/.+/);
  const bar = page.getByTestId("reading-progress");
  const scale = () =>
    bar.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).a);
  expect(await scale()).toBeLessThan(0.05);
  await page.waitForLoadState("networkidle");
  await page.getByTestId("scroll-cue").click();
  await expect(page).toHaveURL(/#case$/);
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await expect.poll(scale).toBeGreaterThan(0.95);
});

test("home link and logo go to the top of the home page", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "mobile only");
  const burger = page.locator('button[aria-controls="mobile-menu"]');
  // From another page, through the menu.
  await page.goto("/en/services");
  await page.evaluate(() => window.scrollTo(0, 900));
  await burger.click();
  await page.locator("#mobile-menu nav a").first().click();
  await expect(page).toHaveURL(/\/en$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  // Already on home: the logo scrolls back up.
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.locator("header a[aria-label]").first().click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("phone footer: contacts only, no language switch", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "mobile only");
  await page.goto("/en");
  const footer = page.locator("footer");
  await expect(
    footer.getByRole("link", { name: "RU", exact: true }),
  ).toBeHidden();
  await expect(footer.locator("nav")).toHaveCount(0);
  const box = await footer.boundingBox();
  expect(box!.height).toBeLessThan(560);
});

test("home: the cue at the bottom of the screen leads section by section", async ({
  page,
}) => {
  await page.goto("/en");
  // Next.js rewrites the URL once on hydration (dropping a hash set earlier): wait for it.
  await page.waitForLoadState("networkidle");
  const cue = page.getByTestId("scroll-cue");
  const settled = () =>
    expect
      .poll(async () => {
        const a = await page.evaluate(() => window.scrollY);
        await page.waitForTimeout(150);
        return a === (await page.evaluate(() => window.scrollY));
      })
      .toBe(true);
  for (const id of ["services", "work", "gifts", "contact", "faq", "request"]) {
    // Fixed to the bottom of the screen.
    const box = await cue.boundingBox();
    const vh = page.viewportSize()!.height;
    expect(box!.y + box!.height).toBeGreaterThan(vh - 80);
    await cue.click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await settled();
  }
  // Nothing below the last section: the cue is gone.
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await expect(cue).toBeHidden();
});

test("colour design: the scroll cue stays black over the grey contact block", async ({
  page,
}) => {
  await page.goto("/en");
  const cue = page.getByTestId("scroll-cue");
  const color = () => cue.evaluate((el) => getComputedStyle(el).color);
  await expect.poll(color).toBe("rgb(17, 17, 17)");
  // Put the contact band under the bottom of the screen, where the cue sits.
  await page.evaluate(() => {
    const band = document.getElementById("contact")!;
    const top = band.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top - window.innerHeight + 120,
      behavior: "instant",
    });
  });
  await expect.poll(color).toBe("rgb(17, 17, 17)");
});

test("home: “Ask for a price” scrolls to the form on the same page", async ({
  page,
}) => {
  await page.goto("/en");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: "Ask for a price" }).first().click();
  await expect(page).toHaveURL(/\/en#request$/);
  await expect(page.locator("#request form")).toBeVisible();
  await expect(page.locator("#request-name")).toBeInViewport();
});

test("desktop header: language switch next to Contact", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "desktop only");
  await page.goto("/en");
  const langs = page.locator("header [role=group]").first();
  await expect(langs.getByRole("link")).toHaveText(["EN", "ET", "RU"]);
  await langs.getByRole("link", { name: "RU", exact: true }).click();
  await expect(page).toHaveURL(/\/ru$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
});

test("desktop side dots start with Home and lead back to the top", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop", "desktop only");
  await page.goto("/en");
  await page.waitForLoadState("networkidle");
  const dots = page.getByRole("navigation", { name: "Page sections" });
  const home = dots.getByRole("link").first();
  await expect(home).toHaveAccessibleName("Home");
  await page.evaluate(() => window.scrollTo(0, 2500));
  await home.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(home).toHaveAttribute("aria-current", "true");
});

test("home: facts, FAQ and text blocks; colour design by default", async ({
  page,
}) => {
  await page.goto("/en");
  await expect(
    page.getByRole("list", { name: "Why Nurval" }).locator("li"),
  ).toHaveCount(4);
  await expect(page.locator("#faq details")).toHaveCount(6);
  await expect(page.locator("html")).toHaveAttribute("data-palette", "color");
});

test("colour design: the mobile menu covers the whole screen", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "mobile", "mobile only");
  await page.goto("/en");
  await page.locator('button[aria-controls="mobile-menu"]').click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  const box = await menu.boundingBox();
  expect(box!.height).toBeGreaterThanOrEqual(page.viewportSize()!.height - 1);
});

test("home: service and gift cards slide up a description on click", async ({
  page,
}) => {
  await page.goto("/ru");
  // The description is in the HTML from the start (for search engines), hidden until opened.
  const html = await (await page.request.get("/ru")).text();
  expect(html).toContain("Подберём состав, нанесём логотип");
  for (const id of ["#services", "#gifts"]) {
    const btn = page.locator(`${id} button[aria-expanded]`).first();
    const panel = page.locator(`#${await btn.getAttribute("aria-controls")}`);
    await expect(panel).toBeHidden();
    const box = await btn.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toBeVisible();
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toBeHidden();
  }
  await expect(page.locator("#services button[aria-expanded]")).toHaveCount(4);
  await expect(page.locator("#gifts button[aria-expanded]")).toHaveCount(6);
});
