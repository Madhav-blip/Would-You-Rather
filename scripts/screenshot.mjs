import { chromium } from "playwright";
import path from "path";

const outDir = path.resolve("screenshots");
import fs from "fs";
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });

const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("pageerror", (err) => errors.push(String(err)));

// Home page
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(1000);
await page.screenshot({ path: path.join(outDir, "home.png"), fullPage: false });
await page.screenshot({ path: path.join(outDir, "home-full.png"), fullPage: true });

// Vote on a card
const firstOption = page.locator("button:has-text('Tap to choose')").first();
if (await firstOption.count() > 0) {
  await firstOption.click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(outDir, "home-voted.png"), fullPage: false });
}

// Category page
await page.goto("http://localhost:3000/category/funny", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, "category-funny.png"), fullPage: false });

// Daily challenge
await page.goto("http://localhost:3000/daily-challenge", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, "daily-challenge.png"), fullPage: false });

// Question page
await page.goto("http://localhost:3000/would-you-rather/would-you-rather-always-talk-in-rhymes-or-always-talk-in-a-whisper", { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(outDir, "question-page.png"), fullPage: true });

// Light mode toggle on home
await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.click("button[aria-label='Toggle color theme']");
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outDir, "home-light.png"), fullPage: false });

console.log("ERRORS:", JSON.stringify(errors, null, 2));

await browser.close();
