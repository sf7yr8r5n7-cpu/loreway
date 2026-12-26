// Offline tests for the media evidence tool: no network.
import test from 'node:test'; import assert from 'node:assert/strict';
import { tourPhotos, fromCommons, fromLoc, apiUrl, markdown, main } from './evidence.mjs';

test('the tool reads exactly the Highway 395 tour photos: 14 stops, entries 25 to 38', () => {
  const s = tourPhotos(); assert.equal(s.length, 14); assert.equal(s[0].key, '25'); assert.equal(s[13].key, '38');
  assert.equal(s[0].title, 'Water that built a city'); assert.ok(s.every(x => x.items.length > 0));
});

test('each source page becomes its API address; anything else is not asked', () => {
  assert.match(apiUrl('https://commons.wikimedia.org/wiki/File:Owens_Lake.jpg'), /^https:\/\/commons\.wikimedia\.org\/w\/api\.php\?.*iiprop=extmetadata.*titles=File%3AOwens_Lake\.jpg/);
  assert.equal(apiUrl('https://www.loc.gov/item/2017867011/'), 'https://www.loc.gov/item/2017867011/?fo=json');
  assert.equal(apiUrl('https://www.loc.gov/pictures/item/2017867011/'), 'https://www.loc.gov/item/2017867011/?fo=json');
  assert.equal(apiUrl('https://example.com/x.jpg'), null);
});

const C = (lic, url, extra = {}) => ({ query: { pages: { 1: { imageinfo: [{ extmetadata: { LicenseShortName: { value: lic }, LicenseUrl: { value: url }, Artist: { value: '<a href="x">Jane Doe</a>' }, DateTimeOriginal: { value: '1913' }, ...extra } }] } } } });
test('Commons: a free licence is eligible with credit; none, an unusual one, or fields that disagree need review', () => {
  const a = fromCommons(C('CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0'), 'u');
  assert.deepEqual([a.status, a.creator, a.rights, a.date], ['eligible with credit', 'Jane Doe', 'CC BY-SA 4.0', '1913']);
  assert.equal(fromCommons(C('Public domain', ''), 'u').status, 'eligible with credit');
  assert.equal(fromCommons(C('Public domain', 'https://creativecommons.org/licenses/by-sa/3.0'), 'u').status, 'needs review: licence fields disagree');
  assert.equal(fromCommons(C('', ''), 'u').status, 'needs review: no licence stated');
  assert.equal(fromCommons(C('Fair use', ''), 'u').status, 'needs review: Fair use');
});

test('Library of Congress: only "no known restrictions" is eligible; any other advisory or none needs review', () => {
  const j = adv => ({ item: { rights_advisory: adv, contributor_names: ['O\'Crotty, Pete'], date: '1943' } });
  const a = fromLoc(j('No known restrictions on publication.'), 'u'); assert.deepEqual([a.status, a.creator, a.date], ['eligible with credit', "O'Crotty, Pete", '1943']);
  assert.match(fromLoc(j('Rights status not evaluated.'), 'u').status, /^needs review: Rights status not evaluated/);
  assert.equal(fromLoc(j('No known restrictions on images made by the U.S. Government; images copied from other sources may be restricted.'), 'u').status, 'needs review: free only if made by the U.S. Government, not copied');
  assert.equal(fromLoc({ item: {} }, 'u').status, 'needs review: no rights advisory stated');
});

