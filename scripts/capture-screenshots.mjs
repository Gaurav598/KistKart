import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function shot(page, name) {
  const out = path.join(__dirname, "..", "docs", "screenshots", `${name}.png`);
  await page.screenshot({ path: out, fullPage: false });
  console.log("saved", out);
}

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});
const page = await context.newPage();

try {
  const dir = path.join(__dirname, "..", "docs", "screenshots");
  fs.mkdirSync(dir, { recursive: true });

  await page.goto("http://localhost:3000/shop", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await shot(page, "01-marketplace");

  await page.getByRole("tab", { name: "Top Brands" }).click();
  await page.waitForTimeout(400);
  await shot(page, "02-top-brands");

  await page.getByRole("tab", { name: "Nearby Stores" }).click();
  await page.waitForTimeout(400);
  await shot(page, "03-nearby-stores");

  await page.getByRole("tab", { name: "Marketplace" }).click();
  await page.waitForTimeout(600);
  await page.locator('a[href^="/shop/"]').first().click();
  await page.waitForURL(/\/shop\//);
  await page.waitForTimeout(700);
  await shot(page, "04-product-detail");

  await page.getByRole("button", { name: "Proceed with this plan" }).click();
  await page.waitForURL(/proceed/);
  await page.waitForTimeout(500);
  await shot(page, "05-confirm-plan");

  await page.getByRole("button", { name: /Proceed with this plan/i }).click();
  await page.waitForTimeout(900);
  await shot(page, "06-payment");

  await page.getByRole("button", { name: /Pay .* securely/i }).click();
  await page.waitForTimeout(2200);
  await shot(page, "07-payment-success");
} finally {
  await browser.close();
}
