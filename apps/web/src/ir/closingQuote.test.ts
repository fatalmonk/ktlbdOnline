import { describe, expect, it } from "vitest";
import { parseClosingQuote } from "./closingQuote";

const base = {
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
const today = new Date("2026-12-24T06:00:00Z");
describe("dated official KTL quote validation", () => {
  it("preserves the source values without manufacturing a market cap or timestamp", () => {
    const result = parseClosingQuote(base, today);
    expect(result).toEqual(base);
    expect(result.marketCapMn).toBeUndefined();
  });
  it.each([
    { value: 0 },
    { value: Infinity },
    { value: "17.1" },
    { symbol: "DENIM" },
    { currency: "USD" },
    { source: "StockNow" },
    { sourceUrl: "https://example.com" },
    { asOf: "2026-02-30" },
    { asOf: "2026-12-25" },
    { asOf: "2026-12-17T00:00:00Z" },
    { volume: -1 },
    { volume: 1.5 },
    { change: Infinity },
    { changePercent: 9 },
    { priorClose: 0 },
    { weekRange52: { low: 20, high: 17.6 } },
    { marketCapMn: -1 },
    { category: "<fake>" },
    { change: 5 },
  ])("rejects malformed or contradictory quote fields %j", (patch) => {
    expect(() => parseClosingQuote({ ...base, ...patch }, today)).toThrow();
  });
  it("accepts unavailable optional fields without inventing values", () => {
    const minimal = {
      symbol: "KTL",
      currency: "BDT",
      value: 17.1,
      asOf: "2026-12-17",
      source: "DSE",
      sourceUrl: base.sourceUrl,
    };
    expect(parseClosingQuote(minimal, today)).toEqual(minimal);
  });
});
