import SubpageHeader from "../../../components/shared/SubpageHeader";
import EnquiryDraft from "../../../components/features/EnquiryDraft";
import type { RFQFormData } from "../types/rfq.types";

interface RFQDraftProps {
  formData: RFQFormData;
  onEdit: () => void;
}

const RFQDraft = ({ formData, onEdit }: RFQDraftProps) => {
  const { products, requirements, company, contact } = formData;
  const productLines = products.map(
    (product) =>
      `${product.productName} (${product.category}): ${product.quantity} pcs\nSpecifications: ${Object.entries(
        product.specifications,
      )
        .filter(([, value]) => value !== undefined && value !== "")
        .map(
          ([key, value]) =>
            `${key}: ${Array.isArray(value) ? value.join(", ") : value}`,
        )
        .join("; ")}`,
  );
  const body = [
    "Quote enquiry",
    ...productLines,
    `Timeline: ${requirements.timeline}`,
    `Shipping destination: ${requirements.shippingDestination}`,
    `Target price: ${requirements.targetPrice ?? "To discuss"}`,
    `Certifications requested: ${requirements.certifications.join(", ") || "To discuss"}`,
    `Additional requirements: ${requirements.additionalRequirements ?? ""}`,
    `Company: ${company.name} | ${company.country} | ${company.industry}`,
    `Website: ${company.website ?? ""}`,
    `Annual volume: ${company.annualVolume ?? ""}`,
    `Contact: ${contact.name} | ${contact.position} | ${contact.email} | ${contact.phone}`,
    "Please confirm minimum order quantity, pricing and lead time.",
  ].join("\n\n");
  return (
    <>
      <SubpageHeader
        breadcrumbItems={[
          { label: "Home", to: "/" },
          { label: "Request a Quote" },
        ]}
        pageTitle="Request a Quote"
      />
      <div className="min-h-screen bg-neutral-50 px-4 py-12">
        <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-sm">
          <h2 className="mb-4 text-3xl font-bold text-neutral-900">
            Review your enquiry draft
          </h2>
          <EnquiryDraft subject="KTL manufacturing quote enquiry" body={body} />
          <p className="mb-4 text-sm text-neutral-700">
            Attach any specification files in your email app before sending. No
            files or personal details are sent by this website.
          </p>
          <button
            type="button"
            onClick={onEdit}
            className="min-h-[44px] rounded-md border border-neutral-300 px-4 py-2 font-semibold text-neutral-900 focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Edit request
          </button>
        </div>
      </div>
    </>
  );
};

export default RFQDraft;
