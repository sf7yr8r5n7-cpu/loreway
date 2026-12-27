// Tests for the search server, with no network: the provider's reply is a fixture in HERE's documented response shape.
// These check the server's own rules (origins, limits, privacy, mapping); they are not results from HERE.
import test from 'node:test';
import assert from 'node:assert/strict';
import { handle, _reset, PROVIDERS } from './handler.mjs';

const ORIGIN = 'https://sf7yr8r5n7-cpu.github.io';
const ENV = { HERE_API_KEY: 'test-key-not-real', ALLOWED_ORIGINS: ORIGIN, PER_MINUTE: '3', DAILY_CAP: '5' };
const req = (path, { origin = ORIGIN, method = 'GET', ip = '198.51.100.7' } = {}) => new Request('https://search.example' + path, { method, headers: { ...(origin ? { origin } : {}), 'x-forwarded-for': ip } });
const FIXTURE = { items: [
  { title: '200 N Spring St, Los Angeles, CA 90012, United States', resultType: 'houseNumber', houseNumberType: 'PA', position: { lat: 34.05374, lng: -118.24292 },
    address: { countryCode: 'USA', stateCode: 'CA', state: 'California', county: 'Los Angeles', city: 'Los Angeles', district: 'Civic Center', street: 'N Spring St', postalCode: '90012-3239', houseNumber: '200' } },
  { title: '210 N Spring St, Los Angeles, CA 90012, United States', resultType: 'houseNumber', houseNumberType: 'interpolated', position: { lat: 34.0539, lng: -118.2431 },
    address: { countryCode: 'USA', stateCode: 'CA', city: 'Los Angeles', street: 'N Spring St', postalCode: '90012', houseNumber: '210' } },
  { title: 'Tijuana, BCN, Mexico', resultType: 'locality', position: { lat: 32.5, lng: -117 }, address: { countryCode: 'MEX', city: 'Tijuana' } }] };
const fetchOk = calls => async (url, opt) => { calls.push(url); return new Response(JSON.stringify(FIXTURE), { status: 200, headers: { 'content-type': 'application/json' } }); };

test('maps HERE results to Loreway records: point addresses, interpolated ones as estimated, U.S. only', async () => {
  _reset(); const calls = [], logs = [];
  const r = await handle(req('/v1/search?q=200%20N%20Spring%20St%2C%20Los%20Angeles'), ENV, { fetch: fetchOk(calls), log: x => logs.push(x) });
  assert.equal(r.status, 200); assert.equal(r.headers.get('access-control-allow-origin'), ORIGIN); assert.equal(r.headers.get('cache-control'), 'no-store');
  const { results } = await r.json();
  assert.equal(results.length, 2);
  assert.deepEqual(results[0], { source: 'here', precision: 'point', hn: '200', street: 'N Spring St', unit: '', name: '', city: 'Los Angeles', locality: '', district: 'Civic Center', county: 'Los Angeles', state: 'CA', zip: '90012', lat: 34.05374, lon: -118.24292, cc: 'US', cls: 'address' });
  assert.equal(results[1].precision, 'estimated');
  assert.match(calls[0], /^https:\/\/geocode\.search\.hereapi\.com\/v1\/geocode\?in=countryCode:USA&limit=5&lang=en-US&q=200%20N%20Spring%20St%2C%20Los%20Angeles&apiKey=test-key-not-real$/);
  assert.ok(!JSON.stringify(logs).includes('Spring'), 'what was typed is never logged');
});

