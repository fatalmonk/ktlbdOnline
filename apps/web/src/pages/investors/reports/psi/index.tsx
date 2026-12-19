import SEO from "../../../../components/seo/SEO";
import SubpageHeader from "../../../../components/shared/SubpageHeader";
import InvestorDocument from "../InvestorDocument";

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
      <SubpageHeader
        breadcrumbItems={[
          { label: "Home", to: "/" },
          { label: "Investors", to: "/investors" },
          { label: "PSI" },
        ]}
        pageTitle="Price Sensitive Information"
      />
      <section className="min-h-screen bg-slate-50 text-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <section aria-labelledby="agm-notices">
            <h2 id="agm-notices" className="mb-2 text-2xl font-bold tracking-tight">AGM Notices</h2>
            <p className="mb-6 text-lg text-slate-700">Meeting notices and shareholder forms.</p>
            <InvestorDocument
              variant="featured"
              title="22nd &amp; 23rd AGM: Notice of Venue Change"
              description="Venue change for both meetings on 30 December 2026."
              href="/investor-documents/ktl-22nd-23rd-agm-notice.pdf"
              size="1.8 MB"
            />
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <InvestorDocument
                title="22nd AGM: Notice for FY 2024–25"
                description="Read the official meeting notice for the financial year."
                href="/investor-documents/ktl-22nd-agm-notice-2024-25.pdf"
                size="3.4 MB"
              />
              <InvestorDocument
                title="22nd AGM: Proxy Form and Attendance Slip"
                description="Open the original proxy form and attendance slip."
                href="/investor-documents/ktl-22nd-agm-proxy-form-2024-25.pdf"
                size="875 kB"
              />
            </div>
          </section>
        </div>
      </section>
    </>
  );
};

export default PSIReportsPage;
