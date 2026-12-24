import { expect, test, type Page } from "@playwright/test";

const quote = {
  symbol: "KTL",
  currency: "BDT",
  value: 17.1,
  asOf: "2026-12-17",
  source: "DSE",
  sourceUrl: "https://www.dse.com.bd/company/KTL",
  category: "Z",
  change: -0.1,
  changePercent: -0.58,
  volume: 2727887,
  priorClose: 17.2,
  weekRange52: { low: 8.5, high: 17.6 },
};
const routes = ["/", "/investors", "/investors/stock"] as const;
const snapshot = (page: Page, path: (typeof routes)[number]) =>
  path === "/"
    ? page.getByRole("region", { name: "Investor snapshot" })
    : path === "/investors"
      ? page.locator("#metric-band")
      : page.getByRole("region", { name: "Stock closing snapshot" });
test.beforeEach(async ({ page, baseURL }) => {
  if (!baseURL)
    throw new Error("Closing quote tests require a configured baseURL");
  const allowedOrigin = new URL(baseURL).origin;
  await page.route("**/*", (r) =>
    new URL(r.request().url()).origin === allowedOrigin
      ? r.continue()
      : r.abort(),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
});

for (const path of routes) {
  test(`dated KTL closing quote is consistent on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const apiCalls: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("/api/ir/price")) apiCalls.push(r.url());
    });
    await page.route("**/data/ir/price.json", (r) =>
      r.fulfill({ json: quote }),
    );
    await page.goto(path);
    const region = snapshot(page, path);
    await expect(region).toContainText("17.10", { timeout: 5000 });
    await expect(region).toContainText("17 December 2026");
    await expect(region).toContainText(/not a live quote/i);
    await expect(
      region.locator('a[href="https://www.dse.com.bd/company/KTL"]').first(),
    ).toBeVisible();
    expect(apiCalls).toEqual([]);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(391);
    if (path === "/investors/stock") {
      await expect(region).toContainText("2,727,887");
      await expect(region).toContainText("17.20");
      await expect(region).toContainText("8.50");
      await expect(region).toContainText("17.60");
      await expect(region).toContainText(/market cap/i);
      await expect(region).toContainText("Unavailable in snapshot");
      await expect(region).not.toContainText("9.60");
      await expect(region).not.toContainText(/\bDENIM\b|\bMFG\b|\bCHAT\b/);
    }
  });
  test(`malformed quote is withheld on ${path}`, async ({ page }) => {
    await page.route("**/data/ir/price.json", (r) =>
      r.fulfill({ json: { ...quote, asOf: "2026-02-30", value: 999 } }),
    );
    await page.goto(path);
    const region = snapshot(page, path);
    await expect(region).toContainText("Closing quote unavailable", {
      timeout: 5000,
    });
    await expect(region).not.toContainText("999.00");
  });
  test(`unavailable quote can be retried without invented values on ${path}`, async ({
    page,
  }) => {
    // Keep the source unavailable until the user retries. React StrictMode
    // may replay the mount effect in development, unlike the production build.
    let canRecover = false;
    let initialRequests = 0;
    let recoveryRequests = 0;
    await page.route("**/data/ir/price.json", (r) => {
      if (!canRecover) {
        initialRequests++;
        return r.fulfill({ status: 503, body: "unavailable" });
      }
      recoveryRequests++;
      return r.fulfill({ json: quote });
    });
    await page.goto(path);
    const region = snapshot(page, path);
    await expect(region).toContainText("Closing quote unavailable", {
      timeout: 5000,
    });
    await expect(region).not.toContainText("17.10");
    expect(initialRequests).toBeGreaterThan(0);
    canRecover = true;
    await region.getByRole("button", { name: "Retry stock quote" }).click();
    await expect(region).toContainText("17.10");
    await expect(region).toContainText("17 December 2026");
    expect(recoveryRequests).toBe(1);
  });
}

test("stock page responds at desktop width with only KTL and genuine resources", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.route("**/data/ir/price.json", (r) =>
    r.fulfill({
      json: {
        ...quote,
        volume: undefined,
        weekRange52: undefined,
        marketCapMn: undefined,
      },
    }),
  );
  await page.goto("/investors/stock");
  const region = snapshot(page, "/investors/stock");
  await expect(region).toContainText("17.10", { timeout: 5000 });
  await expect(region).toContainText("Unavailable in snapshot");
  await expect(
    page.getByRole("link", { name: "Annual reports", exact: true }),
  ).toHaveAttribute("href", "/investors/reports/annual");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(1441);
});

test("bundled snapshot is the single actual source for all three routes", async ({
  page,
}) => {
  const response = await page.request.get("/data/ir/price.json");
  expect(response.ok()).toBe(true);
  const actual = await response.json();
  expect(actual.symbol).toBe("KTL");
  expect(actual.currency).toBe("BDT");
  expect(actual.source).toBe("DSE");
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(actual.asOf));
  for (const path of routes) {
    await page.goto(path);
    const region = snapshot(page, path);
    await expect(region).toContainText(Number(actual.value).toFixed(2));
    await expect(region).toContainText(date);
  }
});

test("a timed-out quote stays unavailable and a retry can recover", async ({
  page,
}) => {
  let canRecover = false;
  let recoveryRequests = 0;
  let releaseInitial: () => void = () => {};
  const initialPending = new Promise<void>((resolve) => {
    releaseInitial = resolve;
  });
  const initialResponses: Promise<void>[] = [];
  await page.route("**/data/ir/price.json", (r) => {
    if (canRecover) {
      recoveryRequests++;
      return r.fulfill({ json: quote });
    }
    const pending = (async () => {
      await initialPending;
      try {
        await r.fulfill({
          json: {
            ...quote,
            value: 12.5,
            priorClose: undefined,
            change: undefined,
            changePercent: undefined,
          },
        });
      } catch {
        /* the client has already cancelled this request */
      }
    })();
    initialResponses.push(pending);
    return pending;
  });
  try {
    await page.goto("/investors/stock");
    const region = snapshot(page, "/investors/stock");
    await expect(region).toContainText("Closing quote unavailable", {
      timeout: 8000,
    });
    expect(initialResponses.length).toBeGreaterThan(0);
    canRecover = true;
    await region.getByRole("button", { name: "Retry stock quote" }).click();
    await expect(region).toContainText("17.10");
    releaseInitial();
    await Promise.all(initialResponses);
    await expect(region).not.toContainText("12.50");
    expect(recoveryRequests).toBe(1);
  } finally {
    releaseInitial();
  }
});
