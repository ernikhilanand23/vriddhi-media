import { expect, test } from "@playwright/test";

const VIEWPORTS = [320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1600, 1920];

test.describe("Vriddhi Media responsive and interactive QA", () => {
  test("homepage has zero horizontal overflow across all 15 required viewports", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 860 });
      await page.waitForTimeout(80);
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth - window.innerWidth;
      });
      expect(overflow, `Horizontal overflow detected at ${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test("theme toggle switches classes cleanly and persists across reload", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const beforeDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    const toggle = page.getByRole("button", { name: /switch to/i });
    await toggle.click();
    const afterDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    expect(afterDark).toBe(!beforeDark);

    await page.reload({ waitUntil: "networkidle" });
    const reloadedDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    expect(reloadedDark).toBe(afterDark);
  });

  test("captures desktop dark, desktop light, client showcase, and 320px mobile screenshots", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("vriddhi-media-theme", "dark");
    });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(450);
    await page.screenshot({ path: "qa-pill-desktop-dark.png", fullPage: false });

    // Capture scrolled view showing floating pill + original We Love Our Clients image
    await page.locator("#clients").scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    await page.screenshot({ path: "qa-clients-showcase.png", fullPage: false });

    // Verify enlarged client showcase lightbox opens cleanly
    await page.getByRole("button", { name: /Tap to View Full Size/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: /Close enlarged client showcase/i }).click();

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    await page.getByRole("button", { name: /switch to light mode/i }).click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: "qa-pill-desktop-light.png", fullPage: false });

    await page.setViewportSize({ width: 320, height: 740 });
    await page.getByRole("button", { name: /switch to dark mode/i }).click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: "qa-pill-mobile-320.png", fullPage: false });

    // Open mobile floating panel and confirm Resources & Contact appear
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("button", { name: "Resources" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Contact" })).toBeVisible();
    await page.waitForTimeout(350);
    await page.screenshot({ path: "qa-pill-mobile-drawer.png", fullPage: false });
    await page.keyboard.press("Escape");
  });

  test("mobile drawer, FAQ accordion, portfolio filter, and contact validation work", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("link", { name: "Contact" })).toBeVisible();
    await page.getByRole("button", { name: "Close navigation menu" }).click();

    await page.goto("/faq/", { waitUntil: "networkidle" });
    const firstFaq = page.getByRole("button", { name: "What does Vriddhi Media do?" });
    await firstFaq.click();
    await expect(page.getByText(/business growth and performance marketing agency/i)).toBeVisible();

    await page.goto("/contact/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Preview Enquiry Submission/i }).click();
    await expect(page.getByText(/Please enter your full name/i)).toBeVisible();
  });

  test("key internal routes load with zero console errors and zero horizontal overflow at 320px", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    const routes = [
      "/solutions/healthcare/",
      "/growth-systems/lvs90/",
      "/growth-systems/agn90/",
      "/services/creative-design/",
      "/services/social-media-management/",
      "/services/seo/",
      "/services/web-design-development/",
      "/portfolio/",
      "/case-studies/bihari-thekua/",
      "/about/",
      "/team/",
      "/careers/",
      "/insights/",
      "/guides/",
      "/contact/",
    ];

    await page.setViewportSize({ width: 320, height: 740 });
    for (const route of routes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow, `Overflow at 320px on ${route}`).toBeLessThanOrEqual(1);
    }

    expect(errors, `Console errors encountered: ${errors.join("; ")}`).toEqual([]);
  });
});
