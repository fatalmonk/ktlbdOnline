---
name: KTL Corporate Website
description: Incumbent corporate editorial design system for Kattali Textile Limited's corporate, investor and buyer website.
colors:
  brand-yellow: "#fdd338"
  brand-red: "#e11a2b"
  brand-blue: "#1c6fe3"
  ui-primary-teal: "#06607f"
  wordmark-slate: "#243a4f"
  nav-ink: "#000c26"
  body-ink: "#585555"
  paper: "oklch(1 0 0)"
  grey-surface: "#fafafa"
  border-grey: "#dddddd"
  dark-slate: "#283033"
  black: "#000000"
  footer-wordmark: "#6d8eb8"
  ticker-yellow: "#ffce00"
  status-success: "#16a34a"
  status-danger: "#e11a2b"
  ir-gold: "#f4c414"
  ir-ink: "#0b0b0b"
  ir-muted: "#3c3c3c"
  ir-rule: "#111111"
typography:
  display:
    fontFamily: "Poppins, Inter, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Poppins, Inter, system-ui, sans-serif"
    fontSize: "4.5rem"
    lineHeight: 1.15
  title:
    fontFamily: "Poppins, Inter, system-ui, sans-serif"
    fontSize: "3.5rem"
    lineHeight: 1.2
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.8rem"
    lineHeight: 1.7
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.6rem"
    lineHeight: 1.5
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.4rem"
    lineHeight: 1.5
    letterSpacing: "0.1em"
rounded:
  default: "0.625rem"
  full: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "6": "1.5rem"
  "8": "2rem"
  "12": "3rem"
  "16": "4rem"
  "24": "6rem"
components:
  header:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.nav-ink}"
    height: "125px"
  header-wordmark:
    textColor: "{colors.wordmark-slate}"
  nav-link:
    textColor: "{colors.nav-ink}"
  nav-link-hover:
    textColor: "{colors.ui-primary-teal}"
  ticker:
    backgroundColor: "{colors.ticker-yellow}"
    textColor: "{colors.black}"
    height: "38px"
  ticker-badge:
    backgroundColor: "{colors.brand-red}"
    textColor: "{colors.paper}"
  footer:
    backgroundColor: "{colors.black}"
    textColor: "{colors.paper}"
  footer-wordmark:
    textColor: "{colors.footer-wordmark}"
  button-primary:
    backgroundColor: "{colors.ui-primary-teal}"
    height: "44px"
  report-surface:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ir-ink}"
---

# Design System: KTL Corporate Website

## Overview

**Creative North Star: "Corporate editorial"** (description of the incumbent implementation, not approval of a new visual direction).

The site's identity is institutional and apparel-led: substantial photography, a clean white corporate masthead, strong typographic hierarchy, a fine multicolour corporate strip, selective yellow/red/blue accents and a restrained black footer. Investor and sourcing pages belong to one system, while document-heavy surfaces give priority to scanning, dates, and authentic report covers. The confirmed product direction is balanced corporate and buyer communications; see [PRODUCT.md](PRODUCT.md).

**Key Characteristics:**

- White editorial space, slate/ink typography and restrained branded accents.
- Large, genuine manufacturing/product imagery; wide compositions with purposeful responsive crops.
- Stable shared navigation, legible disclosures, clear links, and modest structural depth.
- Existing production shell retained; distinguish implementation gaps from design standards.

**Authority and scope:** extracted from committed `d24a59d6c6e1f788444bbd98d16b708120e46044` (24 December 2026), matched to live homepage CSS samples at desktop 1440px and mobile 390px. Sources: `apps/web/tailwind.config.js`, `apps/web/src/index.css`, `apps/web/src/styles/ir.css`, `apps/web/index.html` and existing components. The working checkout's uncommitted ticker duration and creative candidate are not normative. This document records the current system; it does not authorize changing the website.

## Colors

### Corporate identity

- **Brand yellow** `#fdd338` (`primary-500`): heritage/brand highlights, emphasis and corporate strip.
- **Brand red** `#e11a2b` (`secondary-500`): brand strip and news badge; distinguish status/error semantics where used.
- **Brand blue** `#1c6fe3` (`accent-500`): brand strip and informational accent.
- **UI teal** `#06607f` (`--evgPrimaryColor`, `--primary`): interaction accent and navigation hover. Crucially, bare `primary` is teal; `primary-500` is brand yellow. Do not treat them as interchangeable.
- **Ticker yellow** `#ffce00`: announcement background, distinct from brand yellow.
- **IR gold** `#f4c414`: existing investor-specific rule/pattern token, not a universal accent.

