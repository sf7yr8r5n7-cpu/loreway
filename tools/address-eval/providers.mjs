// One adapter per service. suggest(text, session): the list while typing. pick(item, session): the final details of the chosen suggestion,
// in the same session. find(text, session): type the whole address, choose, retrieve. Free services need no key.
// Paid services: every call goes through the budget first, is never retried, and nothing they return is printed or saved.
import { state } from './grade.mjs';
const E = encodeURIComponent;
export const PRICE = { // list price in USD per 1,000, as if there were no free allowance; checked 21 Dec 2026, see the proposal
 google: { suggest: 2.83, find: 5 }, mapbox: { suggest: 3, find: 0 }, here: { suggest: 0.88, find: 0.88 } }; // Mapbox bills per session; counting every request over-estimates on purpose
export const KEY = { google: 'GOOGLE_MAPS_KEY', mapbox: 'MAPBOX_TOKEN', here: 'HERE_API_KEY' };
export const CAP = Object.fromEntries(['google', 'mapbox', 'here'].map(p => [p, { suggest: 300, find: 110 }])); // most requests in one run
export const MAX_USD = 2; // no run may be able to cost more than this at list price, whatever is authorized
export const worst = p => Object.entries(CAP[p]).reduce((s, [k, n]) => s + n * PRICE[p][k] / 1000, 0);
export const REPOSITORY = 'sf7yr8r5n7-cpu/loreway', WORKFLOW = 'address-eval-paid.yml';
export const LINE = /^Edward authorizes (google|mapbox|here) up to \$(\d+(?:\.\d\d)?) on (\d{4}-\d\d-\d\d) for sample ([0-9a-f]{12}) at commit ([0-9a-f]{40})$/;
// One service, one amount, one day, one address sample and one reviewed commit. The line is a record of the approval, not proof of who gave it:
// the GitHub account is shared, so what really controls a run is the key, which only Edward can create, restrict, enter and delete.
export function authorize(p, env, today, { key = true } = {}) { if (!PRICE[p]) return 'unknown service';
 if (env.GITHUB_ACTIONS !== 'true' || env.GITHUB_REPOSITORY !== REPOSITORY) return 'paid tests run only in this repository’s paid workflow'; if (env.GITHUB_EVENT_NAME !== 'workflow_dispatch') return 'paid tests are only started by hand';
 if (env.GITHUB_REF !== 'refs/heads/main' || env.GITHUB_WORKFLOW_REF !== `${REPOSITORY}/.github/workflows/${WORKFLOW}@refs/heads/main`) return 'paid tests run only from the reviewed workflow on main'; if (env.GITHUB_RUN_ATTEMPT !== '1') return 'a paid run can’t be re-run; it needs a new authorization';
 const m = LINE.exec(env.EVAL_AUTHORIZATION || ''); if (!m) return 'no complete authorization from Edward'; if (m[1] !== p) return 'the authorization is for another service'; if (m[3] !== today) return 'the authorization is not for today'; if (m[5] !== env.GITHUB_SHA) return 'the authorization is for another commit';
 if (worst(p) > MAX_USD) return 'the request caps allow more than the fixed limit'; if (worst(p) > +m[2]) return `the caps could cost $${worst(p).toFixed(2)}, more than the authorized $${m[2]}`;
 if (key && !env[KEY[p]]) return 'no key'; if (key && Object.keys(KEY).some(k => k !== p && env[KEY[k]])) return 'a key for another service is present'; return ''; }
