// Builds dist/airports.js: U.S. airline airports by their three-letter code, so "LAX" or "bih" finds the airport with nothing sent anywhere.
// The national named-places sweep (#60) found that the free map search misses almost every airport code (1 of 25).
//
//   node tools/airports/build.mjs            write dist/airports.js
//   node tools/airports/build.mjs --check    rebuild and compare with the committed file (CI); on a difference, print the new file
//
// Source: FAA NASR airport data via the U.S. DOT National Transportation Atlas Database (NTAD Aviation Facilities), a U.S. government
// work available for unrestricted public use. Kept: public-use airports (SITE_TYPE_CODE 'A', FACILITY_USE_CODE 'PU') certificated for
// airline service (FAR_139_TYPE_CODE set) whose FAA location identifier is three letters; for almost every U.S. airline airport it is
// also the airline code.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createHash } from 'node:crypto';

export const URL = 'https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/NTAD_Aviation_Facilities/FeatureServer/0/query';
const FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist/airports.js');
const ABBR = { RGNL: 'Regional', INTL: 'International', MUNI: 'Municipal', MEML: 'Memorial', CO: 'County', CNTY: 'County', ARPT: 'Airport', FLD: 'Field', APT: 'Airport', ARPK: 'Airpark', NATL: 'National', NTL: 'National', WM: 'William', MTN: 'Mountain', MT: 'Mount', FT: 'Fort', ST: 'St.', SAN: 'San', GTR: 'Greater', JNT: 'Joint', HBR: 'Harbor', HEL: 'Heliport', NAS: 'NAS', AFB: 'AFB', ARB: 'ARB', JRB: 'JRB', NW: 'Northwest', SW: 'Southwest', NE: 'Northeast', SE: 'Southeast', N: 'North', S: 'South', E: 'East', W: 'West' };
const SMALL = new Set(['AND', 'OF', 'THE', 'AT']);
const word = (w, i) => ABBR[w] || (i && SMALL.has(w) ? w.toLowerCase() : w !== 'MC' && /^[A-Z]{2,3}$/.test(w) && /[^AEIOUY]{3}|^[^AEIOUY]{2}$/.test(w) ? w : w.charAt(0) + w.slice(1).toLowerCase());
// "MC CARRAN" is McCarran; "NATL/ADAMS FLD" is National/Adams Field; "BILL AND HILLARY" keeps a small "and"
export const nice = s => String(s || '').trim().replace(/\bMC\s+(?=[A-Z])/g, 'MC').split(/\s+/).filter(Boolean)
  .map((x, i) => x.split(/([-/])/).map(p => p === '-' || p === '/' ? p : /^MC[A-Z]{2,}$/.test(p) ? 'Mc' + p.charAt(2) + p.slice(3).toLowerCase() : word(p, i)).join('')).join(' ').replace(/\bO'([a-z])/g, (_, c) => "O'" + c.toUpperCase());
export const airportName = n => { const w = nice(n); return /\b(Airport|Field|Airpark|Airfield|Heliport|Sunport|Jetport|NAS|AFB|ARB|JRB)\b/.test(w) ? w : w + ' Airport'; };

export function rowsFrom(features) {
  const out = new Map();
  for (const f of features) { const a = f.attributes || {}, code = String(a.ARPT_ID || '').trim();
    if (!/^[A-Z]{3}$/.test(code) || !String(a.FAR_139_TYPE_CODE || '').trim() || !isFinite(a.LAT_DECIMAL) || !isFinite(a.LONG_DECIMAL)) continue;
    out.set(code, [code, airportName(a.ARPT_NAME), nice(a.CITY), String(a.STATE_CODE || '').trim(), +(+a.LAT_DECIMAL).toFixed(5), +(+a.LONG_DECIMAL).toFixed(5)]); }
  return [...out.values()].sort((x, y) => x[0] < y[0] ? -1 : 1);
}
export function fileText(rows) {
  return '// U.S. airline airports by three-letter code, from FAA NASR via the U.S. DOT National Transportation Atlas Database (public domain).\n'
    + '// Built by tools/airports/build.mjs; do not edit by hand. [code, name, city, state, latitude, longitude]\n'
    + 'window.LW_AIRPORTS=[\n' + rows.map(r => JSON.stringify(r)).join(',\n') + '\n];\n';
}
export async function fetchAll(fetch) {
  const all = [];
  for (let page = 0; page < 6; page++) {
    const q = new URLSearchParams({ f: 'json', where: "SITE_TYPE_CODE='A' AND FACILITY_USE_CODE='PU'", outFields: 'ARPT_ID,ARPT_NAME,CITY,STATE_CODE,FAR_139_TYPE_CODE,LAT_DECIMAL,LONG_DECIMAL',
      returnGeometry: 'false', orderByFields: 'OBJECTID', resultRecordCount: '2000', ...(page ? { resultOffset: String(page * 2000) } : {}) });
    const r = await fetch(URL + '?' + q, { signal: AbortSignal.timeout(30000), headers: { 'user-agent': 'loreway-airports/1.0' } });
    if (!r.ok) throw Error('HTTP ' + r.status); const j = await r.json(); if (j.error) throw Error('service error ' + (j.error.code || ''));
    all.push(...(j.features || [])); if ((j.features || []).length < 2000) break;
  }
  return all;
}
export async function main(argv, { fetch = globalThis.fetch, log = console.log } = {}) {
  const rows = rowsFrom(await fetchAll(fetch)), text = fileText(rows), fp = createHash('sha256').update(text).digest('hex').slice(0, 12);
  if (rows.length < 300) { log(`Only ${rows.length} airports came back; refusing to write a short list.`); return 1; }
  if (argv.includes('--check')) {
    const old = fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8') : '';
    if (old === text) { log(`dist/airports.js matches the FAA data: ${rows.length} airports, fingerprint ${fp}`); return 0; }
    log(`dist/airports.js differs from the FAA data (${rows.length} airports, fingerprint ${fp}). New file:`);
    log('-----BEGIN AIRPORTS-----'); log(text.trimEnd()); log('-----END AIRPORTS-----'); return 1;
  }
  fs.writeFileSync(FILE, text); log(`wrote dist/airports.js: ${rows.length} airports, fingerprint ${fp}`); return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
