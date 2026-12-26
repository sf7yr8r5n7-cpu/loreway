// Offline tests for the airport list builder: no network.
import test from 'node:test'; import assert from 'node:assert/strict';
import { airportName, rowsFrom, fileText, main } from './build.mjs';

test('FAA names read the way people say them', () => {
  assert.equal(airportName('LOS ANGELES INTL'), 'Los Angeles International Airport');
  assert.equal(airportName('MC CARRAN INTL'), 'McCarran International Airport');
  assert.equal(airportName("CHICAGO O'HARE INTL"), "Chicago O'Hare International Airport");
  assert.equal(airportName('BILL AND HILLARY CLINTON NATL/ADAMS FLD'), 'Bill and Hillary Clinton National/Adams Field');
  assert.equal(airportName('EASTERN SIERRA RGNL'), 'Eastern Sierra Regional Airport');
  assert.equal(airportName('ALBUQUERQUE INTL SUNPORT'), 'Albuquerque International Sunport'); assert.equal(airportName('RONALD REAGAN WASHINGTON NTL'), 'Ronald Reagan Washington National Airport');
});

test('only airline airports with a three-letter code and a position are kept, one per code, sorted', () => {
  const A = (id, name, far, lat = 37, lon = -118) => ({ attributes: { ARPT_ID: id, ARPT_NAME: name, CITY: 'BISHOP', STATE_CODE: 'CA', FAR_139_TYPE_CODE: far, LAT_DECIMAL: lat, LONG_DECIMAL: lon } });
  const rows = rowsFrom([A('LAX', 'LOS ANGELES INTL', 'I E S 05/1973', 33.942495, -118.408065), A('BIH', 'EASTERN SIERRA RGNL', 'I C S 05/1973', 37.373056, -118.363611), A('O26', 'LONE PINE', 'I A S'), A('L71', 'LAKE ARROWHEAD', ''), A('XYZ', 'NO SERVICE', ' '), A('TST', 'NO POSITION', 'I A S', NaN, NaN)]);
  assert.deepEqual(rows, [['BIH', 'Eastern Sierra Regional Airport', 'Bishop', 'CA', 37.37306, -118.36361], ['LAX', 'Los Angeles International Airport', 'Bishop', 'CA', 33.9425, -118.40806]]);
  const t = fileText(rows); assert.match(t, /^\/\/ U\.S\. airline airports/); assert.match(t, /window\.LW_AIRPORTS=\[\n\["BIH",/); assert.ok(t.endsWith('];\n'));
});

test('a short answer from the service is never written', async () => {
  const logs = [], fetch = async () => new Response(JSON.stringify({ features: [{ attributes: { ARPT_ID: 'LAX', ARPT_NAME: 'LOS ANGELES INTL', FAR_139_TYPE_CODE: 'I E S', LAT_DECIMAL: 33.9, LONG_DECIMAL: -118.4 } }] }));
  assert.equal(await main([], { fetch, log: x => logs.push(x) }), 1); assert.match(logs.join('\n'), /Only 1 airports came back; refusing to write a short list/);
});
