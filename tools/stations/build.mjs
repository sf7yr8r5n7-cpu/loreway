// Builds dist/stations.js: U.S. Amtrak train stations, so "Amtrak Reno" or "Truckee train station" finds the station with nothing
// sent anywhere, offline too. The national named-places sweep (#60) found the free map search put the right station first for 11 of 25
// (for "Maricopa Amtrak Station, AZ" it listed Flagstaff's); the whole list is 563 stations, about 28 KB.
//
//   node tools/stations/build.mjs            write dist/stations.js
//   node tools/stations/build.mjs --check    rebuild and compare with the committed file (CI); on a difference, print the new file
//
// Source: Amtrak stations from the U.S. DOT National Transportation Atlas Database (NTAD Amtrak Stations), a U.S. government work
// available for unrestricted public use. Kept: stations served by trains; bus-only and curbside stops are left out. Amtrak's own
// three-letter station codes are not kept: several are also airport codes ("LAX" is Los Angeles Union Station), and a typed code
// means the airport (#67).
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createHash } from 'node:crypto';

export const URL = 'https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/NTAD_Amtrak_Stations/FeatureServer/0/query';
const FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist/stations.js');
const ok = v => v !== null && v !== undefined && String(v).trim() !== '';
// "SAN LUIS OBISPO" → San Luis Obispo; a name already in mixed case is kept as written ("McGregor", "DeLand")
export const town = s => { const t = String(s || '').trim().replace(/\s+/g, ' ');
  return t === t.toUpperCase() ? t.toLowerCase().replace(/(^|[\s\-/.'])([a-z])/g, (_, a, b) => a + b.toUpperCase()).replace(/\bMc([a-z])/g, (_, c) => 'Mc' + c.toUpperCase()) : t; };
// The service type decides (StnType TRAIN or BUS); where it's missing, a bus or curbside facility type leaves the stop out.
export const trainStop = a => ok(a.City) && ok(a.State) && (ok(a.StnType) ? String(a.StnType).trim().toUpperCase() === 'TRAIN' : !/bus|curb/i.test(String(a.StaType || '')))
  && a.lat !== null && a.lon !== null && isFinite(a.lat) && isFinite(a.lon) && +a.lat !== 0;

// One row per station: [name, town, state, latitude, longitude]. A town with one station gets "<Town> Amtrak Station". A town with more
// than one names each by its own facility name ("Boston South Station (Amtrak)", "Sacramento Valley Station (Amtrak)"), or by its
// street address where the source gives no name ("Los Angeles Amtrak Station (8775 Wilbur Ave)"), so no two names are the same.
export function rowsFrom(features) {
  const rows = [];
  for (const f of features) { const a = f.attributes || {}; if (!trainStop(a)) continue;
    rows.push({ town: town(a.City), st: String(a.State).trim().toUpperCase(), own: String(a.StationFacilityName || '').trim() || String(a.Name || '').trim(), street: String(a.Address1 || '').trim(), lat: +(+a.lat).toFixed(5), lon: +(+a.lon).toFixed(5), raw: a }); }
  // the same station listed twice (two rows within about 100 m in one town) is kept once
  for (let i = rows.length - 1; i > 0; i--) if (rows.slice(0, i).some(r => r.town === rows[i].town && r.st === rows[i].st && Math.abs(r.lat - rows[i].lat) < 0.001 && Math.abs(r.lon - rows[i].lon) < 0.001)) rows.splice(i, 1);
  const per = new Map(); for (const r of rows) { const k = r.town + '|' + r.st; per.set(k, (per.get(k) || 0) + 1); }
  const named = r => per.get(r.town + '|' + r.st) < 2 ? r.town + ' Amtrak Station'
    : r.own ? (r.own.toLowerCase().includes(r.town.toLowerCase()) ? r.own : r.town + ' ' + r.own) + ' (Amtrak)'
    : r.town + ' Amtrak Station' + (r.street ? ` (${r.street})` : '');
  const out = rows.map(r => [named(r), r.town, r.st, r.lat, r.lon]);
  rowsFrom.raw = rows.filter(r => per.get(r.town + '|' + r.st) > 1).map(r => ({ town: r.town, st: r.st, Name: r.raw.Name, StationFacilityName: r.raw.StationFacilityName, StationAliases: r.raw.StationAliases, Address1: r.raw.Address1, StaType: r.raw.StaType }));
  // still two stations with one name (the source gives no other name): keep both, numbered by position from north to south
  const seen = new Map(); for (const r of out) { const k = r[0] + '|' + r[2]; seen.set(k, [...(seen.get(k) || []), r]); }
  for (const g of seen.values()) if (g.length > 1) g.sort((x, y) => y[3] - x[3]).forEach((r, i) => { r[0] = r[0].replace(/ Amtrak Station$/, ` Amtrak Station (${i ? 'south' : 'north'}${g.length > 2 && i ? ' ' + i : ''})`); });
  return out.sort((x, y) => x[2] < y[2] ? -1 : x[2] > y[2] ? 1 : x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0);
}
export function fileText(rows) {
  return '// U.S. Amtrak train stations, from the U.S. DOT National Transportation Atlas Database (NTAD Amtrak Stations, public domain).\n'
    + '// Built by tools/stations/build.mjs; do not edit by hand. [name, town, state, latitude, longitude]\n'
    + 'window.LW_STATIONS=[\n' + rows.map(r => JSON.stringify(r)).join(',\n') + '\n];\n';
}
export async function fetchAll(fetch, log = () => {}) {
  const q = new URLSearchParams({ f: 'json', where: '1=1', outFields: '*', returnGeometry: 'false', orderByFields: 'OBJECTID', resultRecordCount: '2000' });
  const r = await fetch(URL + '?' + q, { signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'loreway-stations/1.0' } });
  if (!r.ok) throw Error('HTTP ' + r.status); const j = await r.json(); if (j.error) throw Error('service error ' + (j.error.code || ''));
  log(`fields: ${(j.fields || []).map(f => f.name).join(', ')}`);
  return j.features || [];
}
export async function main(argv, { fetch = globalThis.fetch, log = console.log } = {}) {
  const features = await fetchAll(fetch, log), rows = rowsFrom(features), text = fileText(rows), fp = createHash('sha256').update(text).digest('hex').slice(0, 12);
  const skipped = features.length - rows.length, kinds = {}; for (const f of features) { const a = f.attributes || {}, k = `${a.StnType || '?'} / ${a.StaType || '?'}`; kinds[k] = (kinds[k] || 0) + 1; }
  log(`${features.length} rows from the source, ${rows.length} train stations kept, ${skipped} left out; kinds: ${JSON.stringify(kinds)}`);
  for (const r of rowsFrom.raw || []) log(`more than one station in a town: ${JSON.stringify(r)}`);
  for (const r of rows.filter(r => r[0] !== r[1] + ' Amtrak Station')) log(`named: ${JSON.stringify(r)}`);
  if (rows.length < 400) { log(`Only ${rows.length} stations came back; refusing to write a short list.`); return 1; }
  if (argv.includes('--check')) {
    const old = fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8') : '';
    if (old === text) { log(`dist/stations.js matches the NTAD data: ${rows.length} stations, fingerprint ${fp}`); return 0; }
    log(`dist/stations.js differs from the NTAD data (${rows.length} stations, fingerprint ${fp}). New file:`);
    log('-----BEGIN STATIONS-----'); log(text.trimEnd()); log('-----END STATIONS-----'); return 1;
  }
  fs.writeFileSync(FILE, text); log(`wrote dist/stations.js: ${rows.length} stations, fingerprint ${fp}`); return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
