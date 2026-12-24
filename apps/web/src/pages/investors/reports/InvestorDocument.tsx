import { ArrowUpRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export function InvestorPageHeader({
  title,
  intro,
}: {
  title: string;
  intro: string;
}) {
  return (
    <header className="mb-8 sm:mb-10">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-sm text-neutral-600"
      >
        <Link
          to="/investors"
          className="underline decoration-neutral-400 underline-offset-4 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Investors
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-medium text-neutral-800">
          {title}
        </span>
      </nav>
      <div aria-hidden="true" className="mb-5 h-1 w-12 bg-primary-500" />
      <h1 className="max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.04] tracking-tight text-neutral-950 sm:text-6xl">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-700 sm:text-lg">
        {intro}
      </p>
    </header>
  );
}

export function DocumentLink({
  title,
  href,
  featured = false,
}: {
  title: string;
  href: string;
  featured?: boolean;
}) {
  return (
    <a
      href={href}
      aria-label={`Open PDF: ${title}`}
      className={`inline-flex min-h-11 w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-semibold text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 ${featured ? "bg-primary-500 hover:bg-primary-300" : "border border-neutral-300 bg-white hover:border-neutral-700"}`}
    >
      Open PDF <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.75} />
    </a>
  );
}

export default function InvestorDocument({
  title,
  href,
  size,
  description,
  featured = false,
}: {
  title: string;
  href: string;
  size: string;
  description?: string;
  featured?: boolean;
}) {
  return (
    <article
      className={`grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-3 py-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5 sm:py-6 ${featured ? "border-l-4 border-primary-500 bg-primary-50 px-3 sm:px-5" : "px-3 sm:px-5"}`}
    >
      <span
        aria-hidden="true"
        className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-800"
      >
        <FileText size={20} strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <h3 className="font-heading text-lg font-bold leading-snug text-neutral-950 sm:text-xl">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-neutral-700">
            {description}
          </p>
        )}
        <p className="mt-1 text-sm tabular-nums text-neutral-600">
          PDF <span aria-hidden="true">·</span> {size}
        </p>
      </div>
      <div className="col-start-2 sm:col-start-auto">
        <DocumentLink title={title} href={href} featured={featured} />
      </div>
    </article>
  );
}
