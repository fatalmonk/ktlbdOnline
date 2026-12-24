/**
 * Primary navigation for desktop mega menu and search.
 * Paths align with App.tsx routes.
 */

export type NavLinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavColumnGroup = {
  title?: string;
  links: NavLinkItem[];
};

export type NavDropdownItem = {
  name: string;
  type: "dropdown";
  href: string;
  columns: NavColumnGroup[];
};

export type NavLinkTop = {
  name: string;
  type: "link";
  href: string;
};

export type NavItem = NavDropdownItem | NavLinkTop;

/** Primary URL for the About/Company nav section — reuse for CTAs that should match header nav. */
export const COMPANY_NAV_HREF = "/company/our-story";

/** Primary CTA route for quote requests across header, mobile drawer, and hero. */
export const RFQ_CTA_HREF = "/rfq";

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    name: "Catalogue",
    type: "dropdown",
    href: "/products",
    columns: [
      {
        title: "Product Lines",
        links: [
          { label: "View All Products", href: "/products" },
          { label: "Denims", href: "/products/denims" },
          { label: "Knitwear", href: "/products/knitwear" },
          { label: "Swimwear", href: "/products/swimwear" },
          { label: "Kids'", href: "/products/kids" },
        ],
      },
    ],
  },
  {
    name: "Compliance",
    type: "dropdown",
    href: "/certifications",
    columns: [
      {
        title: "Certifications & ESG",
        links: [
          { label: "Certifications", href: "/certifications" },
          { label: "Sustainability", href: "/sustainability" },
          { label: "Governance", href: "/company/governance" },
        ],
      },
    ],
  },
  {
    name: "Capabilities",
    type: "dropdown",
    href: "/facilities/rmg",
    columns: [
      {
        title: "Inside KTL",
        links: [
          { label: "RMG", href: "/facilities/rmg" },
          { label: "Washing", href: "/facilities/washing" },
          { label: "Technology", href: "/facilities/tech" },
          { label: "Agro", href: "/facilities/agro" },
          { label: "Shipping", href: "/facilities/shipping" },
        ],
      },
      {
        title: "Work With Us",
        links: [
          { label: "Buyers", href: "/work-with-us/buyers" },
          { label: "Vendors", href: "/work-with-us/vendors" },
        ],
      },
    ],
  },
  {
    name: "Investors",
    type: "dropdown",
    href: "/investors",
    columns: [
      {
        title: "Overview",
        links: [
          { label: "Investor Overview", href: "/investors" },
          { label: "Stock Data", href: "/investors/stock" },
          { label: "Quarterly Reports", href: "/investors/reports/quarterly" },
          { label: "Annual Reports", href: "/investors/reports/annual" },
          { label: "PSI", href: "/investors/reports/psi" },
          { label: "IR Contacts", href: "/investors/contacts" },
        ],
      },
    ],
  },
  {
    name: "About",
    type: "dropdown",
    href: COMPANY_NAV_HREF,
    columns: [
      {
        title: "Company",
        links: [
          { label: "Our Story", href: "/company/our-story" },
          { label: "Leadership", href: "/company/leadership" },
          { label: "Careers", href: "/work-with-us/careers" },
          { label: "Contact", href: "/contact" },
        ],
      },
      {
        title: "Newsroom",
        links: [
          { label: "Press", href: "/newsroom/press" },
          { label: "Company Stories", href: "/newsroom/stories" },
          { label: "PSI", href: "/newsroom/psi" },
          { label: "Media Kit", href: "/newsroom/media-kit" },
        ],
      },
    ],
  },
];

/** Flattened labels for header search suggestions. */
export function flattenNavLinks(items: NavItem[]): NavLinkItem[] {
  const out: NavLinkItem[] = [];
  for (const item of items) {
    if (item.type === "link") {
      out.push({ label: item.name, href: item.href });
    } else {
      out.push({ label: item.name, href: item.href });
      for (const col of item.columns) {
        for (const link of col.links) {
          out.push(link);
        }
      }
    }
  }
  return out;
}

export type SiteSearchEntry = {
  label: string;
  href: string;
  section: string;
  keywords: string[];
};

const EXTRA_SEARCH_KEYWORDS: Record<string, string[]> = {
  "/products": [
    "catalogue",
    "apparel",
    "garments",
    "manufacturing",
    "denim",
    "knitwear",
    "swimwear",
  ],
  "/products/denims": ["denim", "jeans", "indigo", "woven", "bottoms"],
  "/products/knitwear": ["knit", "t-shirt", "polo", "fleece", "jersey"],
  "/products/swimwear": ["swim", "beachwear", "boardshorts", "activewear"],
  "/products/kids": ["children", "childrenswear", "youth", "kids"],
  "/investors": [
    "investor",
    "investors",
    "ir",
    "shareholder",
    "financial",
    "dse",
    "stock",
    "results",
  ],
  "/investors/stock": [
    "share price",
    "ticker",
    "dse",
    "ktl",
    "stock",
    "investor",
  ],
  "/investors/reports/quarterly": [
    "q1",
    "quarterly",
    "unaudited",
    "financial statements",
    "investor",
  ],
  "/investors/reports/annual": [
    "annual report",
    "audited",
    "financial statements",
    "investor",
  ],
  "/investors/reports/psi": [
    "psi",
    "agm",
    "notice",
    "proxy",
    "price sensitive",
    "disclosure",
    "investor",
  ],
  "/investors/contacts": [
    "ir contact",
    "company secretary",
    "shareholder",
    "investor",
  ],
  "/company/our-story": [
    "about",
    "history",
    "company",
    "kattali",
    "chattogram",
  ],
  "/company/leadership": [
    "board",
    "directors",
    "management",
    "leadership",
    "company",
  ],
  "/company/governance": [
    "corporate governance",
    "compliance",
    "committee",
    "company",
  ],
  "/facilities/rmg": ["factory", "garment", "sewing", "production", "rmg"],
  "/facilities/washing": ["laundry", "denim wash", "wet process", "etp"],
  "/sustainability": [
    "esg",
    "environment",
    "compliance",
    "green",
    "responsibility",
  ],
  "/contact": ["email", "phone", "address", "inquiry", "rfq", "quote"],
};

/** Deduplicated site-wide search entries derived from primary navigation. */
export function buildSiteSearchEntries(
  items: NavItem[] = NAVIGATION_ITEMS,
): SiteSearchEntry[] {
  const seen = new Set<string>();
  const entries: SiteSearchEntry[] = [];

  for (const item of items) {
    if (item.type === "link") {
      if (!seen.has(item.href)) {
        seen.add(item.href);
        entries.push({
          label: item.name,
          href: item.href,
          section: item.name,
          keywords: EXTRA_SEARCH_KEYWORDS[item.href] ?? [],
        });
      }
      continue;
    }

    for (const col of item.columns) {
      for (const link of col.links) {
        if (seen.has(link.href)) continue;
        seen.add(link.href);
        entries.push({
          label: link.label,
          href: link.href,
          section: item.name,
          keywords: EXTRA_SEARCH_KEYWORDS[link.href] ?? [],
        });
      }
    }
  }

  return entries;
}

/** Match site pages against a user search query (label, section, path, keywords). */
export function searchSiteEntries(
  query: string,
  entries: SiteSearchEntry[] = buildSiteSearchEntries(),
  limit = 8,
): SiteSearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return entries.slice(0, Math.min(limit, 6));
  const tokens = q.split(/\s+/).filter(Boolean);

  return entries
    .filter((entry) => {
      const haystack = [
        entry.label,
        entry.section,
        entry.href,
        ...entry.keywords,
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    })
    .slice(0, limit);
}