test('refuses other websites, other methods, positions, and bad queries; says so when not configured', async () => {
  _reset(); const calls = [];
  assert.equal((await handle(req('/v1/search?q=abc', { origin: 'https://evil.example' }), ENV, { fetch: fetchOk(calls) })).status, 403);
  assert.equal((await handle(req('/v1/search?q=abc', { method: 'POST' }), ENV, { fetch: fetchOk(calls) })).status, 405);
  assert.equal((await handle(req('/v1/search?q=200%20Main&lat=1&lon=2'), ENV, { fetch: fetchOk(calls) })).status, 400);
  assert.equal((await handle(req('/v1/search?q=ab'), ENV, { fetch: fetchOk(calls) })).status, 400);
  assert.equal((await handle(req('/v1/search?q=' + 'x'.repeat(201)), ENV, { fetch: fetchOk(calls) })).status, 400);
  assert.equal((await handle(req('/v1/search?q=200%20Main'), { ...ENV, HERE_API_KEY: '' }, { fetch: fetchOk(calls) })).status, 503);
  const h = await (await handle(req('/v1/health'), { ...ENV, HERE_API_KEY: '' }, { fetch: fetchOk(calls) })).json();
  assert.deepEqual(h, { ok: true, provider: 'here', configured: false });
  assert.equal(calls.length, 0, 'no provider request for any refused call');
  const pre = await handle(req('/v1/search', { method: 'OPTIONS' }), ENV, { fetch: fetchOk(calls) });
  assert.equal(pre.status, 204); assert.equal(pre.headers.get('access-control-allow-origin'), ORIGIN);
});

test('limits: per visitor per minute, then a daily cap for everyone; no provider request once refused', async () => {
  _reset(); const calls = [], t0 = Date.UTC(2026, 11, 25, 12, 0, 0);
  const one = (ip, t) => handle(req('/v1/search?q=200%20Main%20St', { ip }), ENV, { fetch: fetchOk(calls), now: () => t });
  for (let i = 0; i < 3; i++) assert.equal((await one('203.0.113.1', t0)).status, 200);
  assert.equal((await one('203.0.113.1', t0)).status, 429, 'a fourth search in the same minute');
  assert.equal((await one('203.0.113.2', t0)).status, 200);
  assert.equal((await one('203.0.113.3', t0)).status, 200);
  const capped = await one('203.0.113.4', t0);
  assert.equal(capped.status, 429); assert.match((await capped.json()).error, /rest of today/);
  assert.equal(calls.length, 5);
  assert.equal((await one('203.0.113.4', t0 + 24 * 3600e3)).status, 200, 'the cap resets the next day');
});

test('provider failures are reported without details, and a slow provider times out', async () => {
  _reset();
  const bad = await handle(req('/v1/search?q=200%20Main%20St'), ENV, { fetch: async () => new Response('no', { status: 500 }) });
  assert.equal(bad.status, 502);
  const slow = await handle(req('/v1/search?q=200%20Main%20St'), ENV, { fetch: async () => { const e = new Error('t'); e.name = 'TimeoutError'; throw e; } });
  assert.equal(slow.status, 504);
});

test('only providers whose terms allow our map are present', () => {
  assert.deepEqual(Object.keys(PROVIDERS), ['here', 'stadia', 'geoapify', 'locationiq']);
  assert.ok(!PROVIDERS.google && !PROVIDERS.mapbox, 'Google and Mapbox results may not be shown on our map');
  assert.deepEqual(Object.values(PROVIDERS).map(p => p.keyName), ['HERE_API_KEY', 'STADIA_API_KEY', 'GEOAPIFY_API_KEY', 'LOCATIONIQ_API_KEY']);
});

