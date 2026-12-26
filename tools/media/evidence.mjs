// Evidence for the eligible-media allowlist (1C proposal, decision 2): for every photo the Highway 395 tour already ships, what its
// source says about who made it, its licence or rights, the credit it needs and its date. Evidence only: Edward approves the subset
// that may be reused; "already shipped" is not clearance, and nothing here changes the app or downloads a picture.
//
//   node tools/media/evidence.mjs            print one ROW-MEDIA line per photo as it is checked, then the Markdown (between markers)
//   node tools/media/evidence.mjs --from <log>   rebuild the Markdown from the ROW-MEDIA lines of earlier runs' logs (no network)
//        add --write-known <file> to save the joined rows (docs/media/highway-395-evidence.json)
//   node tools/media/evidence.mjs --known <file> ask only for photos that file has no answer for, then print everything
//
// Sources asked, both public and keyless: the Wikimedia Commons API (imageinfo with extmetadata) and the Library of Congress JSON API
// (an item page with ?fo=json). A photo is proposed as "eligible with credit" only when its source states a usable licence or "no
// known restrictions"; anything else, or anything contradictory, is "needs review".
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export function tourPhotos(root = ROOT) {
  const P = JSON.parse(/const photos=(\{[\s\S]*?\});/.exec(fs.readFileSync(path.join(root, 'dist/photos.js'), 'utf8'))[1]);
  const ctx = { URLSearchParams, location: { search: '?tour=395' }, window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'dist/stories.js'), 'utf8') + ';this.__s=stories;this.__w=statewide;', ctx);
  if (ctx.__w !== false) throw Error('stories.js did not load the Highway 395 tour');
  // field.js: mediaIndex(i) is 25+i on the Highway 395 tour
  return ctx.__s.map((s, i) => ({ stop: i + 1, title: s.title, place: s.place, key: String(25 + i), items: (P[String(25 + i)] || []).map(x => ({ ...x })) }));
}

