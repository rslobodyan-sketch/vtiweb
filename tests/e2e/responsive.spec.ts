import { expect, test } from "@playwright/test";
import { expectNoHorizontalOverflow, viewports } from "./helpers";

test.describe("responsive viewports", () => {
  for (const viewport of viewports) {
    test(`${viewport.name} homepage has no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto("/");
      await expect(page.getByRole("heading", { name: "Every Name Matters." })).toBeVisible();
      await expectNoHorizontalOverflow(page);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
      await expectNoHorizontalOverflow(page);
    });

    test(`${viewport.name} contact and Call Sheet stay in layout`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto("/contact");
      await expect(page.locator('form input[name="firstName"]')).toBeVisible();
      await expectNoHorizontalOverflow(page);
      await page.goto("/#behind-the-ceremony");
      await page.waitForTimeout(1200);
      await expect(page.getByText("Demonstration packet").first()).toBeVisible();
      await expectNoHorizontalOverflow(page);
    });
  }
});
