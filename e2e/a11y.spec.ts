import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PAGES } from "./pages";

// WCAG 2.1 A/AA checks with axe on every page (EN; other languages share the markup).
for (const path of PAGES) {
  test(`a11y /en${path || "/"}`, async ({ page }, info) => {
    test.skip(info.project.name === "tablet", "desktop and mobile are enough");
    // Scroll-in animations off: axe should judge the final colours, not a fading frame.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/en${path}`);
    // @axe-core/playwright is typed against its own playwright-core copy; the runtime object is the same.
    const { violations } = await new AxeBuilder({ page: page as never })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const serious = violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(
      serious.map(
        (v) =>
          `${v.id}: ${v.help} — ${v.nodes
            .map((n) => n.target.join(" "))
            .slice(0, 3)
            .join(", ")}`,
      ),
    ).toEqual([]);
  });
}
