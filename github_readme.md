# Junior Market — 小小股市通

A bilingual, mobile-friendly virtual stock-market simulator for personal and family financial education. Children can learn how share prices, business news, investing and portfolio performance work without risking real money.

**[Launch Junior Market](https://johntsui-gif.github.io/hk-junior-market/)** · English / 繁體中文 · Installable web app (PWA)

## Features

- **Two markets:** choose Hong Kong (virtual HKD) or United States (virtual USD) when starting a new round.
- **Real market quotes:** HK prices via the existing Yahoo Finance proxy; US prices via Twelve Data. Quotes can be delayed or last-known rather than consolidated real-time prices.
- **Centralized pricing:** shared Cloudflare cache, automatic refresh every 15 minutes while the app is active during market hours, manual refresh button and pull-to-refresh.
- **Personalized players:** 42 original illustrated character avatars, editable profiles and automatic restoration of previously used sessions. Legacy avatars are mapped to illustrations.
- **Family game:** synchronized portfolios, virtual buy/sell orders, recent trade history, contribution-adjusted profit/loss and a leaderboard.
- **Kid-friendly charts:** straightforward price trends with short time periods; only available observations are charted.
- **Financial news:** company-specific headlines with source links; a bilingual “Explain Like I'm 10” feature uses Cloudflare Workers AI to summarize headline content. If unavailable, a labeled reading guide is shown.
- **Round clock:** persisted start date, elapsed days and time remaining; legacy dates are recovered where possible and estimated dates are labeled.
- **Weekly roundup:** market movers and discussion prompts, with a Sunday 5 PM Eastern Time edition.
- **Parent console:** PIN-protected settings, round length, starting balance, bonus cash, player management and previous-round archives.
- **Mobile experience:** explicit navigation, less intrusive session handling, foreground refresh and PWA support across Android, iOS and desktop.

## Stock universe

| Hong Kong (HKD) | United States (USD) |
| --- | --- |
| 0066.HK — MTR | AAPL — Apple |
| 9992.HK — Pop Mart | MSFT — Microsoft |
| 0700.HK — Tencent | DIS — Disney |
| 0345.HK — Vitasoy | GOOGL — Alphabet |
| 0341.HK — Café de Coral | NFLX — Netflix |
| 0293.HK — Cathay Pacific | RBLX — Roblox |
| 1810.HK — Xiaomi | AMZN — Amazon |
| 6862.HK — Haidilao | MCD — McDonald's |
| 0151.HK — Want Want | NKE — Nike |
| 9896.HK — MINISO | KO — Coca-Cola |
| | NVDA — NVIDIA |
| | TSLA — Tesla |

## Getting started

1. Open the [live app](https://johntsui-gif.github.io/hk-junior-market/).
2. A parent creates a game, chooses the starting balance and round duration, and shares the family session code with intended players.
3. Join using the code, player name and an avatar. Returning players can restore their existing profile.
4. Browse stocks, read news, place virtual trades and review the leaderboard.
5. To change from HK to US (or vice versa), use the Parent Admin Console to start a **new round**. Prior-round holdings are archived rather than converted between currencies.

### Install as a PWA

- **iPhone / iPad:** open in Safari → Share → Add to Home Screen.
- **Android:** open in Chrome → menu → Install app / Add to Home screen.
- **Desktop:** use the install option in a compatible browser.

Junior Market has its own repository-specific PWA identity, separate from other apps hosted on the same GitHub Pages domain.

## Market data and refresh limits

| | HK | US |
| --- | --- | --- |
| Provider | Yahoo Finance via legacy proxy | Twelve Data |
| Stocks | 10 | 12 |
| Currency | Virtual HKD | Virtual USD |
| Refresh | Shared cache, 15-minute TTL | Shared cache, 15-minute TTL |

The automatic refresh is demand-driven while the app is active, not a continuous background polling service. Manual refreshes have a shared 60-second cooldown.

The current US implementation is designed around Twelve Data Basic's 8 API credits/minute and 800 credits/day. A full 12-symbol refresh is split into 8 + 4 credits across two minute windows. The app retries the remaining batch automatically. During a typical 6.5-hour US regular session, 26 scheduled full refreshes use roughly 312 credits, leaving room for about 40 additional full refreshes if the key has no other traffic. All devices reuse the same cached snapshot; refreshing several devices does not require individual upstream pulls.

Quote availability, latency, limits and licensing depend on the provider. Twelve Data Basic has non-display usage restrictions; enabling the connector does not confer display or redistribution rights. Review the provider's terms for your own deployment. The API credential must remain server-side.

## Architecture and hosting

- **Frontend:** HTML, Tailwind CSS, vanilla JavaScript and PWA service worker; hosted on GitHub Pages.
- **Multiplayer sync:** Firebase Firestore and anonymous authentication with a browser-local fallback.
- **Backend:** Cloudflare Worker and SQLite Durable Object for shared pricing, quota accounting and cached news explanations.
- **AI:** Cloudflare Workers AI, using public headlines only; no player data is sent to the model.
- **HK fallback:** the original Yahoo Finance proxy remains available.

The existing deployment uses the free tiers; provider quotas and availability may change. No additional server or paid brokerage account is needed.

## Development and deployment

- `index.html` — application UI and client logic
- `config.js` — shared Worker endpoint
- `avatars.webp` — illustrated avatar sprite sheet
- `manifest.webmanifest`, `sw.js` — PWA identity and caching
- `worker/worker.mjs`, `worker/wrangler.toml` — backend and deployment configuration

Run regression tests from the repository root:

```sh
node --test tests/regression.test.mjs
```

The existing GitHub Pages deployment and Cloudflare Git integration build from `main`. For a separate deployment, see [setup and migration notes](UPGRADE.md). Store the Twelve Data key as the encrypted Worker secret `TWELVE_API_KEY`, never in source code. Configure the data-provider enablement flag according to the rights available to your deployment.

## Limitations and disclaimer

- Educational simulation only; no real trades, money, brokerage integration or investment advice.
- Quotes may be stale, delayed or temporarily unavailable. The US feed may cover limited trading venues; prices need not match a consolidated exchange feed. US chart history accumulates as observations arrive.
- AI explanations are based on headlines, not full articles, and may be incomplete or inaccurate.
- Round-end values use verified prices available at finalization; an exact expiry-time valuation is not guaranteed if the app is inactive.
- Intended for trusted personal use. Name-based profiles and the client-side parent PIN are not strong access controls. The Worker pricing endpoint is not separately authenticated. Do not upload sensitive personal information or publicly redistribute provider data.
- Installed-device testing, especially on iOS, remains important despite regression coverage.
