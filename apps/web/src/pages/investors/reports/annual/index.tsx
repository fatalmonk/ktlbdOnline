import { FileText } from "lucide-react";
import SEO from "../../../../components/seo/SEO";
import InvestorDocument, {
  DocumentLink,
  InvestorPageHeader,
} from "../InvestorDocument";

const earlierReports = [
  {
    year: 2023,
    description: "Financial performance, sustainability initiatives, and strategic achievements.",
  },
  {
    year: 2022,
    description: "International market growth and expansion of manufacturing capabilities.",
  },
  {
    year: 2021,
    description: "Digital transformation and sustainable manufacturing practices.",
  },
] as const;

const yearLinks = [
  { label: "2024–25", href: "#annual-report-2024-25" },
  ...earlierReports.map(({ year }) => ({
    label: String(year),
    href: `#annual-report-${year}`,
  })),
];

const yearHeading = "scroll-mt-40 bg-primary-100 px-4 py-2.5 font-heading text-base font-bold text-neutral-950 sm:px-5";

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
            intro="Find Kattali Textile Limited’s annual reports by year, alongside audited financial statements."
          />
          <div className="grid items-start gap-8 md:grid-cols-[10rem_minmax(0,1fr)] lg:gap-12">
            <nav aria-label="Jump to report year" className="min-w-0 border-y border-neutral-200 py-3 md:sticky md:top-36 md:border-y-0 md:border-r md:py-0 md:pr-5">
              <p className="mb-2 text-sm font-bold text-neutral-900">Jump to year</p>
              <ul className="flex flex-wrap gap-x-2 gap-y-0 md:flex-col">
                {yearLinks.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className="inline-flex min-h-11 items-center px-2 text-sm font-semibold tabular-nums text-neutral-800 underline decoration-neutral-400 underline-offset-4 hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href="#audited-financial-statements" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-neutral-800 underline decoration-neutral-400 underline-offset-4 hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900">Financial statements</a>
            </nav>
            <div className="min-w-0">
              <section aria-labelledby="annual-report-2024-25" className="mb-6 border border-neutral-200">
                <h2 id="annual-report-2024-25" className={yearHeading}>2024–25</h2>
                <div className="grid grid-cols-[4.25rem_minmax(0,1fr)] items-start gap-4 p-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-center sm:gap-7 sm:p-5">
                  <img
                    src="/investor-media/annual-report-2024-25-cover.jpg"
                    alt="Cover of Kattali Textile Limited’s 2024–25 Annual Report"
                    width={434}
                    height={560}
                    className="h-auto w-full border border-neutral-300"
                  />
                  <div className="min-w-0">
                    <h3 className="font-heading text-xl font-bold leading-tight tracking-tight sm:text-3xl">Annual Report 2024–25</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700 sm:text-base">The full report and financial statements for the year.</p>
                    <p className="mb-3 mt-2 text-sm tabular-nums text-neutral-600">PDF <span aria-hidden="true">·</span> 63.9 MB</p>
                    <DocumentLink title="Annual Report 2024–25" href="/investor-documents/ktl-annual-report-2024-25.pdf" featured />
                  </div>
                </div>
              </section>
              {earlierReports.map(({ year, description }) => (
                <section key={year} aria-labelledby={`annual-report-${year}`} className="mb-4 border border-neutral-200">
                  <h2 id={`annual-report-${year}`} className={yearHeading}>{year}</h2>
                  <div className="flex items-start gap-3 px-4 py-4 sm:gap-4 sm:px-5">
                    <FileText aria-hidden="true" size={21} strokeWidth={1.75} className="mt-0.5 shrink-0 text-neutral-600" />
                    <div>
                      <h3 className="font-heading text-lg font-bold">Annual Report {year}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-700">{description}</p>
                      <p className="mt-2 text-sm font-medium text-neutral-700">PDF not available on this site</p>
                    </div>
                  </div>
                </section>
              ))}
              <section aria-labelledby="audited-financial-statements" className="mt-10">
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
