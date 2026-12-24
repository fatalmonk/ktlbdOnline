import "./annual-reports.css";
import { Link } from "react-router-dom";
import SEO from "../../../../components/seo/SEO";
import { InvestorPageHeader } from "../InvestorDocument";

const earlierReports = [
  { year: "2023", status: "Full annual report not yet verified" },
  { year: "2022", status: "Full annual report not yet verified" },
  { year: "2020–21", status: "Original report currently unavailable" },
] as const;

const documentLink =
  "inline-flex min-h-11 w-fit items-center text-base font-medium text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900";
const sidebarLink =
  "flex min-h-12 items-center border-b border-neutral-200 py-3 text-sm leading-relaxed text-neutral-600 hover:text-neutral-950 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

const AnnualReportsPage = () => {
  return (
    <>
      <SEO
        title="Annual Reports"
        description="Kattali Textile Limited annual reports, AGM proxy forms, and audited financial statements."
        keywords={[
          "annual reports",
          "KTL annual",
          "financial statements",
          "AGM proxy",
        ]}
      />
      <div className="annual-reports-page header-spacing bg-white text-neutral-950">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8 sm:pt-12 lg:px-12">
          <InvestorPageHeader
            title="Financial Reporting"
            intro="Annual reports, AGM proxy forms, and audited financial statements."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
            <nav
              aria-label="Financial Reporting sections"
              className="hidden border-t-4 border-neutral-800 lg:sticky lg:top-36 lg:block"
            >
              <ul>
                <li>
                  <Link
                    to="/investors/reports/quarterly"
                    className={sidebarLink}
                  >
                    Quarterly Results
                  </Link>
                </li>
                <li>
                  <a
                    href="#annual-reports"
                    aria-current="page"
                    className={`${sidebarLink} font-bold !text-neutral-950`}
                  >
                    Annual Reports &amp; Proxy Forms
                  </a>
                </li>
                <li>
                  <a
                    href="#audited-financial-statements"
                    className={sidebarLink}
                  >
                    Audited Financial Statements
                  </a>
                </li>
                <li>
                  <Link to="/investors/reports/psi" className={sidebarLink}>
                    Price Sensitive Information
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="min-w-0 border-t-4 border-neutral-950 pt-7 sm:pt-8">
              <section aria-labelledby="annual-reports">
                <h2
                  id="annual-reports"
                  className="mb-8 scroll-mt-40 font-heading text-2xl font-bold leading-tight tracking-tight sm:mb-10 sm:text-3xl"
                >
                  Annual Reports &amp; Proxy Forms
                </h2>
                <ul
                  data-report-gallery
                  className="grid grid-cols-1 items-start gap-x-12 gap-y-10 md:grid-cols-2"
                >
                  <li className="min-w-0">
                    <article aria-labelledby="annual-report-2025-26">
                      <img
                        src="/investor-media/annual-report-2025-26-cover.jpg"
                        alt="Official cover of Kattali Textile Limited’s 2025–26 Annual Report"
                        width={434}
                        height={560}
                        className="aspect-[434/560] w-full max-w-[20rem] border border-neutral-200 object-contain"
                      />
                      <h3
                        id="annual-report-2025-26"
                        className="mt-3 scroll-mt-40"
                      >
                        <a
                          href="/investor-documents/ktl-annual-report-2025-26.pdf"
                          className={documentLink}
                        >
                          Annual Report 2025–26 (PDF)
                        </a>
                      </h3>
                    </article>
                  </li>
                  <li className="min-w-0">
                    <article aria-labelledby="annual-report-2024-25">
                      <img
                        src="/investor-media/annual-report-2024-25-cover.jpg"
                        alt="Official cover of Kattali Textile Limited’s 2024–25 Annual Report"
                        width={434}
                        height={560}
                        className="aspect-[434/560] w-full max-w-[20rem] border border-neutral-200 object-contain"
                      />
                      <h3
                        id="annual-report-2024-25"
                        className="mt-3 scroll-mt-40"
                      >
                        <a
                          href="/investor-documents/ktl-annual-report-2024-25.pdf"
                          className={documentLink}
                        >
                          Annual Report 2024–25 (PDF)
                        </a>
                      </h3>
                      <a
                        href="/investor-documents/ktl-22nd-agm-proxy-form-2024-25.pdf"
                        className={documentLink}
                      >
                        22nd AGM Proxy Form (PDF)
                      </a>
                    </article>
                  </li>
                </ul>
              </section>

              <section
                aria-labelledby="report-archive"
                className="mt-10 border-t border-neutral-300 pt-6 sm:mt-12"
              >
                <h2
                  id="report-archive"
                  className="font-heading text-xl font-bold tracking-tight"
                >
                  Earlier annual reports
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-600">
                  Full reports for the years below are not currently available
                  here. Links will be added when verified copies are available.
                </p>
                <ul
                  data-report-archive
                  className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200"
                >
                  {earlierReports.map(({ year, status }) => (
                    <li
                      key={year}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <h3 className="text-base font-medium">
                        Annual Report {year}
                      </h3>
                      <p className="text-sm text-neutral-600">{status}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section
                aria-labelledby="audited-financial-statements"
                className="mt-12 border-t-4 border-neutral-950 pt-7"
              >
                <h2
                  id="audited-financial-statements"
                  className="scroll-mt-40 font-heading text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
                >
                  Audited Financial Statements
                </h2>
                <div className="mt-5 flex flex-col gap-1 border-b border-neutral-200 pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-base font-medium">
                      FY ended 30 June 2026
                    </h3>
                    <p className="mt-1 text-sm text-neutral-600">
                      PDF · 30.6 MB
                    </p>
                  </div>
                  <a
                    href="/investor-documents/ktl-2026-audit-report.pdf"
                    className={documentLink}
                  >
                    KTL Audit Report (PDF)
                  </a>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnnualReportsPage;