// Fixtures in each provider's documented response shape (not results from the providers): a point address, one placed along the
// street, and one outside the U.S. Each must map to the same record shape, with the estimate marked and the foreign one dropped.
const ADDR = { hn: '200', street: 'N Spring St', city: 'Los Angeles', state: 'CA', zip: '90012' };
const FIX = {
  stadia: { features: [
    { geometry: { coordinates: [-118.24292, 34.05374] }, properties: { layer: 'address', housenumber: '200', street: 'N Spring St', locality: 'Los Angeles', neighbourhood: 'Civic Center', county: 'Los Angeles County', region: 'California', region_a: 'CA', postalcode: '90012', country_code: 'US', accuracy: 'point', match_type: 'exact' } },
    { geometry: { coordinates: [-118.2431, 34.0539] }, properties: { layer: 'address', housenumber: '210', street: 'N Spring St', locality: 'Los Angeles', region_a: 'CA', postalcode: '90012', country_code: 'US', accuracy: 'point', match_type: 'interpolated' } },
    { geometry: { coordinates: [-117, 32.5] }, properties: { layer: 'locality', name: 'Tijuana', country_code: 'MX' } }] },
  geoapify: { results: [
    { result_type: 'building', housenumber: '200', street: 'N Spring St', city: 'Los Angeles', suburb: 'Civic Center', county: 'Los Angeles County', state: 'California', state_code: 'CA', postcode: '90012', country_code: 'us', lat: 34.05374, lon: -118.24292, rank: { match_type: 'full_match', confidence: 1 } },
    { result_type: 'street', housenumber: '210', street: 'N Spring St', city: 'Los Angeles', state_code: 'CA', postcode: '90012', country_code: 'us', lat: 34.0539, lon: -118.2431, rank: { match_type: 'match_by_street', confidence: 0.6 } },
    { result_type: 'city', name: 'Tijuana', city: 'Tijuana', country_code: 'mx', lat: 32.5, lon: -117 }] },
  locationiq: [
    { lat: '34.05374', lon: '-118.24292', class: 'place', type: 'house', osm_type: 'node', address: { house_number: '200', road: 'N Spring St', city: 'Los Angeles', suburb: 'Civic Center', county: 'Los Angeles County', state: 'California', postcode: '90012', country_code: 'us' } },
    { lat: '34.0539', lon: '-118.2431', class: 'place', type: 'house', osm_type: 'way', address: { house_number: '210', road: 'N Spring St', city: 'Los Angeles', state: 'California', postcode: '90012', country_code: 'us' } },
    { lat: '32.5', lon: '-117', class: 'place', type: 'city', address: { city: 'Tijuana', country_code: 'mx' } }]
};
for (const p of ['stadia', 'geoapify', 'locationiq']) test(`${p}: the same record shape; a point address is a point, one along the street is an estimate, other countries are dropped; the key stays out of logs`, async () => {
  _reset(); const calls = [], logs = [], env = { ALLOWED_ORIGINS: ORIGIN, PROVIDER: p, [PROVIDERS[p].keyName]: 'test-key-not-real' };
  const r = await handle(req('/v1/search?q=200%20N%20Spring%20St%2C%20Los%20Angeles'), env, { fetch: async u => { calls.push(u); return new Response(JSON.stringify(FIX[p]), { status: 200 }); }, log: x => logs.push(x) });
  assert.equal(r.status, 200); const { results } = await r.json();
  assert.equal(results.length, 2, JSON.stringify(results));
  const [a, b] = results; for (const k in ADDR) if (k === 'state') assert.ok(['CA', 'California'].includes(a.state), p + ' state ' + a.state); else assert.equal(a[k], ADDR[k], p + ' ' + k); // the page turns a state name into its code
  assert.equal(a.source, p); assert.equal(a.precision, 'point'); assert.equal(a.cls, 'address'); assert.equal(a.cc, 'US'); assert.equal(a.lat, 34.05374); assert.equal(a.lon, -118.24292);
  assert.equal(b.hn, '210'); assert.equal(b.precision, 'estimated');
  assert.equal(calls.length, 1); assert.ok(calls[0].startsWith('https://'), calls[0]); assert.match(calls[0], /200%20N%20Spring%20St/); assert.match(calls[0], /test-key-not-real/);
  assert.ok(!JSON.stringify(logs).includes('test-key-not-real') && !JSON.stringify(logs).includes('Spring'), 'neither the key nor what was typed is logged');
  const h = await (await handle(req('/v1/health'), env, {})).json(); assert.deepEqual(h, { ok: true, provider: p, configured: true });
  assert.equal((await handle(req('/v1/search?q=200%20Main'), { ...env, [PROVIDERS[p].keyName]: '' }, { fetch: async () => { throw Error('no call expected'); } })).status, 503);
});
