// Strict scoring. A result is 'exact' only when nothing the person typed was changed or dropped:
// house number, direction, street name, street type, city, state and ZIP. Anything else on the same street and
// number is 'differs' (with the parts that differ), and the rest is 'other'. Only 'exact' counts as right.
const A = Object.create(null);
for (const x of `alley aly|avenue ave av|bend bnd|bluff blf|boulevard blvd|branch br|bridge brg|brook brk|bypass byp|canyon cyn|causeway cswy|center ctr centre|circle cir|cliff clf|corner cor|court ct|cove cv|creek crk|crescent cres|crossing xing|drive dr doctor|estates ests|expressway expy|extension ext|falls fls|ferry fry|field fld|fields flds|forest frst|fort ft|freeway fwy|garden gdn|gardens gdns|glen gln|green grn|grove grv|harbor hbr|haven hvn|heights hts|highway hwy|hill hl|hills hls|hollow holw|island is|junction jct|knoll knl|lake lk|lakes lks|landing lndg|lane ln|lodge ldg|manor mnr|meadow mdw|meadows mdws|mill ml|mount mt|mountain mtn|orchard orch|parkway pkwy|place pl|plain pln|plaza plz|point pt|prairie pr|ranch rnch|ridge rdg|river riv|road rd|route rte|shore shr|shores shrs|spring spg|springs spgs|square sq|station sta|street st saint|summit smt|terrace ter|trace trce|trail trl|turnpike tpke|valley vly|view vw|village vlg|vista vis|north n|south s|east e|west w|northeast ne|northwest nw|southeast se|southwest sw|first 1|second 2|third 3|fourth 4|fifth 5|sixth 6|seventh 7|eighth 8|ninth 9|tenth 10`.split('|')) { const w = x.split(' '); for (const y of w) A[y] = w[1]; }
export const LONG = Object.create(null); // full word → postal abbreviation, for writing test entries
for (const k in A) if (k !== 'doctor' && k !== 'saint') LONG[k] = A[k];
const STN = 'AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|PR Puerto Rico|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming'.split('|').map(x => [x.slice(0, 2), x.slice(3).toLowerCase()]);
export const state = x => { const s = String(x || '').trim().toLowerCase(); const h = STN.find(([c, n]) => c.toLowerCase() === s || n === s); return h ? h[0] : ''; };
const words = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[.'’]/g, '').replace(/[,#]/g, ' ').split(/\s+/).filter(Boolean);
const can = w => { const m = /^(\d+)(?:st|nd|rd|th)$/.exec(w); return m ? m[1] : A[w] || w; };
const DIR = new Set(['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']);
// "SD Highway 244", "State Hwy 244" and "SR 244" are one road inside South Dakota; "US Highway 244" and a bare "Highway 244" are not the same claim.
export function street(s, st) { let t = words(s).map(can); const out = { pre: '', post: '', road: '', name: '' };
 if (t.length > 1 && DIR.has(t[0]) && !(t.length === 2 && A[t[1]] && !/^\d/.test(t[1]) && ['st', 'ave', 'rd', 'dr', 'ln', 'ct', 'pl', 'blvd', 'way'].includes(t[1]))) out.pre = t.shift();
 if (t.length > 1 && DIR.has(t[t.length - 1])) out.post = t.pop();
 const j = t.join(' ').replace(/^sr (?=\d)/, 'state hwy ').replace(/^(us|state|county|[a-z]{2}) (?:rte|route) (?=\d)/, '$1 hwy ').replace(/^us (?=\d)/, 'us hwy ').replace(/^co (rd|hwy)/, 'county $1');
 const h = /^(?:(us|state|county|[a-z]{2}) )?(hwy|rte)( \d+[a-z]?)$/.exec(j);
 if (h) { const c = h[1] || ''; out.road = c === 'us' ? 'us' : c === 'state' || (c && st && c === st.toLowerCase()) ? 'state' : c || 'unstated'; out.name = 'hwy' + h[3]; } else out.name = j;
 return out; }
const city = s => words(s).map(can).join(' ');
// typed: { hn, street, cities:[...], st, zip }   got: { hn, street, city, locality, district, st, zip }
// parts the provider leaves out are 'missing'; parts it gives differently are 'changed'. Either one stops 'exact'.
export function grade(typed, got, { partial = false } = {}) { const changed = [], missing = [], g = got || {};
 const T = street(typed.street, typed.st), G = street(g.street, g.st || typed.st);
 const hn = x => words(x).join('');
 if (!g.hn || !G.name) return { status: 'other', changed: [], missing: [] };
 if (hn(typed.hn) !== hn(g.hn)) return { status: 'other', changed: ['house number'], missing };
 if (T.name !== G.name) { const cut = n => n.split(' ').slice(0, -1).join(' '); // same words, different type (Rd / Pl)?
  if (!(cut(T.name) && cut(T.name) === cut(G.name))) return { status: 'other', changed: ['street'], missing }; changed.push('street type'); }
 for (const k of ['pre', 'post']) if (T[k] !== G[k]) (G[k] ? changed : missing).push('direction');
 if (T.road !== G.road) (G.road === 'unstated' ? missing : changed).push('highway type');
 const cs = [g.city, g.locality, g.district].filter(Boolean).map(city), ts = (typed.cities || []).filter(Boolean).map(city);
 if (ts.length) { if (!cs.length) missing.push('city'); else if (!ts.some(x => cs.includes(x))) changed.push('city'); }
 if (typed.st) { if (!g.st) missing.push('state'); else if (g.st !== typed.st) changed.push('state'); }
 if (typed.zip) { const z = String(g.zip || '').slice(0, 5); if (!z) missing.push('ZIP'); else if (z !== typed.zip.slice(0, 5)) changed.push('ZIP'); }
 // partial: a suggestion line often has no ZIP or state yet; leaving a part out is allowed there, changing one never is
 return { status: changed.length || (missing.length && !partial) ? 'differs' : 'exact', changed, missing }; }
export const best = (typed, list, o) => { let b = { status: 'other', changed: [], missing: [], rank: 0 }; list.forEach((e, i) => { const g = grade(typed, e, o); const v = { exact: 2, differs: 1, other: 0 }; if (v[g.status] > v[b.status]) b = { ...g, rank: i + 1, e }; }); return b; };
const R = Math.PI / 180; export const feet = (a, b, c, d) => { const x = (c - a) * R, y = (d - b) * R, t = Math.sin(x / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin(y / 2) ** 2; return Math.round(5280 * 7918 * Math.asin(Math.sqrt(t))); };
