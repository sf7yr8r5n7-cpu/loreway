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
  },
  // The three below are built on open data that includes OpenAddresses (government address points), which is where Photon's
  // OpenStreetMap data is thin: #60 found no usable Photon entry for 92 of 114 missed library addresses. Each mapping follows the
  // provider's documented response format and must be checked in an authorized evaluation run before anyone uses it.
  // Terms as published on 2026-12-25 (see docs/REVIEW-PACKAGE.md, decision 2): confirm in the account before choosing one.

  // Stadia Maps geocoding (Pelias-style v1 search: GeoJSON features). OpenStreetMap, OpenAddresses and more. The free plan doesn't
  // allow commercial use; the Starter plan does. Results may be stored temporarily on any plan (we store none).
  stadia: {
    keyName: 'STADIA_API_KEY',
    url: (q, key) => 'https://api.stadiamaps.com/geocoding/v1/search?boundary.country=US&size=5&text=' + encodeURIComponent(q) + '&api_key=' + encodeURIComponent(key),
    records: j => ((j && j.features) || []).map(f => {
      const p = f.properties || {}, c = (f.geometry && f.geometry.coordinates) || [], house = p.layer === 'address' && !!p.housenumber;
      const area = ['postalcode', 'locality', 'localadmin', 'county', 'region', 'neighbourhood', 'borough', 'macrocounty', 'country'].includes(p.layer);
      return {
        source: 'stadia', precision: house ? (p.accuracy === 'point' && p.match_type !== 'interpolated' ? 'point' : 'estimated') : area ? 'area' : 'point',
        hn: p.housenumber || '', street: p.street || '', unit: '', name: house ? '' : (p.name || ''),
        city: p.locality || p.localadmin || '', locality: '', district: p.neighbourhood || '', county: p.county || '', state: p.region_a || p.region || '', zip: String(p.postalcode || '').slice(0, 5),
        lat: +c[1], lon: +c[0], cc: String(p.country_code || '').toUpperCase() === 'US' || p.country_a === 'USA' ? 'US' : String(p.country_code || p.country_a || ''),
        cls: house ? 'address' : p.layer === 'postalcode' ? 'postcode' : p.layer === 'locality' ? 'city' : 'place'
      };
    }).filter(r => isFinite(r.lat) && isFinite(r.lon))
  },
  // Geoapify forward geocoding (format=json: { results: [...] }). OpenStreetMap, OpenAddresses and GeoNames. The free plan allows
  // commercial use with a visible "Powered by Geoapify" and data-source credit. A house number found only along the street
  // (result_type 'street') is an estimate; only a building is a point.
  geoapify: {
    keyName: 'GEOAPIFY_API_KEY',
    url: (q, key) => 'https://api.geoapify.com/v1/geocode/search?filter=countrycode:us&limit=5&format=json&text=' + encodeURIComponent(q) + '&apiKey=' + encodeURIComponent(key),
    records: j => ((j && j.results) || []).map(x => {
      const house = !!x.housenumber && x.result_type !== 'postcode' && x.result_type !== 'city', area = ['postcode', 'city', 'county', 'state', 'suburb', 'district', 'country'].includes(x.result_type);
      return {
        source: 'geoapify', precision: house ? (x.result_type === 'building' || x.result_type === 'amenity' ? 'point' : 'estimated') : area ? 'area' : 'point',
        hn: x.housenumber || '', street: x.street || '', unit: '', name: house ? '' : (x.name || ''),
        city: x.city || '', locality: '', district: x.suburb || x.district || '', county: x.county || '', state: x.state_code || x.state || '', zip: String(x.postcode || '').slice(0, 5),
        lat: +x.lat, lon: +x.lon, cc: String(x.country_code || '').toUpperCase(), cls: house ? 'address' : x.result_type === 'postcode' ? 'postcode' : x.result_type === 'city' ? 'city' : 'place'
      };
    }).filter(r => isFinite(r.lat) && isFinite(r.lon))
  },
  // LocationIQ forward geocoding (Nominatim-style: an array, address details on request). OpenStreetMap, OpenAddresses, GeoNames
  // and Who's on First. The free plan allows limited commercial use with a prominent link back. Only a house node is counted as
  // a point; anything else with a house number is an estimate.
  locationiq: {
    keyName: 'LOCATIONIQ_API_KEY',
    url: (q, key) => 'https://us1.locationiq.com/v1/search?format=json&addressdetails=1&normalizecity=1&countrycodes=us&limit=5&q=' + encodeURIComponent(q) + '&key=' + encodeURIComponent(key),
    records: j => (Array.isArray(j) ? j : []).map(x => {
      const a = x.address || {}, house = !!a.house_number, area = ['postcode', 'city', 'town', 'village', 'county', 'state', 'administrative'].includes(x.type);
      return {
        source: 'locationiq', precision: house ? (x.type === 'house' && x.osm_type === 'node' ? 'point' : 'estimated') : area ? 'area' : 'point',
        hn: a.house_number || '', street: a.road || '', unit: '', name: house ? '' : (a.name || String(x.display_name || '').split(',')[0]),
        city: a.city || a.town || a.village || '', locality: a.hamlet || '', district: a.suburb || a.neighbourhood || '', county: a.county || '', state: a.state_code ? String(a.state_code).toUpperCase() : (a.state || ''), zip: String(a.postcode || '').slice(0, 5),
        lat: +x.lat, lon: +x.lon, cc: String(a.country_code || '').toUpperCase(), cls: house ? 'address' : x.type === 'postcode' ? 'postcode' : ['city', 'town', 'village'].includes(x.type) ? 'city' : 'place'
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
