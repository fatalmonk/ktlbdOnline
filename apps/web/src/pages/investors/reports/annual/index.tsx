import SEO from "../../../../components/seo/SEO";
import InvestorDocument, { InvestorPageHeader, DocumentLink } from "../InvestorDocument";

const AnnualReportsPage = () => {
  return (
    <>
      <SEO
        title="Annual Reports"
        description="Access KTL's comprehensive annual reports including financial statements, strategic overview, and year-end performance summaries."
        keywords={[
          "annual reports",
          "yearly reports",
          "KTL annual",
          "financial statements",
          "annual performance",
        ]}
      />
      <div className="header-spacing bg-white text-neutral-950">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-7 sm:px-6 sm:pt-10 lg:px-8">
          <InvestorPageHeader
            title="Annual Reports"
            intro="Annual reports and audited financial statements from Kattali Textile Limited."
          />
          <section aria-labelledby="annual-report-2024-25" className="grid items-center gap-6 border-y border-neutral-200 bg-neutral-50 p-5 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(220px,30%)] md:gap-12">
            <div className="min-w-0">
              <h2 id="annual-report-2024-25" className="scroll-mt-40 text-balance font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Annual Report 2024–25</h2>
              <p className="mb-5 mt-3 text-neutral-700">The full report and financial statements for the year.</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <DocumentLink title="Annual Report 2024–25" href="/investor-documents/ktl-annual-report-2024-25.pdf" featured />
                <span className="text-sm tabular-nums text-neutral-600">PDF <span aria-hidden="true">·</span> 63.9 MB</span>
              </div>
            </div>
            <div className="grid place-items-center bg-neutral-200/70 p-4 sm:p-5">
              <img
                src="/investor-media/annual-report-2024-25-cover.jpg"
                alt="Cover of Kattali Textile Limited’s 2024–25 Annual Report"
                width={434}
                height={560}
                className="h-auto w-[min(44vw,10rem)] border border-neutral-300 shadow-md md:w-full md:max-w-52"
              />
            </div>
          </section>
          <section aria-labelledby="audited-financial-statements" className="mt-10">
            <h2 id="audited-financial-statements" className="mb-4 font-heading text-2xl font-bold tracking-tight">Audited Financial Statements</h2>
            <div className="border-y border-neutral-200">
              <InvestorDocument title="KTL Audit Report" description="Financial year ended 30 June 2026." href="/investor-documents/ktl-2026-audit-report.pdf" size="30.6 MB" />
            </div>
          </section>
          <section aria-labelledby="report-archive" className="mt-10">
            <h2 id="report-archive" className="mb-2 font-heading text-2xl font-bold tracking-tight">Earlier reporting years</h2>
            <p className="text-sm text-neutral-700">Reports for 2023, 2022 and 2021 are not linked on this page.</p>
          </section>
        </div>
      </div>
    </>
  );
};

export default AnnualReportsPage;
