# DSE closing-quote refresh

`update-price.mjs` refreshes `apps/web/public/data/ir/price.json` from the
official DSE company page (https://www.dse.com.bd/company/KTL) and is the
single source of the day-to-day numbers shown on `/investors` (Investor
Overview) and the stock pages: closing price, trading date, change,
percentage change, volume, prior close, market cap and 52-week range.

## Usage

From the repository root:

```bash
npm run ir:stock          # fetch DSE and update price.json locally (review before committing)
npm run ir:stock:commit  # one command: fetch DSE, update price.json, git commit and push
```

The commit triggers the usual Vercel production deployment, so a pushed
refresh is live a few minutes later.

The script reads the session quote straight from the DSE page payload and
**fails closed**: on any fetch failure, page-structure change or validation
problem it leaves `price.json` untouched and exits non-zero. It never
fabricates, infers or caches a quote, and it refuses to publish a value from
today's still-running session (DSE close is ~14:30 Dhaka time) — pass
`--intraday` to override that guard.

Validation mirrors the on-site rules in `apps/web/src/ir/closingQuote.ts`:
positive prices, safe-integer volume, consistent change vs prior close
(±0.015 tolerance), a genuine Bangladesh trading date, listing category
`A/B/G/N/Z` and a sane 52-week range.

## Scheduled automation

`.github/workflows/update-dse-quote.yml` runs the same script every day the
DSE trades (Sunday–Thursday) shortly after the session close, and can be
triggered manually from the Actions tab ("Refresh DSE closing quote" → Run
workflow). When the DSE session produced no change, the run commits nothing.

## Environment overrides

| Variable          | Default                                              |
| ----------------- | ---------------------------------------------------- |
| `DSE_COMPANY_URL` | `https://www.dse.com.bd/company/KTL`                 |
| `PRICE_JSON`      | `apps/web/public/data/ir/price.json` (repo relative) |
