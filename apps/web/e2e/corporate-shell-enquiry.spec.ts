import { expect, test } from "@playwright/test";

test.describe("Corporate shell", () => {
  for (const width of [360, 768, 1024, 1045, 1280, 1440, 1536]) {
    test(`header and hero fit at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/", { waitUntil: "domcontentloaded" });
      const hero = page.locator('[aria-roledescription="carousel"]').first();
      const cta = hero.getByRole("link", { name: "Get a Quote" });
      await expect(cta).toBeVisible();
      await expect(cta).toHaveAttribute("href", "/rfq");
      const bounds = await cta.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(44);
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width + 1);
      if (width >= 1024) {
        const gap = await page
          .locator(".module-logo__link")
          .evaluate((logo) => {
            const nav = document.querySelector(".pane--static-nav")!;
            return (
              nav.getBoundingClientRect().left -
              logo.getBoundingClientRect().right
            );
          });
        expect(gap).toBeGreaterThanOrEqual(0);
      }
    });
  }

  test("motion controls respect reduced motion and remain operable", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const play = page.getByRole("button", { name: "Play slideshow" });
    await expect(play).toBeVisible();
    await expect(
      page.getByRole("button", { name: "News ticker animation disabled" }),
    ).toBeDisabled();
    const partner = page.getByRole("button", { name: "Play partner logos" });
    await partner.scrollIntoViewIfNeeded();
    await expect(partner).toBeVisible();
    await expect(partner).toHaveAttribute("aria-pressed", "true");
  });

  test("quote route makes it clear enquiries are manually sent", async ({
    page,
  }) => {
    await page.goto("/rfq");
    await expect(
      page.getByText(/this website does not submit it automatically/i),
    ).toBeVisible();
    await expect(
      page.getByText(/receive a customized quote within 24 hours/i),
    ).toHaveCount(0);
  });
});

test("a complete RFQ is an editable draft, never a simulated submission", async ({
  page,
}) => {
  await page.goto("/rfq");
  await page.getByRole("checkbox", { name: "Denim", exact: true }).check();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Quantity (units)").fill("1200");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Timeline").selectOption("1-2 months");
  await page.getByLabel("Shipping Destination").fill("Canada");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Company Name").fill("Synthetic Buyer");
  await page.getByLabel("Country", { exact: false }).fill("Canada");
  await page.getByLabel("Industry").selectOption("Fashion Retail");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByLabel("Full Name").fill("Example Tester");
  await page.getByLabel("Position/Title").fill("Sourcing manager");
  await page
    .getByRole("textbox", { name: "Email *", exact: true })
    .fill("test@example.com");
  await page
    .getByRole("textbox", { name: "Phone *", exact: true })
    .fill("+880 1700 000000");
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Prepare email draft" }).click();
  await expect(
    page.getByRole("status").filter({ hasText: "Nothing has been sent" }),
  ).toBeVisible();
  const draft = page.getByRole("link", { name: "Open email draft" });
  await expect(draft).toHaveAttribute("href", /^mailto:sales@ktlbd\.com\?/);
  expect(decodeURIComponent((await draft.getAttribute("href"))!)).toContain(
    "1200 pcs",
  );
  expect(
    await page.evaluate(() => localStorage.getItem("rfq_form_draft")),
  ).toBeNull();
  await page.getByRole("button", { name: "Edit request" }).click();
  await expect(page.getByText("Synthetic Buyer")).toBeVisible();
});

test("hero has a local photo when external stock images are unavailable", async ({
  page,
}) => {
  await page.route("https://images.unsplash.com/**", (route) => route.abort());
  await page.goto("/");
  const image = page.getByRole("img", {
    name: "Kattali Textile Limited factory exterior in Chattogram",
    exact: true,
  });
  await expect(image).toBeVisible();
  await expect
    .poll(() =>
      image.evaluate((img: HTMLImageElement) =>
        img.complete ? img.naturalWidth : 0,
      ),
    )
    .toBeGreaterThan(0);
});

test("announcement ticker pause and play controls change actual animation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const ticker = page
    .getByRole("region", { name: "News and announcements" })
    .filter({ visible: true });
  const track = ticker.locator(".announcement-ticker-track");
  await ticker.getByRole("button", { name: "Pause news ticker" }).click();
  await expect
    .poll(() => track.evaluate((el) => getComputedStyle(el).animationPlayState))
    .toBe("paused");
  await ticker.getByRole("button", { name: "Play news ticker" }).click();
  await expect
    .poll(() => track.evaluate((el) => getComputedStyle(el).animationPlayState))
    .toBe("running");
});

for (const path of ["/", "/rfq"]) {
  for (const width of [390, 1440]) {
    test(`keyboard skip link bypasses the header on ${path} at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      await page.locator("main").getByRole("heading").first().waitFor();
      const skip = page.getByRole("link", { name: "Skip to main content" });
      await page.keyboard.press("Tab");
      await expect(skip).toBeFocused();
      await page.keyboard.press("Enter");
      const main = page.locator("main#main-content");
      await expect(main).toBeFocused({ timeout: 1500 });
      await expect(page.locator("#main-content")).toHaveCount(1);
      await page.keyboard.press("Tab");
      expect(
        await main.evaluate((el) => el.contains(document.activeElement)),
      ).toBe(true);
    });
  }
}
