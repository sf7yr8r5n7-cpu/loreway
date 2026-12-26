// Offline tests for the named-places sweep: no network, no key.
import test from 'node:test'; import assert from 'node:assert/strict';
import { airportName, entry, sameName, judge, samplePlaces, main } from './places.mjs';

test('places are typed the way a traveller would type them', () => {
  assert.equal(airportName('EASTERN SIERRA RGNL'), 'Eastern Sierra Regional Airport');
  assert.equal(airportName('MAMMOTH YOSEMITE'), 'Mammoth Yosemite Airport');
  assert.equal(airportName('MEADOWS FLD'), 'Meadows Field');
  assert.deepEqual(entry('airport', { ARPT_NAME: 'EASTERN SIERRA RGNL', CITY: 'BISHOP', STATE_CODE: 'CA', LAT_DECIMAL: 37.373, LONG_DECIMAL: -118.364 }),
    { kind: 'airport', name: 'Eastern Sierra Regional Airport', q: 'Eastern Sierra Regional Airport, Bishop, CA', st: 'CA', lat: 37.373, lon: -118.364 });
  assert.equal(entry('train station', { StationName: 'Bakersfield', City: 'Bakersfield', State: 'CA', StaType: 'Curbside Bus Stop only', lat: 35, lon: -119 }), null, 'bus-only stops are left out');
  assert.equal(entry('trailhead', { site_name: 'MCGEE CREEK TH', states_spanned: 'CA', latitude: 37.55, longitude: -118.8 }).q, 'Mcgee Creek Trailhead, CA');
  assert.equal(entry('trailhead', { site_name: 'RICE DRAW TRAILHEAD 1071-TOP (RD 7183L)', latitude: 34, longitude: -111 }).q, 'Rice Draw Trailhead', 'trail numbers and road notes are not typed');
  assert.equal(entry('train station', { StationName: 'Maricopa, AZ', City: 'Maricopa', State: 'AZ', StaType: 'Station Building (with waiting room)', lat: 33.05, lon: -112.05 }).q, 'Maricopa Amtrak Station, AZ');
  assert.equal(entry('museum', { POINAME: 'Eastern California Museum', UNITNAME: 'Manzanar National Historic Site' }, { x: -118.2, y: 36.8 }).q, 'Eastern California Museum, Manzanar National Historic Site');
  assert.equal(entry('museum', { POINAME: 'x' }, null), null, 'no position, no entry');
});

test('a place is found only with its own name near its own position', () => {
  const e = { name: 'Eastern Sierra Regional Airport', lat: 37.373, lon: -118.364 };
  const here = { name: 'Eastern Sierra Regional Airport', lat: 37.372, lon: -118.36 }, far = { name: 'Eastern Sierra Regional Airport', lat: 38.5, lon: -118.36 }, other = { name: 'Bishop', lat: 37.36, lon: -118.39 };
  assert.equal(judge(e, [here], 2), 'found first');
  assert.equal(judge(e, [other, here], 2), 'found in the list');
  assert.equal(judge(e, [far, other], 2), 'only something else nearby', 'the same name 78 miles away does not count');
  assert.equal(judge(e, [far], 2), 'not found (other places)');
  assert.equal(judge(e, [], 2), 'not found (no answer)');
  assert.equal(judge({ name: 'Maricopa Amtrak Station', lat: 33.05, lon: -112.05 }, [{ name: 'Maricopa', osmKey: 'place', lat: 33.05, lon: -112.04 }], 1), 'only something else nearby', 'the town of the same name is not the station');
  assert.ok(sameName('Kīlauea Visitor Center', 'Kilauea Visitor Center')); assert.ok(!sameName('Visitor Center', 'Kilauea Visitor Center'), 'generic words alone tell nothing');
});

