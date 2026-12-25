// Named-places sweep: can the map search the live site uses (Photon) find the places a traveller types by name? Evaluation only.
//
//   node tools/address-eval/places.mjs [--per-kind N] [--seed N]
//
// Places, all public U.S. government data, sampled at random (seeded) across the country:
//   airport          public-use airports, FAA NASR via the U.S. DOT National Transportation Atlas Database (NTAD Aviation Facilities)
//   train station    Amtrak stations (NTAD Amtrak Stations), bus-only stops left out
//   campground,      U.S. Forest Service recreation sites (EDW Recreation Sites)
//   trailhead
//   visitor center,  National Park Service public points of interest
//   museum
// A place counts as found when a Photon entry with the same name lies within the kind's distance of the source's own position.
// Free service only (Photon). No key is read. These are public places, so each row may be printed.
import { adapters } from './providers.mjs';
import { feet } from './grade.mjs';
import { createHash } from 'node:crypto'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

export const SOURCES = {
  airport: { url: 'https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/NTAD_Aviation_Facilities/FeatureServer/0/query', miles: 2,
    params: { where: "SITE_TYPE_CODE='A' AND FACILITY_USE_CODE='PU'", outFields: 'ARPT_NAME,CITY,STATE_CODE,LAT_DECIMAL,LONG_DECIMAL', returnGeometry: 'false', resultRecordCount: '2000' }, order: 'OBJECTID', pages: 4 },
  'train station': { url: 'https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/NTAD_Amtrak_Stations/FeatureServer/0/query', miles: 1,
    params: { where: '1=1', outFields: 'StationName,City,State,StaType,StnType,lat,lon', returnGeometry: 'false', resultRecordCount: '2000' }, order: 'OBJECTID', pages: 1 },
  campground: { url: 'https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query', miles: 1,
    params: { where: "site_type='CAMPGROUND'", outFields: 'site_name,public_site_name,states_spanned,latitude,longitude', returnGeometry: 'false', resultRecordCount: '2000' }, order: 'objectid', pages: 3 },
  trailhead: { url: 'https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query', miles: 1,
    params: { where: "site_type='TRAILHEAD'", outFields: 'site_name,public_site_name,states_spanned,latitude,longitude', returnGeometry: 'false', resultRecordCount: '2000' }, order: 'objectid', pages: 5 },
  'visitor center': { url: 'https://mapservices.nps.gov/arcgis/rest/services/NationalDatasets/NPS_Public_POIs/FeatureServer/0/query', miles: 1,
    params: { where: "POITYPE='Visitor Center'", outFields: 'POINAME,UNITNAME', outSR: '4326', returnGeometry: 'true', resultRecordCount: '2000' }, order: 'OBJECTID', pages: 1 },
  museum: { url: 'https://mapservices.nps.gov/arcgis/rest/services/NationalDatasets/NPS_Public_POIs/FeatureServer/0/query', miles: 1,
    params: { where: "POITYPE='Museum'", outFields: 'POINAME,UNITNAME', outSR: '4326', returnGeometry: 'true', resultRecordCount: '2000' }, order: 'OBJECTID', pages: 1 },
};

