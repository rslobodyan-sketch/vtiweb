import { expect, test } from "@playwright/test";
import { expectNoHorizontalOverflow } from "./helpers";

test.describe("homepage", () => {
  test("loads core brand and positioning", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Every Name Matters." })).toBeVisible();
    await expect(page.getByText("Clearly. Correctly. Confidently.").first()).toBeVisible();
    await expect(page.getByText("VOICE TALENT").first()).toBeVisible();
    await expect(page.getByText(/Professional name readers/i).first()).toBeVisible();
    await expect(page.locator("#services")).toBeAttached();
    await expect(page.locator("#behind-the-ceremony")).toBeAttached();
    await expect(page.locator("#contact")).toBeAttached();
  });

  test("desktop header navigation is present", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link", { name: "Services" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "How It Works" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Work", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Request a Consultation" })).toBeVisible();
  });

  test("consultation CTA reaches contact", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("link", { name: "Request a Commencement Consultation" }).click();
    await expect(page.locator("#contact")).toBeInViewport();
    await expect(page.locator('form input[name="firstName"]')).toBeVisible();
  });

  test("off-home navigation returns to the homepage section", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Work", exact: true }).click();
    await expect(page).toHaveURL(/\/#work$/);
    await page.waitForTimeout(800);
    await expect(page.locator("#work")).toBeInViewport();
  });

  test("Call Sheet hash lands on the section heading and demonstration label", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/#behind-the-ceremony");
    await page.waitForTimeout(1800);
    await expect(
      page.getByRole("heading", { name: /Behind every ceremony is an operation/i }),
    ).toBeInViewport();
    await expect(page.getByText("Demonstration packet").first()).toBeVisible();
    await expect(page.getByText("Demonstration record").first()).toBeVisible();
  });

  test("refreshing a Call Sheet hash still lands correctly", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/#behind-the-ceremony");
    await page.reload();
    await page.waitForTimeout(1800);
    await expect(
      page.getByRole("heading", { name: /Behind every ceremony is an operation/i }),
    ).toBeInViewport();
  });

  test("reduced motion still renders the homepage", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Every Name Matters." })).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.goto("/#behind-the-ceremony");
    await page.waitForTimeout(800);
    await expect(page.getByText("Demonstration packet").first()).toBeVisible();
  });
});