const FIX = (url) => {
  const u = new URL(url), h = u.hostname, w = u.searchParams.get('where') || '';
  if (h === 'photon.komoot.io') { const q = u.searchParams.get('q');
    return { features: /Eastern Sierra|^BIH$/.test(q) ? [{ properties: { name: 'Eastern Sierra Regional Airport', city: 'Bishop', state: 'California', countrycode: 'US', osm_key: 'aeroway', osm_value: 'aerodrome' }, geometry: { coordinates: [-118.36, 37.372] } }]
      : [{ properties: { name: 'Somewhere Else', state: 'Nevada', countrycode: 'US' }, geometry: { coordinates: [-115, 36] } }] }; }
  if (/Aviation/.test(u.pathname)) return { features: u.searchParams.get('resultOffset') ? [] : [{ attributes: { ARPT_NAME: 'EASTERN SIERRA RGNL', ARPT_ID: 'BIH', FAR_139_TYPE_CODE: 'I C S 05/1973', CITY: 'BISHOP', STATE_CODE: 'CA', LAT_DECIMAL: 37.373, LONG_DECIMAL: -118.364 } }, { attributes: { ARPT_NAME: 'LONE PINE', ARPT_ID: 'O26', CITY: 'LONE PINE', STATE_CODE: 'CA', LAT_DECIMAL: 36.588, LONG_DECIMAL: -118.052 } }] };
  if (/Amtrak/.test(u.pathname)) return { features: [{ attributes: { StationName: 'Nowhere, NV', City: 'Nowhere', State: 'NV', StaType: 'Platform only', lat: 39, lon: -117 } }] };
  if (/RecInfra/.test(u.pathname)) return /CAMPGROUND/.test(w) ? { error: { code: 400, message: 'Unable to perform query' } } : { features: [] };
  if (h === 'mapservices.nps.gov') return { features: [] };
  throw Error('unexpected host ' + h);
};
const fetchFix = async url => new Response(JSON.stringify(FIX(String(url))));

test('the sample takes every source, records a source error instead of failing, and never asks an unexpected host', async () => {
  const logs = [], S = await samplePlaces({ fetch: fetchFix, perKind: 3, log: x => logs.push(x) });
  assert.equal(S.list.length, 4); assert.equal(S.cover.airport.sampled, 2); assert.equal(S.cover['airport code'].sampled, 1, 'only the airline airport is typed by its code'); assert.equal(S.cover['train station'].sampled, 1);
  assert.equal(S.list.find(e => e.kind === 'airport code').q, 'BIH');
  assert.match(S.cover.campground.error, /service error 400/); assert.ok(logs.some(l => /^SAMPLE campground: 0 of 0 usable rows \(source error: service error 400/.test(l)));
});

test('a full run prints totals, a fingerprint and one row per public place', async () => {
  const logs = []; await main(['--per-kind', '2'], { fetch: fetchFix, log: x => logs.push(x), sleep: async () => {} }); const out = logs.join('\n');
  assert.match(out, /PLACES SAMPLE: 4 places · fingerprint [0-9a-f]{12}/);
  assert.match(out, /ROW-PLACE \{"kind":"airport code","q":"BIH","result":"found first"/);
  assert.match(out, /ROW-PLACE \{"kind":"airport","q":"Eastern Sierra Regional Airport, Bishop, CA","result":"found first"/);
  assert.match(out, /ROW-PLACE \{"kind":"train station","q":"Nowhere Amtrak Station, NV","result":"not found \(other places\)"/);
  assert.match(out, /PLACES \| ALL \| \{"asked":4,"found first":2,"not found \(other places\)":2\}/);
  assert.match(out, /PLACES SUMMARY found first 2\/4 \(50%\)/);
});

test('list sizes for decision 7: one row per place, positions to 4 decimals, plain and compressed', async () => {
  const { listSize } = await import('./places.mjs');
  const z = listSize([{ name: 'Bishop Amtrak Station', st: 'CA', lat: 37.363456, lon: -118.395123 }, { name: 'Reno Amtrak Station', st: 'NV', lat: 39.528, lon: -119.8135 }]);
  assert.equal(z.rows, 2); assert.equal(z.kb, Math.round(Buffer.byteLength('[["Bishop Amtrak Station","CA",37.3635,-118.3951],["Reno Amtrak Station","NV",39.528,-119.8135]]') / 102.4) / 10);
  assert.ok(z.gzipKb > 0);
});

