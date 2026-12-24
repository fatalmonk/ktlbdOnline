import type { Price } from "./types";

export const DSE_KTL_SOURCE_URL = "https://www.dse.com.bd/company/KTL";
export type ClosingQuote = Price & {
  symbol: "KTL";
  currency: "BDT";
  source: "DSE";
  sourceUrl: typeof DSE_KTL_SOURCE_URL;
};

const finite = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

export function parseClosingQuote(
  value: unknown,
  now = new Date(),
): ClosingQuote {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("Missing closing quote");
  const data = value as Record<string, unknown>;
  if (
    data.symbol !== "KTL" ||
    data.currency !== "BDT" ||
    data.source !== "DSE" ||
    data.sourceUrl !== DSE_KTL_SOURCE_URL ||
    !finite(data.value) ||
    data.value <= 0 ||
    typeof data.asOf !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.asOf)
  )
    throw new Error("Invalid closing quote identity");
  const date = new Date(data.asOf + "T00:00:00Z");
  if (
    !Number.isFinite(date.getTime()) ||
    date.toISOString().slice(0, 10) !== data.asOf ||
    Date.parse(data.asOf + "T00:00:00+06:00") > now.getTime()
  )
    throw new Error("Invalid trading date");

  const optional = (
    key: string,
    valid: (n: number) => boolean = () => true,
  ) => {
    const n = data[key];
    if (n === undefined) return undefined;
    if (!finite(n) || !valid(n)) throw new Error("Invalid " + key);
    return n;
  };
  const close = data.value;
  const change = optional("change");
  const changePercent = optional("changePercent");
  const volume = optional("volume", (n) => Number.isSafeInteger(n) && n >= 0);
  const priorClose = optional("priorClose", (n) => n > 0);
  const marketCapMn = optional("marketCapMn", (n) => n > 0);
  if (priorClose !== undefined) {
    // The recorded source values are rounded to two decimal places.
    if (change !== undefined && Math.abs(close - priorClose - change) > 0.015)
      throw new Error("Contradictory price change");
    if (
      changePercent !== undefined &&
      Math.abs(((close - priorClose) / priorClose) * 100 - changePercent) >
        0.015
    )
      throw new Error("Contradictory percentage change");
  }
  if (
    change !== undefined &&
    changePercent !== undefined &&
    Math.sign(change) !== Math.sign(changePercent) &&
    change !== 0 &&
    changePercent !== 0
  )
    throw new Error("Contradictory price change direction");

  const category = data.category;
  if (
    category !== undefined &&
    (typeof category !== "string" || !/^[ABGNZ]$/.test(category))
  )
    throw new Error("Invalid listing category");

  let weekRange52: Price["weekRange52"];
  if (data.weekRange52 !== undefined) {
    if (!data.weekRange52 || typeof data.weekRange52 !== "object")
      throw new Error("Invalid 52-week range");
    const { low, high } = data.weekRange52 as Record<string, unknown>;
    if (!finite(low) || !finite(high) || low <= 0 || low > high)
      throw new Error("Invalid 52-week range");
    weekRange52 = { low, high };
  }
  return {
    symbol: "KTL",
    currency: "BDT",
    source: "DSE",
    sourceUrl: DSE_KTL_SOURCE_URL,
    value: close,
    asOf: data.asOf,
    ...(category !== undefined ? { category } : {}),
    ...(change !== undefined ? { change } : {}),
    ...(changePercent !== undefined ? { changePercent } : {}),
    ...(volume !== undefined ? { volume } : {}),
    ...(priorClose !== undefined ? { priorClose } : {}),
    ...(marketCapMn !== undefined ? { marketCapMn } : {}),
    ...(weekRange52 !== undefined ? { weekRange52 } : {}),
  };
}

export const quoteDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});
export const formatQuoteDate = (asOf: string) =>
  quoteDate.format(new Date(asOf + "T00:00:00Z"));
export const formatTaka = (value: number) => `৳${value.toFixed(2)}`;
const signed = (value: number, unit = "") =>
  `${value < 0 ? "−" : value > 0 ? "+" : ""}${unit}${Math.abs(value).toFixed(2)}`;
export const formatQuoteMovement = (quote: ClosingQuote | null | undefined) =>
  quote?.change !== undefined && quote.changePercent !== undefined
    ? `${signed(quote.change, "৳")} (${signed(quote.changePercent)}%)`
    : undefined;
export const formatQuoteVolume = (volume: number) =>
  new Intl.NumberFormat("en-GB").format(volume);
