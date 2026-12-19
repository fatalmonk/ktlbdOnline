import { ArrowDownToLine, FileText } from "lucide-react";

type InvestorDocumentProps = {
  title: string;
  href: string;
  size: string;
  description: string;
  variant?: "featured" | "standard";
  headingLevel?: 2 | 3;
};

export default function InvestorDocument({
  title,
  href,
  size,
  description,
  variant = "standard",
  headingLevel = 3,
}: InvestorDocumentProps) {
  const featured = variant === "featured";
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <article
      className={
        featured
          ? "relative isolate overflow-hidden rounded-2xl bg-slate-950 p-6 text-white sm:p-10 lg:pr-72"
          : "flex h-full flex-col items-start rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      }
    >
      {featured ? (
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 240 220"
          className="pointer-events-none absolute bottom-0 right-6 -z-10 hidden h-full w-60 lg:block"
        >
          <path d="M42 220 195 0M76 220 229 0M110 220 240 33M144 220 240 82M178 220 240 131" stroke="#475569" strokeWidth="1" />
          <g transform="rotate(8 150 110)">
            <rect x="89" y="43" width="112" height="148" rx="8" fill="#1e293b" stroke="#64748b" />
            <rect x="74" y="30" width="112" height="148" rx="8" fill="#fdd338" />
            <path d="M92 58h53M92 70h37" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
            <path d="M92 105h72m-72 15h58m-58 15h72m-72 15h39" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      ) : null}
      <div className={featured ? "mb-3 text-xs font-bold uppercase tracking-widest text-amber-300" : "mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-slate-600"}>
        {featured ? "Featured document" : <span className="rounded-lg bg-amber-100 p-2 text-slate-900"><FileText aria-hidden="true" size={20} /></span>}
        <span className={featured ? "ml-3 border-l border-slate-500 pl-3 text-slate-200" : undefined}>PDF · {size}</span>
      </div>
      <Heading className={featured ? "text-2xl font-bold tracking-tight sm:text-4xl" : "text-xl font-bold tracking-tight text-slate-950"}>{title}</Heading>
      <p className={featured ? "mb-6 mt-3 max-w-xl text-slate-200" : "mb-5 mt-2 text-sm leading-relaxed text-slate-700"}>{description}</p>
      <a href={href} aria-label={`Open ${title} (PDF, ${size})`} className={`mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${featured ? "bg-amber-300 text-slate-950 hover:bg-amber-200 focus-visible:outline-white" : "bg-slate-100 text-slate-950 hover:bg-slate-200 focus-visible:outline-slate-800"}`}>
        <ArrowDownToLine aria-hidden="true" size={17} /> Open PDF
      </a>
    </article>
  );
}