export function budget(p) { const used = { suggest: 0, find: 0 }; return { used, take(k) { if (used[k] >= CAP[p][k]) throw Error('BUDGET'); used[k]++; } }; }
const lead = s => { const m = /^\s*(\d+[A-Za-z]?(?:-\d+)?)\s+(.*)$/.exec(s || ''); return m ? [m[1], m[2]] : ['', s || '']; };
const cutUnit = s => { const m = /^(.*?)\s+(?:(?:apt|apartment|unit|ste|suite)\.?\s*#?|#)\s*([\w-]+)$/i.exec(s || ''); return m ? { street: m[1], unit: m[2] } : { street: s || '', unit: '' }; };
const usps = s => { const p = s.split(',').map(x => x.trim()).filter(x => x && !/^(USA|United States)$/.test(x)); const [hn, whole] = lead(p[0]), { street, unit } = cutUnit(whole); const l = (p.length > 2 ? p[p.length - 1] : '').split(' '); return { hn, street, unit, city: p[1] || '', st: state(l[0]), zip: /^\d{5}/.test(l[1] || '') ? l[1] : '' }; };
export function adapters({ fetch, env, budgets = {} }) {
 const J = async (u, o = {}, ms = 10000) => { const r = await fetch(u, { ...o, signal: AbortSignal.timeout(ms), headers: { 'user-agent': 'loreway-address-eval/1.0', ...(o.headers || {}) } }); if (!r.ok) throw Error('HTTP ' + r.status); return r.json(); };
 const ph = f => { const p = f.properties; return { hn: p.housenumber || '', street: p.street || (p.housenumber ? '' : p.name) || '', city: p.city || '', locality: p.locality || '', district: p.district || '', county: p.county || '', st: state(p.state), zip: String(p.postcode || ''), lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], point: !!p.housenumber, stateName: p.state, name: p.name, osmKey: p.osm_key || '' }; };
 const photon = async q => ((await J('https://photon.komoot.io/api/?limit=5&lang=en&bbox=-125,24.3,-66.9,49.5&q=' + E(q))).features || []).filter(f => !f.properties.countrycode || f.properties.countrycode === 'US').map(ph);
 const take = (p, k) => { if (!budgets[p]) throw Error('NOT AUTHORIZED'); budgets[p].take(k); };
 return {
  photon: { gap: 1100, suggest: photon, pick: async x => [x], own: true },
  census: { gap: 250, find: async q => ((await J('https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?benchmark=Public_AR_Current&format=json&address=' + E(q))).result?.addressMatches || []).map(m => { const a = m.addressComponents || {}, [hn, street] = lead(m.matchedAddress.split(',')[0]); return { hn, street, city: a.city, st: a.state, zip: a.zip, lat: m.coordinates.y, lon: m.coordinates.x, point: false }; }) },
  google: { gap: 120,
   suggest: async (q, s) => { take('google', 'suggest'); const j = await J('https://places.googleapis.com/v1/places:autocomplete', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GOOGLE_MAPS_KEY, 'x-goog-fieldmask': 'suggestions.placePrediction.placeId,suggestions.placePrediction.text.text' }, body: JSON.stringify({ input: q, includedRegionCodes: ['us'], sessionToken: s }) });
    return (j.suggestions || []).filter(x => x.placePrediction).slice(0, 5).map(x => ({ ...usps(x.placePrediction.text.text), id: x.placePrediction.placeId })); },
   pick: async ({ id }, s) => { take('google', 'find'); const j = await J('https://places.googleapis.com/v1/places/' + E(id) + '?sessionToken=' + E(s), { headers: { 'x-goog-api-key': env.GOOGLE_MAPS_KEY, 'x-goog-fieldmask': 'addressComponents,location,types' } });
    const c = (t, k = 'longText') => ((j.addressComponents || []).find(x => x.types.includes(t)) || {})[k] || ''; return [{ hn: c('street_number'), street: c('route'), unit: c('subpremise'), city: c('locality'), locality: c('sublocality'), district: c('postal_town'), st: c('administrative_area_level_1', 'shortText'), zip: c('postal_code'), lat: j.location?.latitude, lon: j.location?.longitude, point: (j.types || []).some(t => ['premise', 'subpremise', 'street_address'].includes(t)) }]; } },
  mapbox: { gap: 120,
   suggest: async (q, s) => { take('mapbox', 'suggest'); const j = await J('https://api.mapbox.com/search/searchbox/v1/suggest?country=US&types=address&limit=5&session_token=' + E(s) + '&access_token=' + E(env.MAPBOX_TOKEN) + '&q=' + E(q)); return (j.suggestions || []).map(x => ({ ...mb(x), id: x.mapbox_id })); },
   pick: async ({ id }, s) => { take('mapbox', 'find'); const j = await J('https://api.mapbox.com/search/searchbox/v1/retrieve/' + E(id) + '?session_token=' + E(s) + '&access_token=' + E(env.MAPBOX_TOKEN)); return (j.features || []).map(f => ({ ...mb(f.properties), lat: f.properties.coordinates?.latitude, lon: f.properties.coordinates?.longitude, point: ['rooftop', 'parcel', 'point'].includes(f.properties.coordinates?.accuracy) })); } },
  here: { gap: 250,
   suggest: async q => { take('here', 'suggest'); const j = await J('https://autocomplete.search.hereapi.com/v1/autocomplete?in=countryCode:USA&limit=5&q=' + E(q) + '&apiKey=' + E(env.HERE_API_KEY)); return (j.items || []).map(hr); },
   pick: async ({ id }) => { take('here', 'find'); return [hr(await J('https://lookup.search.hereapi.com/v1/lookup?id=' + E(id) + '&apiKey=' + E(env.HERE_API_KEY)))]; } } };
 function mb(x) { const c = x.context || {}; return { hn: c.address?.address_number || '', street: c.address?.street_name || '', unit: cutUnit(x.address).unit, city: c.place?.name || '', locality: c.locality?.name || '', district: c.neighborhood?.name || '', st: c.region?.region_code || '', zip: c.postcode?.name || '' }; }
 function hr(i) { const a = i.address || {}; return { id: i.id, hn: a.houseNumber || '', street: a.street || '', unit: a.unit || '', city: a.city || '', district: a.district || '', st: a.stateCode || state(a.state), zip: a.postalCode || '', lat: i.position?.lat, lon: i.position?.lng, point: ['PA', 'MPA'].includes(i.houseNumberType) }; }
}
