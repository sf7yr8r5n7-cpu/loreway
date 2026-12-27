// Shared town names: "Springfield, IL" when there are Springfields in many states. Does the map search the live site uses (Photon)
// put the town in the typed state first, and does #63's rule (map results in the typed state first) fix the order when it doesn't?
// Evaluation only.
//
//   node tools/address-eval/towns.mjs [--count N] [--seed N]
//
// Towns come from the IMLS Public Libraries Survey FY2021 (every library outlet's city and state, a public U.S. government list):
// a town name counts as shared when libraries in three or more states use it. Free service only (Photon); no key is read.
import { adapters } from './providers.mjs';
import { sameName } from './places.mjs';
import { createHash } from 'node:crypto'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

export const LIB = 'https://services.arcgis.com/nzS0F0zdNLvs7nc8/arcgis/rest/services/US_Public_Libraries_2021/FeatureServer/0/query';
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const title = s => String(s || '').toLowerCase().replace(/(^|[\s\-.'])([a-z])/g, (_, a, b) => a + b.toUpperCase()).trim();

// rows of { city, st } → town names used in at least `min` states, each with its states
export function shared(rows, min = 3) {
  const by = new Map();
  for (const r of rows) { const c = title(r.city), st = String(r.st || '').trim(); if (!c || !/^[A-Z]{2}$/.test(st)) continue; (by.get(c) || by.set(c, new Set()).get(c)).add(st); }
  return [...by].filter(([, s]) => s.size >= min).map(([city, s]) => ({ city, states: [...s].sort() })).sort((a, b) => a.city < b.city ? -1 : 1);
}
// how a list answers "City, ST": is the right town first as Photon sent it, anywhere, and first once the typed state comes first (#63)?
const isTown = r => r.osmKey === 'place' || r.osmKey === 'boundary';
export function judge(city, st, res) {
  const ok = r => isTown(r) && r.st === st && sameName(city, r.name || r.city);
  const inSt = res.filter(r => r.st === st), first = res[0], firstSt = inSt[0];
  return { first: !!first && ok(first), listed: res.some(ok), ordered: !!firstSt && ok(firstSt), otherStateFirst: !!first && isTown(first) && sameName(city, first.name || first.city) && first.st !== st };
}

async function arc(fetch, params, ms = 30000) {
  const r = await fetch(LIB + '?' + new URLSearchParams({ f: 'json', ...params }), { signal: AbortSignal.timeout(ms), headers: { 'user-agent': 'loreway-address-eval/1.0' } });
  if (!r.ok) throw Error('HTTP ' + r.status); const j = await r.json(); if (j.error) throw Error('service error ' + (j.error.code || '')); return j;
}
export async function sampleTowns({ fetch, seed = 20261227, count = 50, log = () => {} }) {
  const rows = [];
  for (let page = 0; page < 30; page++) {
    const j = await arc(fetch, { where: "C_OUT_TY IN ('CE','BR')", outFields: 'CITY,STABR', returnGeometry: 'false', orderByFields: 'OBJECTID', resultRecordCount: '1000', ...(page ? { resultOffset: String(page * 1000) } : {}) });
    for (const f of j.features || []) rows.push({ city: (f.attributes || {}).CITY, st: (f.attributes || {}).STABR });
    if ((j.features || []).length < 1000) break;
  }
  const names = shared(rows), R = rng(seed), picks = [];
  const pool = names.flatMap(n => n.states.map(st => ({ city: n.city, st, states: n.states.length })));
  while (picks.length < count && pool.length) picks.push(pool.splice(Math.floor(R() * pool.length), 1)[0]);
  log(`TOWNS SAMPLE: ${picks.length} of ${pool.length + picks.length} (town, state) pairs from ${names.length} town names shared by 3+ states, out of ${rows.length} library outlets · fingerprint ${createHash('sha256').update(picks.map(p => p.city + ', ' + p.st).sort().join('\n')).digest('hex').slice(0, 12)}`);
  return picks;
}

export async function main(argv, { fetch = globalThis.fetch, log = console.log, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
  const P = adapters({ fetch, env: {}, budgets: {} }), picks = await sampleTowns({ fetch, seed: +opt('seed', 20261227), count: +opt('count', 50), log });
  const T = { asked: 0, first: 0, listed: 0, ordered: 0, otherStateFirst: 0, noAnswer: 0 };
  for (const t of picks) {
    let res = null; for (let i = 0; i < 2 && !res; i++) { try { res = await P.photon.suggest(`${t.city}, ${t.st}`); } catch { await sleep(2500); } await sleep(P.photon.gap); }
    T.asked++; if (!res) { T.noAnswer++; continue; }
    const j = judge(t.city, t.st, res); for (const k of ['first', 'listed', 'ordered', 'otherStateFirst']) if (j[k]) T[k]++;
    log('ROW-TOWN ' + JSON.stringify({ q: `${t.city}, ${t.st}`, states: t.states, ...j, photon_first: res[0] ? [res[0].name || res[0].city, res[0].st].filter(Boolean).join(', ') : '' }));
  }
  const pct = k => T.asked ? `${T[k]}/${T.asked} (${Math.round(100 * T[k] / T.asked)}%)` : 'n/a';
  log(`TOWNS | ${JSON.stringify(T)}`);
  log(`TOWNS SUMMARY right town first as Photon sends it ${pct('first')}; in the list at all ${pct('listed')}; first once the typed state comes first (#63) ${pct('ordered')}; the same name in another state first ${pct('otherStateFirst')}`);
  return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
