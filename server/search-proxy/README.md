# Loreway search server (not deployed)

The one place a paid address provider's key would live. GitHub Pages can't keep a secret, so the page never holds the key: it asks this server, and the server asks the provider.

**Status:** code and tests only. There's no deployment, account or key. Choosing hosting and the provider account are Edward's decisions (see `docs/REVIEW-PACKAGE.md`).

## What it does

| Request | Answer |
|---|---|
| `GET /v1/search?q=<typed street address>` | `{ results: [record, …] }`, in the record shape of `dist/search.js` (`precision: point / estimated / area`) |
| `GET /v1/health` | `{ ok, provider, configured }` |

- **Providers:** one at a time, chosen with `PROVIDER`. Each answer is mapped to the same record. A point address comes back as `point`; one placed along the street comes back as `estimated`, so the app labels it the way it labels Census.

  | `PROVIDER` | Service | Address data | Terms in short (published 2026-12-25; confirm in the account) |
  |---|---|---|---|
  | `here` (default) | HERE Geocoding & Search, `/v1/geocode` | HERE's own | Allowed with our OpenStreetMap map if credited; personal data needs HERE's terms and privacy policy shown |
  | `stadia` | Stadia Maps geocoding, v1 search | OpenStreetMap, OpenAddresses and more | The free plan doesn't allow commercial use; Starter (20 USD a month) does. Results may be stored only temporarily |
  | `geoapify` | Geoapify forward geocoding | OpenStreetMap, OpenAddresses, GeoNames | The free plan (3,000 credits a day) allows commercial use with "Powered by Geoapify" and data-source credit |
  | `locationiq` | LocationIQ forward geocoding | OpenStreetMap, OpenAddresses, GeoNames, Who's on First | The free plan (5,000 a day) allows limited commercial use with a prominent link back |

- **Why the last three:** OpenAddresses carries government address points. That's where the free map search (Photon, OpenStreetMap only) is thin: #60 found no usable Photon entry for 92 of 114 missed library addresses.
- **Before any of them is used:** each mapping follows the provider's documented response format, and the tests use fixtures in that format, not real answers. Each must pass an authorized evaluation run first.
- **Google and Mapbox are left out on purpose.** Their terms don't allow their results on our OpenStreetMap map (see `docs/proposals/ADDRESS-SEARCH.md`, section 4).
- **Privacy:**
  - What is typed goes to the provider and nowhere else.
  - It is never logged, stored or cached (`Cache-Control: no-store`); logs hold counts and status codes only.
  - Any position parameter is refused.
- **Who may call it:** only the origins in `ALLOWED_ORIGINS`.
- **Spending limits:**
  - `PER_MINUTE` searches per visitor, and `DAILY_CAP` for everyone. Both are in memory per running instance.
  - The provider account's own quota and budget alert are the real backstop.

## Settings

| Name | Meaning | Default |
|---|---|---|
| `PROVIDER` | `here`, `stadia`, `geoapify` or `locationiq` | `here` |
| `HERE_API_KEY` | The key Edward creates in his HERE account, restricted to Geocoding & Search | none (server answers 503) |
| `STADIA_API_KEY` / `GEOAPIFY_API_KEY` / `LOCATIONIQ_API_KEY` | The key for the provider chosen in `PROVIDER`; only that one is read | none (server answers 503) |
| `ALLOWED_ORIGINS` | Comma-separated sites allowed to call | `https://sf7yr8r5n7-cpu.github.io` |
| `PER_MINUTE` | Searches per visitor per minute | `20` |
| `DAILY_CAP` | Searches per day, all visitors | `2000` |

## Running it

`handler.mjs` uses only the standard `Request`/`Response`, so it runs unchanged on:
- Cloudflare Workers (`export default { fetch }`);
- Deno;
- Vercel functions (call `handle(request, process.env)`);
- Node 18+.

Tests run with no network: `node --test server/search-proxy/test.mjs`.

## Turning it on (after Edward's decisions)

1. **Edward:** choose hosting and one provider, then create its account. Make a key limited to geocoding, and set a daily quota and a budget alert in that account.
2. Deploy `handler.mjs` with `PROVIDER` and that provider's key set in the host's secret settings, never in the repository.
3. Put the server's address in `dist/config.js` (`search.proxy`), and keep the `proxySearch` flag off in production until Mike's review and Edward's go-ahead.
4. Before enabling it for everyone, show the provider's required credit and, where it asks, its terms and privacy policy, where the app says what is sent. HERE requires this when personal data is sent.