const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const title = s => String(s || '').toLowerCase().replace(/(^|[\s\-/(])([a-z])/g, (_, a, b) => a + b.toUpperCase()).trim();
const ok = x => x !== null && x !== undefined && String(x).trim() !== '';
// FAA names are short and upper case: "EASTERN SIERRA RGNL" is typed as "Eastern Sierra Regional Airport".
const FAA = { RGNL: 'Regional', INTL: 'International', MUNI: 'Municipal', MEML: 'Memorial', CO: 'County', ARPT: 'Airport', FLD: 'Field', CNTY: 'County', APT: 'Airport', ARPK: 'Airpark' };
export function airportName(n) { const w = String(n || '').split(/\s+/).filter(Boolean).map(x => FAA[x.toUpperCase()] || title(x)).join(' '); return /\b(Airport|Field|Airpark|Airfield|Strip|Base)\b/i.test(w) ? w : w + ' Airport'; }
const ST = /\b(A[KLRZ]|C[AOT]|D[CE]|FL|GA|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|PA|PR|RI|S[CD]|T[NX]|UT|V[AIT]|W[AIVY])\b/;

// A source row → { kind, name (as typed), q (the query), st, lat, lon }, or null when it can't be typed or placed.
export function entry(kind, a, geom) {
  if (kind === 'airport') { if (!ok(a.ARPT_NAME) || !isFinite(a.LAT_DECIMAL) || !isFinite(a.LONG_DECIMAL)) return null; const name = airportName(a.ARPT_NAME), st = String(a.STATE_CODE || '');
    return { kind, name, q: [name, title(a.CITY), st].filter(ok).join(', '), st, lat: +a.LAT_DECIMAL, lon: +a.LONG_DECIMAL }; }
  if (kind === 'train station') { if (!ok(a.StationName) || /bus|curb/i.test(`${a.StaType} ${a.StnType}`) || !isFinite(a.lat) || !isFinite(a.lon)) return null; const name = title(a.StationName), st = String(a.State || '');
    return { kind, name, q: [/station/i.test(name) ? name : name + ' Amtrak Station', st && a.City && !name.toLowerCase().includes(String(a.City).toLowerCase()) ? title(a.City) : '', st].filter(ok).join(', '), st, lat: +a.lat, lon: +a.lon }; }
  if (kind === 'campground' || kind === 'trailhead') { const raw = ok(a.public_site_name) ? a.public_site_name : a.site_name; if (!ok(raw) || !isFinite(a.latitude) || !isFinite(a.longitude)) return null;
    const m = ST.exec(String(a.states_spanned || '').toUpperCase()), st = m ? m[1] : '', name = title(raw).replace(/\bCg\b/g, 'Campground').replace(/\bTh\b/g, 'Trailhead');
    return { kind, name, q: [name, st].filter(ok).join(', '), st, lat: +a.latitude, lon: +a.longitude }; }
  if (kind === 'visitor center' || kind === 'museum') { const g = geom || {}; if (!ok(a.POINAME) || !isFinite(g.y) || !isFinite(g.x)) return null; const name = String(a.POINAME).trim();
    return { kind, name, q: [name, ok(a.UNITNAME) && !name.toLowerCase().includes(String(a.UNITNAME).toLowerCase()) ? String(a.UNITNAME).trim() : ''].filter(ok).join(', '), st: '', lat: +g.y, lon: +g.x }; }
  return null;
}

// Names are compared by their telling words: "Kilauea Visitor Center" and "Kīlauea Visitor Center" are the same; "Visitor Center" alone tells nothing.
const STOP = new Set(['the', 'of', 'and', 'at', 'a', 'airport', 'field', 'airpark', 'regional', 'municipal', 'international', 'county', 'station', 'amtrak', 'campground', 'camp', 'trailhead', 'trail', 'head', 'visitor', 'center', 'centre', 'museum', 'national', 'park', 'state', 'historic', 'site', 'area', 'recreation']);
export const tell = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[.'’‘ʻ`´]/g, '').split(/[^a-z0-9]+/).filter(w => w && !STOP.has(w));
export function sameName(a, b) { const A = new Set(tell(a)), B = new Set(tell(b)); if (!A.size || !B.size) return false; let n = 0; for (const w of A) if (B.has(w)) n++; return n / Math.min(A.size, B.size) >= 0.6; }
export function judge(e, res, miles) {
  const lim = miles * 5280, hit = res.findIndex(r => isFinite(r.lat) && feet(e.lat, e.lon, r.lat, r.lon) <= lim && sameName(e.name, r.name || r.street));
  if (hit === 0) return 'found first'; if (hit > 0) return 'found in the list';
  return res.some(r => isFinite(r.lat) && feet(e.lat, e.lon, r.lat, r.lon) <= lim) ? 'only something else nearby' : res.length ? 'not found (other places)' : 'not found (no answer)';
}

async function arc(fetch, url, params, ms = 30000) {
  const r = await fetch(url + '?' + new URLSearchParams({ f: 'json', ...params }), { signal: AbortSignal.timeout(ms), headers: { 'user-agent': 'loreway-address-eval/1.0' } });
  if (!r.ok) throw Error('HTTP ' + r.status); const j = await r.json(); if (j.error) throw Error('service error ' + (j.error.code || '') + ' ' + String(j.error.message || '').slice(0, 60)); return j;
}

export async function samplePlaces({ fetch, seed = 20261226, perKind = 25, log = () => {} }) {
  const out = [], cover = {};
  for (const [kind, s] of Object.entries(SOURCES)) {
    const R = rng(seed + kind.length * 7919), rows = [], c = cover[kind] = { rows: 0, sampled: 0, error: '' };
    try { for (let p = 0; p < s.pages; p++) { const j = await arc(fetch, s.url, { ...s.params, orderByFields: s.order, ...(p ? { resultOffset: String(p * 2000) } : {}) });
        const f = j.features || []; for (const x of f) { const e = entry(kind, x.attributes || {}, x.geometry); if (e) rows.push(e); } if (f.length < 2000) break; } }
    catch (e) { c.error = String(e && e.message || e).slice(0, 100); }
    c.rows = rows.length; const seen = new Set();
    while (c.sampled < perKind && rows.length) { const e = rows.splice(Math.floor(R() * rows.length), 1)[0], k = e.q.toLowerCase(); if (seen.has(k)) continue; seen.add(k); out.push(e); c.sampled++; }
    log(`SAMPLE ${kind}: ${c.sampled} of ${c.rows} usable rows${c.error ? ` (source error: ${c.error})` : ''}`);
  }
  return { list: out, cover };
}

export async function main(argv, { fetch = globalThis.fetch, log = console.log, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
  const P = adapters({ fetch, env: {}, budgets: {} }), S = await samplePlaces({ fetch, seed: +opt('seed', 20261226), perKind: +opt('per-kind', 25), log });
  log(`PLACES SAMPLE: ${S.list.length} places · fingerprint ${createHash('sha256').update(S.list.map(e => e.kind + '|' + e.q).sort().join('\n')).digest('hex').slice(0, 12)}`);
  const T = {}, add = (k, v) => { const x = T[k] ||= { asked: 0 }; x.asked++; x[v] = (x[v] || 0) + 1; };
  for (const e of S.list) {
    let res = null; for (let i = 0; i < 2 && !res; i++) { try { res = await P.photon.suggest(e.q); } catch { await sleep(2500); } await sleep(P.photon.gap); }
    const v = res ? judge(e, res, SOURCES[e.kind].miles) : 'no answer (service)';
    add(e.kind, v); add('ALL', v);
    log('ROW-PLACE ' + JSON.stringify({ kind: e.kind, q: e.q, result: v, first: res && res[0] ? [res[0].name || res[0].street, res[0].city, res[0].st].filter(Boolean).join(', ') : '' }));
  }
  for (const k in T) log(`PLACES | ${k} | ${JSON.stringify(T[k])}`);
  const a = T.ALL || { asked: 0 }, pct = k => a.asked ? `${a[k] || 0}/${a.asked} (${Math.round(100 * (a[k] || 0) / a.asked)}%)` : 'n/a';
  log(`PLACES SUMMARY found first ${pct('found first')}; found in the list ${pct('found in the list')}; only something else nearby ${pct('only something else nearby')}`);
  return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
