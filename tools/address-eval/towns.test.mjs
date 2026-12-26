// Offline tests for the shared-town-names sweep: no network, no key.
import test from 'node:test'; import assert from 'node:assert/strict';
import { shared, judge, main } from './towns.mjs';

test('a town name is shared when libraries in three or more states use it', () => {
  const rows = [['SPRINGFIELD', 'IL'], ['Springfield', 'MO'], ['SPRINGFIELD', 'MA'], ['SPRINGFIELD', 'IL'], ['BISHOP', 'CA'], ['FRANKLIN', 'TN'], ['FRANKLIN', 'MA'], ['', 'CA'], ['X', 'California']].map(([city, st]) => ({ city, st }));
  assert.deepEqual(shared(rows), [{ city: 'Springfield', states: ['IL', 'MA', 'MO'] }]);
  assert.deepEqual(shared(rows, 2).map(x => x.city), ['Franklin', 'Springfield']);
});

test('the right town counts only with its own name, its own state, and as a town', () => {
  const T = (name, st, osmKey = 'place') => ({ name, st, osmKey }), il = T('Springfield', 'IL'), mo = T('Springfield', 'MO'), st = T('Springfield Street', 'IL', 'highway');
  assert.deepEqual(judge('Springfield', 'IL', [il, mo]), { first: true, listed: true, ordered: true, otherStateFirst: false });
  assert.deepEqual(judge('Springfield', 'IL', [mo, il]), { first: false, listed: true, ordered: true, otherStateFirst: true }, 'Missouri first; typed state first fixes it');
  assert.deepEqual(judge('Springfield', 'IL', [mo, st, il]), { first: false, listed: true, ordered: false, otherStateFirst: true }, 'a street in Illinois comes before the town, so ordering alone does not fix it');
  assert.deepEqual(judge('Springfield', 'IL', [mo]), { first: false, listed: false, ordered: false, otherStateFirst: true });
});

test('a full run prints a fingerprint, one row per pair and the totals', async () => {
  const fetch = async u => { u = new URL(String(u));
    if (u.hostname === 'services.arcgis.com') return new Response(JSON.stringify({ features: u.searchParams.get('resultOffset') ? [] : [['SPRINGFIELD', 'IL'], ['SPRINGFIELD', 'MO'], ['SPRINGFIELD', 'MA']].map(([CITY, STABR]) => ({ attributes: { CITY, STABR } })) }));
    if (u.hostname === 'photon.komoot.io') { const st = /, (\w\w)$/.exec(u.searchParams.get('q'))[1];
      return new Response(JSON.stringify({ features: ['Missouri', st === 'IL' ? 'Illinois' : 'Massachusetts'].map(state => ({ properties: { name: 'Springfield', state, countrycode: 'US', osm_key: 'place', osm_value: 'city' }, geometry: { coordinates: [-90, 39] } })) })); }
    throw Error('unexpected host ' + u.hostname); };
  const logs = []; await main(['--count', '3'], { fetch, log: x => logs.push(x), sleep: async () => {} }); const out = logs.join('\n');
  assert.match(out, /TOWNS SAMPLE: 3 of 3 \(town, state\) pairs from 1 town names shared by 3\+ states, out of 3 library outlets · fingerprint [0-9a-f]{12}/);
  assert.match(out, /ROW-TOWN \{"q":"Springfield, IL","states":3,"first":false,"listed":true,"ordered":true,"otherStateFirst":true/);
  assert.match(out, /TOWNS \| \{"asked":3,"first":1,"listed":3,"ordered":3,"otherStateFirst":2,"noAnswer":0\}/);
});
