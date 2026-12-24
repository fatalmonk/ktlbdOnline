# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Kattali Textile Limited (KTL) operates a **balanced corporate and buyer-facing website**, as confirmed by the owner on 24 December 2026. Neither audience is subordinate to the other.

- International apparel buyers, sourcing and merchandising teams: establish manufacturing fit, inspect the catalogue and capabilities, verify compliance and contact KTL with genuine requirements.
- Shareholders, analysts, prospective investors and regulators: locate official reports, price-sensitive information (PSI), governance, board contacts and dated market information.
- Vendors, job applicants, journalists and other stakeholders: find relevant corporate information and the appropriate contact or application path.

## Product Purpose

The website at [ktlbd.com](https://www.ktlbd.com/) is KTL's public corporate presence and sourcing gateway, not a retail store, transactional order platform or live securities terminal. It should make KTL's business and capabilities understandable, make primary evidence discoverable and make genuine enquiries easy to route. Success means users reach the correct information or a verified next step without false success, stale facts or dead ends.

## Positioning

KTL is a publicly listed garment manufacturer and exporter in Chattogram, Bangladesh. The site combines an apparel catalogue and facility/capability information with institutional communications. Its distinct evidence is KTL's own manufacturing imagery, real company documents and current verified certifications, not generic claims of superiority.

Preserve the Kattali Textile Limited / KTL identity. Use verifiable manufacturing and product information, not invented client logos, endorsements, metrics, fabric specifications, capacity, prices, or buyer commitments.

## Operating Context

- Corporate: Company / Our Story / Leadership / Governance, Corporate Responsibility and Sustainability, Newsroom, press and PSI.
- Sourcing: Catalogue (Denims, Knitwear, Swimwear, Kids'), Inside KTL facility sections, Buyers, Vendors, Contact and Request a Quote.
- Investors: overview, stock data, annual and quarterly reports, PSI, IR contacts. DSE and CSE links are distinct from third-party StockNow.
- Careers: access the existing Work With Us paths and application information.
- Source navigation: `apps/web/src/modules/navigation/data/navigation.ts`; routes: `apps/web/src/App.tsx`. Preserve stable public URLs, accessible navigation and documents while changing layout.
- Corporate and sales contacts are kept in `apps/web/src/lib/constants.ts`; board contacts in the governance component. Verify routing before claiming delivery.

## Capabilities and Constraints

- Current stack is React, TypeScript, Vite, Tailwind CSS and React Router in the npm workspace `apps/web/`; production on Vercel. This is client-rendered, not Next.js SSR. Do not introduce another application stack or a second form merely for a redesign.
- **Enquiry delivery boundary:** the /rfq wizard and /contact form prepare a customer-reviewed email draft to the published sales address. The user must send it from their own email app; no website submission, automatic confirmation or conversion event is claimed. Unsent form data stays in memory and is not persisted or logged. Real delivery remains a separate commissioning task: require approved routing, validated input, durable receipt, idempotency, privacy, error/retry states and synthetic acceptance. Do not submit real tests or publish new promises without authorization.
- Dated exchange snapshots are informational, not live quotes. Use the shared validated source and disclose date/unavailability; do not automate DSE retrieval or republication until an official permitted/licensed source and permission are confirmed. Preserve disclosure documents and document dates.
- Make real product and capacity claims only after evidence/owner approval. Current source displays 1.5M annual units, 1.8M monthly fabric with unspecified unit, 500 pcs MOQ and operation/history counters; these are existing copy, not independently qualified facts. Verify the period, units, applicable category and provenance before amplifying them. Neither a 24h nor 48h response SLA is approved; the enquiry draft does not promise one. Confirm current compliance/brand relationships and rights; retain legal addresses as sourced.
- Do not replace official reports or proxies with fabricated covers; keep dated archives and original documents available. Display reporting periods, document types and source clearly.
- Engineering baseline: `d24a59d6c6e1f788444bbd98d16b708120e46044` on main and live production on 24 December 2026. This is a point-in-time record; reverify after any change. Existing dirty work and an isolated candidate are not approved release content. The visual baseline is documented separately in [DESIGN.md](DESIGN.md).

## Brand Commitments

- Use the existing corporate name, lowercase public-facing wordmark where implemented, existing marks and owned photography. No rebrand or new logo is authorized by this document.
- Corporate/editorial communication: factual, precise, calm and professional. Avoid overpromising, promotional filler or mixing investor disclosure with buyer marketing claims.
- Maintain coequal access to sourcing and institutional information. Do not hide investor, governance, PSI, annual reports or careers in pursuit of lead conversion.

## Evidence on Hand

- Product/category and capability pages, certification marks and existing corporate/factory assets under `apps/web/public/` and `apps/web/src/assets/`.
- Actual investor documents and covers under `apps/web/public/investor-documents/` and `apps/web/public/investor-media/`; dated IR datasets under `apps/web/public/data/ir/`.
- Existing website navigation, contact constants, homepage sections, RFQ wizard and report gallery in source.
- Prior design-system refactoring notes: [docs/DESIGN_SYSTEM_REFACTORING_SUMMARY.md](docs/DESIGN_SYSTEM_REFACTORING_SUMMARY.md); delivery plan: [docs/product/STORY_1.7_IMPLEMENT_CONTACT_FORM_BACKEND.md](docs/product/STORY_1.7_IMPLEMENT_CONTACT_FORM_BACKEND.md). These are historical context, not proof of current features being operational.
- Earlier independent audit found simulated form delivery, ticker/partner motion issues and unqualified commercial claims; the manual-draft boundary and explicit motion controls address the local UI risks, not actual sales inbox delivery. Evidence lives in the project record; do not promote unverified assertions.

## Product Principles

1. Balance institutional trust and qualified sourcing, with explicit access to both.
2. Evidence before claims: trace capability, compliance, report and stock facts to the appropriate source and date.
3. Action must mean an actual outcome. A successful enquiry requires a confirmed, durable receipt; failures and unavailable data must be honest.
4. Preserve access, URLs, authentic assets and legal disclosures; improve the journey without removing stakeholder obligations.
5. Keep iteration incremental: use existing routes/components and release only after exact-head tests, source integrity and visual/accessibility checks.

## Accessibility & Inclusion

Target WCAG 2.2 AA, keyboard and screen-reader navigation, legible contrast, responsive reflow and clear errors. A 44×44 CSS-pixel target is the desired interaction guardrail (AA minimum is generally 24×24 with exceptions). Support reduced motion and explicit pause for automatic carousels/marquees. Validate 320–1440px and representative zoom/device conditions; preserve access to every primary navigation destination and document.
