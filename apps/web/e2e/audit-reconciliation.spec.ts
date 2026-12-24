import { test, expect } from "@playwright/test";

test.describe("KTL Audit Reconciliation E2E", () => {
  test.describe("Header Search & Panel Bounds", () => {
    for (const vp of [
      { name: "desktop-1440", width: 1440, height: 900, desktop: true },
      { name: "desktop-1024", width: 1024, height: 800, desktop: true },
      { name: "tablet-1022", width: 1022, height: 800, desktop: false },
      { name: "mobile-390", width: 390, height: 844, desktop: false },
    ]) {
      test(`opens cleanly without overflow or clipping at ${vp.name}`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto("/");

        const searchBtn = page
          .getByRole("button", { name: /click to open search/i })
          .locator("visible=true")
          .first();
        await expect(searchBtn).toBeVisible();
        await searchBtn.click();

        const panel = page
          .getByTestId(
            vp.desktop
              ? "header-search-desktop-panel"
              : "header-search-mobile-panel",
          )
          .locator("visible=true")
          .first();
        await expect(panel).toBeVisible();

        const metrics = await panel.evaluate((el) => {
          const rect = el.getBoundingClientRect();
          return {
            left: rect.left,
            right: rect.right,
            bottom: rect.bottom,
            vw: window.innerWidth,
            vh: window.innerHeight,
            scrollWidth: document.documentElement.scrollWidth,
          };
        });

        expect(metrics.left).toBeGreaterThanOrEqual(0);
        expect(metrics.right).toBeLessThanOrEqual(metrics.vw + 1);
        expect(metrics.bottom).toBeLessThanOrEqual(metrics.vh);
        expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.vw + 1);
      });
    }

    test("searches 'denim' on desktop and shows Matching Site Pages on /newsroom/stories", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/");

      await page
        .getByRole("button", { name: /click to open search/i })
        .locator("visible=true")
        .first()
        .click();

      const panel = page
        .getByTestId("header-search-desktop-panel")
        .locator("visible=true")
        .first();
      const input = panel.getByRole("textbox", { name: /search site/i });
      await input.fill("denim");
      await input.press("Enter");

      await expect(page).toHaveURL(/\/newsroom\/stories\?q=denim/);
      const matchesSection = page.locator(
        '[aria-labelledby="matching-site-pages"]',
      );
      await expect(matchesSection).toBeVisible();
      await expect(
        matchesSection.locator('a[href="/products/denims"]'),
      ).toBeVisible();
    });

    test("searches 'investor' on mobile and shows Matching Site Pages on /newsroom/stories", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/");

      await page
        .getByRole("button", { name: /click to open search/i })
        .locator("visible=true")
        .first()
        .click();

      const panel = page
        .getByTestId("header-search-mobile-panel")
        .locator("visible=true")
        .first();
      const input = panel.getByRole("textbox", { name: /search site/i });
      await input.fill("investor");
      await panel.getByRole("button", { name: /submit search/i }).click();

      await expect(page).toHaveURL(/\/newsroom\/stories\?q=investor/);
      const matchesSection = page.locator(
        '[aria-labelledby="matching-site-pages"]',
      );
      await expect(matchesSection).toBeVisible();
      await expect(
        matchesSection.locator('a[href="/investors"]'),
      ).toBeVisible();
    });
  });

  test.describe("Investor Q1 Disclosure Labeling", () => {
    test("labels Q1 FY2026-27 bundle pages clearly on /investors and /investors/reports/quarterly", async ({
      page,
    }) => {
      await page.goto("/investors");
      const latestResults = page.locator("#latest-results");
      await expect(latestResults).toContainText(/Q1 FY2026–27/i);
      await expect(latestResults).toContainText(/pages 2–5/i);
      await expect(
        latestResults.locator(
          'a[href="/investor-documents/ktl-22nd-23rd-agm-notice.pdf#page=2"]',
        ),
      ).toBeVisible();

      await page.goto("/investors/reports/quarterly");
      await expect(page.locator("h1")).toContainText(/Quarterly Reports/i);
      await expect(
        page.locator(
          'a[href="/investor-documents/ktl-22nd-23rd-agm-notice.pdf#page=2"]',
        ),
      ).toBeVisible();
      await expect(page.locator("text=Q3 2024 Report")).toHaveCount(0);
    });
  });

  test.describe("Contact Form Readability & Validation", () => {
    test("renders readable typography and validates required fields without sending email", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto("/contact");

      const nameLabel = page.locator('label[for="name"]');
      const nameInput = page.locator("#name");
      const submitBtn = page.getByRole("button", { name: /send message/i });

      await nameInput.scrollIntoViewIfNeeded();
      await expect(nameLabel).toBeVisible();

      const sizes = await page.evaluate(() => {
        const label = document.querySelector('label[for="name"]');
        const input = document.querySelector("#name");
        const btn = document.querySelector('form button[type="submit"]');
        return {
          labelPx: label ? parseFloat(getComputedStyle(label).fontSize) : 0,
          inputPx: input ? parseFloat(getComputedStyle(input).fontSize) : 0,
          btnPx: btn ? parseFloat(getComputedStyle(btn).fontSize) : 0,
        };
      });

      expect(sizes.labelPx).toBeGreaterThanOrEqual(15);
      expect(sizes.inputPx).toBeGreaterThanOrEqual(17);
      expect(sizes.btnPx).toBeGreaterThanOrEqual(17);

      await submitBtn.click();
      await expect(page.getByText("Name is required")).toBeVisible();
      await expect(page.getByText("Email is required")).toBeVisible();
      await expect(nameInput).toHaveAttribute("aria-invalid", "true");
    });
  });
});