test('a run asks each source once, marks a silent source for review, and prints the evidence between markers', async () => {
  const asked = [], logs = [];
  const fetch = async u => { asked.push(u); if (/commons/.test(u)) return new Response(JSON.stringify(C('Public domain', '')));
    if (/ca3174/.test(u)) return new Response('', { status: 503 }); return new Response(JSON.stringify({ item: { rights_advisory: ['No known restrictions on publication.'] } })); };
  const code = await main([], { fetch, log: x => logs.push(x), sleep: async () => {}, day: '2026-12-25' }); const out = logs.join('\n');
  assert.ok(asked.every(u => /^https:\/\/(commons\.wikimedia\.org\/w\/api\.php|www\.loc\.gov\/)/.test(u)), 'only the two public APIs are asked');
  assert.match(out, /-----BEGIN EVIDENCE-----\n# Highway 395 tour photos: rights evidence \(2026-12-25\)/); assert.match(out, /## Stop 14: The last train to Laws/);
  assert.match(out, /EVIDENCE: 68 photos, \d+ sources did not answer/); assert.equal(code, 0, 'a silent source is reported, not a failure'); assert.match(out, /EVIDENCE: 68 photos, 1 sources did not answer/);
  const md = markdown(tourPhotos(), 'd'); assert.match(md, /\| not checked \|/, 'unchecked photos say so');
  assert.equal(logs.filter(l => l.startsWith('ROW-MEDIA ')).length, 68, 'one row per photo, printed as it is checked');
  const fs = await import('node:fs'), os = await import('node:os'), path = await import('node:path'), f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'ev-')), 'log.txt');
  fs.writeFileSync(f, logs.slice(0, 30).join('\n')); const again = [];
  await main(['--from', f], { fetch: async () => { throw Error('no network in --from'); }, log: x => again.push(x) });
  assert.match(again.join('\n'), /rights evidence \(2026-12-25\)/); assert.match(again.join('\n'), /\| not checked \|/, 'rows the cut-off run never reached say so');
  const row = logs.find(l => /ROW-MEDIA .*did not answer/.test(l)), url = JSON.parse(row.slice(10)).url, answered = 'ROW-MEDIA ' + JSON.stringify({ url, photo: 'p', ev: { status: 'eligible with credit', creator: 'X', rights: 'No known restrictions on publication.' } });
  fs.writeFileSync(f, [logs[0], answered, row].join('\n')); const joined = []; await main(['--from', f], { log: x => joined.push(x) });
  assert.ok(joined.join('\n').includes('No known restrictions on publication.'), 'an answer from one run is kept over a silent row from another');
});

test('--known: photos answered in an earlier run are not asked again; --write-known keeps only answers', async () => {
  const fs = await import('node:fs'), os = await import('node:os'), path = await import('node:path'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ev-'));
  const all = tourPhotos().flatMap(s => s.items), loc = all.filter(x => !/commons/.test(x.url));
  const row = (x, status) => 'ROW-MEDIA ' + JSON.stringify({ url: x.url, photo: x.photo, ev: { source: /commons/.test(x.url) ? 'Wikimedia Commons' : 'Library of Congress', url: x.url, status, creator: 'not stated', rights: status === 'eligible with credit' ? 'No known restrictions on publication.' : 'not stated', date: '' } });
  // an earlier run: every photo answered except two Library of Congress pages
  const log1 = ['MEDIA EVIDENCE (checked 2026-12-25)', ...all.map(x => row(x, x === loc[0] || x === loc[1] ? 'needs review: source did not answer' : 'eligible with credit'))].join('\n');
  fs.writeFileSync(path.join(dir, 'a.log'), log1); const kf = path.join(dir, 'known.json');
  await main(['--from', path.join(dir, 'a.log'), '--write-known', kf], { log: () => {} });
  const k = JSON.parse(fs.readFileSync(kf, 'utf8')); assert.equal(k.rows.length, all.length - 2, 'silent rows are not saved'); assert.equal(k.day, '2026-12-25');
  const asked = [], logs = []; const fetch = async u => { asked.push(u); return new Response(JSON.stringify({ item: { rights_advisory: ['Rights status not evaluated.'] } })); };
  await main(['--known', kf], { fetch, log: x => logs.push(x), sleep: async () => {}, day: '2026-12-26' });
  assert.deepEqual(asked.sort(), [loc[0], loc[1]].map(x => apiUrl(x.url)).sort(), 'only the two unanswered pages are asked');
  const out = logs.join('\n'); assert.match(out, /rights evidence \(2026-12-25 to 2026-12-26\)/, 'the evidence names every day its answers come from');
  assert.match(out, /EVIDENCE: 68 photos, 0 sources did not answer/);
});

