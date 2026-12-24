import SEO from "../../components/seo/SEO";
import RFQWizard from "../../modules/rfq/RFQWizard";

const RequestQuote = () => {
  return (
    <>
      <SEO
        title="Request a Quote | KTL"
        description="Request a custom quote for textile manufacturing. Prepare and review your textile manufacturing enquiry to send to KTL by email."
        keywords={[
          "textile quote",
          "manufacturing quote",
          "custom apparel production",
          "bulk order",
        ]}
      />

      <RFQWizard />
    </>
  );
};

export default RequestQuote;
