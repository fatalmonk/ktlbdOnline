import { Link } from "react-router-dom";
import SEO from "../../../../components/seo/SEO";
import InvestorDocument, { InvestorPageHeader } from "../InvestorDocument";

const QuarterlyReportsPage = () => {
  return (
    <>
      <SEO
        title="Quarterly Reports"
        description="Access Kattali Textile Limited's verified quarterly unaudited financial statements and investor disclosures."
        keywords={[
          "quarterly reports",
          "financial reports",
          "KTL quarterly",
          "unaudited financial statements",
          "investor reports",
        ]}
      />
      <div className="header-spacing bg-white text-neutral-950">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-7 sm:px-6 sm:pt-10 lg:px-8">
          <InvestorPageHeader
            title="Quarterly Reports"
            intro="Verified unaudited quarterly financial statements from Kattali Textile Limited."
          />

          <section aria-labelledby="latest-quarterly-statements">
            <h2
              id="latest-quarterly-statements"
              className="mb-4 font-heading text-2xl font-bold tracking-tight"
            >
              FY 2026–27
            </h2>
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
              <li>
                <InvestorDocument
                  featured
                  title="Unaudited Financial Statements · Q1 FY2026–27"
                  description="Quarter ended 30 September 2026. Published on pages 2–5 of the 8 December 2026 AGM Venue Change & Q1 FY2026–27 disclosure bundle (page 1 is the AGM venue-change notice)."
                  href="/investor-documents/ktl-22nd-23rd-agm-notice.pdf#page=2"
                  size="1.7 MB · pages 2–5"
                />
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="earlier-quarterly-filings"
            className="mt-10 border-t border-neutral-200 pt-8"
          >
            <h2
              id="earlier-quarterly-filings"
              className="font-heading text-xl font-bold tracking-tight text-neutral-950"
            >
              Earlier Quarterly Filings &amp; Related Reports
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-700">
              For audited annual statements, see{" "}
              <Link
                to="/investors/reports/annual"
                className="font-medium text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950"
              >
                Annual Reports
              </Link>
              . For shareholder notices and proxy materials, see{" "}
              <Link
                to="/investors/reports/psi"
                className="font-medium text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950"
              >
                Price Sensitive Information
              </Link>
              . Earlier quarterly statements not listed here may be requested
              via{" "}
              <Link
                to="/investors/contacts"
                className="font-medium text-neutral-950 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-950"
              >
                Investor Contacts
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default QuarterlyReportsPage;
