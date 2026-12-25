// No network: the services' replies are fixtures in their documented shapes. These check the sweep's own rules, not results.
import test from 'node:test';
import assert from 'node:assert/strict';
import { libEntry, nadEntry, liveChoice, sampleNational, STATES, LOCALES, main } from './national.mjs';
import { liveRules } from './run.mjs';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('every state and DC, five locale classes from city to remote', () => {
  assert.equal(STATES.length, 51); assert.equal(new Set(STATES).size, 51); assert.ok(STATES.includes('DC') && STATES.includes('AK') && STATES.includes('HI'));
  assert.deepEqual(Object.keys(LOCALES), ['city', 'suburb', 'town', 'rural', 'remote']);
});

test('library rows: street addresses only (no PO box, rural route or suite), ZIP kept with its leading zero', () => {
  const ok = libEntry({ STABR: 'VT', LIBNAME: 'Kellogg-Hubbard Library', ADDRESS: '135 MAIN ST', CITY: 'MONTPELIER', ZIP: 5602, LATITUDE: 44.26, LONGITUD: -72.58 }, 'town');
  assert.equal(ok.full, '135 MAIN ST, Montpelier, VT 05602'); assert.equal(ok.hn, '135'); assert.equal(ok.cls, 'town');
  for (const a of ['PO BOX 12', 'P.O. Box 7', 'RR 2 BOX 15', 'MAIN STREET', '12 MAIN ST STE 4']) assert.equal(libEntry({ STABR: 'VT', ADDRESS: a, CITY: 'X', ZIP: 5602 }, 'town'), null, a);
});

test('home rows: no unit, a city name, the official position kept for the distance check', () => {
  const h = nadEntry({ Add_Number: 12, StNam_Full: 'Elm Street', State: 'IA', Post_City: 'CITY OF AMES', Zip_Code: '50010', Latitude: 42.03, Longitude: -93.62 });
  assert.equal(h.full, '12 Elm Street, Ames, IA 50010'); assert.equal(h.kind, 'home');
  assert.equal(nadEntry({ Add_Number: 12, StNam_Full: 'Elm Street', State: 'IA', Post_City: 'Ames', Unit: '4B' }), null);
  assert.equal(nadEntry({ Add_Number: 12, StNam_Full: 'Elm Street', State: 'IA' }), null);
});

test('the live site’s choice uses its own rules: one exact fit is used, two different exact fits ask the person', () => {
  const app = liveRules(path.join(REPO, 'dist/route.js'));
  const r = (hn, street, city, st, zip, lat, lon) => ({ hn, street, city, locality: '', district: '', st, zip, lat, lon });
  const q = '135 Main St, Montpelier, VT 05602';
  assert.equal(liveChoice(q, [r('135', 'Main Street', 'Montpelier', 'VT', '05602', 44.26, -72.58)], app).hn, '135');
  assert.equal(liveChoice(q, [r('135', 'Main Street', 'Montpelier', 'VT', '05602', 44.26, -72.58), r('135', 'Main Street', 'Montpelier', 'VT', '05602', 44.40, -72.40)], app), null);
  assert.equal(liveChoice(q, [r('137', 'Main Street', 'Montpelier', 'VT', '05602', 44.26, -72.58)], app), null);
});

