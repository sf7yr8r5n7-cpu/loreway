# Loreway search server (not deployed)

The one place a paid address provider's key would live. GitHub Pages can't keep a secret, so the page never holds the key: it asks this server, and the server asks the provider.

**Status:** code and tests only. There's no deployment, account or key. Choosing hosting and the provider account are Edward's decisions (see `docs/REVIEW-PACKAGE.md`).

## What it does

| Request | Answer |
|---|---|
| `GET /v1/search?q=<typed street address>` | `{ results: [record, …] }`, in the record shape of `dist/search.js` (`precision: point / estimated / area`) |
| `GET /v1/health` | `{ ok, provider, configured }` |

- **Provider:** HERE Geocoding & Search (`/v1/geocode`). A point address comes back as `point`; an interpolated one as `estimated`, so the app labels it the way it labels Census.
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
| `HERE_API_KEY` | The key Edward creates in his HERE account, restricted to Geocoding & Search | none (server answers 503) |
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

1. **Edward:** choose hosting and create a HERE account. Make a key limited to Geocoding & Search, and set a daily quota and budget alert in that account.
2. Deploy `handler.mjs` with `HERE_API_KEY` set in the host's secret settings, never in the repository.
3. Put the server's address in `dist/config.js` (`search.proxy`), and keep the `proxySearch` flag off in production until Mike's review and Edward's go-ahead.
4. Before enabling it for everyone, show HERE's terms and privacy policy where the app says what is sent. HERE requires this when personal data is sent.
