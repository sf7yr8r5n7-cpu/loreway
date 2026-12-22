// One adapter per service: suggest (as you type) and find (the final lookup). Free services need no key.
// Paid services: every call goes through the budget first, is never retried, and nothing they return is printed or saved.
import { state } from './grade.mjs';
const E = encodeURIComponent;
export const PRICE = { // list price in USD per 1,000, as if there were no free allowance; checked 21 Dec 2026, see the proposal
 google: { suggest: 2.83, find: 5 }, mapbox: { suggest: 3, find: 0 }, here: { suggest: 0.88, find: 0.88 } }; // Mapbox bills per session; counting every request over-estimates on purpose
export const KEY = { google: 'GOOGLE_MAPS_KEY', mapbox: 'MAPBOX_TOKEN', here: 'HERE_API_KEY' };
export const CAP = { google: { suggest: 300, find: 60 }, mapbox: { suggest: 300, find: 60 }, here: { suggest: 300, find: 60 } }; // most requests in one run
export const MAX_USD = 2; // no run may be able to cost more than this at list price, whatever is authorized
export const worst = p => Object.entries(CAP[p]).reduce((s, [k, n]) => s + n * PRICE[p][k] / 1000, 0);
// "Edward authorizes here up to $1 on 2026-12-22": names the service, the most it may cost and today's date.
export function authorize(p, env, today) { if (!PRICE[p]) return 'unknown service'; if (env.GITHUB_ACTIONS && env.GITHUB_EVENT_NAME !== 'workflow_dispatch') return 'paid tests never run from a pull request or push';
 const m = /^Edward authorizes (google|mapbox|here) up to \$(\d+(?:\.\d\d)?) on (\d{4}-\d\d-\d\d)$/.exec(env.EVAL_AUTHORIZATION || '');
 if (!m) return 'no authorization from Edward'; if (m[1] !== p) return 'the authorization is for another service'; if (m[3] !== today) return 'the authorization is not for today';
 if (worst(p) > MAX_USD) return 'the request caps allow more than the fixed limit'; if (worst(p) > +m[2]) return `the caps could cost $${worst(p).toFixed(2)}, more than the authorized $${m[2]}`;
 if (!env[KEY[p]]) return 'no key'; return ''; }