### Neutrals and status

- White paper `oklch(1 0 0)`, body ink `#585555`, dark slate `#283033`, grey surface `#fafafa`, border `#dddddd` (root CSS).
- Wordmark `#243a4f`; nav ink `#000c26`; black footer with muted blue wordmark `#6d8eb8`.
- IR paper white, `#0b0b0b` ink, `#3c3c3c` muted, `#111111` rule.
- Tailwind status tokens: info blue, success `#16a34a`, warning brand yellow, danger brand red. Root legacy success/error are `#006613`/`#b72121`; choose semantic context, not arbitrary replacement.
- Contrast is measured on the rendered background, including overlays and opacity. Never use colour alone for financial change or validation.

**The Semantic Token Rule.** Use the actual brand or semantic token for its job; do not flatten teal, yellow and IR gold into a single accent. Do not invent new variants to paper over undefined token aliases.

## Typography

The Tailwind heading stack is Poppins → Inter → system sans; body is Inter → system sans; the heritage counter uses Glacial Indifference → Inter. The root CSS requests "Macys Sans", Inter, sans-serif; external font-loading markup requests Poppins, Montserrat and Glacial Indifference. Actual font availability must be verified; do not assume the root declaration means a licensed/loaded font. The desktop wordmark computed as 30px Poppins stack, weight 600; nav 21px Inter stack at 1440px; mobile hero sampled at 39px, weight 800, white on imagery.

Hierarchy uses the existing named classes:

| Role       | Source size | Line height                   |
| ---------- | ----------- | ----------------------------- |
| H1         | 6rem        | 1.1                           |
| H2         | 4.5rem      | 1.15                          |
| H3         | 3.5rem      | 1.2                           |
| H4         | 2.5rem      | 1.3                           |
| Body       | 1.8rem      | 1.7                           |
| Body large | 2.16rem     | 1.6                           |
| Caption    | 1.6rem      | 1.5                           |
| Overline   | 1.4rem      | 1.5, uppercase/0.1em tracking |

The root font size is **10 CSS px**, verified in live Chrome. Named rem values therefore differ from Tailwind's usual 16px-root interpretation: `h-11` is about 27.5px, not 44px. Responsive hero, header and annual-report styles deliberately override the named scale. Use explicit minimum CSS pixel sizes for controls; do not globally change root sizing or font stacks without a separately reviewed system-wide change. Test fallback fonts and readable zoom.

## Layout

- Existing breakpoints: xs 360px, sm 480px, md 768px, lg 1024px, xl 1280px. Note that the site's sm breakpoint is not the conventional Tailwind 640px.
- Fluid gutter `clamp(1rem, 3.2vw, 2.75rem)`; content cap 1200px, wide cap min(100%, 1920px), prose 65ch. Section-specific layouts may use wider containers: the corporate shell uses a 1430px content cap and 1470px outer wrapper.
- Fixed desktop header: 15px brand strip + 110px main nav = 125px; ticker adds 38px on homepage (163px). Mobile: 6px strip + 58px nav = 64px; homepage adds 42px ticker (106px). Use existing offset variables so headings/anchors are not obscured.
- Keep five desktop top-level nav items in one line at 1024px and above, mobile drawer under lg; preserve search, mega menus, contact and investor navigation. Header/footer were recently adjusted; don't redesign them implicitly.
- Footer is a 3-column grid at lg, 2 at md (last group spans two), 1 on mobile, with bottom utility links; observed 3 columns at 1440px and 1 at 390px.
- Investor annual gallery uses authentic cover imagery with two columns from md and one below; sidebar appears at lg. Keep report/proxy links beneath covers and audited statements separate.
- Reserve space for images and lazy-loaded islands; check 320/360/390/420, 768, 1024, 1280/1440, zoom and zero horizontal page overflow. The most recent sampled mobile/desktop shell showed no horizontal overflow, not complete accessibility certification.

## Elevation & Depth

Use white surfaces, border/rule separation, controlled shadows and purposeful photography. Tailwind's custom shadow scale:

- `shadow-1`: `0 2px 6px rgba(0,0,0,0.06)` (live desktop header uses this).
- `shadow-2`: `0 4px 12px rgba(0,0,0,0.08)`.
- `shadow-3`: `0 8px 24px rgba(0,0,0,0.12)`.

