import { expect, test } from "@playwright/test";
import { fillInquiry } from "./helpers";

test.describe("inquiry form", () => {
  test("required fields are validated", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Request a Consultation" }).click();
    await expect(page.locator("#inquiry-error")).toContainText("Please complete the required fields.");
    await expect(page.locator('input[name="firstName"]')).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator('input[name="email"]')).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator('textarea[name="message"]')).toHaveAttribute("aria-invalid", "true");
  });

  test("invalid email is rejected", async ({ page }) => {
    await page.goto("/contact");
    await fillInquiry(page, "not-an-email");
    await page.getByRole("button", { name: "Request a Consultation" }).click();
    await expect(page.locator("#inquiry-error")).toContainText("Please enter a valid email address.");
    await expect(page.locator('input[name="email"]')).toHaveAttribute("aria-invalid", "true");
  });

  test("successful inquiry is honest when email is not configured", async ({ page }) => {
    await page.goto("/contact");
    await fillInquiry(page);
    await page.getByRole("button", { name: "Request a Consultation" }).click();
    const status = page.getByRole("status");
    await expect(status).toContainText(
      "Thank you. Your inquiry has been received and is ready for the VTI team to review.",
    );
    await expect(status).not.toContainText("emailed");
    await expect(status).not.toContainText("We emailed");
    await expect(status).not.toContainText("sent to Chester");
    await expect(status).not.toContainText("The VTI team has been notified.");
  });
});
