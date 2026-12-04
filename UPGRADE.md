# Junior Market v2 — deployment and migration notes

Version 2 is deployed on `main`. The following notes document the infrastructure, migration behavior and setup for a separate deployment.

## What works with existing infrastructure

- Persistent last-used family profile, explicit avatar/profile controls, iOS/Android-friendly modal navigation, no forced Back-button exit prompt, pull-to-refresh and foreground refresh.
- 42 original illustrated character variants, existing emoji avatars mapped on display, and editable avatars. The existing HK catalogue remains intact.
- Round-start recovery for legacy records (using existing start/created/updated dates in that order); when no reliable date exists, an estimate is saved once and explicitly indicated to parents. Results are frozen once a round is finalized, using available verified prices at the time of finalization; if no app is open at expiry, this is not an exact expiry-time valuation.
- Currency-aware next-round market settings, configurable virtual starting balance, archived previous holdings, transactional buy/sell with recent trade history, contribution-adjusted P&L, no execution on invented prices, and simple chart time periods. Chart history is shown only when verified observations exist. US history builds as quotes arrive; one-day charts need repeated data observations.
- Existing Hong Kong Yahoo proxy remains the fallback while the optional Worker is not configured. Source timestamps, not a misleading global live flag, indicate freshness. News uses the original search endpoint but never presents fabricated fallback stories as real news.

## Shared Cloudflare service (same Cloudflare account)

The `worker/` subdirectory is a separate Worker, so the original proxy stays operational. It includes:

- A SQLite Durable Object, with a single shared HK/US quote snapshot and request queue across all family devices.
- 15-minute refresh TTL, 60-second manual cooldown, quota accounting across 8-credit/minute and 800-credit/day windows, and deferred continuation when 12 symbols cannot fit in a minute.
- The Workers AI binding, using a bounded headline-only bilingual explainer. If the model is unavailable or quota is exceeded, the app shows a clearly labeled reading guide. Only stock tickers, public headline titles, dates and publishers are sent, not player information.
- US feed requires a server-side API key and explicit enablement. Twelve Data Basic is licensed for non-display usage; verify that your intended use is permitted. Use a server-side secret, never a browser-visible key. API quotas are shared with any other uses of that key; the local counters cannot see outside traffic.

To deploy in the existing Cloudflare account (one-time):

1. In `worker/`, run `npx wrangler login` if necessary, then `npx wrangler deploy`. It creates the SQLite Durable Object and AI binding. If using a different frontend origin, update `ALLOWED_ORIGIN` first. Stay on Workers Free to avoid paid overage. The original HK proxy URL is kept in `wrangler.toml`.
2. Copy the confirmed Worker HTTPS origin to `sharedApiBase` in `config.js`. The frontend can now use centralized HK pricing and actual AI summaries. Verify `/api/status` returns `aiEnabled: true` and test the game before deployment to `main`.
3. Only if a permitted Twelve Data feed is available: run `npx wrangler secret put TWELVE_API_KEY` from `worker/`, change `TWELVE_DISPLAY_ENABLED` to `true`, and redeploy. No real brokerage/trading integration is required.
4. From the parent console, select the US market for a **new** round, choose the starting virtual USD balance and confirm the reset. Prior-round holdings are archived. A mid-round currency switch is deliberately not permitted.

## Validation

Run `node --test tests/regression.test.mjs` from the repo root. Tests use mocks, not live provider credentials or production database writes. Real-device testing in installed iOS Safari and Android Chrome is still needed. The production Worker has been deployed and all 12 US quotes were verified. A separate deployment still requires its own provider credentials, configuration and appropriate usage rights.

Important: the existing name-based family profile and front-end parent PIN model are intentionally retained. Actual Firestore security rules are not in this repository; this is not intended for public financial or real-money use. Restrict real usage to trusted family members and do not add sensitive personal data.