Use depth where it conveys interaction, focus or separation, not as a generic effect everywhere. Dark form surfaces and investor board aside are explicit contexts, not the default for every card.

## Shapes

Base `--radius` is 0.625rem; `rounded-full` is 999px. Source maps sm/md/lg/xl to CSS radius aliases, but the committed light-root source does not define all alias values. Do not invent radius values or assume all variants resolve. Use current component-level shapes where measurable; the editorial shell and IR rules are square, report covers preserve original aspect ratios, social controls are round, existing hero crops are intentional. Resolve token alias inconsistencies in a separate scoped change.

## Components

### Navigation and masthead

White fixed corporate masthead with the four-colour strip (yellow 50%, red to 66.33%, black to 82.66%, blue to 100%). The lowercase wordmark is slate; desktop nav labels are dark ink with teal hover/active; desktop font sizes 17.5px, 19.5px, 21px at 1024/1280/1440+ respectively. Mobile header has named nav/search controls; hamburger is explicitly at least 48px. Preserve menu focus and active state.

### Announcement ticker and hero

Ticker uses yellow/accent red with a down-stream masked track. Existing duplicate ticker span is ARIA-hidden; reduced-motion stops CSS marquee. Committed marquee is 42s linear infinite; the working checkout contains an unapproved duration edit. The news label is a link, not a real pause control; implement pause separately rather than misrepresenting decorative bars. Hero uses responsive media/overlay, reserved height, named slide controls and a 44px pause/play button. Do not enforce autoplay where reduced motion is requested.

### Buttons and interactions

`components/ui/Button/Button.tsx` has primary, secondary, outline and ghost variants; primary references `--primary`, with opacity hover, focus-visible ring, disabled opacity/pointer treatment. Small/medium min-height 44px, large 48px. Some light-theme foreground/ring/border aliases are not defined in the committed root; check computed contrast and do not canonize missing values. Keep link destinations real; a visually attractive CTA is invalid if its destination falsely reports delivery.

### Form fields

`modules/forms/TextField.tsx` and related controls use visible labels, explicit error association, required semantics, dark neutral inputs on dark surface, white text, muted placeholders, yellow focus border/ring and red error messages. Preserve clear labels and valid focus/keyboard/retry states. Form delivery and privacy are product blockers; design must not hide them.

### Investor reports and data cards

Use genuine report cover imagery, clear fiscal-year/document-type labels, borders and real links, not decorative fake covers. Dated quotes remain explicitly dated, with neutral unavailable/loading/zero states, source links and readable change indicators; no fake "live" status. Do not merge governance, PSI, audited statements and annual-report documents into indistinguishable cards.

### Footer

Black surface, muted blue lowercase wordmark, separate Google Business locations, exploration and listings/affiliations sections, social icons with accessible names and utility bar. Preserve the responsive 3/2/1 structure and avoid floating chat covering links.

## Do's and Don'ts

### Do

- Do preserve the existing brand strip, corporate shell, genuine imagery, real public documents and balanced corporate/buyer identity.
- Do use source tokens and existing components; document intentional local exceptions.
- Do measure type, spacing, focus and controls at the 10px root; use explicit 44px minimum interaction targets where appropriate.
- Do test clear focus, keyboard/menu access, contrast, accessible names, reduced motion and actual delivery/data states.
- Do preserve the approved current live visual baseline until the next exact-head candidate is separately approved.

### Don't

- Don't silently convert this design record into a new brand, layout or implementation mandate.
- Don't conflate bare primary teal, brand yellow, ticker yellow or investor gold.
- Don't introduce speculative buyer claims, placeholder documents, false form success, stale-as-live market data or decorative certification/partner marks without verification.
- Don't treat incomplete light-theme aliases, inherited CSS declarations or local uncommitted experiments as resolved design tokens.

## Shell refinement overlay

The baseline measurements above describe the pre-refinement snapshot, not a new approved palette. The shell candidate uses Catalogue, Compliance, Capabilities, Investors and About; the quote CTA opens a manual enquiry draft, not a confirmed submission. Both header variants reserve a 44px announcement ticker. The ticker has a real pause control and a stationary, scrollable track for reduced motion. The hero starts paused for reduced-motion users and stops rotation on interaction; the partner marquee has a visible pause/play control and a readable stationary list. Keep the original design-token authority and verify measured layout, contrast and actual delivery before release.
