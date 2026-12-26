// No network: the source's replies are fixtures in its documented shape.
import test from 'node:test';
import assert from 'node:assert/strict';
import { town, trainStop, rowsFrom, fileText, main } from './build.mjs';
const F = a => ({ attributes: a });

test('town names: upper case is written normally, mixed case is kept', () => {
  assert.equal(town('SAN LUIS OBISPO'), 'San Luis Obispo'); assert.equal(town('MCGREGOR'), 'McGregor'); assert.equal(town('DeLand'), 'DeLand');
  assert.equal(town('  Truckee '), 'Truckee'); assert.equal(town('WINSTON-SALEM'), 'Winston-Salem');
});
test('only stops served by trains are kept', () => {
  assert.ok(trainStop({ City: 'Reno', State: 'NV', StaType: 'Station Building (with waiting room)', StnType: 'TRAIN', lat: 39.5285, lon: -119.8131 }));
  assert.ok(!trainStop({ City: 'Bishop', State: 'CA', StaType: 'Curbside Bus Stop only (no shelter)', StnType: 'BUS', lat: 37.36, lon: -118.39 }));
  assert.ok(trainStop({ City: 'Hope', State: 'AR', StaType: 'Curbside Bus Stop only (no shelter)', StnType: 'TRAIN', lat: 33.67, lon: -93.59 }), 'the service type decides');
  assert.ok(!trainStop({ City: 'Elko', State: 'NV', StaType: 'Curbside Bus Stop only (no shelter)', lat: 40.83, lon: -115.76 }), 'without a service type, a curbside stop is left out');
  assert.ok(!trainStop({ City: 'Reno', State: 'NV', StnType: 'TRAIN', lat: null, lon: -119.8 }));
  assert.ok(!trainStop({ City: '', State: 'NV', StnType: 'TRAIN', lat: 39.5, lon: -119.8 }));
});
test('rows: one name per station, never two identical names in a state', () => {
  const rows = rowsFrom([
    F({ City: 'RENO', State: 'NV', StationName: 'Reno, NV', StnType: 'TRAIN', lat: 39.528523, lon: -119.813195 }),
    F({ City: 'Philadelphia', State: 'PA', StationFacilityName: 'William H Gray III 30th St. Sta.', StnType: 'TRAIN', lat: 39.9557, lon: -75.182 }),
    F({ City: 'Philadelphia', State: 'PA', StationFacilityName: ' ', Name: ' ', Address1: '2900 North Broad Street', StnType: 'TRAIN', lat: 39.9973, lon: -75.155 }),
    F({ City: 'Sacramento', State: 'CA', StationFacilityName: 'Sacramento Valley Station', StnType: 'TRAIN', lat: 38.584, lon: -121.5007 }),
    F({ City: 'Sacramento', State: 'CA', StationFacilityName: ' ', Address1: '6900 Airport Boulevard', StnType: 'TRAIN', lat: 38.69258, lon: -121.58869 }),
    F({ City: 'Lakeland', State: 'FL', StnType: 'TRAIN', lat: 28.0456, lon: -81.95187 }),
    F({ City: 'Lakeland', State: 'FL', StnType: 'TRAIN', lat: 28.0456, lon: -81.95187 }),
    F({ City: 'Springfield', State: 'IL', StationName: 'Springfield, IL', StnType: 'TRAIN', lat: 39.8027, lon: -89.6517 }),
    F({ City: 'Springfield', State: 'MA', StationName: 'Springfield, MA', StnType: 'TRAIN', lat: 42.1065, lon: -72.5933 }),
    F({ City: 'Twin', State: 'XX', StationName: 'Twin, XX', StnType: 'TRAIN', lat: 40, lon: -100 }),
    F({ City: 'Twin', State: 'XX', StationName: 'Twin, XX', StnType: 'TRAIN', lat: 41, lon: -100 }),
    F({ City: 'Bishop', State: 'CA', StationName: 'Bishop, CA', StnType: 'BUS', StaType: 'Curbside Bus Stop', lat: 37.36, lon: -118.39 })]);
  assert.deepEqual(rows, [
    ['Sacramento Amtrak Station (6900 Airport Boulevard)', 'Sacramento', 'CA', 38.69258, -121.58869],
    ['Sacramento Valley Station (Amtrak)', 'Sacramento', 'CA', 38.584, -121.5007],
    ['Lakeland Amtrak Station', 'Lakeland', 'FL', 28.0456, -81.95187],
    ['Springfield Amtrak Station', 'Springfield', 'IL', 39.8027, -89.6517],
    ['Springfield Amtrak Station', 'Springfield', 'MA', 42.1065, -72.5933],
    ['Reno Amtrak Station', 'Reno', 'NV', 39.52852, -119.81319],
    ['Philadelphia Amtrak Station (2900 North Broad Street)', 'Philadelphia', 'PA', 39.9973, -75.155],
    ['Philadelphia William H Gray III 30th St. Sta. (Amtrak)', 'Philadelphia', 'PA', 39.9557, -75.182],
    ['Twin Amtrak Station (north)', 'Twin', 'XX', 41, -100],
    ['Twin Amtrak Station (south)', 'Twin', 'XX', 40, -100]]);
  assert.match(fileText(rows), /^\/\/ U\.S\. Amtrak train stations[^\n]*\n\/\/ Built by tools\/stations\/build\.mjs[^\n]*\nwindow\.LW_STATIONS=\[\n\["Sacramento Amtrak Station \(6900 Airport Boulevard\)"/);
});
test('a short reply is refused, so a broken source never empties the list', async () => {
  const logs = [], fetch = async () => new Response(JSON.stringify({ fields: [{ name: 'City' }], features: [F({ City: 'Reno', State: 'NV', StnType: 'TRAIN', lat: 39.5, lon: -119.8 })] }));
  assert.equal(await main(['--check'], { fetch, log: x => logs.push(x) }), 1); assert.match(logs.join('\n'), /Only 1 stations came back; refusing to write a short list/);
});
