# KTL market-data integrity and future scheduled refresh

**Status:** Existing dated snapshot only. Automated feed, scheduled updates and production rollout of the new UI remain subject to operator approval and data-use clearance.

## Current source of truth

- `apps/web/public/data/ir/price.json` is the existing reviewed closing-price snapshot. Home, Investor Overview and Stock Data read that same file through `useClosingQuote` and `parseClosingQuote`. Never show it as a live price; show its actual trading date and explain that it may be out of date.
- DSE, KTL and BDT are required; the date must be a genuine Bangladesh trading-date string in YYYY-MM-DD format, not the fetch time. Optional fields are not inferred. Missing market cap, volume, prior close, change or 52-week range remain unavailable. Invalid or contradictory quote data fails closed. Other official disclosures are independent.
- A request failure or timeout produces an explicit unavailable state and user-controlled retry. No third-party scraped quote, manufactured time, random companies, or inferred market capitalization. No endpoint or job in this PR fetches DSE.

## Proposed Vercel daily EOD refresh (not enabled)

DSE lists EOD files and real-time MDS among its data services. Obtain the issuer-specific approved EOD access mechanism, written storage/public display/linking permission, fields, timing and any charges from DSE before commissioning. The public website terms restrict reuse of trade data and links. Existing recorded numbers and source reference do not establish rights for future collection or publication. Do not scrape or substitute another provider.

1. Prefer once-daily EOD processing after trading: 17:00 Asia/Dhaka, equivalent to cron expression `0 11 * * *` in UTC. Vercel Cron invokes a production route and Hobby timing can vary within the specified hour; confirm plan eligibility and approved costs. Vercel also offers newer Schedules; qualify whichever is applicable.
2. A dedicated server-only endpoint, e.g. `/api/cron/refresh-ktl-quote`, checks a server-side `CRON_SECRET` bearer, exact production target, explicit enabled flag and approved source configuration. No public trigger, tokens in client code or unauthorized outbound requests. Default disabled until reviewed; no cron entry in `vercel.json` until release approval.
3. Fetch only the authorized EOD feed, with timeout and bounded retries. Match instrument/currency/source; validate all fields, date, market session eligibility and consistency using the shared parser. Accept a strictly newer trading date or separately approved correction. Treat holidays/no new close as no-op; reject future timestamps, malformed data, duplicate/backward dates, anomalies or incomplete required records.
4. Persist validated records in an approved durable store (e.g. database or private blob with safe conditional writes). A function cannot durably rewrite the deployed static JSON file. Keep previous known-good record, audit receipt (source, exact trading date, observed time, validation, result), and rollback pointer. Use atomic publication and concurrency/idempotency guards; do not auto-deploy unrelated source changes.
5. All three routes should read one narrowly scoped public read-only snapshot endpoint once storage and data-use rights are approved. Keep last verified close on feed failures and label it stale with its genuine date. Do not change or fabricate market numbers. Test permission/secret failures, timeouts, duplicates, old/malformed quotes, holidays, correction review, failed persistence, concurrent invocations, recovery and rollback in staging before activation.
6. No production scheduler, store, API token, paid account, investor data publication, or deployment is authorized by this document. Owner confirms DSE permission/contract, plan and release; AiOS implements and independently qualifies the separate commissioning candidate.
