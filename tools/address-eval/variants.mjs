// Typing variants: the ways of typing an address that the directive asks for (no ZIP code, no commas, lower case, street words
// spelled out or abbreviated, a suite number, part of an address, one slip of the keyboard). For public library addresses that the
// live site already uses exactly when typed in full, does the map search (Photon) still find each variant, and what does each rule
// set do with it? Evaluation only; the app does not use this folder.
//
//   node tools/address-eval/variants.mjs [--count N] [--seed N] [--max-requests N] [--route PATH] [--also PATH]
//
// The libraries are the national sweep's sample (same seed, same fingerprint), taken in a shuffled order so states and locales mix.
// Free service only (Photon); no key is read. Every address here is a public library's.
import { grade, best } from './grade.mjs';
import { adapters } from './providers.mjs';
import { liveRules } from './run.mjs';
import { sampleNational, liveChoice } from './national.mjs';
import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createHash } from 'node:crypto';

const HERE = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HERE, '../..');
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Street words both ways: a word written out becomes its usual abbreviation, and an abbreviation is written out.
const WORDS = { AVENUE: 'Ave', STREET: 'St', ROAD: 'Rd', DRIVE: 'Dr', BOULEVARD: 'Blvd', HIGHWAY: 'Hwy', LANE: 'Ln', COURT: 'Ct', PLACE: 'Pl',
  PARKWAY: 'Pkwy', CIRCLE: 'Cir', TRAIL: 'Trl', SQUARE: 'Sq', TERRACE: 'Ter', NORTH: 'N', SOUTH: 'S', EAST: 'E', WEST: 'W' };
const SHORT = Object.fromEntries(Object.entries(WORDS).map(([a, b]) => [b.toUpperCase(), a[0] + a.slice(1).toLowerCase()]));
export const flip = s => s.split(' ').map(w => WORDS[w.toUpperCase()] || SHORT[w.toUpperCase().replace(/\.$/, '')] || w).join(' ');
// One slip: the third and fourth letters of the longest word (five letters or more) change places, "Poplar" → "Polpar".
export function slip(s) {
  const ws = String(s).split(' '); let i = -1;
  ws.forEach((w, j) => { if (/^[A-Za-z]{5,}$/.test(w) && (i < 0 || w.length > ws[i].length)) i = j; });
  if (i < 0) return null; const w = ws[i], t = w.slice(0, 2) + w[3] + w[2] + w.slice(4);
  if (t.toLowerCase() === w.toLowerCase()) return null; ws[i] = t; return ws.join(' ');
}
// Each variant of one address, or null when it doesn't apply (no ZIP code to drop, no street word to change, no long word to slip).
export const VARIANTS = {
  'no ZIP code': e => e.zip ? `${e.hn} ${e.street}, ${e.cities[0]}, ${e.st}` : null,
  'no commas': e => `${e.hn} ${e.street} ${e.cities[0]} ${e.st}${e.zip ? ' ' + e.zip : ''}`,
  'lower case, no commas': e => `${e.hn} ${e.street} ${e.cities[0]} ${e.st}${e.zip ? ' ' + e.zip : ''}`.toLowerCase(),
  'street words switched': e => { const f = flip(e.street); return f === e.street ? null : `${e.hn} ${f}, ${e.cities[0]}, ${e.st}${e.zip ? ' ' + e.zip : ''}`; },
  'with a suite number': e => `${e.hn} ${e.street} Ste 100, ${e.cities[0]}, ${e.st}${e.zip ? ' ' + e.zip : ''}`,
  'no state or ZIP code': e => `${e.hn} ${e.street}, ${e.cities[0]}`,
  'street and ZIP code only': e => e.zip ? `${e.hn} ${e.street} ${e.zip}` : null,
  'one slip in the street': e => { const t = slip(e.street); return t && `${e.hn} ${t}, ${e.cities[0]}, ${e.st}${e.zip ? ' ' + e.zip : ''}`; },
  'one slip in the town': e => { const t = slip(e.cities[0]); return t && `${e.hn} ${e.street}, ${t}, ${e.st}${e.zip ? ' ' + e.zip : ''}`; },
};
export const variantsOf = e => Object.entries(VARIANTS).map(([name, f]) => ({ name, q: f(e) })).filter(v => v.q);