const strip = h => String(h || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const FREE = /^(public domain|pd\b|pd-|cc0|cc[ -]by(-sa)?[ -]?\d(\.\d)?|cc by(-sa)? \d(\.\d)?|no restrictions)/i;
export function fromCommons(j, url) {
  const pages = (j && j.query && j.query.pages) || {}, p = Object.values(pages)[0] || {}, m = ((p.imageinfo || [])[0] || {}).extmetadata || {};
  const v = k => strip(m[k] && m[k].value);
  const lic = v('LicenseShortName'), licUrl = v('LicenseUrl'), artist = v('Artist') || v('Credit'), date = v('DateTimeOriginal'), attr = v('AttributionRequired');
  const pdName = /public domain|^pd\b|cc0/i.test(lic), ccUrl = /creativecommons\.org\/licenses\//i.test(licUrl);
  const contradictory = pdName && ccUrl; // Commons warns its extmetadata is unreliable for multi-licensed files
  const status = !lic ? 'needs review: no licence stated' : contradictory ? 'needs review: licence fields disagree' : FREE.test(lic) ? 'eligible with credit' : 'needs review: ' + lic;
  return { source: 'Wikimedia Commons', url, creator: artist || 'not stated', rights: lic || 'not stated', rightsUrl: licUrl || url, credit: attr === 'false' ? 'not required by the licence (credit kept)' : 'required', date: date || '', status };
}
export function fromLoc(j, url) {
  const it = (j && j.item) || {}, arr = x => Array.isArray(x) ? x : x ? [x] : [];
  const adv = [...arr(it.rights_advisory), ...arr(j && j.rights_advisory)].map(strip).filter(Boolean)[0] || '';
  const info = arr(it.rights_information).map(strip).filter(Boolean)[0] || '';
  const who = [...arr(it.contributor_names), ...arr(j && j.contributor_names)].map(strip).filter(Boolean)[0] || '';
  const date = strip(it.date || '');
  // Only an unconditional statement counts. HABS/HAER say "no known restrictions on images made by the U.S. Government; images copied
  // from other sources may be restricted": that depends on whether this picture is a copy, which the record has to show.
  const ok = /^no known restrictions on (publication|use or reproduction)/i.test(adv), gov = /images made by the u\.?s\.? government/i.test(adv);
  return { source: 'Library of Congress', url, creator: who || 'not stated', rights: adv || 'not stated', rightsUrl: url, credit: 'Library of Congress, with the creator where known', date, info,
    status: ok ? 'eligible with credit' : gov ? 'needs review: free only if made by the U.S. Government, not copied' : adv ? 'needs review: ' + adv.slice(0, 80) : 'needs review: no rights advisory stated' };
}
export function apiUrl(url) {
  const u = new URL(url);
  if (u.hostname === 'commons.wikimedia.org') { const t = decodeURIComponent(u.pathname.replace(/^\/wiki\//, ''));
    return 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', prop: 'imageinfo', iiprop: 'extmetadata', titles: t }); }
  if (/(^|\.)loc\.gov$/.test(u.hostname) && /^\/(item|pictures\/item|resource)\//.test(u.pathname)) return 'https://www.loc.gov' + u.pathname.replace(/^\/pictures/, '') + '?fo=json';
  return null;
}
const cell = s => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ').slice(0, 160);
export function markdown(stops, day) {
  const all = stops.flatMap(s => s.items), n = k => all.filter(x => (x.ev || {}).status === k).length, el = n('eligible with credit');
  const out = [`# Highway 395 tour photos: rights evidence (${day})`, '',
    'This is the evidence for the 1C eligible-media allowlist (`docs/proposals/1C-PASSENGER-STORY-VIEW.md`, decision 2). **It is evidence, not approval.** Edward approves the subset that may be reused. "Already shipped" is not clearance. Anything not approved stays out of every 1C display.', '',
    `**What was checked:** every photo the Highway 395 tour ships (\`dist/photos.js\`, entries 25–38, one per stop). Each was checked against its own source page's data, from the Wikimedia Commons API or the Library of Congress JSON API, on ${day}.`, '',
    `**Proposed status:** ${el} of ${all.length} are **eligible with credit**: the source states a usable licence, or "no known restrictions on publication". The other ${all.length - el} **need review**, with the reason given. Every entry is marked "resized", because the app ships smaller copies.`, ''];
  const quiet = all.filter(x => /did not answer/.test((x.ev || {}).status || '')).length, gov = all.filter(x => /U\.S\. Government/.test((x.ev || {}).status || '')).length;
  if (quiet) out.push(`**Not checked automatically:** the Library of Congress refused or ignored most automated requests from GitHub's servers, even one every 4 seconds. ${quiet} of its pages still need checking by hand: open each link and copy its "Rights Advisory" line. Until then, they stay out.`, '');
  if (gov) out.push(`**Government-made only:** ${gov} Historic American Engineering Record (HAER/HABS) pages say "no known restrictions on images made by the U.S. Government; images copied from other sources may be restricted". Each needs a look at whether the shipped picture is a government photograph or a copy of an older one.`, '');
  for (const s of stops) {
    out.push(`## Stop ${s.stop}: ${s.title} (${s.place})`, '', '| Picture | File | Creator | Licence or rights | Date stated | Status |', '|---|---|---|---|---|---|');
    for (const x of s.items) { const e = x.ev || {};
      out.push(`| [${cell(x.label)}](${x.url}) | \`${cell(x.photo)}\` | ${cell(e.creator)} | ${e.rightsUrl && e.rightsUrl !== x.url ? `[${cell(e.rights)}](${e.rightsUrl})` : cell(e.rights)} | ${cell(e.date) || '—'} | ${cell(e.status || 'not checked')} |`); }
    out.push('');
  }
  out.push('**Required credit and changes:**', '- **Commons:** the creator, the licence and its link, and "resized".', '- **Library of Congress:** "Library of Congress", the creator where known, and "resized".', '');
  out.push('**Allowed use, if Edward approves:** the 1C passenger story view on the Highway 395 tour, with the credit above. Not new media, institutions, comparison pairs or audio.');
  return out.join('\n') + '\n';
}

export async function main(argv, { fetch = globalThis.fetch, log = console.log, sleep = ms => new Promise(r => setTimeout(r, ms)), day = new Date().toISOString().slice(0, 10) } = {}) {
  const stops = tourPhotos(); let failed = 0;
  const from = argv.indexOf('--from'), kn = argv.indexOf('--known'), wk = argv.indexOf('--write-known');
  const kf = kn >= 0 && fs.existsSync(argv[kn + 1]) ? JSON.parse(fs.readFileSync(argv[kn + 1], 'utf8')) : { rows: [] };
  const known = new Map(kf.rows.map(r => [r.url, r])), days = new Set(String(kf.day || '').match(/\d{4}-\d\d-\d\d/g) || []);
  const silent = r => /did not answer/.test((r.ev || {}).status || '');
  // the status is worked out again with today's rules from what the source said (a Library of Congress row keeps its advisory)
  const again = ev => ev && ev.source === 'Library of Congress' ? { ...fromLoc({ item: { rights_advisory: [ev.rights === 'not stated' ? '' : ev.rights], contributor_names: [ev.creator === 'not stated' ? '' : ev.creator], date: ev.date } }, ev.url), info: ev.info } : ev;
  const span = () => { const d = [...days].sort(); return d.length > 1 ? `${d[0]} to ${d[d.length - 1]}` : d[0] || day; };
  if (from >= 0) { // rebuild from earlier runs' rows: nothing is fetched
    // several logs may be joined: an answer from any run beats "did not answer" from another
    const rows = new Map(), text = fs.readFileSync(argv[from + 1], 'utf8');
    for (const m of text.matchAll(/ROW-MEDIA (\{[^\n]*\})/g)) { const r = JSON.parse(m[1]), had = rows.get(r.url); if (!had || silent(had) || !silent(r)) rows.set(r.url, r); }
    for (const m of text.matchAll(/MEDIA EVIDENCE \(checked (\d{4}-\d\d-\d\d)\)/g)) days.add(m[1]);
    day = span();
    for (const [u, r] of known) if (!rows.has(u) || silent(rows.get(u))) rows.set(u, r);
    for (const s of stops) for (const x of s.items) { const r = rows.get(x.url); x.ev = r ? (silent(r) ? { ...r.ev, status: 'needs review: the Library of Congress did not answer the automated check; open the link to verify' } : again(r.ev)) : { status: 'not checked', creator: '', rights: '' }; if (!r) failed++; }
    if (wk >= 0) fs.writeFileSync(argv[wk + 1], JSON.stringify({ note: 'What each Highway 395 photo\'s source said, joined from CI runs of tools/media/evidence.mjs; rebuild the Markdown with --from.', day, rows: [...rows.values()].filter(r => !silent(r)).sort((a, b) => a.url < b.url ? -1 : 1) }, null, 1) + '\n');
  } else {
    log(`MEDIA EVIDENCE (checked ${day})`);
    // Commons first (fast), then the Library of Congress; each answer is printed as it comes, so a cut-off run keeps what it found
    const all = stops.flatMap(s => s.items).sort((a, b) => (/commons/.test(a.url) ? 0 : 1) - (/commons/.test(b.url) ? 0 : 1));
    for (const x of all) {
      const k = known.get(x.url); if (k) { x.ev = again(k.ev); continue; } // already answered in an earlier run: not asked again
      const api = apiUrl(x.url);
      if (!api) x.ev = { status: 'needs review: unknown source', creator: '', rights: '' };
      else { const loc = !/commons/.test(api); let j = null;
        for (let t = 0; t < 2 && !j; t++) { let wait = loc ? 4000 : 1200;
          try { const r = await fetch(api, { signal: AbortSignal.timeout(10000), headers: { 'user-agent': 'loreway-media-evidence/1.0 (https://github.com/sf7yr8r5n7-cpu/loreway)' } });
            if (r.ok) j = await r.json(); else if (r.status === 429) wait = Math.min(60, +r.headers.get('retry-after') || 30) * 1000; else if (loc) t = 2; } catch {}
          await sleep(wait); }
        if (!j) { failed++; x.ev = { status: 'needs review: source did not answer', creator: '', rights: '' }; } else x.ev = /commons/.test(api) ? fromCommons(j, x.url) : fromLoc(j, x.url); }
      log('ROW-MEDIA ' + JSON.stringify({ url: x.url, photo: x.photo, ev: x.ev }));
    }
  }
  if (from < 0) { days.add(day); day = span(); }
  const md = markdown(stops, day);
  log('-----BEGIN EVIDENCE-----'); log(md.trimEnd()); log('-----END EVIDENCE-----');
  log(`EVIDENCE: ${stops.reduce((a, s) => a + s.items.length, 0)} photos, ${failed} sources did not answer`);
  return 0; // a source that doesn't answer is reported in the evidence ("needs review"), not a failed check
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
