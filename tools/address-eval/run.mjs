// Address search comparison (evaluation only; the app does not use this file).
//   node tools/address-eval/run.mjs
// Keyless: census, photon (what the live site uses today). Google, Mapbox and HERE run only if a key is in the
// environment (GOOGLE_MAPS_KEY, MAPBOX_TOKEN, HERE_API_KEY). Keys are never printed, and error text is never echoed.
import fs from 'node:fs';
const here = new URL('.', import.meta.url), D = JSON.parse(fs.readFileSync(new URL('addresses.json', here)));
// The app's own matching rules, taken from dist/route.js so this measures what the live site would do.
const src = fs.readFileSync(new URL('../../dist/route.js', here), 'utf8').split('\n');
const from = (a, b) => { const i = src.findIndex(l => l.startsWith(a)); if (i < 0) throw Error('not found: ' + a); let j = i; if (b) while (!src[j].startsWith(b)) j++; return src.slice(i, j + 1).join('\n'); };
const app = new Function([from('function norm('), from('const SN='), from('function stCode('), from('const ABBR='.slice(0, 11), ' first:'), from('const UNIT='), from('function rawToks('), from('function canon('), from('function toks('), from('function addrFit(', ' return best}')].join('\n') + '\nreturn {norm,stCode,toks,addrFit}')();
const { norm, stCode, toks, addrFit } = app;
const R = Math.PI / 180, miles = (a, b, c, d) => { const x = (c - a) * R, y = (d - b) * R, t = Math.sin(x / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin(y / 2) ** 2; return 7918 * Math.asin(Math.sqrt(t)); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url) { let why = ''; for (let i = 0; i < 2; i++) { try { const t = Date.now(), r = await fetch(url, { signal: AbortSignal.timeout(10000), headers: { 'user-agent': 'loreway-address-eval/1.0' } }); if (r.ok) { const b = await r.text(); try { return { j: JSON.parse(b), ms: Date.now() - t }; } catch { why = 'not JSON'; if (/census/.test(url)) console.log('NOTJSON ' + b.replace(/\s+/g, ' ').slice(0, 300)); } } else why = 'HTTP ' + r.status; } catch (e) { why = e.name + (e.cause?.code ? ' ' + e.cause.code : ''); } await sleep(2000); } return { err: why }; }
const E = encodeURIComponent, env = process.env;
const P = {
 census: { gap: 300, url: q => 'https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?benchmark=Public_AR_Current&format=json&address=' + E(q),
  map: j => (j.result?.addressMatches || []).map(m => { const a = m.addressComponents || {}, p = m.matchedAddress.split(',').map(s => s.trim()); const t = p[0].split(' '); return { hn: t[0], street: t.slice(1).join(' '), city: a.city, st: a.state, zip: a.zip, lat: m.coordinates.y, lon: m.coordinates.x, prec: 'interpolated' }; }) },
 photon: { gap: 1100, url: q => 'https://photon.komoot.io/api/?limit=5&lang=en&bbox=-125,24.3,-66.9,49.5&q=' + E(q),
  map: j => (j.features || []).filter(f => !f.properties.countrycode || f.properties.countrycode === 'US').map(f => { const p = f.properties; return { hn: p.housenumber || '', street: p.street || (p.housenumber ? '' : p.name) || '', city: p.city || '', locality: p.locality || '', district: p.district || '', st: stCode(p.state), zip: String(p.postcode || ''), lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], prec: p.housenumber ? 'address point' : 'street or place' }; }) },
 google: env.GOOGLE_MAPS_KEY && { gap: 100, url: q => 'https://maps.googleapis.com/maps/api/geocode/json?components=country:US&address=' + E(q) + '&key=' + env.GOOGLE_MAPS_KEY,
  map: j => (j.results || []).map(r => { const c = (t, k = 'long_name') => (r.address_components.find(x => x.types.includes(t)) || {})[k] || ''; return { hn: c('street_number'), street: c('route'), city: c('locality') || c('sublocality'), st: c('administrative_area_level_1', 'short_name'), zip: c('postal_code'), lat: r.geometry.location.lat, lon: r.geometry.location.lng, prec: r.geometry.location_type + (r.partial_match ? ' partial' : '') }; }) },
 mapbox: env.MAPBOX_TOKEN && { gap: 100, url: q => 'https://api.mapbox.com/search/geocode/v6/forward?country=us&autocomplete=false&limit=5&q=' + E(q) + '&access_token=' + env.MAPBOX_TOKEN,
  map: j => (j.features || []).map(f => { const p = f.properties, c = p.context || {}; return { hn: c.address?.address_number || '', street: c.address?.street_name || c.street?.name || '', city: c.place?.name || '', st: c.region?.region_code || '', zip: c.postcode?.name || '', lat: p.coordinates.latitude, lon: p.coordinates.longitude, prec: [p.coordinates.accuracy, p.match_code?.confidence].filter(Boolean).join(' ') }; }) },
 here: env.HERE_API_KEY && { gap: 250, url: q => 'https://geocode.search.hereapi.com/v1/geocode?in=countryCode:USA&limit=5&q=' + E(q) + '&apiKey=' + env.HERE_API_KEY,
  map: j => (j.items || []).map(i => ({ hn: i.address.houseNumber || '', street: i.address.street || '', city: i.address.city || '', st: i.address.stateCode || '', zip: i.address.postalCode || '', lat: i.position.lat, lon: i.position.lng, prec: i.resultType + ' ' + (i.houseNumberType || '') })) },
};
// A service that fails 8 lookups in a row is left alone for the rest of the run ("not asked"), and reported as such.
const bad = {}, stats = {};
async function ask(p, q) { const st = stats[p] ||= { asked: 0, failed: 0, notAsked: 0, ms: [] }; if (bad[p] >= 8) { st.notAsked++; return { err: 'not asked', res: [] }; }
 const r = await get(P[p].url(q)); await sleep(P[p].gap); st.asked++; if (r.err) { st.failed++; bad[p] = (bad[p] || 0) + 1; return { err: r.err, res: [] }; } bad[p] = 0; st.ms.push(r.ms); try { return { ms: r.ms, res: P[p].map(r.j) }; } catch { return { err: 'unexpected reply', res: [] }; } }
