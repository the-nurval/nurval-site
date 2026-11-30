import { expect, test } from "@playwright/test";

// Fake Turnstile: adds the token field the real widget would add.
const FAKE_TURNSTILE = `window.turnstile = { render(el) { const i = document.createElement("input");
  i.type = "hidden"; i.name = "cf-turnstile-response"; i.value = "TEST"; el.appendChild(i); return "1"; },
  remove() {}, reset() {} };`;

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", (r) =>
    r.fulfill({ contentType: "text/javascript", body: FAKE_TURNSTILE }),
  );
});

test("request form: required fields are enforced by the browser", async ({
  page,
}) => {
  let posted = false;
  await page.route("**/api/lead", (r) => {
    posted = true;
    return r.fulfill({ json: { ok: true } });
  });
  await page.goto("/en/contact");
  await page.getByRole("button", { name: "Send a request" }).click();
  await expect(page.getByLabel(/^Name/)).toBeFocused();
  expect(posted).toBe(false);
});

test("request form sends all fields and shows thanks", async ({ page }) => {
  let body = "";
  await page.route("**/api/lead", async (r) => {
    body = r.request().postDataBuffer()?.toString("utf8") ?? "";
    await r.fulfill({ json: { ok: true } });
  });
  await page.goto("/en/contact");
  await page.getByLabel(/^Name/).fill("Test Person");
  await page.getByLabel(/^Company/).fill("Acme");
  await page.getByLabel(/^E-mail/).fill("test@example.com");
  await page.getByLabel(/^What do you need/).fill("500 labels");
  await page.getByLabel(/^Quantity/).fill("500");
  await page.getByLabel(/^File/).setInputFiles({
    name: "layout.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("pdf"),
  });
  await page.getByRole("button", { name: "Send a request" }).click();
  await expect(page.getByRole("status")).toContainText("Thank you!");
  for (const part of [
    'name="kind"',
    "request",
    "Test Person",
    "500 labels",
    'filename="layout.pdf"',
    "cf-turnstile-response",
    'name="locale"',
  ]) {
    expect(body).toContain(part);
  }
});

test("samples form shows a server error and keeps the input", async ({
  page,
}) => {
  await page.route("**/api/lead", (r) =>
    r.fulfill({ status: 502, json: { ok: false, error: "delivery" } }),
  );
  await page.goto("/ru/samples");
  await page.getByLabel(/^Имя/).fill("Тест");
  await page.getByLabel(/^E-mail/).fill("t@example.com");
  await page.getByLabel(/^Какие образцы/).fill("наклейки");
  await page.getByLabel(/^Адрес доставки/).fill("Tallinn");
  await page.getByRole("button", { name: "Заказать образцы" }).click();
  // Next.js also renders an empty route announcer with role="alert"; take the form's one.
  await expect(page.locator("form [role=alert]")).toContainText(
    "info@nurval.ee",
  );
  await expect(page.getByLabel(/^Имя/)).toHaveValue("Тест");
});
