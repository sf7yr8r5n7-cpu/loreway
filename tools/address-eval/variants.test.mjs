// No network: the services' replies are fixtures in their documented shapes. These check the sweep's own rules, not results.
import test from 'node:test';
import assert from 'node:assert/strict';
import { flip, slip, variantsOf, placeOf, judge, main } from './variants.mjs';
import { liveRules } from './run.mjs';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), app = liveRules(path.join(REPO, 'dist/route.js'));
const E = { hn: '2800', street: 'POPLAR AVENUE', cities: ['Huntsville'], st: 'AL', zip: '35816' };

test('each variant of one address, as a person might type it', () => {
  assert.deepEqual(variantsOf(E).map(v => [v.name, v.q]), [
    ['no ZIP code', '2800 POPLAR AVENUE, Huntsville, AL'], ['no commas', '2800 POPLAR AVENUE Huntsville AL 35816'],
    ['lower case, no commas', '2800 poplar avenue huntsville al 35816'], ['street words switched', '2800 POPLAR Ave, Huntsville, AL 35816'],
    ['with a suite number', '2800 POPLAR AVENUE Ste 100, Huntsville, AL 35816'], ['no state or ZIP code', '2800 POPLAR AVENUE, Huntsville'],
    ['street and ZIP code only', '2800 POPLAR AVENUE 35816'], ['one slip in the street', '2800 POLPAR AVENUE, Huntsville, AL 35816'],
    ['one slip in the town', '2800 POPLAR AVENUE, Hutnsville, AL 35816']]);
  // no ZIP code to drop, and no word of five letters or more to slip
  assert.deepEqual(variantsOf({ hn: '12', street: 'ELM ST', cities: ['Ames'], st: 'IA', zip: '' }).map(v => v.name), ['no commas', 'lower case, no commas', 'street words switched', 'with a suite number', 'no state or ZIP code']);
  assert.equal(flip('N MAIN ST'), 'North MAIN Street'); assert.equal(flip('ELM AVENUE'), 'ELM Ave'); assert.equal(flip('ELM WAY'), 'ELM WAY');
  assert.equal(slip('Main Street'), 'Main Steret'); assert.equal(slip('Hoppe'), null, 'a swap of two equal letters is no slip'); assert.equal(slip('Oak'), null);
});

const rec = (hn, street, city, st, zip, extra = {}) => ({ hn, street, city, locality: '', district: '', st, zip, lat: 34.7, lon: -86.6, ...extra });
const truth = { hn: '2800', street: 'POPLAR AVENUE', unit: '', cities: ['Huntsville'], st: 'AL', zip: '35816' }, right = rec('2800', 'Poplar Avenue', 'Huntsville', 'AL', '35816');
test('judging one reply: used exactly, asks the person, or used but wrong; where the right one is listed', () => {
  assert.deepEqual(judge('2800 POPLAR AVENUE, Huntsville, AL 35816', truth, [right], app, false), { found: true, used: 'used: exact', first: true, named: false });
  const slipTown = judge('2800 POPLAR AVENUE, Hutnsville, AL 35816', truth, [right], app, false);
  assert.equal(slipTown.used, 'asks the person', 'a town spelled differently is never used for the person'); assert.ok(slipTown.found && slipTown.first);
  assert.deepEqual(judge('2800 POPLAR AVENUE, Huntsville, AL 35816', truth, [rec('2802', 'Poplar Avenue', 'Huntsville', 'AL', '35816')], app, false), { found: false, used: 'asks the person', first: false, named: false });
  // the same address in a same-named town in another state, typed without a state: used, and counted as wrong
  assert.equal(judge('2800 POPLAR AVENUE, Huntsville', truth, [rec('2800', 'Poplar Avenue', 'Huntsville', 'TX', '77340')], app, false).used, 'used: wrong');
});

test('with the ranking, a fitting address moves ahead of a town; without it, Photon’s order stands', () => {
  const town = { name: 'Huntsville', osmKey: 'place', city: 'Huntsville', st: 'AL' }, res = [town, right], q = '2800 POPLAR AVENUE, Huntsville';
  assert.equal(placeOf(q, res, right, app, false), 2); assert.equal(placeOf(q, res, right, app, true), 1); assert.equal(placeOf(q, res, null, app, true), 0);
});

test('a full run with made-up replies: only addresses used in full are varied, and every tally is printed', async () => {
  const logs = [], asked = [];
  const fetch = async u => { const url = new URL(u);
    if (url.hostname === 'services.arcgis.com' && url.pathname.includes('Public_Libraries')) return new Response(JSON.stringify({ features: /STABR='VT'/.test(url.searchParams.get('where')) && /31,32,33/.test(url.searchParams.get('where')) ? [{ attributes: { STABR: 'VT', LIBNAME: 'L', ADDRESS: '135 MAIN ST', CITY: 'MONTPELIER', ZIP: 5602, LATITUDE: 44.26, LONGITUD: -72.58 } }] : [] }));
    if (url.hostname === 'photon.komoot.io') { const q = url.searchParams.get('q'); asked.push(q);
      return new Response(JSON.stringify({ features: /^135 /.test(q) ? [{ properties: { countrycode: 'US', housenumber: '135', street: 'Main Street', city: 'Montpelier', state: 'Vermont', postcode: '05602' }, geometry: { coordinates: [-72.58, 44.26] } }] : [] })); }
    throw Error('unexpected ' + url.hostname); };
  assert.equal(await main(['--also', path.join(REPO, 'dist/route.js')], { fetch, log: x => logs.push(x), sleep: async () => {} }), 0);
  const out = logs.join('\n');
  assert.equal(asked.length, 1 + 8, 'the full address, then its 8 variants (Main St has no word to slip; Montpelier does)');
  assert.match(out, /VARIANT SAMPLE: 1 library addresses the live site uses exactly when typed in full, from 1 states; 9 Photon requests/);
  assert.match(out, /VARIANT \| one slip in the town \| \{"asked":1,"Photon lists it":1,"live: asks the person":1,"live: asks, right one first":1,"fix: asks the person":1,"fix: asks, right one first":1\}/);
  assert.match(out, /VARIANT \| no commas \| \{"asked":1,"Photon lists it":1,"live: used: exact":1,"fix: used: exact":1\}/);
  assert.match(out, /VARIANT WRONG ADDRESSES USED: 0/);
  assert.match(out, /ROW-VARIANT \{"st":"VT","cls":"town","variant":"one slip in the town","q":"135 MAIN ST, Motnpelier, VT 05602",.*"right":\{"hn":"135","street":"Main Street","city":"Montpelier",/, 'the right entry is printed, to judge later rules on the same reply');
  assert.ok(!/ROW-VARIANT .*"q":"(?!135 )/.test(out), 'only the public library address is printed');
});
