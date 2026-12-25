# Architecture Map Inspection

This document captures the current, implemented architecture of the repository and highlights where engineering docs drift from runtime reality.

## Repository Topology

- Monorepo root: npm workspace controller and deployment/runtime config.
- Active app package: `apps/web` (React + Vite SPA).
- Server runtime entrypoints: `api/health.js`, `api/vercel/status.js`.
- Documentation and plans: `docs/engineering`.

## Frontend Architecture (Implemented)

### Boot and App Shell

1. `apps/web/src/main.tsx`
   - Initializes global browser error handlers.
   - Initializes Datadog RUM when required client env vars exist.
   - Mounts `App` inside React `StrictMode`.
2. `apps/web/src/App.tsx`
   - Wraps app in `ErrorBoundary`, `MotionConfig`, and `BrowserRouter`.
   - Sets global `StructuredData`.
   - Renders shared layout (`Header`, `Footer`, `FloatingCTA`, `ChatbotWidget`).
   - Owns the canonical route table via `Routes`.

### Canonical Route Graph

`App.tsx` is the source of truth for route-to-page mapping.

```mermaid
flowchart TD
  appShell[AppTsxRoutes] --> home[/]
  appShell --> products[/products and products children]
  appShell --> company[/company children]
  appShell --> facilities[/facilities children]
  appShell --> newsroom[/newsroom children]
  appShell --> investors[/investors children]
  appShell --> workWithUs[/work-with-us children]
  appShell --> sustainability[/sustainability]
  appShell --> certifications[/certifications]
  appShell --> rfq[/rfq]
  appShell --> caseStudies[/case-studies and slug]
  appShell --> devRoutes[/test routes in DEV only]
```

### Page-to-Module Ownership

- Route composition is page-first (`apps/web/src/pages/*`), then feature modules.
- Shared structure and behavior dependencies:
  - Navigation data: `apps/web/src/modules/navigation/data/navigation.ts`
  - SEO templates: `apps/web/src/modules/seo/templates/*`
  - RFQ flow: `apps/web/src/modules/rfq/*` + `apps/web/src/hooks/useRFQForm.ts`
  - Shared infra: `apps/web/src/lib/*`, `apps/web/src/hooks/*`
- Static content sources:
  - Blog and IR data from `apps/web/public/data/*`
  - UI content snippets in `apps/web/src/data/*`

### Navigation Ownership

- Header/search/menu derive links from `NAVIGATION_ITEMS` in `modules/navigation/data/navigation.ts`.
- Routes are defined separately in `App.tsx`.
- This creates a dual-source contract that must be kept synchronized.

## Runtime and Environment Boundaries

### Client-Side Environment Contract

- Declared in `apps/web/src/vite-env.d.ts`.
- Browser-safe variables use `VITE_*`, including:
  - `VITE_API_URL`
  - `VITE_GOOGLE_MAPS_API_KEY`, `VITE_GOOGLE_MAPS_MAP_ID`
  - `VITE_DD_*` Datadog RUM keys/settings
- `apps/web/vite.config.ts` also supports `GOOGLE_MAPS_API_KEY` fallback and injects it into `VITE_GOOGLE_MAPS_API_KEY`.

### Server-Side Environment Contract

- `api/vercel/status.js` reads `process.env.VERCEL_TOKEN` (server-only).
- `.env.example` correctly warns against prefixing this with `VITE_`.

### Browser to API Flow

```mermaid
flowchart LR
  browser[BrowserSPA] --> viteApp[apps_web]
  viteApp -->|"optional /api requests"| vercelFunctions[api routes]
  vercelFunctions --> health[api_health_js]
  vercelFunctions --> vercelStatus[api_vercel_status_js]
  vercelStatus --> vercelRest[VercelRESTv2User]
```

### Deployment and Routing Boundary

- `vercel.json` controls build output (`apps/web/dist`) and SPA rewrites.
- Non-`/api` requests rewrite to `index.html`.
- `/api/*` is handled by serverless route files in repo root `api/`.

## Drift Review (Docs vs Runtime)

The following mismatches should be treated as documentation debt:

1. Backend stack references
   - Some engineering docs still describe AWS Lambda + API Gateway + Serverless Framework as primary runtime.
   - Implemented runtime uses Vercel serverless routes in `api/`.
2. Environment variable naming
   - Multiple docs still include `REACT_APP_*` examples.
   - Implemented app uses Vite `VITE_*` client variables.
3. Hosting/deployment references
   - Some sections still assume GitHub Pages-style deployment flow.
   - Active configuration is Vercel-centric (`vercel.json`, root `vercel:*` scripts).
4. Planned backend tree references
   - Some docs describe `backend/` function trees not present in current runtime.
   - Current executable backend surface is only the root `api/` directory.

## Recommended Cleanup Order

1. Update `docs/engineering/DEVELOPER_GUIDE.md` env/deploy/backend sections to match Vercel + `VITE_*`.
2. Add a short "current runtime truth" note in `docs/engineering/architecture.md`.
3. Mark AWS/serverless-framework sections as historical or planned where still needed.
4. Add a route/nav sync checklist item for feature work touching navigation.
