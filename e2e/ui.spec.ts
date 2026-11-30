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
  await expect(page.locator("#mobile-menu a")).toHaveText([
    "Teenused",
    "Tööd",
    "Ärikingitused",
  ]);
  await page.locator("#mobile-menu a").first().click();
  await expect(page).toHaveURL(/\/et\/services$/);
});

test("language switch keeps the page", async ({ page }) => {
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
