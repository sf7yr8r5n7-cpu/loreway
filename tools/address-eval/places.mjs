// Named-places sweep: can the map search the live site uses (Photon) find the places a traveller types by name? Evaluation only.
//
//   node tools/address-eval/places.mjs [--per-kind N] [--seed N]
//
// Places, all public U.S. government data, sampled at random (seeded) across the country:
//   airport          public-use airports, FAA NASR via the U.S. DOT National Transportation Atlas Database (NTAD Aviation Facilities)
//   airport code     the same list's airline airports (FAA Part 139 certificated), typed by their three-letter code ("BIH", "LAX")
//   train station    Amtrak stations (NTAD Amtrak Stations), bus-only stops left out
//   campground,      U.S. Forest Service recreation sites (EDW Recreation Sites)
//   trailhead
//   visitor center,  National Park Service public points of interest
//   museum
// A place counts as found when a Photon entry with the same name lies within the kind's distance of the source's own position.
// This measures discovery (the right place is offered), not location: being near the source's position does not make a returned
// position exact, and nothing here may be used to treat one as exact (Mike's answer to question 3, Dec 26).
// For decision 7 (lists kept on the device, as #67 does for airports), each list's size is printed as such a list would ship:
// [name, state, latitude, longitude] per place, positions to 4 decimals (about 11 m), plain and compressed.
// Free service only (Photon). No key is read. These are public places, so each row may be printed.
import { adapters } from './providers.mjs';
import { feet } from './grade.mjs';
import { createHash } from 'node:crypto'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { gzipSync } from 'node:zlib';

export const SOURCES = {
  airport: { url: 'https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/NTAD_Aviation_Facilities/FeatureServer/0/query', miles: 2,
    params: { where: "SITE_TYPE_CODE='A' AND FACILITY_USE_CODE='PU'", outFields: 'ARPT_NAME,ARPT_ID,FAR_139_TYPE_CODE,CITY,STATE_CODE,LAT_DECIMAL,LONG_DECIMAL', returnGeometry: 'false', resultRecordCount: '2000' }, order: 'OBJECTID', pages: 4 },
  'airport code': { from: 'airport', miles: 3 },
  'train station': { url: 'https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/NTAD_Amtrak_Stations/FeatureServer/0/query', miles: 1,
    params: { where: '1=1', outFields: 'StationName,City,State,StaType,StnType,lat,lon', returnGeometry: 'false', resultRecordCount: '2000' }, order: 'OBJECTID', pages: 1 },
  campground: { url: 'https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query', miles: 1,
    params: { where: "site_type='CAMPGROUND'", outFields: 'site_name,public_site_name,states_spanned,latitude,longitude', returnGeometry: 'false', resultRecordCount: '2000' }, order: 'objectid', pages: 3 },
  trailhead: { url: 'https://apps.fs.usda.gov/ArcX/rest/services/EDW/EDW_RecInfraRecreationSites_02/MapServer/0/query', miles: 1,
    params: { where: "site_type='TRAILHEAD'", outFields: 'site_name,public_site_name,states_spanned,latitude,longitude', returnGeometry: 'false', resultRecordCount: '2000' }, order: 'objectid', pages: 5 },
  'visitor center': { url: 'https://mapservices.nps.gov/arcgis/rest/services/NationalDatasets/NPS_Public_POIs_Geographic/FeatureServer/0/query', miles: 1,
    params: { where: "POITYPE='Visitor Center'", outFields: 'POINAME,UNITNAME', returnGeometry: 'true', outSR: '4326', resultRecordCount: '1000' }, pages: 1 },
  museum: { url: 'https://mapservices.nps.gov/arcgis/rest/services/NationalDatasets/NPS_Public_POIs_Geographic/FeatureServer/0/query', miles: 1,
    params: { where: "POITYPE='Museum'", outFields: 'POINAME,UNITNAME', returnGeometry: 'true', outSR: '4326', resultRecordCount: '1000' }, pages: 1 },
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
    const code = /^[A-Z]{3}$/.test(String(a.ARPT_ID || '')) && ok(a.FAR_139_TYPE_CODE) ? a.ARPT_ID : '';
    return { kind, name, q: [name, title(a.CITY), st].filter(ok).join(', '), st, lat: +a.LAT_DECIMAL, lon: +a.LONG_DECIMAL, ...(code ? { code } : {}) }; }
  if (kind === 'train station') { if (!ok(a.City) || /bus|curb/i.test(`${a.StaType} ${a.StnType}`) || !isFinite(a.lat) || !isFinite(a.lon)) return null; const name = title(a.City) + ' Amtrak Station', st = String(a.State || '');
    return { kind, name, q: [name, st].filter(ok).join(', '), st, lat: +a.lat, lon: +a.lon }; }
  if (kind === 'campground' || kind === 'trailhead') { const raw = ok(a.public_site_name) ? a.public_site_name : a.site_name; if (!ok(raw) || !isFinite(a.latitude) || !isFinite(a.longitude)) return null;
    const m = ST.exec(String(a.states_spanned || '').toUpperCase()), st = m ? m[1] : '';
    const name = title(String(raw).replace(/\([^)]*\)/g, ' ')).replace(/\bCg\b/g, 'Campground').replace(/\bTh\b/g, 'Trailhead').replace(/\b(Trailhead|Campground)\b.*$/, '$1').replace(/\s+/g, ' ').trim();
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
  const lim = miles * 5280, area = r => r.osmKey === 'place' || r.osmKey === 'boundary', hit = res.findIndex(r => isFinite(r.lat) && !area(r) && feet(e.lat, e.lon, r.lat, r.lon) <= lim && sameName(e.name, r.name || r.street));
  if (hit === 0) return 'found first'; if (hit > 0) return 'found in the list';
  return res.some(r => isFinite(r.lat) && feet(e.lat, e.lon, r.lat, r.lon) <= lim) ? 'only something else nearby' : res.length ? 'not found (other places)' : 'not found (no answer)';
}

