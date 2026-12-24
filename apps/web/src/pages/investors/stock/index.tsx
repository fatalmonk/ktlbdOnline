import { Link } from "react-router-dom";
import SEO from "../../../components/seo/SEO";
import SubpageHeader from "../../../components/shared/SubpageHeader";
import { useClosingQuote } from "@/ir/useClosingQuote";
import { ClosingQuoteStatus } from "@/ir/ClosingQuoteStatus";
import {
  DSE_KTL_SOURCE_URL,
  formatTaka,
  formatQuoteMovement,
  formatQuoteVolume,
} from "@/ir/closingQuote";

const StockPage = () => {
  const { quote, retry } = useClosingQuote();
  const range = quote?.weekRange52;
  const metrics = [
    [
      "Trading volume",
      quote?.volume === undefined ? undefined : formatQuoteVolume(quote.volume),
    ],
    ["Daily change", formatQuoteMovement(quote)],
    [
      "Prior close",
      quote?.priorClose === undefined
        ? undefined
        : formatTaka(quote.priorClose),
    ],
    [
      "52-week range",
      range
        ? `${formatTaka(range.low)} – ${formatTaka(range.high)}`
        : undefined,
    ],
    [
      "Market cap",
      quote?.marketCapMn === undefined
        ? undefined
        : `৳${formatQuoteVolume(quote.marketCapMn)} million`,
    ],
  ];
  return (
    <>
      <SEO
        title="Stock Information"
        description="KTL's dated closing share-price snapshot and investor resources."
        keywords={[
          "stock information",
          "KTL shares",
          "closing price",
          "investor information",
        ]}
      />
      <SubpageHeader
        breadcrumbItems={[
          { label: "Home", to: "/" },
          { label: "Investors", to: "/investors" },
          { label: "Stock Data" },
        ]}
        pageTitle="Stock Data"
      />
      <section className="bg-neutral-50 py-12 text-neutral-900 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <section
            aria-label="Stock closing snapshot"
            className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm"
          >
            <div className="flex flex-col gap-6 bg-slate-900 px-6 py-8 text-white sm:flex-row sm:items-start sm:justify-between sm:px-10">
              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
                  KTL · DSE{quote?.category ? ` · ${quote.category}` : ""}
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight">
                  Kattali Textile Limited
                </h2>
                <p className="mt-2 text-base text-slate-300">
                  Bangladeshi taka (BDT)
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="text-sm font-medium text-slate-300">
                  Recorded closing price
                </p>
                <p className="mt-2 text-5xl font-bold tabular-nums">
                  {quote ? formatTaka(quote.value) : "—"}
                </p>
                <p className="mt-2 text-base text-slate-200">
                  <ClosingQuoteStatus quote={quote} retry={retry} />
                </p>
              </div>
            </div>
            <dl className="grid grid-cols-1 gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
              {metrics.map(([label, amount]) => (
                <div key={label} className="min-w-0 bg-white px-6 py-5">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-neutral-600">
                    {label}
                  </dt>
                  <dd className="mt-2 break-words text-xl font-semibold tabular-nums text-neutral-900">
                    {amount ??
                      (quote === undefined
                        ? "Loading…"
                        : "Unavailable in snapshot")}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="space-y-3 border-t border-neutral-200 px-6 py-6 text-base text-neutral-700 sm:px-10">
              <p>
                Dated exchange snapshot, not a live quote. The recorded close
                may be out of date.
              </p>
              <a
                href={DSE_KTL_SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center font-semibold text-accent-600 underline underline-offset-2"
              >
                DSE listing (opens in new tab)
              </a>
            </div>
          </section>
          <section className="mt-10 rounded-xl border border-neutral-200 bg-white p-6">
            <h2 className="text-2xl font-semibold">Investor Resources</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                ["Investor overview", "/investors"],
                ["Annual reports", "/investors/reports/annual"],
                ["Quarterly reports", "/investors/reports/quarterly"],
                ["Price sensitive information", "/investors/reports/psi"],
                ["Investor contacts", "/investors/contacts"],
                ["Corporate governance", "/company/governance"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="inline-flex min-h-[44px] items-center text-base font-semibold text-accent-600 underline underline-offset-2"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </>
  );
};
export default StockPage;
