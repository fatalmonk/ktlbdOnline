import SEO from "../../../../components/seo/SEO";
import SubpageHeader from "../../../../components/shared/SubpageHeader";
import InvestorDocument from "../InvestorDocument";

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
      <SubpageHeader
        breadcrumbItems={[
          { label: "Home", to: "/" },
          { label: "Investors", to: "/investors" },
          { label: "Annual Reports" },
        ]}
        pageTitle="Annual Reports"
      />
      <section className="min-h-screen bg-slate-50 text-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="mb-6 max-w-2xl text-lg leading-relaxed text-slate-700">
            KTL’s annual reports, financial statements and year-end performance.
          </p>
          <section id="annual-report-2024-25" aria-label="Annual Report 2024–25" className="scroll-mt-28">
            <InvestorDocument
              variant="featured"
              headingLevel={2}
              title="Annual Report 2024–25"
              description="The full report for the financial year, including financial statements and a review of the business."
              href="/investor-documents/ktl-annual-report-2024-25.pdf"
              size="63.9 MB"
            />
          </section>
          <section aria-labelledby="audited-financial-statements" className="mt-10">
            <h2 id="audited-financial-statements" className="mb-4 text-2xl font-bold tracking-tight">Audited Financial Statements</h2>
            <InvestorDocument
              title="KTL Audit Report"
              description="Financial year ended 30 June 2026."
              href="/investor-documents/ktl-2026-audit-report.pdf"
              size="30.6 MB"
            />
          </section>
          <section aria-labelledby="report-archive" className="mt-10">
            <h2 id="report-archive" className="mb-4 text-2xl font-bold tracking-tight">Earlier reporting years</h2>
            <ul className="grid gap-3 sm:grid-cols-3">
              {[2023, 2022, 2021].map((year) => (
                <li key={year} className="rounded-xl border border-slate-200 bg-white p-4">
                  <p className="font-semibold">Annual Report {year}</p>
                  <p className="mt-1 text-sm text-slate-600">No PDF link on this page</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>
    </>
  );
};

export default AnnualReportsPage;
