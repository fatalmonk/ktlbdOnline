import SEO from "../../../../components/seo/SEO";
import InvestorDocument, { InvestorPageHeader } from "../InvestorDocument";

const PSIReportsPage = () => {
  return (
    <>
      <SEO
        title="Price Sensitive Information (PSI)"
        description="Read price sensitive information and shareholder disclosures from Kattali Textile Limited."
        keywords={[
          "price sensitive information",
          "investor disclosures",
          "AGM notices",
          "KTL PSI",
        ]}
      />
      <div className="header-spacing bg-white text-neutral-950">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-7 sm:px-6 sm:pt-10 lg:px-8">
          <InvestorPageHeader
            title="Price Sensitive Information"
            intro="Meeting notices and shareholder forms from Kattali Textile Limited."
          />
          <section aria-labelledby="agm-notices">
            <h2
              id="agm-notices"
              className="mb-4 font-heading text-2xl font-bold tracking-tight"
            >
              AGM Notices
            </h2>
            <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
              <li>
                <InvestorDocument
                  featured
                  title="22nd &amp; 23rd AGM: Notice of Venue Change"
                  description="Venue change for both meetings on 30 December 2026."
                  href="/investor-documents/ktl-22nd-23rd-agm-notice.pdf"
                  size="1.8 MB"
                />
              </li>
              <li>
                <InvestorDocument
                  title="22nd AGM: Notice for FY 2024–25"
                  href="/investor-documents/ktl-22nd-agm-notice-2024-25.pdf"
                  size="3.4 MB"
                />
              </li>
              <li>
                <InvestorDocument
                  title="22nd AGM: Proxy Form and Attendance Slip"
                  href="/investor-documents/ktl-22nd-agm-proxy-form-2024-25.pdf"
                  size="875 kB"
                />
              </li>
            </ul>
          </section>
        </div>
      </div>
    </>
  );
};

export default PSIReportsPage;
