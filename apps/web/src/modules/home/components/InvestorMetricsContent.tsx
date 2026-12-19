import { useEffect, useState } from "react";
import type { Price } from "@/ir/types";
import { Link } from "react-router-dom";

import { STOCKNOW_KTL_URL, STOCK_EXCHANGES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { BoardCommunicationLeftColumn } from "@/pages/company/governance/BoardCommunicationLeftColumn";

const quoteDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

const stockVolume = new Intl.NumberFormat("en-GB");

function readQuote(data: unknown): Price {
  if (!data || typeof data !== "object") throw new Error("Missing quote");
  const quote = data as Partial<Price>;
  if (
    quote.symbol !== "KTL" ||
    quote.currency !== "BDT" ||
    quote.source !== "DSE" ||
    typeof quote.value !== "number" ||
    !Number.isFinite(quote.value) ||
    quote.value <= 0 ||
    typeof quote.asOf !== "string" ||
    !Number.isFinite(Date.parse(quote.asOf))
  ) {
    throw new Error("Invalid quote");
  }
  return quote as Price;
}

const taka = (value: number) => `৳${value.toFixed(2)}`;
const signed = (value: number, unit = "") =>
  `${value < 0 ? "−" : value > 0 ? "+" : ""}${unit}${Math.abs(value).toFixed(2)}`;

function MetricCell({
  label,
  value,
  truncateValue = true,
  valueClassName,
}: {
  label: string;
  value: string;
  /** Set false when the value may need to wrap (e.g. 52-week range, change). */
  truncateValue?: boolean;
  valueClassName?: string;
}) {
  return (
    <div className="flex h-full min-h-[5.25rem] min-w-0 flex-col justify-start gap-2 bg-white px-4 py-4 sm:min-h-[5.75rem] sm:px-5 sm:py-5 md:min-h-[6rem] md:px-5 md:py-6 lg:px-5">
      <span className="text-balance text-sm font-medium uppercase leading-snug tracking-wide text-neutral-500 sm:text-base">
        {label}
      </span>
      <div className="min-w-0">
        <span
          className={cn(
            "block text-lg font-semibold tabular-nums sm:text-xl md:text-2xl lg:text-xl xl:text-2xl",
            truncateValue ? "truncate" : "text-pretty leading-snug",
            "text-[#0B0B0B]",
            valueClassName,
          )}
        >
          {value}
        </span>
      </div>
    </div>
  );
}

const InvestorMetricsContent = () => {
  // Shares one dated quote with the Investor Overview. No separate hardcoded
  // fallback: if the snapshot cannot load, do not show an old quote.
  const [quote, setQuote] = useState<Price | null | undefined>(undefined);
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/data/ir/price.json", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Quote unavailable");
        return readQuote(await response.json());
      })
      .then((data) => {
        if (!controller.signal.aborted) setQuote(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setQuote(null);
      });
    return () => controller.abort();
  }, []);

  const change = quote?.change;
  const percent = quote?.changePercent;
  const hasChange = Number.isFinite(change) && Number.isFinite(percent);
  const movement =
    hasChange && change !== undefined && percent !== undefined
      ? `${signed(change, "৳")} (${signed(percent)}%)`
      : "—";
  const movementColor = !hasChange
    ? undefined
    : (change ?? 0) < 0
      ? "text-status-danger"
      : (change ?? 0) > 0
        ? "text-green-700"
        : undefined;
  const range = quote?.weekRange52;
  const hasRange =
    range && Number.isFinite(range.low) && Number.isFinite(range.high);
  const volume = quote?.volume;

  return (
    <section className="metrics-section" aria-label="Investor snapshot">
      <div className="py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-[min(100%,1280px)] px-4 sm:px-6 lg:pl-0 lg:pr-8">
          <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(44rem,1fr)] lg:items-stretch lg:gap-8 xl:gap-10 lg:min-h-[44rem] lg:content-stretch">
            <aside
              className="investor-board-aside-bg order-2 grid min-h-0 min-w-0 grid-rows-[minmax(0,1fr)_auto] self-stretch max-lg:min-h-[32rem] max-lg:-mx-4 max-lg:w-[calc(100%+2rem)] sm:max-lg:-mx-6 sm:max-lg:w-[calc(100%+3rem)] lg:order-none lg:mx-0 lg:w-auto lg:col-span-8 lg:h-full lg:min-h-full"
              aria-label="Board communication, governance links, and investor relations"
            >
              <div className="min-h-0 px-5 pt-6 sm:px-8 sm:pt-8 lg:min-h-0 lg:px-10 lg:pt-10">
                <BoardCommunicationLeftColumn variant="compact" compactOnBlue />
              </div>
              <ul className="grid grid-cols-3 gap-2 border-t border-white/25 px-5 pb-5 pt-5 text-2xl font-semibold leading-snug text-white sm:gap-3 sm:px-8 sm:pb-6 sm:pt-6 md:px-10 md:pb-7 md:pt-6 md:text-[1.5625rem] lg:text-[1.6875rem]">
                <li className="min-w-0">
                  <Link
                    to="/investors"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-0.5 text-balance text-center font-bold text-white underline-offset-2 transition-colors hover:text-white/90 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 sm:min-h-[52px]"
                  >
                    Investor relations
                    <span aria-hidden>→</span>
                  </Link>
                </li>
                <li className="min-w-0">
                  <Link
                    to="/company/governance"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-0.5 text-balance text-center font-bold text-white underline-offset-2 transition-colors hover:text-white/90 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 sm:min-h-[52px]"
                  >
                    Corporate governance
                    <span aria-hidden>→</span>
                  </Link>
                </li>
                <li className="min-w-0">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-0.5 text-balance text-center font-bold text-white underline-offset-2 transition-colors hover:text-white/90 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 sm:min-h-[52px]"
                  >
                    Contact IR
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              </ul>
            </aside>

            <div className="order-1 flex min-h-0 min-w-0 flex-col self-stretch lg:order-none lg:col-span-4 lg:h-full lg:min-h-full">
              <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.06)]">
                <div className="flex min-h-0 flex-1 flex-col border-b border-neutral-100 px-5 pb-5 pt-5 sm:px-6 sm:pb-6 sm:pt-6 md:px-8">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8 md:gap-10">
                    <div className="min-w-0 space-y-1.5 sm:space-y-2">
                      <p className="font-heading text-[clamp(1rem,3.1vw,1.375rem)] font-normal leading-tight tracking-tight text-neutral-700 sm:tracking-normal">
                        DSE{quote?.category ? `: ${quote.category}` : ""}
                      </p>
                      <p className="text-3xl font-bold leading-tight tracking-tight text-neutral-800 sm:text-4xl md:text-5xl">
                        KTL
                      </p>
                      <p className="text-xs leading-normal text-neutral-400 sm:text-sm">
                        Dhaka Stock Exchange · BDT
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-1.5 sm:items-end sm:gap-2 sm:text-right">
                      <p className="metric-display text-[clamp(1.375rem,4.8vw,2.5rem)] font-extrabold leading-tight tabular-nums tracking-tight text-[#0B0B0B]">
                        {quote ? taka(quote.value) : "—"}
                      </p>
                      <p
                        className={cn(
                          "text-sm font-semibold tabular-nums sm:text-base md:text-lg",
                          movementColor,
                        )}
                      >
                        {hasChange ? movement : null}
                      </p>
                      <p
                        className="text-xs leading-normal text-neutral-500 sm:text-sm"
                        aria-live="polite"
                      >
                        {quote ? (
                          <>
                            Close ·{" "}
                            <time dateTime={quote.asOf}>
                              {quoteDate.format(new Date(quote.asOf))}
                            </time>
                          </>
                        ) : quote === undefined ? (
                          "Loading closing quote…"
                        ) : (
                          "Closing quote unavailable"
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-neutral-100 pt-4 sm:mt-5">
                    <p className="text-xs leading-relaxed text-neutral-500 sm:text-sm md:text-base">
                      Dated exchange snapshot, not a live quote.
                    </p>
                    <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium sm:text-base">
                      <a
                        href={STOCK_EXCHANGES.dse.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-600 underline-offset-2 transition-colors hover:text-accent-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/35"
                        aria-label={`Official ${STOCK_EXCHANGES.dse.name} listing for KTL (opens in new tab)`}
                      >
                        {STOCK_EXCHANGES.dse.shortName} listing
                        <span aria-hidden className="ml-0.5">
                          ↗
                        </span>
                      </a>
                      <a
                        href={STOCKNOW_KTL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent-600 underline-offset-2 transition-colors hover:text-accent-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/35"
                        aria-label="Live quote and charts for KTL on StockNow, third-party site (opens in new tab)"
                      >
                        Live quote · StockNow
                        <span aria-hidden className="ml-0.5">
                          ↗
                        </span>
                      </a>
                    </p>
                  </div>
                </div>

                <div className="shrink-0 px-5 pb-5 sm:px-6 sm:pb-6 md:px-8 md:pb-8">
                  <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-neutral-200/90 bg-neutral-200/90 sm:grid-cols-2 md:grid-cols-4 md:items-stretch lg:grid-cols-2">
                    <MetricCell
                      label="Volume"
                      value={
                        volume !== undefined &&
                        Number.isSafeInteger(volume) &&
                        volume >= 0
                          ? stockVolume.format(volume)
                          : "—"
                      }
                    />
                    <MetricCell
                      label="Change"
                      value={movement}
                      truncateValue={false}
                      valueClassName={movementColor}
                    />
                    <MetricCell
                      label="52 Week Range"
                      value={
                        hasRange
                          ? `${taka(range.low)} – ${taka(range.high)}`
                          : "—"
                      }
                      truncateValue={false}
                    />
                    <div className="flex h-full min-h-[5.25rem] min-w-0 flex-col justify-start gap-2 bg-white px-4 py-4 sm:min-h-[5.75rem] sm:px-5 sm:py-5 md:min-h-[6rem] md:px-5 md:py-6 lg:px-5">
                      <span className="text-balance text-sm font-medium uppercase leading-snug tracking-wide text-neutral-500 sm:text-base">
                        Overview
                      </span>
                      <div className="flex min-w-0 flex-col gap-1">
                        <Link
                          to="/investors"
                          className="inline-flex min-h-[44px] min-w-0 items-center text-balance text-base font-semibold leading-snug text-accent-600 underline-offset-4 transition-colors hover:text-accent-700 hover:underline sm:text-lg lg:text-base xl:text-lg"
                          aria-label="View Investor Relations"
                        >
                          Investor Relations
                          <span aria-hidden className="ml-0.5 shrink-0">
                            →
                          </span>
                        </Link>
                        <span className="text-sm leading-snug text-neutral-400 sm:text-base">
                          Filings, news, and overview
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="metrics-bottom-rule" />
    </section>
  );
};

export default InvestorMetricsContent;
