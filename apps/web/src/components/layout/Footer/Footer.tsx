import { Link } from "react-router-dom";
import { Suspense } from "react";
import { createLazyIcon } from "@/lib/lucide-icons";
import {
  COMPANY_EMAIL,
  GOOGLE_BUSINESS,
  SOCIAL_MEDIA,
  STOCK_EXCHANGES,
  ASSOCIATIONS,
} from "../../../lib/constants";
import { NAVIGATION_ITEMS } from "../../../modules/navigation/data/navigation";

const Linkedin = createLazyIcon("Linkedin");
const Facebook = createLazyIcon("Facebook");
const Instagram = createLazyIcon("Instagram");
const Mail = createLazyIcon("Mail");
const MapPin = createLazyIcon("MapPin");
const ExternalLink = createLazyIcon("ExternalLink");

const socialLinkClass =
  "inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400";

const Footer = () => {
  const primaryNav: { name: string; href: string }[] = [];
  for (const item of NAVIGATION_ITEMS) {
    primaryNav.push({ name: item.name, href: item.href });
    if (item.name === "Corporate Responsibility") {
      primaryNav.push({ name: "Certifications", href: "/certifications" });
    }
  }

  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto max-w-[1430px] px-6 pt-16 pb-20 sm:px-10 md:pt-20 md:pb-16 lg:pt-24">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-x-14 xl:gap-x-20">
          {/* Column 1: Brand identity & social */}
          <div className="flex min-w-0 flex-col justify-between gap-10">
            <div className="space-y-4">
              <Link
                to="/"
                className="inline-block font-heading text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-[#6d8eb8] lowercase transition-opacity hover:opacity-90 sm:text-[4rem] xl:text-[4.6rem]"
              >
                kattali textile limited
              </Link>
              <p className="max-w-[38rem] text-caption leading-relaxed text-neutral-400">
                Export-oriented apparel manufacturer serving global brands from
                Chattogram, Bangladesh since 2002.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SOCIAL_MEDIA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="LinkedIn"
              >
                <Suspense fallback={<span className="h-7 w-7" />}>
                  <Linkedin className="h-7 w-7" strokeWidth={1.75} />
                </Suspense>
              </a>
              <a
                href={SOCIAL_MEDIA.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="Facebook"
              >
                <Suspense fallback={<span className="h-7 w-7" />}>
                  <Facebook className="h-7 w-7" strokeWidth={1.75} />
                </Suspense>
              </a>
              <a
                href={SOCIAL_MEDIA.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={socialLinkClass}
                aria-label="Instagram"
              >
                <Suspense fallback={<span className="h-7 w-7" />}>
                  <Instagram className="h-7 w-7" strokeWidth={1.75} />
                </Suspense>
              </a>
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className={socialLinkClass}
                aria-label="Email us"
              >
                <Suspense fallback={<span className="h-7 w-7" />}>
                  <Mail className="h-7 w-7" strokeWidth={1.75} />
                </Suspense>
              </a>
            </div>
          </div>

          {/* Column 2: Locations (Google Business) */}
          <div className="flex min-w-0 flex-col gap-6 border-t border-white/10 pt-10 md:border-t-0 md:pt-0">
            <p className="text-overline font-semibold uppercase tracking-[0.14em] text-neutral-400">
              Google Business
            </p>
            <div className="flex flex-col gap-6">
              <a
                href={GOOGLE_BUSINESS.headOffice.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1.5 rounded-lg p-3 -mx-3 transition-colors hover:bg-white/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Suspense
                    fallback={
                      <span
                        className="inline-block h-6 w-6 shrink-0"
                        aria-hidden
                      />
                    }
                  >
                    <MapPin
                      className="h-6 w-6 shrink-0 text-primary-400"
                      strokeWidth={2}
                    />
                  </Suspense>
                  <span className="min-w-0 flex-1 text-body font-medium leading-tight text-white">
                    Head Office
                  </span>
                  <Suspense
                    fallback={
                      <span
                        className="inline-block h-5 w-5 shrink-0"
                        aria-hidden
                      />
                    }
                  >
                    <ExternalLink className="h-5 w-5 shrink-0 text-neutral-500 transition-colors group-hover:text-white" />
                  </Suspense>
                </span>
                <span className="block min-w-0 pl-9 text-caption leading-relaxed text-neutral-400 group-hover:text-neutral-300">
                  {GOOGLE_BUSINESS.headOffice.address}
                </span>
              </a>

              <a
                href={GOOGLE_BUSINESS.production.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1.5 rounded-lg p-3 -mx-3 transition-colors hover:bg-white/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Suspense
                    fallback={
                      <span
                        className="inline-block h-6 w-6 shrink-0"
                        aria-hidden
                      />
                    }
                  >
                    <MapPin
                      className="h-6 w-6 shrink-0 text-primary-400"
                      strokeWidth={2}
                    />
                  </Suspense>
                  <span className="min-w-0 flex-1 text-body font-medium leading-tight text-white">
                    Production Facility
                  </span>
                  <Suspense
                    fallback={
                      <span
                        className="inline-block h-5 w-5 shrink-0"
                        aria-hidden
                      />
                    }
                  >
                    <ExternalLink className="h-5 w-5 shrink-0 text-neutral-500 transition-colors group-hover:text-white" />
                  </Suspense>
                </span>
                <span className="block min-w-0 pl-9 text-caption leading-relaxed text-neutral-400 group-hover:text-neutral-300">
                  {GOOGLE_BUSINESS.production.address}
                </span>
              </a>
            </div>
          </div>

          {/* Column 3: Primary navigation & exchange listings */}
          <div className="flex min-w-0 flex-col justify-between gap-10 border-t border-white/10 pt-10 md:col-span-2 lg:col-span-1 lg:border-t-0 lg:pt-0">
            <nav aria-label="Footer" className="space-y-5">
              <p className="text-overline font-semibold uppercase tracking-[0.14em] text-neutral-400">
                Explore
              </p>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-body font-normal md:grid-cols-3 lg:grid-cols-1 lg:gap-y-2.5">
                {primaryNav.map((item) => (
                  <li key={item.name} className="min-w-0">
                    <Link
                      to={item.href}
                      className="inline-block text-neutral-200 transition-colors hover:text-primary-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3">
              <p className="text-overline font-semibold uppercase tracking-[0.14em] text-neutral-500">
                Listings &amp; Affiliations
              </p>
              <div className="flex flex-wrap items-center gap-2.5 text-caption font-medium text-neutral-300">
                <a
                  href={STOCK_EXCHANGES.dse.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/15 px-3 py-1 transition-colors hover:border-white/40 hover:text-white"
                >
                  {STOCK_EXCHANGES.dse.shortName}
                </a>
                <a
                  href={STOCK_EXCHANGES.cse.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/15 px-3 py-1 transition-colors hover:border-white/40 hover:text-white"
                >
                  {STOCK_EXCHANGES.cse.shortName}
                </a>
                <a
                  href={ASSOCIATIONS.bgmea.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/15 px-3 py-1 transition-colors hover:border-white/40 hover:text-white"
                >
                  {ASSOCIATIONS.bgmea.shortName}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom utility & copyright bar (extra right padding clears floating chat FAB) */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 pr-16 md:flex-row md:items-center md:justify-between lg:pr-20">
          <p className="text-caption text-neutral-400">
            © {new Date().getFullYear()} Kattali Textile Ltd. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 text-caption text-neutral-400">
            <Link to="/contact" className="transition-colors hover:text-white">
              Contact Us
            </Link>
            <Link
              to="/company/governance"
              className="transition-colors hover:text-white"
            >
              Governance
            </Link>
            <Link
              to="/sustainability"
              className="transition-colors hover:text-white"
            >
              Sustainability
            </Link>
            <Link
              to="/newsroom/stories"
              className="transition-colors hover:text-white"
            >
              Company Stories
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
