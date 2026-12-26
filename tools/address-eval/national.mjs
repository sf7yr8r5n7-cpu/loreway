// National sweep: every state and DC, urban to remote (evaluation only; the app does not use this folder).
// Separate from the reviewed comparison set in run.mjs, whose fingerprint does not change.
//
//   node tools/address-eval/national.mjs [--route PATH] [--also PATH] [--per-class N] [--homes N] [--seed N]
//
// Addresses, all public records:
//   public buildings  library outlets (central and branch) from the IMLS Public Libraries Survey FY2021, which covers all 50 states
//                     and DC, with official coordinates and an urban-centric locale: city (11-13), suburb (21-23), town (31-33),
//                     rural (41-42), remote (43). One random outlet per locale per state.
//   homes             U.S. DOT National Address Database, from a small window around the state's sampled town and rural (else any)
//                     library, as run.mjs samples small windows (a whole-state count and offset failed in every state). States the
//                     database doesn't cover get none. Held in memory and never printed; only totals leave this program.
// Free services only: Photon (judged by the live site's own rules from route.js) and the Census geocoder. No key is read.
import { grade, best, feet, place } from './grade.mjs';
import { adapters } from './providers.mjs';
import { liveRules } from './run.mjs';
import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createHash } from 'node:crypto';

const HERE = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HERE, '../..');
const LIB = 'https://services.arcgis.com/nzS0F0zdNLvs7nc8/arcgis/rest/services/US_Public_Libraries_2021/FeatureServer/0/query';
const NAD = 'https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/Address_Points_from_National_Address_Database_view/FeatureServer/0/query';
export const STATES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
export const LOCALES = { city: [11, 12, 13], suburb: [21, 22, 23], town: [31, 32, 33], rural: [41, 42], remote: [43] };
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const no = x => x === null || x === undefined || /^(\s*|not stated|unknown|n\/a|none|null)$/i.test(String(x));
const title = s => String(s).toLowerCase().replace(/(^|[\s-])([a-z])/g, (_, a, b) => a + b.toUpperCase());

