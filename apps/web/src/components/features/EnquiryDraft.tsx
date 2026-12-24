import { COMPANY_EMAIL } from "@/lib/constants";

interface EnquiryDraftProps {
  subject: string;
  body: string;
  dark?: boolean;
}

export default function EnquiryDraft({
  subject,
  body,
  dark = false,
}: EnquiryDraftProps) {
  const href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return (
    <section
      aria-label="Email draft"
      className={`mb-6 space-y-4 rounded-lg border p-4 ${dark ? "border-white/25 bg-white/10 text-white" : "border-neutral-300 bg-neutral-50 text-neutral-900"}`}
    >
      <p role="status" aria-live="polite" className="font-semibold">
        Email draft ready. Nothing has been sent.
      </p>
      <p className="text-sm">
        Open your email app, review the draft and send it to {COMPANY_EMAIL}. If
        your email app does not open, copy the text below into a new email.
      </p>
      <a
        href={href}
        className="inline-flex min-h-[44px] items-center rounded-md bg-[#243a4f] px-4 py-2 font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        Open email draft
      </a>
      <label className="block text-sm font-semibold">
        Email draft text
        <textarea
          readOnly
          value={body}
          rows={6}
          className="mt-2 w-full rounded-md border border-neutral-300 bg-white p-3 text-base text-neutral-900"
        />
      </label>
    </section>
  );
}