const asApp = e => ({ addr: true, hn: e.hn, street: e.street, city: e.city, locality: e.locality, district: e.district, st: e.st, postcode: e.zip });
// Where the right address sits in the list as a rule set shows it. With a ranking (#62), word-for-word fits come first, then fits
// with no city or ZIP code to confirm them, then results with one named difference, then the rest, each group in Photon's order.
export function placeOf(q, res, right, rules, ranked) {
  if (!right) return 0;
  const rank = e => { if (!e.hn || !e.street) return 5; const f = rules.addrFit(q, asApp(e)); return f === 'exact' ? 0 : f === 'loose' ? 2 : rules.addrWhy && rules.addrWhy(q, asApp(e)) ? 4 : 5; };
  const order = ranked ? res.map((e, i) => [rank(e), i, e]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]) : res;
  return order.indexOf(right) + 1;
}
// One variant, one rule set: used exactly, used but wrong (must never happen), or not used, with where the right address is listed
// and whether the list names what differs.
export function judge(q, truth, res, rules, ranked) {
  const b = best(truth, res), right = b.status === 'exact' || b.status === 'unit unconfirmed' ? b.e : null;
  const c = liveChoice(q, res, rules), g = c ? grade(truth, c) : null;
  const used = c ? (g.status === 'exact' || g.status === 'unit unconfirmed' ? 'used: exact' : 'used: wrong') : 'asks the person';
  const at = placeOf(q, res, right, rules, ranked);
  return { found: !!right, used, first: at === 1, named: !!(right && !c && rules.addrWhy && rules.addrWhy(q, asApp(right))) };
}

export async function main(argv, { fetch = globalThis.fetch, log = console.log, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
  const app = liveRules(opt('route', path.join(REPO, 'dist/route.js'))), app2 = opt('also', '') ? liveRules(opt('also', '')) : null;
  const count = +opt('count', 50), cap = +opt('max-requests', 700), seed = +opt('seed', 20261225);
  const P = adapters({ fetch, env: {}, budgets: {} }); let asked = 0;
  const ask = async q => { for (let i = 0; i < 2; i++) { if (asked >= cap) return { err: 'cap', res: [] }; asked++; try { const r = await P.photon.suggest(q); await sleep(P.photon.gap); return { res: r }; } catch { await sleep(P.photon.gap + (i ? 0 : 2000)); } } return { err: 'no answer', res: [] }; };
  const S = await sampleNational({ fetch, seed, perClass: 1, homes: 0, log });
  const libs = S.list.filter(e => e.kind === 'public building'), R = rng(seed ^ 0x2545f491);
  for (let i = libs.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [libs[i], libs[j]] = [libs[j], libs[i]]; }
  log(`SAMPLE-FINGERPRINT public buildings ${createHash('sha256').update(libs.map(e => e.full).sort().join('\n')).digest('hex').slice(0, 12)} (the national sweep's sample)`);
  const T = {}, add = (v, k) => { const x = T[v] ||= { asked: 0 }; x[k] = (x[k] || 0) + 1; }, used = [], states = new Set();
  for (const e of libs) {
    if (used.length >= count || asked >= cap) break;
    const truth = { hn: e.hn, street: e.street, unit: '', cities: e.cities, st: e.st, zip: e.zip }, clean = await ask(e.full);
    if (clean.err || judge(e.full, truth, clean.res, app, false).used !== 'used: exact') continue; // only addresses the live site already uses
    used.push(e.full); states.add(e.st);
    for (const v of variantsOf(e)) {
      const r = await ask(v.q); if (r.err === 'cap') break;
      const row = { st: e.st, cls: e.cls, variant: v.name, q: v.q };
      if (r.err) { add(v.name, 'asked'); add(v.name, 'no answer'); row.photon = 'no answer'; log('ROW-VARIANT ' + JSON.stringify(row)); continue; }
      const L = judge(v.q, truth, r.res, app, false), F = app2 ? judge(v.q, truth, r.res, app2, true) : null;
      add(v.name, 'asked'); if (L.found) add(v.name, 'Photon lists it');
      add(v.name, 'live: ' + L.used); if (L.used !== 'used: exact' && L.first) add(v.name, 'live: asks, right one first');
      if (F) { add(v.name, 'fix: ' + F.used); if (F.used !== 'used: exact' && F.first) add(v.name, 'fix: asks, right one first'); if (F.named) add(v.name, 'fix: names the difference'); }
      // the right entry as Photon sent it (a public library's address), so a later rule set can be judged on the same reply without asking again
      const b = best(truth, r.res), right = L.found ? (({ hn, street, city, locality, district, st, zip }) => ({ hn, street, city, locality, district, st, zip }))(b.e) : null;
      log('ROW-VARIANT ' + JSON.stringify({ ...row, photon: L.found ? 'lists it' : 'missing', live: L.used, live_first: L.first, ...(F ? { fix: F.used, fix_first: F.first, fix_named: F.named } : {}), ...(right ? { right } : {}) }));
    }
  }
  log(`VARIANT SAMPLE: ${used.length} library addresses the live site uses exactly when typed in full, from ${states.size} states; ${asked} Photon requests`);
  for (const v of Object.keys(VARIANTS)) if (T[v]) log(`VARIANT | ${v} | ${JSON.stringify(T[v])}`);
  const wrong = Object.values(T).reduce((a, x) => a + (x['live: used: wrong'] || 0) + (x['fix: used: wrong'] || 0), 0);
  log(`VARIANT WRONG ADDRESSES USED: ${wrong}`);
  return 0;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