const key = s => toks(s).join(' ');
// Highway names are written many ways; the last number in the name must match.
const sameStreet = (a, b) => { if (key(a) === key(b)) return true; const h = x => /\b(hwy|us|state|route|rte|sr|sd|wy|ca)\b/i.test(key(x)) && (key(x).match(/\d+/g) || []).pop(); return !!h(a) && h(a) === h(b); };
const right = (a, e) => e.hn.toLowerCase() === a[2].split(' ')[0].toLowerCase() && sameStreet(a[2].split(' ').slice(1).join(' '), e.street) && (e.zip.slice(0, 5) === a[5] || (e.st === a[4] && norm(e.city) === norm(a[3])));
const asApp = e => ({ addr: true, hn: e.hn, street: e.street, city: e.city, locality: e.locality, district: e.district, st: e.st, postcode: e.zip });
const uniq = l => l.filter((e, i) => l.findIndex(x => x.hn === e.hn && key(x.street) === key(e.street) && x.zip === e.zip && miles(x.lat, x.lon, e.lat, e.lon) < 0.2) === i);
const live = (q, res) => { const l = uniq(res.filter(e => e.hn && e.street)).map(e => addrFit(q, asApp(e))), n = l.filter(x => x === 'exact').length; return n === 1 ? 'accepted' : n ? 'choose' : l.includes('loose') ? 'add city' : res.length ? 'no exact' : 'nothing'; };
const LONG = { N: 'North', S: 'South', E: 'East', W: 'West', NW: 'Northwest', NE: 'Northeast', St: 'Street', Ave: 'Avenue', Dr: 'Drive', Pl: 'Place', Blvd: 'Boulevard', Rd: 'Road', Hwy: 'Highway' };
const long = s => s.split(' ').map((w, i, a) => w === 'Dr' && i < a.length - 1 && i === 1 ? 'Doctor' : LONG[w] || w).join(' ');
const names = Object.keys(P).filter(k => P[k]), out = { ran: names, notRun: Object.keys(P).filter(k => !P[k]), date: new Date().toISOString(), rows: [], invented: [], ambiguous: [], typeahead: [] };
for (const a of D.addresses) { const row = { type: a[0], region: a[1], q: `${a[2]}, ${a[3]}, ${a[4]} ${a[5]}` };
 for (const p of names) { const forms = { abbr: row.q, long: `${long(a[2])}, ${a[3]}, ${a[4]} ${a[5]}`, messy: `${a[2]} ${a[3]} ${a[4]}`.toLowerCase() }, o = row[p] = {};
  for (const f in forms) { const r = await ask(p, forms[f]), i = r.res.findIndex(e => right(a, e)); o[f] = { ok: i >= 0, rank: i + 1, err: r.err, ms: r.ms, app: live(forms[f], r.res) };
   if (f === 'abbr') { const e = r.res[i < 0 ? 0 : i]; o.top = e && { label: `${e.hn} ${e.street}, ${e.city}, ${e.st} ${e.zip}`, prec: e.prec, lat: +e.lat.toFixed(5), lon: +e.lon.toFixed(5) }; } } }
 if (row.census?.abbr.ok && row.photon?.abbr.ok) row.apart_ft = Math.round(5280 * miles(row.census.top.lat, row.census.top.lon, row.photon.top.lat, row.photon.top.lon));
 out.rows.push(row); console.log('ROW ' + JSON.stringify(row)); }
