import { FileText } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../../../../components/seo/SEO";
import InvestorDocument, { InvestorPageHeader } from "../InvestorDocument";

const earlierReports = [
  { year: 2023, description: "Financial performance, sustainability initiatives, and strategic achievements." },
  { year: 2022, description: "International market growth and expansion of manufacturing capabilities." },
  { year: 2021, description: "Digital transformation and sustainable manufacturing practices." },
] as const;

const documentLink =
  "inline-flex min-h-11 w-fit items-center gap-x-2 text-sm font-semibold text-neutral-950 underline decoration-neutral-500 underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900";
const sidebarLink =
  "flex min-h-11 items-center border-b border-neutral-200 py-2 text-sm leading-snug text-neutral-700 hover:text-neutral-950 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";

const AnnualReportsPage = () => {
  return (
    <>
      <SEO
        title="Annual Reports"
        description="Access KTL's comprehensive annual reports including financial statements, strategic overview, and year-end performance summaries."
        keywords={["annual reports", "yearly reports", "KTL annual", "financial statements", "annual performance"]}
      />
      <div className="header-spacing bg-white text-neutral-950">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-7 sm:px-6 sm:pt-10 lg:px-8">
          <InvestorPageHeader
            title="Financial Reporting"
            intro="Annual reports, AGM proxy materials, and audited financial statements."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-10">
            <nav aria-label="Financial Reporting sections" className="min-w-0 border-t-4 border-neutral-800 lg:sticky lg:top-36">
              <ul className="grid grid-cols-1 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-1">
                <li><a href="#annual-reports" className={`${sidebarLink} font-bold text-neutral-950`}>Annual Reports &amp; Proxy Forms</a></li>
                <li><a href="#audited-financial-statements" className={sidebarLink}>Audited Financial Statements</a></li>
                <li><Link to="/investors/reports/psi" className={sidebarLink}>Price Sensitive Information</Link></li>
              </ul>
            </nav>
            <div className="min-w-0 border-t-4 border-neutral-950 pt-6">
              <section aria-labelledby="annual-reports">
                <h2 id="annual-reports" className="mb-7 scroll-mt-40 font-heading text-2xl font-bold tracking-tight sm:mb-9">
                  Annual Reports &amp; Proxy Forms
                </h2>
                <ul data-report-gallery className="grid max-w-[42rem] grid-cols-1 items-start gap-x-8 gap-y-9 md:grid-cols-2 lg:gap-x-12">
                  <li className="min-w-0 max-w-[21rem]">
                    <article aria-labelledby="annual-report-2024-25">
                      <img
                        src="/investor-media/annual-report-2024-25-cover.jpg"
                        alt="Official cover of Kattali Textile Limited’s 2024–25 Annual Report"
                        width={434}
                        height={560}
                        className="aspect-[434/560] w-full max-w-[16rem] border border-neutral-200 object-contain"
                      />
                      <h3 id="annual-report-2024-25" className="mt-2 scroll-mt-40 font-heading">
                        <a href="/investor-documents/ktl-annual-report-2024-25.pdf" className={documentLink}>
                          Annual Report 2024–25 (PDF)
                        </a>
                      </h3>
                      <a href="/investor-documents/ktl-22nd-agm-proxy-form-2024-25.pdf" className={documentLink}>
                        22nd AGM Proxy Form (PDF)
                      </a>
                    </article>
                  </li>
                  {earlierReports.map(({ year, description }) => (
                    <li key={year} className="min-w-0 max-w-[21rem]">
                      <article aria-labelledby={`annual-report-${year}`}>
                        <div className="flex aspect-[434/560] w-full max-w-[16rem] flex-col justify-between border border-neutral-200 bg-neutral-100 p-5 sm:p-6">
                          <FileText aria-hidden="true" size={24} strokeWidth={1.5} className="text-neutral-600" />
                          <div>
                            <p aria-hidden="true" className="font-heading text-4xl font-bold leading-none tracking-tight sm:text-5xl">{year}</p>
                            <p className="mt-2 text-sm text-neutral-700">Archive entry · PDF not available</p>
                          </div>
                        </div>
                        <h3 id={`annual-report-${year}`} className="mt-3 scroll-mt-40 font-heading text-base font-bold">Annual Report {year}</h3>
                        <p className="mt-1 max-w-[34ch] text-sm leading-relaxed text-neutral-700">{description}</p>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
              <section aria-labelledby="audited-financial-statements" className="mt-12 border-t border-neutral-300 pt-6">
                <h2 id="audited-financial-statements" className="mb-4 scroll-mt-40 font-heading text-2xl font-bold tracking-tight">Audited Financial Statements</h2>
                <div className="border border-neutral-200">
                  <p className="bg-primary-100 px-4 py-2.5 font-bold sm:px-5">FY ended 30 June 2026</p>
                  <InvestorDocument title="KTL Audit Report" href="/investor-documents/ktl-2026-audit-report.pdf" size="30.6 MB" />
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
