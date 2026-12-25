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
  assert.deepEqual(Object.keys(PROVIDERS), ['here']);
});
