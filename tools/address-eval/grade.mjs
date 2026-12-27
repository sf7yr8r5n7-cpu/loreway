// Strict scoring. A result is 'exact' only when nothing the person typed was changed or dropped:
// house number, direction, street name, street type, city, state and ZIP. Anything else on the same street and
// number is 'differs' (with the parts that differ), and the rest is 'other'. Only 'exact' counts as right.
const A = Object.create(null);
for (const x of `alley aly|avenue ave av|bend bnd|bluff blf|boulevard blvd|branch br|bridge brg|brook brk|bypass byp|canyon cyn|causeway cswy|center ctr centre|circle cir|cliff clf|corner cor|court ct|cove cv|creek crk|crescent cres|crossing xing|drive dr doctor|estates ests|expressway expy|extension ext|falls fls|ferry fry|field fld|fields flds|forest frst|fort ft|freeway fwy|garden gdn|gardens gdns|glen gln|green grn|grove grv|harbor hbr|haven hvn|heights hts|highway hwy|hill hl|hills hls|hollow holw|island is|junction jct|knoll knl|lake lk|lakes lks|landing lndg|lane ln|lodge ldg|manor mnr|meadow mdw|meadows mdws|mill ml|mount mt|mountain mtn|orchard orch|parkway pkwy|place pl|plain pln|plaza plz|point pt|prairie pr|ranch rnch|ridge rdg|river riv|road rd|route rte|shore shr|shores shrs|spring spg|springs spgs|square sq|station sta|street st saint|summit smt|terrace ter|trace trce|trail trl|turnpike tpke|valley vly|view vw|village vlg|vista vis|north n|south s|east e|west w|northeast ne|northwest nw|southeast se|southwest sw|first 1|second 2|third 3|fourth 4|fifth 5|sixth 6|seventh 7|eighth 8|ninth 9|tenth 10`.split('|')) { const w = x.split(' '); for (const y of w) A[y] = w[1]; }
export const LONG = Object.create(null); // full word → postal abbreviation, for writing test entries
for (const k in A) if (k !== 'doctor' && k !== 'saint') LONG[k] = A[k];
const STN = 'AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|PR Puerto Rico|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming'.split('|').map(x => [x.slice(0, 2), x.slice(3).toLowerCase()]);
export const state = x => { const s = String(x || '').trim().toLowerCase(); const h = STN.find(([c, n]) => c.toLowerCase() === s || n === s); return h ? h[0] : ''; };
// Every kind of apostrophe is one apostrophe: "Coeur D`alene" in the library survey is Coeur d'Alene; the Hawaiian ʻokina, ‘ and ´ too.
const words = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[.'’‘ʻ`´]/g, '').replace(/[,#]/g, ' ').split(/\s+/).filter(Boolean);
const can = w => { const m = /^(\d+)(?:st|nd|rd|th)$/.exec(w); return m ? m[1] : A[w] || w; };
const DIR = new Set(['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']);
// "SD Highway 244", "State Hwy 244" and "SR 244" are one road inside South Dakota; "US Highway 244" and a bare "Highway 244" are not the same claim.
// The state is recognised only from its two letters as written, never from a shortened word: Northeast is not Nebraska, Mount is not Montana.
// "NE Highway 2" (Nebraska or northeast) and "CO Highway 9" (Colorado or county) are ambiguous in those states and match only themselves.
const TYPE = new Set(['st', 'ave', 'rd', 'dr', 'ln', 'ct', 'pl', 'blvd', 'way']);
export function street(s, st) { const c = String(st || '').toLowerCase(), two = c === 'ne' || c === 'co'; let raw = words(s), out = { pre: '', post: '', road: '', name: '' }; const hw = i => ['hwy', 'rte'].includes(can(raw[i] || '')) && /^\d/.test(raw[i + 1] || ''), dir = x => DIR.has(can(x || ''));
 if (/^(sr|us)$/.test(raw[0]) && /^\d/.test(raw[1] || '')) raw = [raw[0] === 'sr' ? 'state' : 'us', 'hwy', ...raw.slice(1)];
 const unclear = two && raw[0] === c && hw(1);
 if (raw.length > 1 && dir(raw[0]) && !unclear && !(raw.length === 2 && TYPE.has(can(raw[1])))) out.pre = can(raw.shift());
 if (raw.length > 1 && dir(raw[raw.length - 1])) out.post = can(raw.pop());
 if (hw(0)) { out.road = 'unstated'; out.name = 'hwy ' + raw.slice(1).map(can).join(' '); }
 else if (hw(1) && (/^(us|state|county)$/.test(raw[0]) || raw[0] === c)) { out.road = unclear || (two && raw[0] === c) ? c + ' (unclear)' : raw[0] === c ? 'state' : raw[0]; out.name = 'hwy ' + raw.slice(2).map(can).join(' '); }
 else out.name = raw.map(can).join(' ').replace(/^co rd (?=\d)/, 'county rd ');
 return out; }
const unit = x => words(x).filter(w => !/^(apt|apartment|unit|ste|suite|no)$/.test(w)).join('');
const city = s => words(s).map(can).join(' ');
// A town's leading "The" ("Bronx" for The Bronx) is set aside only when the typed ZIP code matches, as the site does (#64 after
// Mike's answer of Dec 26: treat the article conservatively). Without a matching ZIP the town must match word for word.
const art = s => s.replace(/^the /, '');
// WORDS. typed: { hn, street, unit, cities:[...], st, zip }   got: { hn, street, unit, city, locality, district, st, zip }
//   exact             every typed part came back the same
//   unit unconfirmed  the building is exact, but the service didn't confirm the apartment that was typed
//   differs           a part was changed, or left out
//   other             another house number or street, or nothing
// partial: a suggestion line may leave out the ZIP code (Google's do) and nothing else. A missing direction, highway type, city or state is never excused.
export function grade(typed, got, { partial = false } = {}) { const changed = [], missing = [], g = got || {};
 const T = street(typed.street, typed.st), G = street(g.street, g.st || typed.st);
 const hn = x => words(x).join('');
 if (!g.hn || !G.name) return { status: 'other', changed: [], missing: [] };
 if (hn(typed.hn) !== hn(g.hn)) return { status: 'other', changed: ['house number'], missing };
 if (T.name !== G.name) { const cut = n => n.split(' ').slice(0, -1).join(' '); // same words, different type (Rd / Pl)?
  if (!(cut(T.name) && cut(T.name) === cut(G.name)) || T.name.startsWith('hwy ')) return { status: 'other', changed: ['street'], missing }; changed.push('street type'); }
 for (const [k, n] of [['pre', 'direction before the street'], ['post', 'direction after the street']]) if (T[k] !== G[k]) (G[k] ? changed : missing).push(n);
 if (T.road !== G.road) (G.road === 'unstated' ? missing : changed).push('highway type');
 const cs = [g.city, g.locality, g.district].filter(Boolean).map(city), ts = (typed.cities || []).filter(Boolean).map(city);
 const zipOk = !!typed.zip && String(g.zip || '').slice(0, 5) === typed.zip.slice(0, 5), same = (x, y) => x === y || (zipOk && art(x) === art(y));
 if (ts.length) { if (!cs.length) missing.push('city'); else if (!ts.some(x => cs.some(y => same(x, y)))) changed.push('city'); }
 if (typed.st) { if (!g.st) missing.push('state'); else if (g.st !== typed.st) changed.push('state'); }
 let noZip = false; if (typed.zip) { const z = String(g.zip || '').slice(0, 5); if (!z) { noZip = true; if (!partial) missing.push('ZIP'); } else if (z !== typed.zip.slice(0, 5)) changed.push('ZIP'); }
 const tu = unit(typed.unit), gu = unit(g.unit); let noUnit = false; if (tu !== gu) { if (tu && !gu) noUnit = true; else changed.push('unit'); }
 return { status: changed.length || missing.length ? 'differs' : noUnit ? 'unit unconfirmed' : 'exact', changed, missing: [...missing, ...(noUnit ? ['unit'] : [])], noZip }; }
const V = { exact: 3, 'unit unconfirmed': 2, differs: 1, other: 0 };
export const best = (typed, list, o) => { let b = { status: 'other', changed: [], missing: [], rank: 0 }; list.forEach((e, i) => { const g = grade(typed, e, o); if (V[g.status] > V[b.status]) b = { ...g, rank: i + 1, e }; }); return b; };
const R = Math.PI / 180; export const feet = (a, b, c, d) => { const x = (c - a) * R, y = (d - b) * R, t = Math.sin(x / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin(y / 2) ** 2; return Math.round(5280 * 7918 * Math.asin(Math.sqrt(t))); };
// PLACE. How far the returned position is from the official one, judged separately from the words.
export const place = (ref, e) => { if (!e || !Number.isFinite(e.lat) || !Number.isFinite(e.lon)) return { band: 'no position' }; if (!ref || !Number.isFinite(ref.lat)) return { band: 'nothing to compare with' }; const ft = feet(ref.lat, ref.lon, e.lat, e.lon); return { ft, band: ft <= 100 ? 'within 100 ft' : ft <= 300 ? '100 to 300 ft' : ft <= 2640 ? '300 ft to half a mile' : 'over half a mile' }; };
