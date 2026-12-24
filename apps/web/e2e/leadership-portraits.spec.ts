import { expect, test } from "@playwright/test";

test.describe("Leadership portraits fill their frames", () => {
  for (const width of [360, 768, 1024, 1045, 1280, 1440, 1536]) {
    test(`all eight portraits render at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/company/our-story", { waitUntil: "domcontentloaded" });

      const cards = page
        .getByRole("heading", { name: "Leadership Team" })
        .locator("..")
        .locator("ul li");
      await expect(cards).toHaveCount(8);
      for (const card of await cards.all()) {
        await card.scrollIntoViewIfNeeded();
        const portrait = card.locator("img");
        await expect(portrait).toBeAttached();
        await expect
          .poll(() =>
            portrait.evaluate((img: HTMLImageElement) =>
              img.complete ? img.naturalWidth : 0,
            ),
          )
          .toBeGreaterThan(0);
        const dimensions = await card.evaluate((li) => {
          const frame = li.firstElementChild!.getBoundingClientRect();
          const img = li.querySelector("img")!;
          const image = img.getBoundingClientRect();
          return {
            name: img.alt,
            frame: { width: frame.width, height: frame.height },
            image: { width: image.width, height: image.height },
          };
        });
        expect(dimensions.frame.height, dimensions.name).toBeGreaterThan(0);
        expect(
          Math.abs(dimensions.image.width - dimensions.frame.width),
          dimensions.name,
        ).toBeLessThanOrEqual(1);
        expect(
          Math.abs(dimensions.image.height - dimensions.frame.height),
          dimensions.name,
        ).toBeLessThanOrEqual(1);
        await expect(portrait).toBeVisible();
      }
    });
  }
});

test("Mizanur portrait uses a real JPEG if responsive WebP is unavailable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route(
    "**/assets-optimized/leadership/leadership-mizanur-rahman*.webp",
    (route) => route.abort(),
  );
  await page.goto("/company/our-story", { waitUntil: "domcontentloaded" });
  const card = page.locator("li").filter({ hasText: "MR. Mizanur Rahman" });
  await card.scrollIntoViewIfNeeded();
  const portrait = card.locator("img");
  await expect(portrait).toBeAttached();
  await expect
    .poll(
      () =>
        portrait.evaluate((img: HTMLImageElement) =>
          img.complete && img.naturalWidth > 0 ? img.currentSrc : "",
        ),
      { timeout: 6000 },
    )
    .toContain("leadership-mizanur-rahman.jpg");
  await expect(portrait).toBeVisible();
});
