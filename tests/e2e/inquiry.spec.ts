import { expect, test, type Page } from "@playwright/test";
import { fillInquiry } from "./helpers";

async function mockInquiry(page: Page, body: unknown, status = 200, contentType = "application/json") {
  await page.route("**/api/inquiry", async (route) => {
    if (route.request().method() !== "POST") {
      await route.continue();
      return;
    }
    await route.fulfill({
      status,
      contentType,
      body: typeof body === "string" ? body : JSON.stringify(body),
    });
  });
}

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
    await mockInquiry(page, {
      ok: false,
      error: "Please enter a valid email address.",
    }, 400);
    await page.goto("/contact");
    await fillInquiry(page, "not-an-email");
    await page.getByRole("button", { name: "Request a Consultation" }).click();
    await expect(page.locator("#inquiry-error")).toContainText("Please enter a valid email address.");
    await expect(page.locator('input[name="email"]')).toHaveAttribute("aria-invalid", "true");
  });

  test("successful inquiry is honest when email is not configured", async ({ page }) => {
    await mockInquiry(page, { ok: true, emailed: false });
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
    await expect(status).not.toContainText("A confirmation has been sent");
  });

  test("successful inquiry confirms email delivery when both messages send", async ({ page }) => {
    await mockInquiry(page, { ok: true, emailed: true, acknowledged: true });
    await page.goto("/contact");
    await fillInquiry(page);
    await page.getByRole("button", { name: "Request a Consultation" }).click();
    const status = page.getByRole("status");
    await expect(status).toContainText("Thank you. The VTI team has been notified.");
    await expect(status).toContainText("a confirmation has been sent to the address you provided");
  });

  test("successful inquiry does not claim a visitor email when only VTI was notified", async ({ page }) => {
    await mockInquiry(page, { ok: true, emailed: true, acknowledged: false });
    await page.goto("/contact");
    await fillInquiry(page);
    await page.getByRole("button", { name: "Request a Consultation" }).click();
    const status = page.getByRole("status");
    await expect(status).toContainText("Thank you. The VTI team has been notified.");
    await expect(status).toContainText("the team has been notified");
    await expect(status).not.toContainText("a confirmation has been sent");
  });

  test("API failures do not show raw server errors", async ({ page }) => {
    await mockInquiry(page, "Internal Server Error", 500, "text/plain");
    await page.goto("/contact");
    await fillInquiry(page);
    await page.getByRole("button", { name: "Request a Consultation" }).click();
    const alert = page.locator("#inquiry-error");
    await expect(alert).toContainText("Unable to send your inquiry.");
    await expect(alert).not.toContainText("Unexpected token");
    await expect(alert).not.toContainText("Internal Server Error");
  });
});
