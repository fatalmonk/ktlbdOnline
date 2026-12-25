#!/usr/bin/env node
/**
 * Refresh the KTL closing quote in apps/web/public/data/ir/price.json.
 *
 * Source: Dhaka Stock Exchange official company page
 * https://www.dse.com.bd/company/KTL (Next.js RSC payload embeds the full
 * company quote object: price, prevClose, change, volume, marketCap,
 * 52-week range, listing category, session date and timestamps).
 *
 * Behaviour:
 *   node scripts/dse/update-price.mjs            fetch DSE, update price.json locally (no commit)
 *   node scripts/dse/update-price.mjs --commit   update price.json, git commit and push (triggers Vercel deploy)
 *   node scripts/dse/update-price.mjs --intraday allow updating from today's in-progress session (default skipped)
 *
 * Fails closed: any fetch, structure or validation problem leaves price.json
 * untouched and exits non-zero. Never invents or infers values.
 *
 * Env overrides: DSE_COMPANY_URL, PRICE_JSON (absolute or repo-relative path).
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const argv = new Set(process.argv.slice(2));
const COMMIT = argv.has("--commit");
const INTRADAY = argv.has("--intraday");

const DSE_URL =
  process.env.DSE_COMPANY_URL || "https://www.dse.com.bd/company/KTL";
const REPO_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);
const PRICE_JSON =
  process.env.PRICE_JSON ||
  path.join(REPO_ROOT, "apps/web/public/data/ir/price.json");

const SYMBOL = "KTL";
const CURRENCY = "BDT";
const SOURCE = "DSE";
const SOURCE_URL = "https://www.dse.com.bd/company/KTL";
const DHAKA_OFFSET_MIN = 6 * 60; // Asia/Dhaka is UTC+6 (no DST)
const CLOSING_THRESHOLD_MIN = 14 * 60 + 25; // DSE closes ~14:30 Dhaka; quote counts as closing at/after 14:25

const log = (msg) => process.stdout.write(msg + "\n");

function fail(message) {
  process.stderr.write(`update-price: ${message}\n`);
  process.exit(1);
}

const round = (n, places) => {
  const f = 10 ** places;
  return Math.round((n + Number.EPSILON) * f) / f;
};

/* ------------------------------------------------------------------ fetch */