test('sampling asks for central and branch libraries by state and locale, and never prints a home address', async () => {
  const asked = [], logs = [];
  const fetch = async u => { const url = new URL(u); asked.push(url);
    if (url.hostname === 'services.arcgis.com' && url.pathname.includes('Public_Libraries')) { const w = url.searchParams.get('where');
      return new Response(JSON.stringify({ features: /STABR='VT'/.test(w) && /31,32,33/.test(w) ? [{ attributes: { STABR: 'VT', LIBNAME: 'Kellogg-Hubbard Library', ADDRESS: '135 MAIN ST', CITY: 'MONTPELIER', ZIP: 5602, LATITUDE: 44.26, LONGITUD: -72.58 } }] : [] })); }
    if (url.searchParams.get('returnCountOnly') === 'true') return new Response(JSON.stringify({ count: /State='IA'/.test(url.searchParams.get('where')) ? 1 : 0 }));
    return new Response(JSON.stringify({ features: [{ attributes: { Add_Number: 12, StNam_Full: 'Elm Street', State: 'IA', Post_City: 'Ames', Zip_Code: '50010', Latitude: 42.03, Longitude: -93.62, UUID: 'a' } }] })); };
  const S = await sampleNational({ fetch, homes: 1, log: x => logs.push(x) });
  assert.equal(S.list.length, 2); assert.deepEqual(S.cover.VT.classes, ['town']); assert.equal(S.cover.IA.homes, 1);
  const libQ = asked.find(u => /Public_Libraries/.test(u.pathname)); assert.match(libQ.searchParams.get('where'), /^STABR='AL' AND C_OUT_TY IN \('CE','BR'\) AND LOCALE IN \(11,12,13\)$/);
  assert.ok(!logs.join('\n').includes('Elm'), 'no home address is printed');
});

test('a full run with made-up replies prints rows for public buildings only, then totals', async () => {
  const logs = [];
  const fetch = async u => { const url = new URL(u);
    if (url.hostname === 'services.arcgis.com' && url.pathname.includes('Public_Libraries')) return new Response(JSON.stringify({ features: /STABR='VT'/.test(url.searchParams.get('where')) && /31,32,33/.test(url.searchParams.get('where')) ? [{ attributes: { STABR: 'VT', LIBNAME: 'L', ADDRESS: '135 MAIN ST', CITY: 'MONTPELIER', ZIP: 5602, LATITUDE: 44.26, LONGITUD: -72.58 } }] : [] }));
    if (url.hostname === 'services.arcgis.com') return new Response(JSON.stringify(url.searchParams.get('returnCountOnly') ? { count: /State='IA'/.test(url.searchParams.get('where')) ? 1 : 0 } : { features: [{ attributes: { Add_Number: 12, StNam_Full: 'Elm Street', State: 'IA', Post_City: 'Ames', Zip_Code: '50010', Latitude: 42.03, Longitude: -93.62, UUID: 'a' } }] }));
    if (url.hostname === 'photon.komoot.io') return new Response(JSON.stringify({ features: /^135 MAIN/.test(url.searchParams.get('q')) ? [{ properties: { countrycode: 'US', housenumber: '135', street: 'Main Street', city: 'Montpelier', state: 'Vermont', postcode: '05602' }, geometry: { coordinates: [-72.58, 44.26] } }] : [] }));
    if (url.hostname === 'geocoding.geo.census.gov') return new Response(JSON.stringify({ result: { addressMatches: [{ matchedAddress: /^12 ELM/i.test(url.searchParams.get('address')) ? '12 ELM ST, AMES, IA, 50010' : '135 MAIN ST, MONTPELIER, VT, 05602', coordinates: { x: -93.62, y: 42.03 }, addressComponents: { city: /^12/.test(url.searchParams.get('address')) ? 'AMES' : 'MONTPELIER', state: /^12/.test(url.searchParams.get('address')) ? 'IA' : 'VT', zip: /^12/.test(url.searchParams.get('address')) ? '50010' : '05602' } }] } }));
    throw Error('unexpected ' + url.hostname); };
  assert.equal(await main(['--homes', '1'], { fetch, log: x => logs.push(x), sleep: async () => {} }), 0);
  const out = logs.join('\n');
  assert.match(out, /ROW-NATIONAL \{"q":"135 MAIN ST, Montpelier, VT 05602","cls":"town","photon":"exact","census":"exact","live":"used: exact"\}/);
  assert.ok(!out.includes('Elm'), 'no home address is printed');
  assert.match(out, /SUMMARY live site used exact 1\/2 \(50%\); Photon exact 1\/2 \(50%\); Census exact 2\/2 \(100%\); live site \+ Census fallback offers 1\/2 \(50%\)/);
  assert.match(out, /STATE IA \| \{"libraries":0,"homes":1,"classes":0,"live_exact":0,"photon_exact":0,"census_exact":1,"fallback_offers":1,"source_errors":0\}/);
});
