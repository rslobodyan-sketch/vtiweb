import { expect, type Page } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

export const routes = [
  "/",
  "/services",
  "/services/name-reading",
  "/services/recording",
  "/services/script-writing",
  "/services/live-announcement-reading",
  "/services/commencement-planning",
  "/how-it-works",
  "/work",
  "/universities",
  "/about",
  "/faq",
  "/contact",
  "/privacy",
  "/accessibility",
] as const;

export const viewports = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1280", width: 1280, height: 900 },
  { name: "1024", width: 1024, height: 900 },
  { name: "768", width: 768, height: 900 },
  { name: "390", width: 390, height: 844 },
] as const;

export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 2,
  );
  expect(overflow, "page should not scroll horizontally").toBe(false);
}

export async function collectPageErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

export async function saveQaScreenshot(page: Page, name: string) {
  const directory = path.join(process.cwd(), "qa", "screenshots");
  await mkdir(directory, { recursive: true });
  await page.screenshot({
    path: path.join(directory, `${name}.png`),
    fullPage: false,
  });
}

export async function fillInquiry(page: Page, email = "qa@example.edu") {
  await page.locator('input[name="firstName"]').fill("Quincy");
  await page.locator('input[name="lastName"]').fill("Audit");
  await page.locator('input[name="organization"]').fill("Audit University");
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="phone"]').fill("9095550100");
  await page.locator('textarea[name="message"]').fill("Commencement inquiry from automated QA.");
}