// A library row → a typed address. Post-office boxes, rural routes and outlets without a street number are skipped.
export function libEntry(a, cls) {
  const addr = String(a.ADDRESS || '').trim(), m = /^(\d+[A-Za-z]?(?:-\d+)?)\s+(.+)$/.exec(addr);
  if (!m || /\b(p\.?\s*o\.?\s*box|box\s+\d|rural route|rr\s*\d|hc\s*\d)\b/i.test(addr) || no(a.CITY) || no(a.STABR)) return null;
  const zip = no(a.ZIP) ? '' : String(a.ZIP).padStart(5, '0').slice(0, 5), city = title(a.CITY), unit = /\b(ste|suite|unit|apt|#)\b/i.test(m[2]) ? 'listed' : '';
  if (unit) return null; // a suite inside a building is a different test (units); kept out of the national sweep
  return { kind: 'public building', cls, hn: m[1], street: m[2].replace(/\s+/g, ' '), cities: [city], st: a.STABR, zip, unit: '',
    lat: +a.LATITUDE, lon: +a.LONGITUD, name: a.LIBNAME, full: `${m[1]} ${m[2].replace(/\s+/g, ' ')}, ${city}, ${a.STABR}${zip ? ' ' + zip : ''}` };
}
export function nadEntry(a) {
  if (no(a.Add_Number) || no(a.StNam_Full) || no(a.State) || !no(a.Unit)) return null;
  const cities = [a.Post_City, a.Inc_Muni, a.Uninc_Comm, a.Census_Plc].filter(x => !no(x)).map(x => title(String(x).replace(/^(city|town|village) of /i, '')));
  if (!cities.length) return null;
  const hn = String(no(a.AddNo_Full) ? a.Add_Number : a.AddNo_Full).trim(), zip = no(a.Zip_Code) ? '' : String(a.Zip_Code).slice(0, 5);
  return { kind: 'home', cls: 'home', hn, street: String(a.StNam_Full).trim(), cities, st: a.State, zip, unit: '', lat: +a.Latitude, lon: +a.Longitude,
    full: `${hn} ${String(a.StNam_Full).trim()}, ${cities[0]}, ${a.State}${zip ? ' ' + zip : ''}` };
}

async function arc(fetch, url, params, ms = 25000) {
  const r = await fetch(url + '?' + new URLSearchParams({ f: 'json', ...params }), { signal: AbortSignal.timeout(ms), headers: { 'user-agent': 'loreway-address-eval/1.0' } });
  if (!r.ok) throw Error('HTTP ' + r.status); const j = await r.json(); if (j.error) throw Error('service error ' + (j.error.code || '')); return j;
}

export async function sampleNational({ fetch, seed = 20261225, perClass = 1, homes = 2, log = () => {} }) {
  const R = rng(seed), H = rng(seed ^ 0x5bd1e995), out = [], cover = {}; // homes have their own stream: changing them never changes the libraries
  for (const st of STATES) {
    const c = cover[st] = { libraries: 0, homes: 0, classes: [], sourceErrors: 0, errors: [] }, here = [];
    const fail = e => { c.sourceErrors++; if (c.errors.length < 2) c.errors.push(String(e && e.message || e).slice(0, 80)); };
    for (const [cls, codes] of Object.entries(LOCALES)) {
      try {
        const j = await arc(fetch, LIB, { where: `STABR='${st}' AND C_OUT_TY IN ('CE','BR') AND LOCALE IN (${codes.join(',')})`, outFields: 'STABR,LIBNAME,ADDRESS,CITY,ZIP,LOCALE,LATITUDE,LONGITUD,GEOSTATUS', returnGeometry: 'false', resultRecordCount: '1000', orderByFields: 'FSCSKEY,FSCS_SEQ' });
        const rows = (j.features || []).map(f => libEntry(f.attributes || {}, cls)).filter(Boolean);
        for (let k = 0; k < perClass && rows.length; k++) { const e = rows.splice(Math.floor(R() * rows.length), 1)[0]; out.push(e); c.libraries++; if (!c.classes.includes(cls)) c.classes.push(cls); here.push(e); }
      } catch (e) { fail(e); }
    }
    if (homes > 0) {
      const spots = [...here.filter(e => e.cls === 'town' || e.cls === 'rural'), ...here.filter(e => e.cls !== 'town' && e.cls !== 'rural')].filter(e => isFinite(e.lat) && isFinite(e.lon));
      for (const sp of spots) {
        if (c.homes >= homes) break;
        try {
          const d = 0.03, j = await arc(fetch, NAD, { where: '1=1', outFields: 'Add_Number,AddNo_Full,StNam_Full,Unit,Inc_Muni,Post_City,Uninc_Comm,Census_Plc,State,Zip_Code,Longitude,Latitude,UUID', returnGeometry: 'false', resultRecordCount: '300', geometryType: 'esriGeometryEnvelope', inSR: '4326', geometry: [sp.lon - d, sp.lat - d, sp.lon + d, sp.lat + d].join(',') });
          const rows = (j.features || []).map(f => nadEntry(f.attributes || {})).filter(e => e && e.st === st);
          if (rows.length) { out.push(rows[Math.floor(H() * rows.length)]); c.homes++; }
        } catch (e) { fail(e); }
      }
    }
    log(`SAMPLE ${st}: ${c.libraries} public buildings (${c.classes.join(', ') || 'none'}), ${c.homes} homes${c.sourceErrors ? `, ${c.sourceErrors} source errors (${c.errors.join('; ')})` : ''}`);
  }
  return { list: out, cover };
}

// What the live site would do with Photon's reply, using its own rules: it uses an address without asking only when exactly one
// distinct result fits exactly. Then, separately, how the chosen result compares with what was typed (strict words).
const asApp = e => ({ addr: true, hn: e.hn, street: e.street, city: e.city, locality: e.locality, district: e.district, st: e.st, postcode: e.zip });
export function liveChoice(q, res, app) {
  const fits = res.filter(e => e.hn && e.street).filter(e => app.addrFit(q, asApp(e)) === 'exact');
  const uniq = fits.filter((e, i) => fits.findIndex(x => x.hn === e.hn && app.toks(x.street).join() === app.toks(e.street).join() && x.zip === e.zip && feet(x.lat, x.lon, e.lat, e.lon) < 1056) === i);
  return uniq.length === 1 ? uniq[0] : null;
}

export async function main(argv, { fetch = globalThis.fetch, env = process.env, log = console.log, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
  const app = liveRules(opt('route', path.join(REPO, 'dist/route.js'))), app2 = opt('also', '') ? liveRules(opt('also', '')) : null;
  const P = adapters({ fetch, env: {}, budgets: {} });
  const S = await sampleNational({ fetch, seed: +opt('seed', 20261225), perClass: +opt('per-class', 1), homes: +opt('homes', 2), log });
  const fp = kind => createHash('sha256').update(S.list.filter(e => e.kind === kind).map(e => e.full).sort().join('\n')).digest('hex').slice(0, 12);
  log(`SAMPLE-FINGERPRINT public buildings ${fp('public building')} · homes ${fp('home')}`);
  log(`NATIONAL SAMPLE: ${S.list.length} addresses (${S.list.filter(e => e.kind === 'public building').length} public buildings, ${S.list.filter(e => e.kind === 'home').length} homes) from ${Object.values(S.cover).filter(c => c.libraries || c.homes).length} of ${STATES.length} states and DC`);
  const T = {}, add = (t, g, p, k) => { const x = ((T[t] ||= {})[g] ||= {})[p] ||= { asked: 0 }; x[k] = (x[k] || 0) + 1; };
  const call = async (p, q) => { for (let i = 0; i < 2; i++) { try { const r = await (p === 'photon' ? P.photon.suggest(q) : P.census.find(q)); await sleep(P[p].gap); return { res: r }; } catch (e) { await sleep(P[p].gap + (i ? 0 : 2000)); } } return { err: 'no answer', res: [] }; };
  const byState = {};
  for (const e of S.list) {
    const typed = { hn: e.hn, street: e.street, unit: '', cities: e.cities, st: e.st, zip: e.zip }, q = e.full, groups = [e.cls, 'ALL ' + e.kind, 'ALL'];
    const ph = await call('photon', q), ce = await call('census', q), bs = byState[e.st] ||= { sampled: 0, live: 0, photon: 0, census: 0, fallback: 0 };
    bs.sampled++;
    const row = {};
    for (const [name, r] of [['photon', ph], ['census', ce]]) {
      const b = best(typed, r.res);
      for (const g of groups) { add('WORDS', g, name, 'asked'); add('WORDS', g, name, r.err ? 'no answer' : b.status); }
      if (!r.err && (b.status === 'exact' || b.status === 'unit unconfirmed')) { const w = place(e, b.e); for (const g of groups) { add('PLACE', g, name, 'asked'); add('PLACE', g, name, w.band); } }
      row[name] = r.err ? 'no answer' : b.status; if (b.status === 'exact') bs[name]++;
    }
    for (const [who, rules] of [['live site', app], ['with the matching fix', app2]]) {
      if (!rules) continue;
      const c = ph.err ? null : liveChoice(q, ph.res, rules), g = c ? grade(typed, c) : null, s = ph.err ? 'no answer' : !c ? 'refused (asks the person)' : g.status === 'exact' ? 'used: exact' : 'used: ' + g.status + ' (wrong)';
      for (const grp of groups) { add('WORDS', grp, who, 'asked'); add('WORDS', grp, who, s); }
      if (who === 'live site') { row.live = s; if (s === 'used: exact') bs.live++; }
    }
    // This branch's fallback: when the live site refuses and Census has the typed address word for word, the person is offered it
    // as an estimated position to confirm. (Census also matches made-up numbers inside real ranges: see the comparison set.)
    const offered = row.live !== 'used: exact' && row.census === 'exact';
    for (const g of groups) { add('WORDS', g, 'live site + Census fallback', 'asked'); add('WORDS', g, 'live site + Census fallback', row.live === 'used: exact' ? 'used: exact' : offered ? 'offered: estimated position, person confirms' : row.live); }
    if (offered) bs.fallback++;
    if (e.kind === 'public building') log('ROW-NATIONAL ' + JSON.stringify({ q, cls: e.cls, ...row }));
    // Why a public building's address wasn't used exactly: the closest entry from each service, with its house number reported only as
    // the same or not (an entry near a library can be someone's home), and how each rule set judged Photon's closest entry.
    if (e.kind === 'public building' && (row.live !== 'used: exact' || row.photon !== 'exact')) {
      const hn = x => String(x || '').toLowerCase().replace(/[^0-9a-z]/g, ''), bp = best(typed, ph.res).e, bc = best(typed, ce.res).e;
      const pick = x => x ? { hn_same: hn(x.hn) === hn(e.hn), street: x.street, city: x.city, locality: x.locality, district: x.district, county: x.county, st: x.st, zip: x.zip } : null;
      const fit = r => bp && bp.hn && bp.street && r ? r.addrFit(q, asApp(bp)) || 'no fit' : null;
      log('MISS-PUBLIC ' + JSON.stringify({ q, cls: e.cls, photon: row.photon, live: row.live, live_fit: fit(app), fix_fit: fit(app2), photon_best: pick(bp), photon_with_numbers: ph.res.filter(x => x.hn).length, census: row.census, census_best: pick(bc) }));
    }
  }
  for (const t in T) for (const g in T[t]) for (const p in T[t][g]) log(`${t} | ${g} | ${p} | ${JSON.stringify(T[t][g][p])}`);
  for (const st of STATES) { const c = S.cover[st], b = byState[st] || { sampled: 0, live: 0, photon: 0, census: 0, fallback: 0 }; log(`STATE ${st} | ${JSON.stringify({ libraries: c.libraries, homes: c.homes, classes: c.classes.length, live_exact: b.live, photon_exact: b.photon, census_exact: b.census, fallback_offers: b.fallback, source_errors: c.sourceErrors })}`); }
  const all = (T.WORDS || {}).ALL || {}, pct = (p, k) => all[p] ? `${all[p][k] || 0}/${all[p].asked} (${Math.round(100 * (all[p][k] || 0) / all[p].asked)}%)` : 'n/a';
  log(`SUMMARY live site used exact ${pct('live site', 'used: exact')}; Photon exact ${pct('photon', 'exact')}; Census exact ${pct('census', 'exact')}; live site + Census fallback offers ${pct('live site + Census fallback', 'offered: estimated position, person confirms')}`);
  log('NOT TESTED: google, mapbox, here (no key; see docs/proposals/ADDRESS-SEARCH.md)');
  return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
