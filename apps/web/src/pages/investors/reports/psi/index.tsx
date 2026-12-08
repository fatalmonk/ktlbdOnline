import SEO from "../../../../components/seo/SEO";
import SubpageHeader from "../../../../components/shared/SubpageHeader";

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
      <section className="min-h-screen bg-white text-black">
        <div className="container mx-auto px-4 py-16">
          <div className="mx-auto max-w-4xl">
            <section
              aria-labelledby="agm-notices"
              className="rounded-lg bg-neutral-50 p-6"
            >
              <h2 id="agm-notices" className="text-2xl font-bold">
                AGM Notices
              </h2>
              <p className="mt-2 text-neutral-800">
                Venue change for both meetings on 30 December 2026.
              </p>
              <a
                className="mt-3 inline-block text-primary underline underline-offset-4"
                href="/investor-documents/ktl-22nd-23rd-agm-notice.pdf"
              >
                22nd &amp; 23rd AGM: Notice of Venue Change (PDF, 1.8 MB)
              </a>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default PSIReportsPage;
