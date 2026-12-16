import { chromium } from "playwright";

const baseUrl = process.env.MISREAD_BASE_URL ?? "http://localhost:3000";
const widths = [320, 390, 768, 1280];
const languages = ["en", "vi", "es", "zh", "zh-Hant"];
const failures = [];
let checked = 0;

const browser = await chromium.launch({ channel: "chrome", headless: true });

async function check(page, width, language, step) {
  if (language === "vi") {
    await page.evaluate(async () => {
      await document.fonts.load('800 32px "Be Vietnam Pro"', "Một từ có thể đổi");
      await document.fonts.ready;
    });
  }
  const result = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    const overflow = [...document.querySelectorAll("body *")]
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return (
          style.display !== "none" &&
          style.visibility !== "hidden" &&
          rect.width > 0 &&
          (rect.left < -1 || rect.right > viewport + 1)
        );
      })
      .slice(0, 5)
      .map((element) => `${element.tagName.toLowerCase()}.${String(element.className).split(" ")[0]}`);
    const brand = document.querySelector(".brand")?.getBoundingClientRect();
    const actions = document.querySelector(".top-actions")?.getBoundingClientRect();
    return {
      viewport,
      scrollWidth: document.documentElement.scrollWidth,
      overflow,
      headerOverlap: Boolean(brand && actions && brand.right > actions.left),
      vietnameseFontLoaded: document.fonts.check(
        '800 32px "Be Vietnam Pro"',
        "Một từ có thể đổi",
      ),
    };
  });
  checked++;
  if (
    result.scrollWidth > result.viewport ||
    result.overflow.length ||
    result.headerOverlap ||
    (language === "vi" && !result.vietnameseFontLoaded)
  ) {
    failures.push({ width, language, step, ...result });
  }
}

try {
  for (const width of widths) {
    for (const language of languages) {
      const context = await browser.newContext({
        viewport: { width, height: 780 },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      const apiRequests = [];
      page.on("request", (request) => {
        if (new URL(request.url()).pathname.startsWith("/api/")) {
          apiRequests.push(request.url());
        }
      });
      try {
        await page.goto(baseUrl, { waitUntil: "networkidle" });
        await page.locator("select").selectOption(language);
        await page.locator(".text-button").click();
        await check(page, width, language, "home, larger text");

        await page.locator(".hero-button").click();
        await check(page, width, language, "question");
        await page.locator('input[type="radio"][value="5"]').check();
        await page.locator(".lesson-actions .primary-button").click();
        await check(page, width, language, "meaning");
        await page.locator('input[type="radio"][value="to"]').check();
        await page.locator(".lesson-actions .primary-button").click();
        await check(page, width, language, "math");
        await page.locator('input[type="radio"][value="8"]').check();
        await page.locator(".lesson-actions .primary-button").click();
        await page.locator(".result-content").waitFor();
        await check(page, width, language, "feedback");

        await page.locator(".lesson-actions .primary-button").click();
        await check(page, width, language, "transfer");
        await page.locator('input[type="radio"][value="10"]').check();
        await page.locator(".lesson-actions .primary-button").click();
        await page.locator(".complete-content").waitFor();
        await check(page, width, language, "complete");

        await page.reload({ waitUntil: "networkidle" });
        await page.locator(".library-card:first-child .mastered").waitFor();
        if (await page.locator("select").inputValue() !== language) {
          failures.push({ width, language, step: "saved language after reload" });
        }
        if (apiRequests.length) {
          failures.push({ width, language, step: "unexpected API requests", apiRequests });
        }
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(`Responsive checks failed (${failures.length}/${checked}):`);
  console.error(JSON.stringify(failures, null, 2));
  process.exitCode = 1;
} else {
  console.log(`Responsive checks passed: ${checked} screens across 5 languages and 4 widths, with progress after reload and no API requests.`);
}
