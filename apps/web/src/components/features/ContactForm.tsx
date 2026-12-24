import React, { useState, Suspense } from "react";
import { createLazyIcon } from "@/lib/lucide-icons";

const Send = createLazyIcon("Send");
const CheckCircle = createLazyIcon("CheckCircle");
const Loader = createLazyIcon("Loader");

import TextField from "../../modules/forms/TextField";
import SelectField from "../../modules/forms/SelectField";
import TextAreaField from "../../modules/forms/TextAreaField";
import FormError from "../../modules/forms/FormError";
import {
  FormData,
  FormErrors,
  FormStatus,
} from "../../modules/forms/form.types";
import { validateForm } from "../../modules/forms/form.validation";

// Declare gtag for Google Analytics
declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>,
    ) => void;
  }
}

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
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = validateForm(formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      // Simulate API call - Replace with actual endpoint
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus("success");

      // Google Analytics 4 event
      if (window.gtag) {
        window.gtag("event", "form_submission", {
          event_category: "Contact",
          event_label: "Contact Form",
          value: 1,
        });
      }

      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        subject: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        "Failed to send message. Please try again or contact us directly.",
      );
      console.error("Form submission error:", error);
    }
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
          Send us a message
        </h2>
        <p className="mb-8 text-caption text-neutral-300">
          Fields marked with <span className="text-red-300">*</span> are
          required.
        </p>

        {status === "success" && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-start gap-3 rounded-lg border border-green-400/60 bg-green-500/20 p-4"
          >
            <Suspense
              fallback={<div className="mt-0.5 h-5 w-5 flex-shrink-0" />}
            >
              <CheckCircle
                className="mt-0.5 flex-shrink-0 text-green-300"
                size={20}
              />
            </Suspense>
            <div>
              <p className="text-body font-semibold text-green-100">
                Message sent successfully!
              </p>
              <p className="mt-1 text-caption text-green-100/90">
                We&apos;ll get back to you as soon as possible.
              </p>
            </div>
          </div>
        )}

        {status === "error" && <FormError message={errorMessage} />}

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
            disabled={status === "loading"}
            className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-primary-500 px-6 py-3.5 text-body font-semibold text-black shadow-lg transition-all duration-200 hover:bg-primary-400 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 active:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "loading" ? (
              <>
                <Suspense fallback={<div className="w-5 h-5" />}>
                  <Loader className="animate-spin" size={20} />
                </Suspense>
                Sending...
              </>
            ) : (
              <>
                <Suspense fallback={<div className="w-5 h-5" />}>
                  <Send size={20} />
                </Suspense>
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
