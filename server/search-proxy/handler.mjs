// Loreway search server: the one place a paid address provider's key lives (never in the page or the repository).
// Platform-neutral: handle(request, env) takes a standard Request and returns a Response, so the same file runs on Cloudflare
// Workers, Vercel functions, Deno or Node 18+. NOT DEPLOYED: hosting, the provider account and its key are Edward's decisions.
//
//   GET /v1/search?q=<typed street address>   ->  { results: [record, ...] }   (the record shape of dist/search.js)
//   GET /v1/health                              ->  { ok, provider, configured }
//
// Privacy: what is typed is sent to the provider and nowhere else. It is never logged, stored or cached ('no-store');
// logs hold only counts and status codes. No device location is accepted.
// Spending: a per-visitor limit, a daily cap in this server, and the provider account's own quota as the backstop.

const MAX_Q = 200, MIN_Q = 3;
const DEFAULTS = { PROVIDER: 'here', PER_MINUTE: '20', DAILY_CAP: '2000', ALLOWED_ORIGINS: 'https://sf7yr8r5n7-cpu.github.io' };

// ---- providers: each turns a typed address into records; a provider is added here only if its terms allow our map ----
export const PROVIDERS = {
  // HERE Geocoding & Search v1, /geocode: one request per lookup. houseNumberType 'PA' is a point address; 'interpolated' is
  // placed along the street. Terms reviewed in docs/proposals/ADDRESS-SEARCH.md (allowed with our OpenStreetMap map if sources
  // are distinguishable and credited; personal data needs HERE's terms and privacy policy shown to users).
  here: {
    keyName: 'HERE_API_KEY',
    url: (q, key) => 'https://geocode.search.hereapi.com/v1/geocode?in=countryCode:USA&limit=5&lang=en-US&q=' + encodeURIComponent(q) + '&apiKey=' + encodeURIComponent(key),
    records: j => ((j && j.items) || []).map(i => {
      const a = i.address || {}, p = i.position || {}, house = i.resultType === 'houseNumber';
      return {
        source: 'here', precision: house ? (i.houseNumberType === 'PA' ? 'point' : 'estimated') : (i.resultType === 'postalCodePoint' || i.resultType === 'locality' || i.resultType === 'administrativeArea' ? 'area' : 'point'),
        hn: a.houseNumber || '', street: a.street || '', unit: a.unit || '', name: house ? '' : (i.title || '').split(',')[0],
        city: a.city || '', locality: '', district: a.district || '', county: a.county || '', state: a.stateCode || a.state || '', zip: String(a.postalCode || '').slice(0, 5),
        lat: +p.lat, lon: +p.lng, cc: a.countryCode === 'USA' ? 'US' : (a.countryCode || ''), cls: house ? 'address' : (i.resultType === 'postalCodePoint' ? 'postcode' : i.resultType === 'locality' ? 'city' : 'place')
      };
    }).filter(r => isFinite(r.lat) && isFinite(r.lon))
  }
  // Google Places/Geocoding: not added. Their terms don't allow results on a non-Google map (the Places UI Kit is the only
  // exception and runs in the page, not here). Mapbox Geocoding: temporary results only with a Mapbox map. See the proposal.
};

// ---- limits (in memory: per running instance; the provider's quota is the real backstop) ----
const state = { day: '', used: 0, visitors: new Map() };
export function _reset() { state.day = ''; state.used = 0; state.visitors.clear(); } // for tests
function allow(visitor, perMinute, cap, now) {
  const day = new Date(now).toISOString().slice(0, 10);
  if (state.day !== day) { state.day = day; state.used = 0; state.visitors.clear(); }
  if (state.used >= cap) return 'daily';
  const w = Math.floor(now / 60000), v = state.visitors.get(visitor);
  if (v && v.w === w && v.n >= perMinute) return 'visitor';
  state.visitors.set(visitor, v && v.w === w ? { w, n: v.n + 1 } : { w, n: 1 });
  if (state.visitors.size > 5000) state.visitors.clear();
  state.used++;
  return '';
}

function reply(status, body, origin) {
  const h = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' };
  if (origin) { h['access-control-allow-origin'] = origin; h['vary'] = 'Origin'; }
  return new Response(JSON.stringify(body), { status, headers: h });
}

export async function handle(request, env = {}, { fetch: doFetch = globalThis.fetch, now = Date.now, log = () => {} } = {}) {
  const E = { ...DEFAULTS, ...env }, url = new URL(request.url), origin = request.headers.get('origin') || '';
  const allowed = E.ALLOWED_ORIGINS.split(',').map(s => s.trim()).filter(Boolean);
  const ok = origin && allowed.includes(origin) ? origin : '';
  if (origin && !ok) { log({ status: 403, why: 'origin' }); return reply(403, { error: 'origin not allowed' }, ''); }
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: ok ? { 'access-control-allow-origin': ok, 'access-control-allow-methods': 'GET', 'access-control-max-age': '600', 'vary': 'Origin' } : {} });
  if (request.method !== 'GET') return reply(405, { error: 'GET only' }, ok);
  const P = PROVIDERS[E.PROVIDER], key = P ? E[P.keyName] : '';
  if (url.pathname.endsWith('/v1/health')) return reply(200, { ok: true, provider: E.PROVIDER, configured: !!(P && key) }, ok);
  if (!url.pathname.endsWith('/v1/search')) return reply(404, { error: 'not found' }, ok);
  if (!P || !key) { log({ status: 503, why: 'not configured' }); return reply(503, { error: 'search server not configured' }, ok); }
  const q = String(url.searchParams.get('q') || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (q.length < MIN_Q || q.length > MAX_Q) return reply(400, { error: 'q must be 3 to 200 characters' }, ok);
  if (url.searchParams.has('lat') || url.searchParams.has('lon') || url.searchParams.has('at')) return reply(400, { error: 'no position is accepted' }, ok);
  const visitor = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const limit = allow(visitor, +E.PER_MINUTE || 20, +E.DAILY_CAP || 2000, now());
  if (limit) { log({ status: 429, why: limit }); return reply(429, { error: limit === 'daily' ? 'search is unavailable for the rest of today' : 'too many searches; wait a minute' }, ok); }
  try {
    const r = await doFetch(P.url(q, key), { signal: AbortSignal.timeout(5000), headers: { accept: 'application/json' } });
    if (!r.ok) { log({ status: 502, provider: E.PROVIDER, upstream: r.status }); return reply(502, { error: 'the address provider did not answer' }, ok); }
    const results = P.records(await r.json()).filter(x => x.cc === 'US').slice(0, 5);
    log({ status: 200, provider: E.PROVIDER, results: results.length });
    return reply(200, { results }, ok);
  } catch (e) {
    log({ status: 504, provider: E.PROVIDER, why: e && e.name === 'TimeoutError' ? 'timeout' : 'network' });
    return reply(504, { error: 'the address provider did not answer' }, ok);
  }
}

export default { fetch: (request, env) => handle(request, env, { log: x => console.log(JSON.stringify(x)) }) }; // Cloudflare Workers / Deno style