async function fetchWithRetry(url, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        redirect: "follow",
        headers: {
          "User-Agent":
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      lastError = error;
      log(`fetch attempt ${attempt}/${attempts} failed: ${error.message}`);
      if (attempt < attempts)
        await new Promise((r) => setTimeout(r, 5_000 * attempt));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

/* ------------------------------------------------- decode RSC flight data */

/**
 * The company page is a Next.js app. Its server-rendered HTML carries the
 * quote inside RSC flight payloads: self.__next_f.push([1,"...escaped..."]).
 * Each push argument is a JS string literal we JSON-decode, concatenate, and
 * then brace-match the company object that carries the quote fields.
 */
function decodeFlight(html) {
  const chunks = [];
  const pushPattern = /self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g;
  for (const match of html.matchAll(pushPattern)) {
    try {
      chunks.push(JSON.parse(match[1]));
    } catch {
      /* skip malformed chunk */
    }
  }
  return chunks.join("");
}

/** Extract the balanced JSON object containing the position `idx` inside it. */
function extractObjectAt(text, idx) {
  const start = text.lastIndexOf("{", idx);
  if (start === -1) return null;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let j = start; j < text.length; j++) {
    const c = text[j];
    if (escaped) {
      escaped = false;
    } else if (c === "\\") {
      escaped = true;
    } else if (inString) {
      if (c === '"') inString = false;
    } else if (c === '"') {
      inString = true;
    } else if (c === "{") {
      depth++;
    } else if (c === "}") {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(text.slice(start, j + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

function extractCompanyQuote(flight) {
  const candidates = [];
  let cursor = 0;
  for (;;) {
    const idx = flight.indexOf('"code":"KTL"', cursor);
    if (idx === -1) break;
    cursor = idx + 1;
    const object = extractObjectAt(flight, idx);
    // The full company object is the one that carries the daily quote fields.
    if (
      object &&
      typeof object.weekHigh52 === "number" &&
      typeof object.volume === "number" &&
      typeof object.price === "number" &&
      typeof object.prevClose === "number"
    ) {
      candidates.push(object);
    }
  }
  if (candidates.length === 0) return null;
  return candidates[candidates.length - 1];
}

/* ------------------------------------------------------ session date math */

/** Dhaka wall-clock minutes-since-midnight for a Date. */
const dhakaMinutes = (date) =>
  (date.getUTCHours() * 60 + date.getUTCMinutes() + DHAKA_OFFSET_MIN) % 1440;

/** Dhaka calendar date as YYYY-MM-DD. */
const dhakaDate = (date) =>
  new Date(date.getTime() + DHAKA_OFFSET_MIN * 60_000)
    .toISOString()
    .slice(0, 10);

const MONTHS = {
  Jan: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  May: "05",
  Jun: "06",
  Jul: "07",
  Aug: "08",
  Sep: "09",
  Oct: "10",
  Nov: "11",
  Dec: "12",
};

/** Parse "24 Dec 2026" (as rendered by the DSE page) into YYYY-MM-DD. */
function parseAsOnDate(html) {
  const stripped = html.replaceAll("<!-- -->", "");
  const match = stripped.match(/As on\s+(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})/);
  if (!match) return null;
  const month =
    MONTHS[
      match[2].toLowerCase()[0].toUpperCase() + match[2].slice(1).toLowerCase()
    ];
  if (!month) return null;
  const day = String(Number(match[1])).padStart(2, "0");
  const iso = `${match[3]}-${month}-${day}`;
  const check = new Date(iso + "T00:00:00Z");
  if (check.toISOString().slice(0, 10) !== iso) return null; // reject e.g. 31 Feb
  return iso;
}

/* ------------------------------------------------------------ validation */

const finite = (n) => typeof n === "number" && Number.isFinite(n);

/** Mirror of apps/web/src/ir/closingQuote.ts parse rules: fail closed. */
function buildQuote(company, asOf, now = new Date()) {
  const value = company.sessionQuote?.close ?? company.price;
  const priorClose = company.sessionQuote?.prevClose ?? company.prevClose;
  const volume = company.volume;
  const marketCap = company.marketCap;
  const category = company.category;

  if (!finite(value) || value <= 0)
    fail("DSE returned a non-positive closing price");
  if (!finite(priorClose) || priorClose <= 0)
    fail("DSE returned a non-positive previous close");
  if (!finite(volume) || !Number.isSafeInteger(volume) || volume < 0)
    fail("DSE returned an invalid volume");
  if (!finite(marketCap) || marketCap <= 0)
    fail("DSE returned an invalid market cap");
  if (typeof category !== "string" || !/^[ABGNZ]$/.test(category))
    fail("DSE returned an invalid listing category");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf || ""))
    fail("DSE session date is not YYYY-MM-DD");
  const asOnDate = new Date(asOf + "T00:00:00Z");
  if (
    Number.isNaN(asOnDate.getTime()) ||
    asOnDate.toISOString().slice(0, 10) !== asOf ||
    Date.parse(asOf + "T00:00:00+06:00") > now.getTime()
  )
    fail("DSE session date is not a valid Bangladesh trading date");

  const change = round(value - priorClose, 2);
  const changePercent = round(((value - priorClose) / priorClose) * 100, 2);
  if (Math.abs(value - priorClose - change) > 0.015)
    fail("contradictory price change");
  if (
    Math.abs(((value - priorClose) / priorClose) * 100 - changePercent) > 0.015
  )
    fail("contradictory percentage change");
  if (
    Math.sign(change) !== Math.sign(changePercent) &&
    change !== 0 &&
    changePercent !== 0
  )
    fail("contradictory price change direction");

  const low = company.weekLow52;
  const high = company.weekHigh52;
  if (!finite(low) || !finite(high) || low <= 0 || low > high)
    fail("DSE returned an invalid 52-week range");

  return {
    symbol: SYMBOL,
    currency: CURRENCY,
    value: round(value, 2),
    asOf,
    source: SOURCE,
    sourceUrl: SOURCE_URL,
    category,
    change,
    changePercent,
    volume,
    priorClose: round(priorClose, 2),
    marketCapMn: round(marketCap / 1_000_000, 3),
    weekRange52: { low, high },
  };
}

/* ------------------------------------------------------------------ diff */

const QUOTE_FIELDS = [
  "value",
  "asOf",
  "category",
  "change",
  "changePercent",
  "volume",
  "priorClose",
  "marketCapMn",
];

function quoteDiff(previous, next) {
  const changes = [];
  for (const field of QUOTE_FIELDS) {
    if (previous?.[field] !== next[field])
      changes.push(`${field}: ${previous?.[field] ?? "n/a"} -> ${next[field]}`);
  }
  if (
    previous?.weekRange52?.low !== next.weekRange52.low ||
    previous?.weekRange52?.high !== next.weekRange52.high
  )
    changes.push(
      `weekRange52: ${previous?.weekRange52?.low ?? "n/a"}-${previous?.weekRange52?.high ?? "n/a"} -> ${next.weekRange52.low}-${next.weekRange52.high}`,
    );
  return changes;
}

/* ------------------------------------------------------------------ main */

async function main() {
  log(`Fetching DSE company page: ${DSE_URL}`);
  const html = await fetchWithRetry(DSE_URL);
  log(`Fetched ${html.length} bytes of HTML`);

  const flight = decodeFlight(html);
  const company = extractCompanyQuote(flight);
  if (!company)
    fail(
      "could not locate the KTL quote object in the DSE page payload (page structure may have changed)",
    );

  const asOn = parseAsOnDate(html);
  const lastPriceUpdate = company.lastPriceUpdate || "";
  const fallbackAsOf = lastPriceUpdate.slice(0, 10);
  const asOf = asOn || fallbackAsOn;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf))
    fail("could not determine the DSE trading date for this quote");
  if (asOn && fallbackAsOf && asOn !== fallbackAsOf)
    log(
      `warning: page 'As on' date ${asOn} differs from lastPriceUpdate date ${fallbackAsOn}; using ${asOn}`,
    );

  const now = new Date();
  const today = dhakaDate(now);

  // Skip a still-running session unless explicitly allowed: we publish
  // closing quotes only, never a live price.
  if (asOf === today && !INTRADAY) {
    const updateMinutes =
      Number(lastPriceUpdate.slice(11, 13)) * 60 +
      Number(lastPriceUpdate.slice(14, 16));
    if (
      Number.isFinite(updateMinutes) &&
      updateMinutes < CLOSING_THRESHOLD_MIN
    ) {
      log(
        `DSE session for ${asOf} is still in progress (last price update ${lastPriceUpdate.slice(11, 16)} Dhaka); ` +
          "skipping so only closing data is published. Pass --intraday to override.",
      );
      process.exit(0);
    }
  }

  const quote = buildQuote(company, asOf, now);

  const existing = fs.existsSync(PRICE_JSON)
    ? JSON.parse(fs.readFileSync(PRICE_JSON, "utf8"))
    : null;
  if (existing && existing.asOf > quote.asOf) {
    log(
      `DSE still reports the older ${quote.asOf} session while price.json is already at ${existing.asOf}; nothing to do.`,
    );
    process.exit(0);
  }

  const changes = existing
    ? quoteDiff(existing, quote)
    : ["initial publication"];
  if (changes.length === 0) {
    log(`price.json is already up to date for the ${quote.asOf} session.`);
    process.exit(0);
  }

  log(`Quote changes for ${quote.asOf} session:`);
  for (const c of changes) log(`  ${c}`);

  fs.writeFileSync(PRICE_JSON, JSON.stringify(quote, null, 2) + "\n");
  log(`Wrote ${path.relative(REPO_ROOT, PRICE_JSON)}`);

  if (!COMMIT) {
    log("Done (no commit requested). Re-run with --commit to commit and push.");
    process.exit(0);
  }

  // Commit and push. Uses whatever git credentials the environment provides
  // (locally your own, in CI the workflow's GITHUB_TOKEN).
  const jsonPath = path.relative(REPO_ROOT, PRICE_JSON);
  execFileSync("git", ["add", "--", jsonPath], {
    cwd: REPO_ROOT,
    stdio: "inherit",
  });
  const staged = execFileSync(
    "git",
    ["status", "--porcelain", "--", jsonPath],
    { cwd: REPO_ROOT },
  )
    .toString()
    .trim();
  if (!staged) {
    log("Nothing staged; no commit needed.");
    process.exit(0);
  }

  const longDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(quote.asOf + "T00:00:00Z"));
  const shortDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(quote.asOf + "T00:00:00Z"));
  const signed = (n) =>
    `${n > 0 ? "+" : n < 0 ? "-" : ""}${Math.abs(n).toFixed(2)}`;
  const message =
    `chore(ir): refresh KTL closing quote for ${longDate} session\n` +
    `\n` +
    `Update price.json from DSE official company page (as on ${shortDate}):\n` +
    `closing ${quote.value.toFixed(2)} (prior close ${quote.priorClose.toFixed(2)}, ` +
    `${signed(quote.change)} / ${signed(quote.changePercent)}%), volume ` +
    `${new Intl.NumberFormat("en-GB").format(quote.volume)},\n` +
    `market cap ${quote.marketCapMn} mn, 52-week range ` +
    `${quote.weekRange52.low.toFixed(2)}-${quote.weekRange52.high.toFixed(2)}.`;

  execFileSync("git", ["commit", "-m", message, "--", jsonPath], {
    cwd: REPO_ROOT,
    stdio: "inherit",
  });
  execFileSync("git", ["push", "origin", "HEAD"], {
    cwd: REPO_ROOT,
    stdio: "inherit",
  });
  log("Pushed commit; Vercel will deploy the update automatically.");
}

main().catch((error) => fail(error?.stack || String(error)));
