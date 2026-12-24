import React, { useState, Suspense } from "react";
import { createLazyIcon } from "@/lib/lucide-icons";

const Send = createLazyIcon("Send");

import TextField from "../../modules/forms/TextField";
import SelectField from "../../modules/forms/SelectField";
import TextAreaField from "../../modules/forms/TextAreaField";
import EnquiryDraft from "./EnquiryDraft";
import { FormData, FormErrors } from "../../modules/forms/form.types";
import { validateForm } from "../../modules/forms/form.validation";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<{
    subject: string;
    body: string;
  } | null>(null);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setPreparedDraft(null);
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    const subject =
      subjectOptions.find((option) => option.value === formData.subject)
        ?.label ?? "General Inquiry";
    setPreparedDraft({
      subject: `KTL enquiry: ${subject}`,
      body: [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Company: ${formData.company}`,
        `Phone: ${formData.phone}`,
        "",
        formData.message,
      ].join("\n"),
    });
  };

  const subjectOptions = [
    { value: "", label: "Select a subject" },
    { value: "general", label: "General Inquiry" },
    { value: "sales", label: "Sales & Orders" },
    { value: "partnership", label: "Partnership Opportunities" },
    { value: "careers", label: "Careers" },
    { value: "support", label: "Support" },
    { value: "other", label: "Other" },
  ];

  return (
    <div className="w-full max-w-[76rem]">
      <div className="rounded-xl border border-white/20 bg-neutral-900/80 p-6 shadow-2xl backdrop-blur-sm sm:p-10">
        <h2 className="mb-2 font-heading text-h4 font-bold text-white">
          Prepare an enquiry
        </h2>
        <p className="mb-8 text-caption text-neutral-300">
          Fields marked with <span className="text-red-300">*</span> are
          required. Your details stay in this tab until you choose to open an
          email draft.
        </p>

        {preparedDraft && <EnquiryDraft {...preparedDraft} dark />}

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Name and Email Row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <TextField
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              label="Name"
              required
              error={errors.name}
            />
            <TextField
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              label="Email"
              required
              error={errors.email}
            />
          </div>

          {/* Company and Phone Row */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <TextField
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your company"
              label="Company"
              error={errors.company}
            />
            <TextField
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+880 XXX XXX XXX"
              label="Phone"
              error={errors.phone}
            />
          </div>

          {/* Subject */}
          <SelectField
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            options={subjectOptions}
            label="Subject"
            required
            error={errors.subject}
          />

          {/* Message */}
          <TextAreaField
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us how we can help you..."
            label="Message"
            required
            error={errors.message}
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-primary-500 px-6 py-3.5 text-body font-semibold text-black shadow-lg transition-all duration-200 hover:bg-primary-400 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 active:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Suspense fallback={<div className="w-5 h-5" />}>
              <Send size={20} />
            </Suspense>
            Prepare email draft
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