export function budget(p) { const used = { suggest: 0, find: 0 }; return { used, take(k) { if (used[k] >= CAP[p][k]) throw Error('BUDGET'); used[k]++; } }; }
const lead = s => { const m = /^\s*(\d+[A-Za-z]?(?:-\d+)?)\s+(.*)$/.exec(s || ''); return m ? [m[1], m[2]] : ['', s || '']; };
const usps = s => { const p = s.split(',').map(x => x.trim()).filter(x => x && !/^(USA|United States)$/.test(x)); const [hn, street] = lead(p[0]); const l = (p.length > 2 ? p[p.length - 1] : '').split(' '); return { hn, street, city: p[1] || '', st: state(l[0]), zip: /^\d{5}/.test(l[1] || '') ? l[1] : '' }; };
export function adapters({ fetch, env, budgets = {} }) {
 const J = async (u, o = {}, ms = 10000) => { const r = await fetch(u, { ...o, signal: AbortSignal.timeout(ms), headers: { 'user-agent': 'loreway-address-eval/1.0', ...(o.headers || {}) } }); if (!r.ok) throw Error('HTTP ' + r.status); return r.json(); };
 const ph = f => { const p = f.properties; return { hn: p.housenumber || '', street: p.street || (p.housenumber ? '' : p.name) || '', city: p.city || '', locality: p.locality || '', district: p.district || '', st: state(p.state), zip: String(p.postcode || ''), lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], point: !!p.housenumber, stateName: p.state, name: p.name }; };
 const photon = async q => ((await J('https://photon.komoot.io/api/?limit=5&lang=en&bbox=-125,24.3,-66.9,49.5&q=' + E(q))).features || []).filter(f => !f.properties.countrycode || f.properties.countrycode === 'US').map(ph);
 const take = (p, k) => { if (!budgets[p]) throw Error('NOT AUTHORIZED'); budgets[p].take(k); };
 return {
  photon: { gap: 1100, suggest: photon, find: photon },
  census: { gap: 250, find: async q => ((await J('https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?benchmark=Public_AR_Current&format=json&address=' + E(q))).result?.addressMatches || []).map(m => { const a = m.addressComponents || {}, [hn, street] = lead(m.matchedAddress.split(',')[0]); return { hn, street, city: a.city, st: a.state, zip: a.zip, lat: m.coordinates.y, lon: m.coordinates.x, point: false }; }) },
  google: { gap: 120, session: true,
   suggest: async (q, s) => { take('google', 'suggest'); const j = await J('https://places.googleapis.com/v1/places:autocomplete', { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GOOGLE_MAPS_KEY, 'x-goog-fieldmask': 'suggestions.placePrediction.placeId,suggestions.placePrediction.text.text' }, body: JSON.stringify({ input: q, includedRegionCodes: ['us'], sessionToken: s }) });
    return (j.suggestions || []).filter(x => x.placePrediction).slice(0, 5).map(x => ({ ...usps(x.placePrediction.text.text), id: x.placePrediction.placeId })); },
   find: async (q, s, id) => { if (!id) return []; take('google', 'find'); const j = await J('https://places.googleapis.com/v1/places/' + E(id) + '?sessionToken=' + E(s), { headers: { 'x-goog-api-key': env.GOOGLE_MAPS_KEY, 'x-goog-fieldmask': 'addressComponents,location,types' } });
    const c = (t, k = 'longText') => ((j.addressComponents || []).find(x => x.types.includes(t)) || {})[k] || ''; return [{ hn: c('street_number'), street: c('route'), city: c('locality'), locality: c('sublocality'), district: c('postal_town'), st: c('administrative_area_level_1', 'shortText'), zip: c('postal_code'), lat: j.location?.latitude, lon: j.location?.longitude, point: (j.types || []).some(t => ['premise', 'subpremise', 'street_address'].includes(t)) }]; } },
  mapbox: { gap: 120, session: true,
   suggest: async (q, s) => { take('mapbox', 'suggest'); const j = await J('https://api.mapbox.com/search/searchbox/v1/suggest?country=US&types=address&limit=5&session_token=' + E(s) + '&access_token=' + E(env.MAPBOX_TOKEN) + '&q=' + E(q)); return (j.suggestions || []).map(x => ({ ...mb(x), id: x.mapbox_id })); },
   find: async (q, s, id) => { if (!id) return []; take('mapbox', 'find'); const j = await J('https://api.mapbox.com/search/searchbox/v1/retrieve/' + E(id) + '?session_token=' + E(s) + '&access_token=' + E(env.MAPBOX_TOKEN)); return (j.features || []).map(f => ({ ...mb(f.properties), lat: f.properties.coordinates?.latitude, lon: f.properties.coordinates?.longitude, point: ['rooftop', 'parcel', 'point'].includes(f.properties.coordinates?.accuracy) })); } },
  here: { gap: 250,
   suggest: async q => { take('here', 'suggest'); const j = await J('https://autocomplete.search.hereapi.com/v1/autocomplete?in=countryCode:USA&limit=5&q=' + E(q) + '&apiKey=' + E(env.HERE_API_KEY)); return (j.items || []).map(hr); },
   find: async q => { take('here', 'find'); const j = await J('https://geocode.search.hereapi.com/v1/geocode?in=countryCode:USA&limit=5&q=' + E(q) + '&apiKey=' + E(env.HERE_API_KEY)); return (j.items || []).map(hr); } } };
 function mb(x) { const c = x.context || {}; return { hn: c.address?.address_number || '', street: c.address?.street_name || '', city: c.place?.name || '', locality: c.locality?.name || '', district: c.neighborhood?.name || '', st: c.region?.region_code || '', zip: c.postcode?.name || '' }; }
 function hr(i) { const a = i.address || {}; return { hn: a.houseNumber || '', street: a.street || '', city: a.city || '', district: a.district || '', st: a.stateCode || state(a.state), zip: a.postalCode || '', lat: i.position?.lat, lon: i.position?.lng, point: i.houseNumberType === 'PA' }; }
}
