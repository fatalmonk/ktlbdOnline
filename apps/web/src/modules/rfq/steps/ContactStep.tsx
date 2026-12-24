import type { ContactInfo } from "../types/rfq.types";

interface ContactStepProps {
  contact: ContactInfo;
  updateContact: (contact: Partial<ContactInfo>) => void;
}

const ContactStep = ({ contact, updateContact }: ContactStepProps) => (
  <div>
    <h2 className="text-2xl font-bold text-neutral-900 mb-6">
      Contact Information
    </h2>
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="rfq-contact-name"
            className="block text-sm font-medium text-neutral-700 mb-2"
          >
            Full Name *
          </label>
          <input
            id="rfq-contact-name"
            type="text"
            value={contact.name}
            onChange={(event) => updateContact({ name: event.target.value })}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label
            htmlFor="rfq-position"
            className="block text-sm font-medium text-neutral-700 mb-2"
          >
            Position/Title *
          </label>
          <input
            id="rfq-position"
            type="text"
            value={contact.position}
            onChange={(event) =>
              updateContact({ position: event.target.value })
            }
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label
            htmlFor="rfq-email"
            className="block text-sm font-medium text-neutral-700 mb-2"
          >
            Email *
          </label>
          <input
            id="rfq-email"
            type="email"
            value={contact.email}
            onChange={(event) => updateContact({ email: event.target.value })}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label
            htmlFor="rfq-phone"
            className="block text-sm font-medium text-neutral-700 mb-2"
          >
            Phone *
          </label>
          <input
            id="rfq-phone"
            type="tel"
            value={contact.phone}
            onChange={(event) => updateContact({ phone: event.target.value })}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          Your contact details will be included in the email draft you review.
          The website does not send a confirmation or submit the enquiry.
        </p>
      </div>
    </div>
  </div>
);

export default ContactStep;