for (const k of ['invented', 'ambiguous']) for (const q of D[k]) { const row = { q }; for (const p of names) { const r = await ask(p, q); row[p] = { app: live(q, r.res), err: r.err, n: r.res.length, top: r.res.slice(0, 3).map(e => `${e.hn} ${e.street}, ${e.city}, ${e.st} ${e.zip} [${e.prec}]`) }; } out[k].push(row); console.log(k.toUpperCase() + ' ' + JSON.stringify(row)); }
// As-you-type: how much of the street line must be typed before the right address is in the first five (Photon as the app calls it).
for (const i of D.typeahead) { const a = D.addresses[i], full = `${a[2]}, ${a[3]}`, row = { q: full }; const cuts = [a[2].split(' ')[0].length + 4, a[2].length, a[2].length + 5, full.length]; row.steps = [];
 for (const c of [...new Set(cuts)]) { const s = full.slice(0, c), r = await ask('photon', s); row.steps.push({ typed: s, found: r.res.findIndex(e => right(a, e)) + 1, err: r.err }); } out.typeahead.push(row); console.log('TYPEAHEAD ' + JSON.stringify(row)); }
const pct = (n, d) => `${n}/${d}`;
out.summary = Object.fromEntries(names.map(p => [p, Object.fromEntries(['urban', 'residential', 'rural', 'outside'].map(t => { const l = out.rows.filter(r => r.type === t); return [t, Object.fromEntries(['abbr', 'long', 'messy'].map(f => [f, pct(l.filter(r => r[p][f].ok).length, l.length) + ' app ' + l.filter(r => r[p][f].app === 'accepted').length]))]; }))]));
out.stats = Object.fromEntries(Object.entries(stats).map(([p, s]) => { const m = s.ms.sort((a, b) => a - b); return [p, { asked: s.asked, failed: s.failed, notAsked: s.notAsked, median_ms: m[m.length >> 1], p95_ms: m[Math.floor(m.length * 0.95)] }]; }));
console.log('STATS ' + JSON.stringify(out.stats));
fs.writeFileSync('address-eval.json', JSON.stringify(out, null, 1));
console.log('SUMMARY ' + JSON.stringify(out.summary)); console.log('RAN ' + names + ' | NOT RUN ' + out.notRun);