async function arc(fetch, url, params, ms = 30000, sleep = ms => new Promise(r => setTimeout(r, ms))) {
  const get = () => fetch(url + '?' + new URLSearchParams({ f: 'json', ...params }), { signal: AbortSignal.timeout(ms), headers: { 'user-agent': 'loreway-address-eval/1.0' } });
  let r = await get(); if (r.status >= 500) { await sleep(3000); r = await get(); }
  if (!r.ok) throw Error('HTTP ' + r.status); const j = await r.json(); if (j.error) throw Error('service error ' + (j.error.code || '') + ' ' + String(j.error.message || '').slice(0, 60)); return j;
}

export function listSize(rows) {
  const text = JSON.stringify(rows.map(e => [e.name, e.st, +(+e.lat).toFixed(4), +(+e.lon).toFixed(4)]));
  return { rows: rows.length, kb: Math.round(Buffer.byteLength(text) / 102.4) / 10, gzipKb: Math.round(gzipSync(text).length / 102.4) / 10 };
}
export async function samplePlaces({ fetch, seed = 20261226, perKind = 25, log = () => {} }) {
  const out = [], cover = {}, all = {};
  for (const [kind, s] of Object.entries(SOURCES)) {
    const R = rng(seed + kind.length * 7919), rows = [], c = cover[kind] = { rows: 0, sampled: 0, error: '' };
    if (s.from) { for (const e of all[s.from] || []) if (e.code) rows.push({ ...e, kind, q: e.code }); }
    else try { for (let p = 0; p < s.pages; p++) { const j = await arc(fetch, s.url, { ...s.params, ...(s.order ? { orderByFields: s.order } : {}), ...(p ? { resultOffset: String(p * 2000) } : {}) });
        const f = j.features || []; for (const x of f) { const e = entry(kind, x.attributes || {}, x.geometry); if (e) rows.push(e); } if (f.length < 2000) break; if (p === s.pages - 1) c.more = true; } }
    catch (e) { c.error = String(e && e.message || e).slice(0, 100); }
    all[kind] = rows.slice(); c.rows = rows.length; const seen = new Set();
    if (!s.from && rows.length) { const z = listSize(rows); log(`LIST-SIZE ${kind}: ${z.rows} places${c.more ? ' (the source has more; only the first ' + s.pages * 2000 + ' rows were read)' : ''}, ${z.kb} KB as an on-device list, ${z.gzipKb} KB compressed`); }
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
    const same = (res || []).find(r => isFinite(r.lat) && r.osmKey !== 'place' && r.osmKey !== 'boundary' && sameName(e.name, r.name || r.street));
    log('ROW-PLACE ' + JSON.stringify({ kind: e.kind, q: e.q, result: v, first: res && res[0] ? [res[0].name || res[0].street, res[0].city, res[0].st].filter(Boolean).join(', ') : '', same_name_miles: same ? Math.round(feet(e.lat, e.lon, same.lat, same.lon) / 528) / 10 : null }));
  }
  for (const k in T) log(`PLACES | ${k} | ${JSON.stringify(T[k])}`);
  const a = T.ALL || { asked: 0 }, pct = k => a.asked ? `${a[k] || 0}/${a.asked} (${Math.round(100 * (a[k] || 0) / a.asked)}%)` : 'n/a';
  log(`PLACES SUMMARY found first ${pct('found first')}; found in the list ${pct('found in the list')}; only something else nearby ${pct('only something else nearby')}`);
  return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
