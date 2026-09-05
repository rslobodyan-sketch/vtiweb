import { expect, test } from "@playwright/test";
import { collectPageErrors, routes } from "./helpers";

test.describe("routes", () => {
  for (const route of routes) {
    test(`${route} loads`, async ({ page }) => {
      const errors = await collectPageErrors(page);
      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      expect(response?.ok()).toBeTruthy();
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();
      expect(errors.filter((error) => !error.includes("favicon"))).toEqual([]);
    });
  }

  test("unknown route is 404", async ({ page }) => {
    const response = await page.goto("/missing-page", { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /not on the program/i })).toBeVisible();
  });

  test("privacy page is finished public copy", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page.getByRole("heading", { name: "Privacy policy" })).toBeVisible();
    await expect(page.locator("body")).not.toContainText("Content placeholder");
    await expect(page.locator("body")).not.toContainText("counsel review before public launch");
    await expect(page.locator("body")).not.toContainText("TODO");
  });

  test("accessibility page loads", async ({ page }) => {
    await page.goto("/accessibility");
    await expect(page.getByRole("heading", { name: /Accessibility/i })).toBeVisible();
  });

  test("footer company and legal links work", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer").getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await page.locator("footer").getByRole("link", { name: "Privacy" }).click();
    await expect(page).toHaveURL(/\/privacy$/);
  });

  test("service links reach dedicated pages", async ({ page }) => {
    await page.goto("/services");
    await page.locator('main a[href="/services/name-reading"]').click();
    await expect(page).toHaveURL(/\/services\/name-reading$/);
  });
});
