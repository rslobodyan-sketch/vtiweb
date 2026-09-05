import { test } from "@playwright/test";
import { saveQaScreenshot } from "./helpers";

test.describe("QA screenshots", () => {
  test("desktop key surfaces", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await saveQaScreenshot(page, "desktop-hero");

    await page.locator("#services").scrollIntoViewIfNeeded();
    await saveQaScreenshot(page, "desktop-services");

    await page.locator("#work-behind-every-name").scrollIntoViewIfNeeded();
    await saveQaScreenshot(page, "desktop-theater");

    await page.goto("/#behind-the-ceremony");
    await page.waitForTimeout(1600);
    await saveQaScreenshot(page, "desktop-call-sheet");

    await page.locator("#about").scrollIntoViewIfNeeded();
    await saveQaScreenshot(page, "desktop-founder");

    await page.locator("#contact").scrollIntoViewIfNeeded();
    await saveQaScreenshot(page, "desktop-contact");

    for (const route of ["/services", "/about", "/work", "/universities", "/contact", "/privacy"] as const) {
      await page.goto(route);
      await saveQaScreenshot(page, `desktop-${route.replaceAll("/", "").replaceAll(" ", "-") || "home"}-top`);
    }
  });

  test("mobile key surfaces", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await saveQaScreenshot(page, "mobile-hero");

    await page.getByRole("button", { name: "Open menu" }).click();
    await saveQaScreenshot(page, "mobile-menu-open");
    await page.getByRole("button", { name: "Close menu" }).click();

    await page.locator("#services").scrollIntoViewIfNeeded();
    await saveQaScreenshot(page, "mobile-services");

    await page.goto("/#behind-the-ceremony");
    await page.waitForTimeout(1600);
    await saveQaScreenshot(page, "mobile-call-sheet");

    await page.locator("#contact").scrollIntoViewIfNeeded();
    await saveQaScreenshot(page, "mobile-contact");

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await saveQaScreenshot(page, "mobile-footer");
  });
});
