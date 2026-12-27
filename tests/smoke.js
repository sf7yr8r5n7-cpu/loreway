#!/usr/bin/env node
/* Loreway browser smoke test (M01a baseline).
 *
 * Opens the app in headless Chrome and checks initialization, navigation,
 * deep links and responsive overflow. It never changes repository files.
 *
 * Needs Node 18+ and Playwright (either package):
 *   npm install --no-save playwright-core     (uses your installed Chrome)
 * Run from the repository root:
 *   node tests/smoke.js                        file:// (double-click mode)
 *   node tests/smoke.js --base http://localhost:8000   (after: python3 -m http.server 8000)
 * Options: --chrome /path/to/chrome   (or env CHROME_PATH)
 *          --only "text"   run only the tests whose name contains the text
 *
 * Results: PASS / FAIL / KNOWN. KNOWN marks a documented defect that a later
 * milestone owns (see PLAN.md M01e); it is reported but does not fail
 * the run. An exception thrown inside any test, or a broken precondition
 * (hardFail), is always FAIL, never KNOWN. Exit code 1 means at least one FAIL.
 */
const path = require('path');
const fs = require('fs');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const ROOT = path.resolve(__dirname, '..');
const BASE = (opt('--base') || 'file://' + ROOT).replace(/\/$/, '');
const APP = BASE + '/dist/index.html';
if (!opt('--only')) require('child_process').execFileSync(process.execPath, ['--test', path.join(__dirname, 'search-privacy.test.mjs')], { stdio: 'inherit' });

function loadPlaywright() {
  const tries = [process.env.LOREWAY_PLAYWRIGHT, 'playwright', 'playwright-core', '/opt/node-tools/node_modules/playwright-core'].filter(Boolean);
  for (const t of tries) { try { return require(t); } catch (e) { /* try next */ } }
  console.error('Playwright not found. Install it with: npm install --no-save playwright-core');
  process.exit(2);
}
function findChrome() {
  const c = [opt('--chrome'), process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].filter(Boolean);
  return c.find(p => { try { return fs.existsSync(p); } catch { return false; } });
}

const results = [];
const record = (status, name, detail = '') => { results.push({ status, name, detail }); console.log(`  ${status.padEnd(5)} ${name}${detail ? ' — ' + detail : ''}`); };

(async () => {
  const { chromium } = loadPlaywright();
  const exe = findChrome();
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  const external = new Set();

  async function open(url, { width = 390, height = 844, geo = null, storage = null, init = null, log = null, motion = null } = {}) {
    const ctx = await browser.newContext({ viewport: { width, height }, ...(motion ? { reducedMotion: motion } : {}), ...(geo ? { geolocation: geo, permissions: ['geolocation'] } : {}) });
    if (init) await ctx.addInitScript(init);
    // The planner's online map search answers "no results" unless a test answers it itself (a later ctx.route wins), so no test
    // depends on whether this machine can reach the real service (GitHub's runners can; this workspace can't). Requests still count.
    await ctx.route('https://photon.komoot.io/api/**', r => r.fulfill({ contentType: 'application/json', body: '{"features":[]}' }));
    const page = await ctx.newPage();
    const errors = [];
    if (log) page.on('request', r => log.push(r.url()));
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { try { const u = new URL(r.url()); if (/^https?:$/.test(u.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(u.hostname)) external.add(u.hostname); } catch {} });
    if (storage) {
      await page.goto(APP); await page.evaluate(s => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, storage);
    }
    await page.goto(url);
    await page.waitForTimeout(1200);
    return { ctx, page, errors };
  }
  const visible = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); return !!e && !e.hidden && e.offsetParent !== null; }, sel);
  const ONLY = opt('--only'); // run only tests whose name contains this text (used for negative checks against an older build)
  async function test(name, fn, known = false) {
    if (ONLY && !name.includes(ONLY)) return;
    try {
      const r = await fn();
      if (r === true || (r && r.ok)) record('PASS', name, r.detail || '');
      else record(known && !(r && r.hardFail) ? 'KNOWN' : 'FAIL', name, (r && r.detail) || '');
    } catch (e) { record('FAIL', name, 'unexpected exception: ' + e.message.split('\n')[0]); } // never KNOWN: a crash is not the documented defect
  }

  console.log('Loreway smoke test · ' + APP);

  // ---- Initialization ----
  await test('app starts with no script errors and shows Explore', async () => {
    const { ctx, page, errors } = await open(APP);
    const info = await page.evaluate(() => ({ places: (window.PLACES || []).length, lore: Object.keys(window.LORE || {}).length, home: !document.getElementById('home').hidden }));
    await ctx.close();
    return { ok: !errors.length && info.home && info.places === 475 && info.lore === 475, detail: `places ${info.places}, lore ${info.lore}${errors.length ? ', errors: ' + errors.join(' | ') : ''}` };
  });

  // ---- Navigation through every main screen ----
  await test('every main screen opens without script errors', async () => {
    const { ctx, page, errors } = await open(APP, { width: 1280, height: 900 });
    const seen = [];
    // 1A: the header is Explore / My journeys / Passport; the California chapters open from the California tour (and the state list)
    for (const v of ['journal', 'passbook', 'settings', 'home']) { await page.click(`header [data-view=${v}]`); await page.waitForTimeout(250); if (await visible(page, '#' + v)) seen.push(v); }
    await page.evaluate(() => go('chapters')); await page.waitForTimeout(250); if (await visible(page, '#chapters')) seen.push('chapters'); await page.click('header [data-view=home]');
    await page.click('#home [data-view=america]'); await page.waitForTimeout(900); if (await visible(page, '#america')) seen.push('america');
    for (const m of ['drive', 'train', 'hike', 'bike']) {
      await page.click('header [data-view=home]'); await page.click(`[data-mode=${m}]`); await page.waitForTimeout(500);
      if (await visible(page, '#modes') && (await page.$$('.routeCard')).length) seen.push('mode:' + m);
    }
    await page.click('header [data-view=home]'); await page.click('#home .routeEntry'); await page.waitForTimeout(600); if (await visible(page, '#route')) seen.push('route');
    await ctx.close();
    return { ok: !errors.length && seen.length === 11, detail: seen.join(', ') + (errors.length ? ' · errors: ' + errors.join(' | ') : '') };
  });

  // ---- Deep links that must keep working (PLAN.md section 3) ----
  const links = [
    ['?place=57 opens place #57 in the US guide', '?place=57', async p => (await visible(p, '#america')) && await p.evaluate(() => { const r = (window.PLACES || []).find(x => x[8] === 57); const d = r && document.getElementById('park-' + r[0]); return !!d && d.open; })],
    ['#route=lax-nyc-50 (legacy road trip)', '#route=lax-nyc-50', async p => /^Los Angeles, CA to New York, NY · about [\d,]+ miles · \d+ stories/.test(await p.textContent('#rtSummary'))],
    ['#route=lax-nyc-50-abq (legacy with stopover)', '#route=lax-nyc-50-abq', async p => /through Albuquerque, NM/.test(await p.textContent('#rtSummary'))],
    ['#route=@lat,lon,name~city~width~ (current format)', '#route=@36.0001,-112.1215,Grand%20Canyon%20National%20Park%2C%20AZ~nyc~50~', async p => /^Grand Canyon National Park, AZ to New York, NY/.test(await p.textContent('#rtSummary'))],
    ['#mode=train opens the Train mode', '#mode=train', async p => (await visible(p, '#modes')) && (await p.textContent('#modeTitle')) === 'Train' && (await p.$$('.routeCard')).length === 13],
    ['#trip=train-zephyr opens the California Zephyr', '#trip=train-zephyr', async p => (await visible(p, '#route')) && (await p.textContent('#rtCTitle')) === 'California Zephyr'],
    ['?tour=395#listen-0 opens the Highway 395 setup', '?tour=395#listen-0', async p => (await visible(p, '#setup')) && (await p.textContent('#selectedStory')).trim().length > 0],
    ['?tour=ca#journey opens the California journey page', '?tour=ca#journey', async p => await visible(p, '#journey')],
  ];
  for (const [name, suffix, check] of links) {
    await test(name, async () => {
      const { ctx, page, errors } = await open(APP + suffix);
      const good = await check(page);
      await ctx.close();
      return { ok: good && !errors.length, detail: errors.length ? 'errors: ' + errors.join(' | ') : (good ? '' : 'expected screen/content not shown') };
    });
  }
  for (const entry of ['Open%20Loreway.html', 'index.html']) {
    await test(`/${decodeURIComponent(entry)} redirects into the app`, async () => {
      const { ctx, page } = await open(BASE + '/' + entry);
      const url = page.url(); await ctx.close();
      return { ok: /\/dist\/index\.html/.test(url), detail: url.replace(BASE, '') };
    });
  }

  // ---- Offline pack (needs http://localhost; service workers do not run on file://) ----
  if (/^https?:/.test(BASE)) {
    await test('offline pack saves, then the app reopens with the network off', async () => {
      const { ctx, page, errors } = await open(APP);
      await page.evaluate(() => go('trails'));
      await page.click('#downloadPack');
      await page.waitForFunction(() => /^(Saved|Pack not confirmed)/.test(document.getElementById('cacheMsg').textContent), null, { timeout: 120000 });
      const msg = await page.textContent('#cacheMsg');
      let reopened = false, detail = msg.slice(0, 80);
      if (/^Saved/.test(msg)) {
        await ctx.setOffline(true);
        await page.goto(APP); await page.waitForTimeout(1500);
        const r = await page.evaluate(() => ({ n: (window.PLACES || []).length, home: !document.getElementById('home').hidden }));
        reopened = r.n === 475 && r.home; detail += ` · offline reload: ${r.n} places, Explore ${r.home ? 'shown' : 'missing'}`;
      }
      await ctx.close();
      return { ok: reopened && !errors.length, detail: detail + (errors.length ? ' · errors: ' + errors.join(' | ') : '') };
    });
    // Offline pack updates (Mike's review of PR #16). The old pack is built from a real save, then given genuinely different
    // bytes for both HTML entry paths, a script, an image and an audio file, so stale content would be visible.
    const PACK_KEYS = ['./', 'index.html', 'app.js', 'hike-cover.webp', 'audio/voice-sample.mp3'];
    const savePackNow = async (page, opts = {}) => { await page.evaluate(() => go('trails')); await page.click('#downloadPack');
      await page.waitForFunction(() => /^(Saved|Pack not confirmed)/.test(document.getElementById('cacheMsg').textContent), null, { timeout: 240000 });
      return page.textContent('#cacheMsg'); };
    const fileHashes = page => page.evaluate(async keys => { const out = {}; for (const u of keys) { const b = await (await fetch(u, { cache: 'no-store' })).arrayBuffer(); out[u] = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8).join('.'); } return out; }, PACK_KEYS);
    const makeOldPack = page => page.evaluate(async () => {
      const names = (await caches.keys()).filter(n => /^loreway-pack-/.test(n)); const a = await caches.open(names[0]), b = await caches.open('loreway-pack-1');
      for (const req of await a.keys()) await b.put(req, await a.match(req));
      const html = (await (await a.match('index.html')).text()).replace('<head>', '<head><meta name="lw-build" content="old-fixture">');
      for (const u of ['./', 'index.html']) await b.put(u, new Response(html, { headers: { 'content-type': 'text/html' } }));
      await b.put('app.js', new Response((await (await a.match('app.js')).text()) + '\n;window.__lwBuild="old";', { headers: { 'content-type': 'text/javascript' } }));
      for (const u of ['hike-cover.webp', 'audio/voice-sample.mp3']) { const r = await a.match(u), x = new Uint8Array(await r.arrayBuffer()), y = new Uint8Array(x.length + 3); y.set(x); y.set([79, 76, 68], x.length);
        await b.put(u, new Response(y, { headers: { 'content-type': r.headers.get('content-type') || 'application/octet-stream' } })); }
      await b.put('pack-ok', new Response('old'));
      for (const n of names) await caches.delete(n); return names[0]; });
    const whichBuild = async (page, url) => { const ok = await page.goto(url).then(() => true, () => false); if (!ok) return 'did not open'; await page.waitForTimeout(1200);
      return page.evaluate(() => (document.querySelector('meta[name=lw-build]') ? 'old html' : 'new html') + ' · ' + (window.__lwBuild === 'old' ? 'old app.js' : 'new app.js') + ' · ' + (window.PLACES || []).length + ' places').catch(() => 'did not open'); };
    const packNames = page => page.evaluate(async () => { const out = []; for (const n of await caches.keys()) if (/^loreway-pack-/.test(n)) out.push(n + ((await (await caches.open(n)).match('pack-ok')) ? '' : ' (unfinished)')); return out; });
    const DIR = BASE + '/dist/';
    async function withOldPack(init = null) {
      const o = await open(APP, init ? { init } : {}); const server = await fileHashes(o.page); // before any pack exists: straight from the server
      const first = await savePackNow(o.page);
      if (!/^Saved/.test(first)) return { ...o, server, broken: 'first save failed: ' + first.slice(0, 60) };
      await makeOldPack(o.page);
      await o.ctx.setOffline(true); const oldA = await whichBuild(o.page, APP), oldB = await whichBuild(o.page, DIR); await o.ctx.setOffline(false);
      if (oldA !== 'old html · old app.js · 475 places' || !/^old html/.test(oldB)) return { ...o, server, broken: `older pack did not open offline as the old version (${oldA} / ${oldB})` };
      await o.page.goto(APP); await o.page.waitForTimeout(800);
      return { ...o, server, old: `${oldA}; entry "/dist/": ${oldB}` };
    }
    await test('M01e · updating a pack saved by an older version stores this version\'s files at both entry paths, scripts and media (no stale bytes)', async () => {
      const o = await withOldPack(); if (o.broken) { await o.ctx.close(); return { ok: false, hardFail: true, detail: o.broken }; }
      const msg = await savePackNow(o.page);
      await o.ctx.setOffline(true);
      const a = await whichBuild(o.page, APP), b = await whichBuild(o.page, DIR), h = await fileHashes(o.page).catch(() => ({})), keys = await packNames(o.page);
      await o.ctx.close();
      const stale = PACK_KEYS.filter(k => h[k] !== o.server[k]);
      const ok = /^Saved/.test(msg) && a === 'new html · new app.js · 475 places' && /^new html/.test(b) && !stale.length && keys.length === 1 && !/unfinished|pack-1$/.test(keys[0]) && !o.errors.length;
      return { ok, detail: `older pack offline: ${o.old}; save: "${msg.slice(0, 26)}"; offline after save: ${a}; entry "/dist/": ${b}; files differing from the server: ${stale.join(', ') || 'none'}; packs: ${keys.join(', ')}` };
    });
    await test('M01e · a pack update that stops partway (after the file list, at files the old pack already has) keeps the earlier pack, says so, and a retry succeeds', async () => {
      const o = await withOldPack(); if (o.broken) { await o.ctx.close(); return { ok: false, hardFail: true, detail: o.broken }; }
      await o.page.evaluate(() => go('trails')); await o.page.click('#downloadPack');
      await o.page.waitForFunction(() => { const m = /^Saving (\d+)/.exec(document.getElementById('cacheMsg').textContent); return m && +m[1] >= 30; }, null, { timeout: 120000, polling: 20 });
      await o.ctx.setOffline(true); // the connection drops part way through
      await o.page.waitForFunction(() => /^(Saved|Pack not confirmed)/.test(document.getElementById('cacheMsg').textContent), null, { timeout: 120000 });
      const fail = { msg: await o.page.textContent('#cacheMsg'), keys: await packNames(o.page) };
      const still = await whichBuild(o.page, APP);
      await o.ctx.setOffline(false); await o.page.goto(APP); await o.page.waitForTimeout(800);
      const retry = await savePackNow(o.page);
      await o.ctx.setOffline(true); const after = await whichBuild(o.page, APP), h = await fileHashes(o.page).catch(() => ({}));
      await o.ctx.close();
      const stale = PACK_KEYS.filter(k => h[k] !== o.server[k]);
      const ok = /^Pack not confirmed/.test(fail.msg) && /stopped before it finished/.test(fail.msg) && /earlier saved pack still works offline/.test(fail.msg) && fail.keys.join() === 'loreway-pack-1'
        && still === 'old html · old app.js · 475 places' && /^Saved/.test(retry) && after === 'new html · new app.js · 475 places' && !stale.length && !o.errors.length;
      return { ok, detail: `after the drop: "${fail.msg.slice(0, 110)}"; packs: ${fail.keys.join(', ')}; offline: ${still}; retry: "${retry.slice(0, 20)}" → offline ${after}; stale files ${stale.join(', ') || 'none'}` };
    });
    await test('M01e · a full device while updating keeps the earlier pack, explains the extra space needed, and leaves nothing half-saved', async () => {
      const quota = () => { const put = Cache.prototype.put; Cache.prototype.put = function (...a) { return window.__quota ? Promise.reject(new DOMException('The quota has been exceeded.', 'QuotaExceededError')) : put.apply(this, a); }; };
      const o = await (async () => { const x = await open(APP, { init: quota }); const first = await savePackNow(x.page); if (!/^Saved/.test(first)) return { ...x, broken: first }; await makeOldPack(x.page); await x.page.goto(APP); await x.page.waitForTimeout(800); return x; })();
      if (o.broken) { await o.ctx.close(); return { ok: false, hardFail: true, detail: 'first save failed: ' + o.broken.slice(0, 60) }; }
      await o.page.evaluate(() => { window.__quota = true; });
      const msg = await savePackNow(o.page);
      const r = { keys: await packNames(o.page), can: await o.page.evaluate(() => !document.getElementById('downloadPack').disabled) };
      await o.ctx.setOffline(true); const still = await whichBuild(o.page, APP);
      await o.ctx.close();
      const ok = /Not enough free storage/.test(msg) && /kept until the new one is complete/.test(msg) && /earlier saved pack still works offline/.test(msg) && r.keys.join() === 'loreway-pack-1' && r.can && still === 'old html · old app.js · 475 places';
      return { ok, detail: `message "${msg.slice(0, 150)}"; packs: ${r.keys.join(', ')}; button enabled ${r.can}; offline: ${still}` };
    });
    await test('M01e · an older open tab never replaces or deletes a newer saved pack', async () => {
      const { ctx, page, errors } = await open(APP);
      await page.evaluate(async () => { const c = await caches.open('loreway-pack-99'); await c.put('pack-ok', new Response('newer')); });
      const msg = await savePackNow(page);
      const keys = await packNames(page);
      await ctx.close();
      return { ok: /newer version of Loreway is saved/.test(msg) && keys.join() === 'loreway-pack-99' && !errors.length, detail: `message "${msg.slice(0, 90)}"; packs: ${keys.join(', ')}` };
    });
    await test('M01e · Save waits for this version\'s service worker, and gives a reload message instead of saving through an older one', async () => {
      const { ctx, page, errors } = await open(APP);
      await page.evaluate(() => { Object.defineProperty(navigator.serviceWorker, 'controller', { configurable: true, get: () => ({ postMessage: (m, ports) => ports && ports[0] && ports[0].postMessage('loreway-pack-1') }) }); }); // an older worker in control
      const msg = await savePackNow(page);
      const keys = await page.evaluate(async () => (await caches.keys()).filter(n => /^loreway-pack-/.test(n)));
      await ctx.close();
      return { ok: /^Pack not confirmed/.test(msg) && /Reload the page/.test(msg) && !keys.length && !errors.length, detail: `message "${msg.slice(0, 100)}"; packs: ${keys.join(', ') || 'none'}` };
    });
    // Review round 2 (Mike at cd5beed): saves in two tabs at once, and a website update during a save.
    // packStubs: optionally hide cross-tab locks, hold one download until the test releases it, or change a download's bytes.
    const packStubs = ({ noLocks = false } = {}) => `(() => { ${noLocks ? "try { Object.defineProperty(navigator, 'locks', { value: undefined, configurable: true }); } catch (e) {}" : ''}
      const f = window.fetch.bind(window);
      window.fetch = async (u, o) => { const key = String(u);
        if (window.__hold === key) { window.__hold = null; await new Promise(r => { window.__release = r; }); }
        const res = await f(u, o); const alt = window.__alter && window.__alter[key]; if (!alt) return res;
        const b = new Uint8Array(await res.arrayBuffer()); let x;
        if (alt === 'flip') { x = b.slice(); x[x.length >> 1] ^= 1; } else { const t = new TextEncoder().encode(alt); x = new Uint8Array(b.length + t.length); x.set(b); x.set(t, b.length); }
        return new Response(x, { status: res.status, statusText: res.statusText, headers: res.headers }); }; })()`;
    const startHeld = async page => { await page.evaluate(() => { window.__hold = 'app.js'; go('trails'); }); await page.click('#downloadPack');
      await page.waitForFunction(() => typeof window.__release === 'function', null, { timeout: 60000 }); };
    const finish = async page => { await page.waitForFunction(() => /^(Saved|Pack not confirmed)/.test(document.getElementById('cacheMsg').textContent), null, { timeout: 240000 }); return page.textContent('#cacheMsg'); };
    const secondTab = async o => { const p = await o.ctx.newPage(); p.on('pageerror', e => o.errors.push(e.message)); await p.goto(APP); await p.waitForTimeout(1200); return p; };
    await test('M01e · saving in two tabs at once (no cross-tab lock): either finish order leaves one complete pack, never none, and both messages are honest', async () => {
      const out = [];
      for (const order of ['first-started finishes first', 'first-started finishes last']) {
        const o = await withOldPack(packStubs({ noLocks: true })); if (o.broken) { await o.ctx.close(); return { ok: false, hardFail: true, detail: o.broken }; }
        const A = o.page, B = await secondTab(o); const counts = [];
        const complete = async () => (await packNames(B)).filter(n => !/unfinished/.test(n));
        await startHeld(A);                                   // A starts first and waits on one file
        let msgA, msgB;
        if (order === 'first-started finishes first') {
          await startHeld(B); counts.push((await complete()).length);
          await A.evaluate(() => window.__release()); msgA = await finish(A); counts.push((await complete()).length);
          await B.evaluate(() => window.__release()); msgB = await finish(B);
        } else {
          msgB = await savePackNow(B); counts.push((await complete()).length); // B runs start to finish while A waits
          await A.evaluate(() => window.__release()); msgA = await finish(A);
        }
        const end = await packNames(B); counts.push(end.filter(n => !/unfinished/.test(n)).length);
        await o.ctx.setOffline(true); const off = await whichBuild(B, APP);
        await o.ctx.close();
        const ok = /^Saved/.test(msgA) && /^Saved/.test(msgB) && counts.every(n => n >= 1) && end.length === 1 && !/unfinished|pack-1$/.test(end[0]) && off === 'new html · new app.js · 475 places' && !o.errors.length;
        if (!ok) out.push(`${order}: A "${msgA.slice(0, 60)}", B "${msgB.slice(0, 60)}"; complete packs along the way ${counts.join(' → ')}; at the end ${end.join(', ') || 'none'}; offline: ${off}${o.errors.length ? '; error ' + o.errors[0] : ''}`);
      }
      return { ok: !out.length, detail: out.join(' | ') || 'both finish orders: the earlier pack is kept until a new one is complete, at least one complete pack at every step, exactly one at the end (the later-started save), it opens offline, and both tabs say Saved' };
    });
    await test('M01e · with a cross-tab lock, a second tab doesn\'t start a parallel save and says why', async () => {
      const o = await withOldPack(packStubs()); if (o.broken) { await o.ctx.close(); return { ok: false, hardFail: true, detail: o.broken }; }
      const A = o.page, B = await secondTab(o);
      await startHeld(A);
      await B.evaluate(() => go('trails')); await B.click('#downloadPack'); await B.waitForTimeout(800);
      const msgB = await B.textContent('#cacheMsg'), mid = await packNames(B);
      await A.evaluate(() => window.__release()); const msgA = await finish(A); const end = await packNames(B);
      await o.ctx.close();
      const ok = /Another Loreway tab or window is saving/.test(msgB) && mid.includes('loreway-pack-1') && /^Saved/.test(msgA) && end.length === 1 && !/unfinished|pack-1$/.test(end[0]) && !o.errors.length;
      return { ok, detail: `second tab: "${msgB.slice(0, 70)}"; packs meanwhile: ${mid.join(', ')}; first tab: "${msgA.slice(0, 20)}"; at the end: ${end.join(', ')}` };
    });
    await test('M01e · a newer build\'s pack finishing while an older save runs is kept, and the older save says so', async () => {
      const o = await withOldPack(packStubs({ noLocks: true })); if (o.broken) { await o.ctx.close(); return { ok: false, hardFail: true, detail: o.broken }; }
      const A = o.page; await startHeld(A);
      await A.evaluate(async () => { const a = await caches.open('loreway-pack-1'), b = await caches.open('loreway-pack-99-' + Date.now() + '-zz');
        for (const req of await a.keys()) await b.put(req, await a.match(req)); }); // a newer build's complete pack appears meanwhile
      await A.evaluate(() => window.__release()); const msg = await finish(A); const keys = await packNames(A);
      await o.ctx.setOffline(true); const off = await whichBuild(A, APP);
      await o.ctx.close();
      const ok = /newer version of Loreway is saved/.test(msg) && keys.some(n => /^loreway-pack-99-\d+-zz$/.test(n)) && !keys.some(n => /unfinished/.test(n)) && /475 places$/.test(off) && !o.errors.length;
      return { ok, detail: `older save: "${msg.slice(0, 80)}"; packs: ${keys.join(', ')}; offline: ${off}` };
    });
    await test('M01e · files that change during a save (newer build after field.js, or a damaged download) are rejected, the earlier pack stays, and a retry succeeds', async () => {
      const o = await withOldPack(packStubs()); if (o.broken) { await o.ctx.close(); return { ok: false, hardFail: true, detail: o.broken }; }
      const runs = [];
      for (const alter of [{ 'modes.js': '\n;window.__lwBuild="newer";' }, { 'audio/voice-sample.mp3': 'flip' }]) {
        await o.page.evaluate(a => { window.__alter = a; }, alter); const msg = await savePackNow(o.page);
        runs.push({ what: Object.keys(alter)[0], msg, keys: await packNames(o.page) });
        await o.page.evaluate(() => { window.__alter = null; });
      }
      await o.ctx.setOffline(true); const still = await whichBuild(o.page, APP); await o.ctx.setOffline(false); await o.page.goto(APP); await o.page.waitForTimeout(800);
      const retry = await savePackNow(o.page);
      await o.ctx.setOffline(true); const after = await whichBuild(o.page, APP), h = await fileHashes(o.page).catch(() => ({}));
      await o.ctx.close();
      const stale = PACK_KEYS.filter(k => h[k] !== o.server[k]);
      const rejected = runs.every(r => /^Pack not confirmed/.test(r.msg) && /didn’t match this version/.test(r.msg) && /earlier saved pack still works offline/.test(r.msg) && r.keys.join() === 'loreway-pack-1');
      const ok = rejected && still === 'old html · old app.js · 475 places' && /^Saved/.test(retry) && after === 'new html · new app.js · 475 places' && !stale.length && !o.errors.length;
      return { ok, detail: runs.map(r => `${r.what}: "${r.msg.slice(0, 70)}…", packs ${r.keys.join(', ')}`).join('; ') + `; offline meanwhile: ${still}; retry: "${retry.slice(0, 18)}" → offline ${after}; stale files ${stale.join(', ') || 'none'}` };
    });
    await test('M01e · a full device gets a plain "not enough storage" message, and Save can be tried again', async () => {
      const { ctx, page, errors } = await open(APP, { init: () => { Cache.prototype.put = () => Promise.reject(new DOMException('The quota has been exceeded.', 'QuotaExceededError')); } });
      await page.evaluate(() => go('trails')); await page.click('#downloadPack');
      await page.waitForFunction(() => /^(Saved|Pack not confirmed)/.test(document.getElementById('cacheMsg').textContent), null, { timeout: 60000 });
      const r = await page.evaluate(() => ({ msg: document.getElementById('cacheMsg').textContent, can: !document.getElementById('downloadPack').disabled }));
      await ctx.close();
      return { ok: /Not enough free storage/.test(r.msg) && r.can && !errors.length, detail: `message "${r.msg.slice(0, 90)}"; button enabled again ${r.can}` };
    });
  } else record('SKIP', 'offline pack test', 'run with --base http://localhost:PORT to include it');

  // ---- Known defects owned by later milestones (recorded, not fixed here) ----
  // ---- M01b: Online mode switch (required since M01b) ----
  const OFF = { lorewayV2Prefs: JSON.stringify({ role: 'Passenger', voice: 'auto', speed: '1', depth: 'full', online: false }) };
  const thirdParty = log => [...new Set(log.filter(u => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(x.hostname); } catch { return false; } }).map(u => new URL(u).hostname))];
  await test('M01b · Online mode switched off stays off after reload', async () => {
    const { ctx, page } = await open(APP, { storage: OFF });
    const r = await page.evaluate(() => ({ online: window.lwOnline(), toggle: document.getElementById('onlineToggle').checked, pill: document.getElementById('netPill').textContent }));
    await ctx.close();
    return { ok: r.online === false && r.toggle === false && r.pill === 'Offline', detail: `lwOnline() = ${r.online}, toggle checked = ${r.toggle}, badge "${r.pill}"` };
  });
  await test('M01b · Settings switch turns Online mode off, survives reload, and back on', async () => {
    const { ctx, page } = await open(APP);
    await page.click('header [data-view=settings]'); await page.waitForTimeout(300);
    await page.click('label.onlineRow'); await page.waitForTimeout(200);
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('lorewayV2Prefs') || '{}').online);
    await page.reload(); await page.waitForTimeout(1000);
    const after = await page.evaluate(() => ({ online: lwOnline(), toggle: document.getElementById('onlineToggle').checked }));
    await page.click('header [data-view=settings]'); await page.waitForTimeout(300);
    await page.click('label.onlineRow'); await page.waitForTimeout(200);
    const back = await page.evaluate(() => lwOnline());
    await ctx.close();
    return { ok: saved === false && after.online === false && after.toggle === false && back === true, detail: `saved ${saved}; after reload online ${after.online}, toggle ${after.toggle}; switched back on → ${back}` };
  });
  await test('M01b · with Online mode off, no third-party requests in any main flow', async () => {
    const log = [];
    const { ctx, page, errors } = await open(APP, { storage: OFF, log, geo: { latitude: 36.7123, longitude: -119.7456 } });
    const steps = []; let regMsg = '';
    const visit = async (suffix, then) => { await page.goto('about:blank'); await page.goto(APP + suffix); await page.waitForTimeout(900); if (then) await then(); steps.push(suffix || 'home'); };
    await visit('');
    let photo = { before: '', after: '' };
    await visit('?place=57', async () => {
      const cap = '#usList details[open] .usPic figcaption';
      photo.before = await page.textContent(cap);
      await page.click(cap); await page.waitForTimeout(200);
      photo.after = await page.textContent(cap);
    });
    await visit('?place=1', async () => { await page.click('#register > summary'); await page.fill('#nrCity', 'Juneau'); await page.selectOption('#usState', 'AK'); await page.click('#nrGo'); await page.waitForTimeout(500); regMsg = await page.textContent('#nrMsg'); });
    for (const m of ['drive', 'train', 'hike', 'bike']) await visit('#mode=' + m);
    await visit('#trip=hike-jmt', async () => { await page.click('[data-rtrole=Passenger]'); await page.click('#rtList li:first-child button'); await page.waitForTimeout(500); });
    await visit('#route=lax-nyc-50', async () => { await page.click('[data-rtrole=Passenger]'); await page.click('#rtList li:nth-child(3) button'); await page.waitForTimeout(500); });
    await page.goto(APP); await page.waitForTimeout(600); await page.click('#home .routeEntry'); await page.waitForTimeout(600);
    await page.click('#rtHere'); await page.waitForTimeout(800);
    await page.fill('#rtToQ', '1600 Pennsylvania Ave'); await page.waitForTimeout(1200);
    const note = await page.evaluate(() => (document.querySelector('#rtToList .rtSugNote') || {}).textContent || '');
    await page.fill('#rtToQ', 'grand canyon'); await page.waitForTimeout(300); await page.click('#rtToList li:first-child button'); await page.waitForTimeout(900);
    const tiles = await page.evaluate(() => !!document.querySelector('#rtMap.lwNoTiles'));
    steps.push('planner');
    const hosts = thirdParty(log); await ctx.close();
    const photoOk = /^1 of \d+ · Photo shows in Online mode/.test(photo.before) && /^2 of \d+ · Photo shows in Online mode/.test(photo.after);
    return { ok: !hosts.length && !errors.length && tiles && /Online mode/.test(note) && /Online mode/.test(regMsg) && photoOk, detail: `${steps.length} flows; photo caption "${photo.before.slice(0, 32)}" → "${photo.after.slice(0, 10)}"; third-party hosts: ${hosts.join(', ') || 'none'}; historic search says "${regMsg.slice(0, 50)}"; map shows no-background state: ${tiles}; address hint shown: ${/Online mode/.test(note)}${errors.length ? '; errors: ' + errors.join(' | ') : ''}` };
  });
  await test('M01b · switching Online mode back on restores map tiles without reload', async () => {
    const log = [];
    const { ctx, page } = await open(APP + '?place=57', { storage: OFF, log });
    const before = thirdParty(log).length;
    await page.evaluate(() => lwSetOnline(true)); await page.waitForTimeout(1200);
    const hosts = thirdParty(log), cls = await page.evaluate(() => document.getElementById('usMap').classList.contains('lwNoTiles'));
    await ctx.close();
    return { ok: before === 0 && hosts.includes('tile.openstreetmap.org') && !cls, detail: `requests before ${before}; after switching on: ${hosts.join(', ') || 'none'}; no-background state still shown: ${cls}` };
  });
  await test('M01b · browser offline/online events update Online mode', async () => {
    const { ctx, page } = await open(APP);
    await ctx.setOffline(true); await page.waitForTimeout(300);
    const off = await page.evaluate(() => ({ on: lwOnline(), pill: document.getElementById('netPill').textContent, reason: document.getElementById('netPill').dataset.reason }));
    await ctx.setOffline(false); await page.waitForTimeout(300);
    const on = await page.evaluate(() => lwOnline());
    await ctx.close();
    return { ok: off.on === false && off.pill === 'Offline' && off.reason === 'no-connection' && on === true, detail: `offline → ${off.on}, badge "${off.pill}" (${off.reason}); online → ${on}` };
  });
  // Deterministic delayed replies: each stub records that the request really began, then answers late.
  async function delayed(ctx, pattern, body, type = 'application/json') {
    const st = { began: 0, failed: 0 };
    await ctx.route(pattern, async r => { st.began++; await new Promise(t => setTimeout(t, 1500)); try { await r.fulfill({ contentType: type, body }); } catch { st.failed++; } });
    return st;
  }
  const PHOTON = JSON.stringify({ features: [{ properties: { name: 'Zqx Late Reply', city: 'Zqx Town', state: 'Nevada', countrycode: 'US' }, geometry: { coordinates: [-115, 36] } }] });
  await test('M01b · address search in flight is cancelled when Online mode is switched off', async () => {
    const { ctx, page } = await open(APP);
    const st = await delayed(ctx, 'https://photon.komoot.io/api/**', PHOTON);
    const aborted = []; page.on('requestfailed', r => { if (/photon\.komoot\.io/.test(r.url())) aborted.push(r.failure() && r.failure().errorText); });
    await page.click('#home .routeEntry'); await page.waitForTimeout(500);
    await page.fill('#rtToQ', 'zqx late');
    await page.waitForFunction(() => true, null, { timeout: 100 }); for (let t = 0; t < 30 && !st.began; t++) await page.waitForTimeout(100);
    await page.evaluate(() => lwSetOnline(false)); await page.waitForTimeout(2200);
    const late = await page.evaluate(() => /Zqx/.test(document.getElementById('rtToList').textContent));
    await ctx.close();
    return { ok: st.began === 1 && !late && aborted.length === 1, detail: `request began: ${st.began}; aborted in browser: ${aborted.join(', ') || 'no'}; late reply shown: ${late}` };
  });
  await test('M01b · switching off then on before the reply arrives still discards the old reply', async () => {
    const { ctx, page } = await open(APP);
    const st = await delayed(ctx, 'https://photon.komoot.io/api/**', PHOTON);
    await page.click('#home .routeEntry'); await page.waitForTimeout(500);
    await page.fill('#rtToQ', 'zqx late'); for (let t = 0; t < 30 && !st.began; t++) await page.waitForTimeout(100);
    await page.evaluate(() => { lwSetOnline(false); lwSetOnline(true); }); await page.waitForTimeout(2200);
    const late = await page.evaluate(() => /Zqx/.test(document.getElementById('rtToList').textContent));
    await ctx.close();
    return { ok: st.began >= 1 && !late, detail: `request began: ${st.began}; old reply shown after off→on: ${late}` };
  });
  await test('M01b · control: with Online mode on, the same late address reply is shown', async () => {
    const { ctx, page } = await open(APP);
    await delayed(ctx, 'https://photon.komoot.io/api/**', PHOTON);
    await page.click('#home .routeEntry'); await page.waitForTimeout(400);
    await page.fill('#rtToQ', 'zqx late'); await page.waitForTimeout(2600);
    const sug = await page.evaluate(() => document.getElementById('rtToList').textContent);
    await ctx.close();
    return { ok: /Zqx Late Reply/.test(sug), detail: `suggestions include late reply: ${/Zqx Late Reply/.test(sug)} (proves the cancel tests are not passing vacuously)` };
  });
  await test('M01b · voices that need the internet are skipped when Online mode is off', async () => {
    const fakeVoices = () => { const V = [{ name: 'Samantha (Enhanced)', lang: 'en-US', localService: true, voiceURI: 'local-v', default: false }, { name: 'Google US English', lang: 'en-US', localService: false, voiceURI: 'net-v', default: false }];
      if (window.speechSynthesis) speechSynthesis.getVoices = () => V; };
    const { ctx, page } = await open(APP, { init: fakeVoices });
    const r = await page.evaluate(() => { loadVoices(); prefs.voice = 'net-v'; const on = (selectVoice() || {}).voiceURI; lwSetOnline(false); const off = (selectVoice() || {}).voiceURI;
      const label = [...document.getElementById('voiceSettings').options].map(o => o.textContent).find(t => /Google US English/.test(t)) || ''; lwSetOnline(true); return { on, off, label }; });
    await ctx.close();
    return { ok: r.on === 'net-v' && r.off === 'local-v' && /needs internet/.test(r.label), detail: `chosen online voice: ${r.on} → with Online mode off: ${r.off}; list label "${r.label}"` };
  });
  // Speech stub (browser voices can't be faked, so the utterance class is replaced too): records utterances, simulates speaking (onstart, onend after 400 ms) and cancel. Installed before the app's own gate wraps speak().
  const speechStub = voices => `(() => { const V = ${JSON.stringify(voices)}; const S = window.speechSynthesis; if (!S) return;
    window.__spk = []; window.__cancel = 0; window.__cur = null; S.getVoices = () => V;
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; this.voice = null; this.lang = ''; this.rate = 1; this.pitch = 1; } }; // real class rejects plain voice objects
    Object.defineProperty(S, 'speaking', { get: () => !!window.__cur, configurable: true }); Object.defineProperty(S, 'pending', { get: () => false, configurable: true });
    S.speak = u => { window.__spk.push(u.voice ? u.voice.voiceURI : null); window.__cur = u; setTimeout(() => u.onstart && u.onstart(), 10); setTimeout(() => { if (window.__cur === u) { window.__cur = null; u.onend && u.onend(); } }, 400); };
    S.cancel = () => { window.__cancel++; window.__cur = null; }; })()`;
  const NET = [{ name: 'Google US English', lang: 'en-US', localService: false, voiceURI: 'net-v', default: true }];
  const LOCAL = [{ name: 'Samantha (Enhanced)', lang: 'en-US', localService: true, voiceURI: 'local-v', default: true }];
  const listenPlace = async page => { await page.click('#usList details[open] .usListen'); await page.waitForTimeout(150); };
  await test('M01b · only online voices on the device: nothing is spoken with Online mode off', async () => {
    const { ctx, page } = await open(APP + '?place=57', { init: speechStub(NET) });
    await page.evaluate(() => { loadVoices(); lwSetOnline(false); });
    await listenPlace(page);
    const place = await page.evaluate(() => ({ n: window.__spk.length, btn: document.querySelector('#usList details[open] .usListen').textContent, toast: document.getElementById('toast').textContent }));
    await page.evaluate(() => go('route')); await page.waitForTimeout(300); await page.evaluate(() => window.routePlan('lax', 'nyc', 50, '')); await page.waitForTimeout(300);
    await page.click('[data-rtrole=Passenger]'); await page.click('#rtList li:first-child button'); await page.click('#rtPlay'); await page.waitForTimeout(200);
    const trip = await page.evaluate(() => window.__spk.length);
    await page.evaluate(() => go('settings')); await page.waitForTimeout(200); await page.click('#sampleSettings'); await page.waitForTimeout(300);
    const sample = await page.evaluate(() => ({ n: window.__spk.length, toast: document.getElementById('toast').textContent }));
    const direct = await page.evaluate(() => new Promise(res => { const u = new SpeechSynthesisUtterance('test'); u.onerror = e => res(e.error); speechSynthesis.speak(u); setTimeout(() => res('no error'), 300); }));
    await ctx.close();
    return { ok: place.n === 0 && /Listen/.test(place.btn) && /offline voice/.test(place.toast) && trip === 0 && sample.n === 0 && /recorded sample/.test(sample.toast) && direct === 'lw-offline',
      detail: `place Listen spoke ${place.n} (button "${place.btn}", message "${place.toast.slice(0, 40)}"); trip player spoke ${trip - place.n}; voice sample spoke ${sample.n - trip} ("${sample.toast.slice(0, 36)}"); direct speak() with no voice → ${direct}` };
  });
  await test('M01b · online narration in progress stops when Online mode is switched off', async () => {
    const { ctx, page } = await open(APP + '?place=57', { init: speechStub(NET) });
    await page.evaluate(() => loadVoices());
    await listenPlace(page);
    const during = await page.evaluate(() => ({ n: window.__spk.length, btn: document.querySelector('#usList details[open] .usListen').textContent }));
    await page.evaluate(() => lwSetOnline(false)); await page.waitForTimeout(1200);
    const after = await page.evaluate(() => ({ n: window.__spk.length, cancel: window.__cancel, btn: document.querySelector('#usList details[open] .usListen').textContent, toast: document.getElementById('toast').textContent }));
    await ctx.close();
    return { ok: during.n >= 1 && /Stop/.test(during.btn) && after.n === during.n && after.cancel >= 1 && after.btn === '▶ Listen' && /Narration stopped/.test(after.toast),
      detail: `utterances before ${during.n} → after 1.2 s ${after.n} (no queued sentences); cancel() ${after.cancel}; button "${during.btn}" → "${after.btn}"; message "${after.toast.slice(0, 40)}"` };
  });
  await test('M01b · control: a downloaded (local) voice keeps narrating with Online mode off', async () => {
    const { ctx, page } = await open(APP + '?place=57', { init: speechStub(LOCAL) });
    await page.evaluate(() => { loadVoices(); lwSetOnline(false); });
    await listenPlace(page); await page.waitForTimeout(3000);
    const r = await page.evaluate(() => ({ n: window.__spk.length, cancel: window.__cancel }));
    await ctx.close();
    return { ok: r.n >= 2, detail: `local voice spoke ${r.n} sentence(s) offline; cancel() ${r.cancel}` };
  });
  await test('M01c · "Use my location" makes no place-name lookup (Online mode on)', async () => {
    const { ctx, page } = await open(APP, { geo: { latitude: 36.7123, longitude: -119.7456 } });
    const st = await delayed(ctx, 'https://photon.komoot.io/reverse**', '{"features":[]}');
    await page.click('#home .routeEntry'); await page.waitForTimeout(400);
    await page.click('#rtHere'); await page.waitForTimeout(1500);
    const from = await page.inputValue('#rtFromQ');
    await ctx.close();
    return { ok: st.began === 0 && /^📍 My location \(near Fresno, CA\)$/.test(from), detail: `reverse lookups ${st.began}; start box "${from}" (name from the built-in city list; replaces the M01b late-lookup test)` };
  });
  // The historic-places search runs inside a sandboxed srcdoc iframe; its requests are not visible to Playwright's
  // request logs or routing, so this test swaps the frame's content for a deterministic late reply (1.5 s).
  const fakeRegister = () => { window.__nr = 0; const orig = Element.prototype.append;
    Element.prototype.append = function (...nodes) { for (const n of nodes) if (n && n.tagName === 'IFRAME' && /mapservices\.nps\.gov/.test(n.srcdoc || '')) { window.__nr++;
      n.srcdoc = '<script>setTimeout(function(){parent.postMessage({features:[{attributes:{RESNAME:"Zqx Hall",NRIS_Refnum:"99000001",City:"Juneau",State:"Alaska"},geometry:{x:-134.41,y:58.3}}]},"*")},1500)<\/script>'; }
      return orig.apply(this, nodes); }; };
  await test('M01b · historic-places search in flight is cancelled and cleaned up when switched off', async () => {
    const { ctx, page } = await open(APP + '?place=1', { init: fakeRegister });
    await page.click('#register > summary'); await page.selectOption('#usState', 'AK'); await page.fill('#nrCity', 'Juneau'); await page.click('#nrGo');
    await page.waitForTimeout(300);
    const during = await page.evaluate(() => ({ began: window.__nr, frames: document.querySelectorAll('iframe[sandbox]').length, disabled: document.getElementById('nrGo').disabled }));
    await page.evaluate(() => lwSetOnline(false)); await page.waitForTimeout(200);
    const after = await page.evaluate(() => ({ frames: document.querySelectorAll('iframe[sandbox]').length, disabled: document.getElementById('nrGo').disabled, msg: document.getElementById('nrMsg').textContent }));
    await page.waitForTimeout(2000);
    const rows = await page.evaluate(() => document.getElementById('nrRows').textContent);
    await ctx.close();
    return { ok: during.began === 2 && during.frames === 2 && during.disabled && after.frames === 0 && !after.disabled && /Online mode/.test(after.msg) && !/Zqx/.test(rows),
      detail: `searches began ${during.began}; frames during ${during.frames} → after ${after.frames}; button disabled ${during.disabled} → ${after.disabled}; "${after.msg.slice(0, 45)}"; late rows shown: ${/Zqx/.test(rows)}` };
  });
  await test('M01b · historic-places search control: with Online mode on, the same late reply is shown', async () => {
    const { ctx, page } = await open(APP + '?place=1', { init: fakeRegister });
    await page.click('#register > summary'); await page.selectOption('#usState', 'AK'); await page.fill('#nrCity', 'Juneau'); await page.click('#nrGo');
    await page.waitForTimeout(2200);
    const rows = await page.evaluate(() => document.getElementById('nrRows').textContent);
    await ctx.close();
    return { ok: /Zqx Hall/.test(rows), detail: `late reply rendered while online: ${/Zqx Hall/.test(rows)} (proves the cancel test is not passing vacuously)` };
  });
  await test('M01b · maps opened earlier make no requests after switching off (revisit and pan)', async () => {
    const log = [];
    const { ctx, page } = await open(APP + '#mode=hike', { log });
    await page.evaluate(() => go('america')); await page.waitForTimeout(800);
    await page.evaluate(() => go('route')); await page.waitForTimeout(300);
    await page.evaluate(() => window.routePlan('lax', 'nyc', 50, '')); await page.waitForTimeout(800);
    await page.evaluate(() => go('home')); await page.waitForTimeout(200);
    const before = thirdParty(log);
    await page.evaluate(() => lwSetOnline(false)); await page.waitForTimeout(300);
    log.length = 0;
    const drag = async sel => { const b = await page.locator(sel).boundingBox(); if (!b) return; await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await page.mouse.move(b.x + b.width / 2 - 120, b.y + b.height / 2 + 60, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(400); };
    await page.evaluate(() => go('modes')); await page.waitForTimeout(600); await page.click('.modeTab:nth-child(3)'); await page.waitForTimeout(400); await drag('#modeMap');
    await page.click('.modeTab:nth-child(2)'); await page.waitForTimeout(400); await drag('#modeMap');
    await page.evaluate(() => go('america')); await page.waitForTimeout(500); await drag('#usMap');
    await page.evaluate(() => go('route')); await page.waitForTimeout(800); await drag('#rtMap');
    const after = thirdParty(log);
    await ctx.close();
    return { ok: before.length > 0 && !after.length, detail: `while on: ${before.length} hosts; after switching off and revisiting/panning 3 maps: ${after.join(', ') || 'none'}` };
  });
  // ---- M01c: trip links and location privacy (required since M01c) ----
  // Location privacy. A distinctive test position makes leaks easy to spot.
  const GEO = { latitude: 36.7123, longitude: -119.7456 };
  const LEAK = /36\.712|-119\.745|-119%2C|36\.71%2C/;
  const countGeo = () => { window.__geoCalls = 0; const g = navigator.geolocation; if (!g) return;
    for (const f of ['getCurrentPosition', 'watchPosition']) { const orig = g[f].bind(g); g[f] = (...a) => { window.__geoCalls++; return orig(...a); }; } };
  const BAD_LINKS = ['%E0%A4%A~nyc~50', '@999,0,x~nyc~50', '@NaN,1,x~nyc~50', '@36.1,-115.1,ok~nyc~13', 'lax~zzz~50', 'lax-nyc-50-zzz', 'lax-nyc-7', 'nyc~here~50',
    '@36.1,-115.1,' + 'A'.repeat(700) + '~nyc~50', 'lax~nyc~50~abq~extra', '~~', '',
    'constructor~nyc~50', 'nyc~toString~50', 'lax~nyc~50~__proto__', 'lax~nyc~50~constructor', 'hasOwnProperty~nyc~50', '__proto__~nyc~50', 'lax~valueOf~50'];
  await test('M01c · malformed trip links are rejected cleanly (' + BAD_LINKS.length + ' cases)', async () => {
    const bad = [];
    for (const h of BAD_LINKS) {
      const { ctx, page, errors } = await open(APP + '#route=' + h);
      const r = await page.evaluate(() => ({ route: !document.getElementById('route').hidden, msg: document.getElementById('rtLinkMsg').hidden ? '' : document.getElementById('rtLinkMsg').textContent, result: !document.getElementById('rtResult').hidden, hash: location.hash }));
      if (errors.length || !r.route || !/isn’t valid/.test(r.msg) || r.result || r.hash) bad.push(`${h.slice(0, 24)}: ${errors[0] || (r.route ? '' : 'planner not shown; ') + (r.msg ? '' : 'no message; ') + (r.result ? 'route shown; ' : '') + (r.hash ? 'hash kept' : '')}`);
      await ctx.close();
    }
    return { ok: !bad.length, detail: bad.length ? bad.join(' | ') : 'all rejected with a message, no script errors, link cleared, no route shown' };
  });
  await test('M01c · place names in links are shown as plain text', async () => {
    const { ctx, page, errors } = await open(APP + '#route=@36.1,-115.1,' + encodeURIComponent('<img src=x onerror="window.__x=1">Zqx') + '~nyc~50');
    const r = await page.evaluate(() => ({ x: window.__x, imgs: document.querySelectorAll('#rtSummary img, #rtFromQ img').length, sum: document.getElementById('rtSummary').textContent }));
    await ctx.close();
    return { ok: !errors.length && r.x === undefined && !r.imgs && /Zqx to New York/.test(r.sum) && !/[<>]/.test(r.sum), detail: `summary "${r.sum.slice(0, 50)}"; injected code ran: ${r.x !== undefined}` };
  });
  await test('M01c · a link that starts from "here" asks the viewer to tap Use my location (no automatic request)', async () => {
    const { ctx, page, errors } = await open(APP + '#route=here~nyc~50', { geo: { latitude: 36.7123, longitude: -119.7456 }, init: countGeo });
    const r = await page.evaluate(() => ({ calls: window.__geoCalls, to: document.getElementById('rtToQ').value, from: document.getElementById('rtFromQ').value, msg: document.getElementById('rtLinkMsg').textContent }));
    await page.click('#rtHere'); await page.waitForTimeout(800);
    const after = await page.evaluate(() => ({ calls: window.__geoCalls, sum: document.getElementById('rtSummary').textContent }));
    await ctx.close();
    return { ok: !errors.length && r.calls === 0 && r.to === 'New York, NY' && !r.from && /Use my location/.test(r.msg) && after.calls === 1 && /^My location.* to New York, NY/.test(after.sum),
      detail: `location requests on open ${r.calls}; destination "${r.to}"; after tapping: ${after.calls} request, "${after.sum.slice(0, 40)}"` };
  });
  await test('M01c · opening the planner does not ask for location by itself', async () => {
    const { ctx, page } = await open(APP, { geo: GEO, init: countGeo });
    await page.click('#home .routeEntry'); await page.waitForTimeout(1500);
    const calls = await page.evaluate(() => window.__geoCalls);
    await ctx.close();
    return { ok: calls === 0, detail: `location requested ${calls} time(s) with no tap on "Use my location"` };
  });
  await test('M01c · "Use my location" route keeps precise coordinates out of links, storage and third parties', async () => {
    const log = [];
    const { ctx, page, errors } = await open(APP, { geo: GEO, log });
    await page.click('#home .routeEntry'); await page.waitForTimeout(800);
    await page.click('#rtHere'); await page.waitForTimeout(1200);
    await page.fill('#rtToQ', 'grand canyon'); await page.waitForTimeout(300);
    const pick = await page.$('#rtToList li:first-child button');
    if (pick) { await page.click('#rtToList li:first-child button'); await page.waitForTimeout(1000); }
    const page2 = { all: '' };
    if (pick) { // every link and source the page now holds, plus all saved data, after also opening a stop in the player
      await page.click('[data-rtrole=Passenger]').catch(() => {}); await page.click('#rtList li:first-child button').catch(() => {}); await page.waitForTimeout(300);
      page2.all = await page.evaluate(() => [...document.querySelectorAll('[href],[src]')].map(e => e.getAttribute('href') || e.getAttribute('src')).join(' ') + ' ' + Object.keys(localStorage).map(k => localStorage.getItem(k)).join(' '));
      await page.evaluate(() => { document.getElementById('rtEnd').click(); });
    }
    const r = await page.evaluate(() => ({
      from: document.getElementById('rtFromQ').value,
      shown: !document.getElementById('rtResult').hidden,
      summary: document.getElementById('rtSummary').textContent,
      stops: document.querySelectorAll('#rtList li').length,
      hash: location.hash, saved: localStorage.getItem('lorewayRoute') || '' }));
    await ctx.close();
    // Precondition: a real route from the device location must exist, or the privacy check proves nothing.
    const made = /^📍 My location/.test(r.from) && r.shown && /^My location.* to Grand Canyon National Park, AZ · about [\d,]+ miles · \d+ stor/.test(r.summary) && r.stops > 0 && /^#route=/.test(r.hash);
    if (!made || errors.length) return { ok: false, hardFail: true, detail: `route not created, so privacy was not tested (start "${r.from}", result shown ${r.shown}, summary "${r.summary.slice(0, 70)}", ${r.stops} stops, hash "${r.hash.slice(0, 30)}")${errors.length ? ' · errors: ' + errors.join(' | ') : ''}` };
    const third = [...new Set(log.filter(u => { try { const h = new URL(u).hostname; return /^https?:/.test(u) && !/^(localhost|127\.0\.0\.1)$/.test(h) && LEAK.test(u); } catch { return false; } }).map(u => new URL(u).hostname))];
    const inHash = LEAK.test(r.hash), inStore = LEAK.test(r.saved), inPage = LEAK.test(page2.all);
    return { ok: !inHash && !inStore && !third.length && !inPage,
      detail: `route made (${r.stops} stops); coordinates in link: ${inHash}, in localStorage: ${inStore}, in any page link/source or saved data: ${inPage}, sent to: ${third.join(', ') || 'none'}` };
  });

  await test('M01c · sharing an approximate start is opt-in, and storage never keeps it', async () => {
    const { ctx, page } = await open(APP, { geo: GEO });
    await page.click('#home .routeEntry'); await page.waitForTimeout(400); await page.click('#rtHere'); await page.waitForTimeout(800);
    await page.fill('#rtToQ', 'new york'); await page.waitForTimeout(300); await page.click('#rtToList li:first-child button'); await page.waitForTimeout(800);
    const off = await page.evaluate(() => ({ hash: location.hash, box: !document.getElementById('rtShareWrap').hidden, checked: document.getElementById('rtShare').checked }));
    await page.check('#rtShare'); await page.waitForTimeout(200);
    const on = await page.evaluate(() => ({ hash: decodeURIComponent(location.hash), saved: localStorage.getItem('lorewayRoute') }));
    await ctx.close();
    return { ok: off.box && !off.checked && /^#route=here~/.test(off.hash) && /^#route=@36\.71,-119\.75,Shared start point~/.test(on.hash) && !LEAK.test(on.hash) && !/36\.7/.test(on.saved) && /"a":"here"/.test(on.saved),
      detail: `default link "${off.hash.slice(0, 20)}"; with consent "${on.hash.slice(0, 44)}"; saved ${on.saved}` };
  });
  await test('M01c · older saved trips with a device location are cleaned up on open', async () => {
    const old = JSON.stringify({ A: { name: 'My location (near Fresno, CA)', lat: 36.7123, lon: -119.7456, here: true }, B: { key: 'nyc', name: 'New York, NY', lat: 40.71, lon: -74.01 }, w: 50, v: '' });
    const { ctx, page } = await open(APP, { storage: { lorewayRoute: old }, init: countGeo, geo: GEO });
    await page.click('#home .routeEntry'); await page.waitForTimeout(800);
    const r = await page.evaluate(() => ({ saved: localStorage.getItem('lorewayRoute'), calls: window.__geoCalls, to: document.getElementById('rtToQ').value, msg: document.getElementById('rtLinkMsg').textContent }));
    await ctx.close();
    return { ok: !/36\.7|119\.7/.test(r.saved) && r.calls === 0 && r.to === 'New York, NY' && /current location/.test(r.msg), detail: `saved now ${r.saved}; location requests ${r.calls}` };
  });
  await test('M01c · links from older versions that carry "My location" open as a "Shared start point"', async () => {
    const { ctx, page, errors } = await open(APP + '#route=@36.7500,-119.7700,My%20location%20(near%20Fresno%2C%20CA)~@36.0001,-112.1215,Grand%20Canyon~50~');
    const sum = await page.textContent('#rtSummary'); await ctx.close();
    return { ok: !errors.length && /^Shared start point to Grand Canyon/.test(sum), detail: `"${sum.slice(0, 48)}"` };
  });

  // Review of 34ae22f: swap, prototype keys, legacy exact positions, stale results.
  const DEVICE = /36\.712|-119\.745|36\.7123|119\.7456/;
  const hrefs = page => page.evaluate(() => [document.getElementById('rtGoogle').getAttribute('href') || '', document.getElementById('rtApple').getAttribute('href') || '']);
  await test('M01c · swapping after a "Use my location" route never puts the device position in the destination or map links', async () => {
    const { ctx, page, errors } = await open(APP, { geo: GEO });
    await page.click('#home .routeEntry'); await page.waitForTimeout(400); await page.click('#rtHere'); await page.waitForTimeout(800);
    await page.fill('#rtToQ', 'new york'); await page.waitForTimeout(300); await page.click('#rtToList li:first-child button'); await page.waitForTimeout(800);
    const before = await page.evaluate(() => !document.getElementById('rtResult').hidden);
    await page.click('#rtSwap'); await page.waitForTimeout(500);
    const sw = await page.evaluate(() => ({ from: document.getElementById('rtFromQ').value, to: document.getElementById('rtToQ').value, result: !document.getElementById('rtResult').hidden, msg: document.getElementById('rtLinkMsg').textContent, hash: location.hash, saved: localStorage.getItem('lorewayRoute') || '' }));
    const h1 = await hrefs(page);
    await page.fill('#rtToQ', 'grand canyon'); await page.waitForTimeout(300); await page.click('#rtToList li:first-child button'); await page.waitForTimeout(900);
    const after = await page.evaluate(() => ({ sum: document.getElementById('rtSummary').textContent, hash: location.hash, saved: localStorage.getItem('lorewayRoute') || '' }));
    const h2 = await hrefs(page);
    await page.reload(); await page.waitForTimeout(1200);
    const reopened = await page.evaluate(() => document.getElementById('rtSummary').textContent);
    await ctx.close();
    const leak = [sw.hash, sw.saved, ...h1, after.hash, after.saved, ...h2].some(x => DEVICE.test(x));
    return { ok: before && sw.from === 'New York, NY' && !sw.to && !sw.result && /only be the starting point/.test(sw.msg) && !leak && /^New York, NY to Grand Canyon/.test(after.sum) && reopened === after.sum && !errors.length,
      detail: `after swap: start "${sw.from}", destination "${sw.to}", old result shown ${sw.result}; device position anywhere (link, storage, 4 map hrefs): ${leak}; new trip "${after.sum.slice(0, 40)}"; reload round-trips: ${reopened === after.sum}` };
  });
  await test('M01c · saved trips with prototype-name cities are ignored safely', async () => {
    const bad = [JSON.stringify({ a: 'constructor', b: 'nyc', w: '50', v: '' }), JSON.stringify({ f: '__proto__', t: 'toString', w: 50 }), JSON.stringify({ a: 'lax', b: 'nyc', w: '50', v: 'hasOwnProperty' })];
    const out = [];
    for (const v of bad) { const { ctx, page, errors } = await open(APP, { storage: { lorewayRoute: v } }); await page.click('#home .routeEntry'); await page.waitForTimeout(600);
      const r = await page.evaluate(() => ({ result: !document.getElementById('rtResult').hidden, via: document.getElementById('rtVia').value })); if (errors.length || r.result) out.push(v + ': ' + (errors[0] || 'route shown')); await ctx.close(); }
    return { ok: !out.length, detail: out.join(' | ') || '3 tampered saved trips: no errors, nothing planned' };
  });
  await test('M01c · old links with an exact "My location" are coarsened to about 1 km everywhere', async () => {
    const { ctx, page, errors } = await open(APP + '#route=@36.7523,-119.7734,My%20location%20(near%20Fresno%2C%20CA)~nyc~50~');
    const r = await page.evaluate(() => ({ sum: document.getElementById('rtSummary').textContent, hash: decodeURIComponent(location.hash), saved: localStorage.getItem('lorewayRoute') || '' }));
    const h = await hrefs(page); await ctx.close();
    const exact = [r.hash, r.saved, ...h].some(x => /36\.752|119\.773/.test(x));
    return { ok: !errors.length && /^Shared start point to New York/.test(r.sum) && /@36\.75,-119\.77,Shared start point~nyc/.test(r.hash) && !exact,
      detail: `link now "${r.hash.slice(0, 50)}"; exact position left in link, storage or map hrefs: ${exact}` };
  });
  await test('M01c · approximate sharing can be switched off again', async () => {
    const { ctx, page } = await open(APP, { geo: GEO });
    await page.click('#home .routeEntry'); await page.waitForTimeout(400); await page.click('#rtHere'); await page.waitForTimeout(800);
    await page.fill('#rtToQ', 'new york'); await page.waitForTimeout(300); await page.click('#rtToList li:first-child button'); await page.waitForTimeout(800);
    await page.check('#rtShare'); await page.waitForTimeout(150); const on = await page.evaluate(() => location.hash);
    await page.uncheck('#rtShare'); await page.waitForTimeout(150); const off = await page.evaluate(() => location.hash);
    await ctx.close();
    return { ok: /^#route=@36\.71/.test(on) && /^#route=here~/.test(off), detail: `ticked "${on.slice(0, 22)}" → unticked "${off.slice(0, 22)}"` };
  });
  await test('M01c · opening an invalid or "here" link clears the previous trip', async () => {
    const { ctx, page, errors } = await open(APP + '#route=lax-nyc-50');
    const first = await page.evaluate(() => !document.getElementById('rtResult').hidden);
    await page.evaluate(() => { location.hash = '#route=constructor~nyc~50'; }); await page.waitForTimeout(600);
    const bad = await page.evaluate(() => ({ result: !document.getElementById('rtResult').hidden, from: document.getElementById('rtFromQ').value, to: document.getElementById('rtToQ').value, msg: document.getElementById('rtLinkMsg').textContent }));
    await page.evaluate(() => window.routePlan('lax', 'nyc', 50, '')); await page.waitForTimeout(500);
    await page.evaluate(() => { location.hash = '#route=here~sea~50'; }); await page.waitForTimeout(600);
    const here = await page.evaluate(() => ({ result: !document.getElementById('rtResult').hidden, from: document.getElementById('rtFromQ').value, to: document.getElementById('rtToQ').value }));
    await ctx.close();
    return { ok: first && !bad.result && !bad.from && !bad.to && /isn’t valid/.test(bad.msg) && !here.result && !here.from && here.to === 'Seattle, WA' && !errors.length,
      detail: `invalid link: old result shown ${bad.result}, boxes "${bad.from}"/"${bad.to}"; here link: old result shown ${here.result}, destination "${here.to}"` };
  });

  // Review of 13e5ff2: shared start is link-only, dead player, Unicode names, corrupted saved trips.
  const gpsRouteToNY = async page => { await page.click('#home .routeEntry'); await page.waitForTimeout(400); await page.click('#rtHere'); await page.waitForTimeout(800);
    await page.fill('#rtToQ', 'new york'); await page.waitForTimeout(300); await page.click('#rtToList li:first-child button'); await page.waitForTimeout(800); };
  await test('M01c · an opted-in shared start stays link-only after reload, and can be removed without GPS', async () => {
    const { ctx, page, errors } = await open(APP, { geo: GEO, init: countGeo });
    await gpsRouteToNY(page); await page.check('#rtShare'); await page.waitForTimeout(150);
    await page.reload(); await page.waitForTimeout(1200);
    const r1 = await page.evaluate(() => ({ saved: localStorage.getItem('lorewayRoute'), box: !document.getElementById('rtShareWrap').hidden, checked: document.getElementById('rtShare').checked, hash: decodeURIComponent(location.hash), sum: document.getElementById('rtSummary').textContent, calls: window.__geoCalls }));
    await page.uncheck('#rtShare'); await page.waitForTimeout(300);
    const r2 = await page.evaluate(() => ({ saved: localStorage.getItem('lorewayRoute') || '', hash: location.hash, from: document.getElementById('rtFromQ').value, result: !document.getElementById('rtResult').hidden, msg: document.getElementById('rtLinkMsg').textContent }));
    await page.reload(); await page.waitForTimeout(1200);
    const r3 = await page.evaluate(() => ({ saved: localStorage.getItem('lorewayRoute') || '', hash: location.hash, from: document.getElementById('rtFromQ').value, to: document.getElementById('rtToQ').value, calls: window.__geoCalls }));
    await ctx.close();
    const ok = !errors.length && !/36\.7|119\.7/.test(r1.saved || '') && r1.box && r1.checked && /^#route=@36\.71,-119\.75,Shared start point~nyc/.test(r1.hash) && /^Shared start point to New York/.test(r1.sum) && r1.calls === 0
      && /^#route=here~nyc~/.test(r2.hash) && !/36\.7/.test(r2.saved) && !r2.from && !r2.result && /removed/.test(r2.msg)
      && /^#route=here~nyc~/.test(r3.hash) && !r3.from && r3.to === 'New York, NY' && r3.calls === 0;
    return { ok, detail: `after reload: saved ${r1.saved}, share box ${r1.box ? 'shown' : 'hidden'}/${r1.checked ? 'ticked' : 'unticked'}; after untick: link "${r2.hash.slice(0, 22)}", saved ${r2.saved}; after 2nd reload: start "${r3.from}", destination "${r3.to}", location requests ${r3.calls}` };
  });
  const brokenDuringPlayback = async (page) => {
    await page.evaluate(() => { location.hash = '#route=constructor~nyc~50'; }); await page.waitForTimeout(700);
    return page.evaluate(() => ({ player: !document.getElementById('rtPlayer').hidden, result: !document.getElementById('rtResult').hidden, form: !document.getElementById('rtResultWrap').hidden, head: !document.getElementById('rtCustomHead').hidden,
      share: !document.getElementById('rtShareWrap').hidden, driver: document.body.classList.contains('rtDriver'), watches: window.__watches ? window.__watches.size : 0, speaking: !!window.__cur }));
  };
  const watchTracker = () => { window.__watches = new Set(); const g = navigator.geolocation; if (!g) return; const w = g.watchPosition.bind(g), c = g.clearWatch.bind(g);
    g.watchPosition = (...a) => { const id = w(...a); window.__watches.add(id); return id; }; g.clearWatch = id => { window.__watches.delete(id); return c(id); }; };
  await test('M01c · a broken link pasted during playback leaves only the planner (passenger, GPS driver, train tour)', async () => {
    const out = [];
    for (const [label, setup] of [
      ['passenger', async p => { await p.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); }); await p.waitForTimeout(400); await p.click('[data-rtrole=Passenger]'); await p.click('#rtList li:nth-child(2) button'); await p.click('#rtPlay'); await p.waitForTimeout(300); }],
      ['GPS driver', async p => { await p.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); }); await p.waitForTimeout(400); await p.click('[data-rtrole=Driver]'); await p.selectOption('#rtRun', 'gps'); await p.click('#rtStart'); await p.waitForTimeout(800); }],
      ['train tour', async p => { await p.evaluate(() => window.lwTrip('train', 'zephyr')); await p.waitForTimeout(500); await p.click('[data-rtrole=Passenger]'); await p.click('#rtList li:first-child button'); await p.waitForTimeout(300); }]]) {
      const { ctx, page, errors } = await open(APP, { geo: { latitude: 34.05, longitude: -118.24 }, init: [watchTracker, speechStub(LOCAL)].map(f => typeof f === 'function' ? `(${f})()` : f).join(';') });
      await page.evaluate(() => loadVoices && loadVoices());
      await setup(page);
      const before = await page.evaluate(() => ({ player: !document.getElementById('rtPlayer').hidden, watches: window.__watches.size }));
      const r = await brokenDuringPlayback(page);
      await page.click('#rtPrev').catch(() => {}); await page.click('#rtEnd').catch(() => {}); await page.waitForTimeout(200);
      const bad = r.player || r.result || !r.form || r.head || r.share || r.driver || r.watches || r.speaking || errors.length || !before.player;
      if (bad) out.push(`${label}: ${JSON.stringify({ ...r, before, errors: errors.slice(0, 1) })}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || 'passenger, GPS driver (1 watch → 0) and train tour: player, result, tour header and share box hidden, planner shown, no speech, no errors' };
  });
  await test('M01c · long, emoji and accented names round-trip through trip links', async () => {
    const out = [];
    for (const name of ['A'.repeat(79) + '😀', 'é'.repeat(40), '🏞️'.repeat(30), 'Café ~ <b>Zqx</b> \u0007 test']) {
      const { ctx, page, errors } = await open(APP);
      await page.evaluate(n => { go('route'); window.routePlan({ name: n, lat: 36.1, lon: -115.1 }, 'nyc', 50, ''); }, name); await page.waitForTimeout(500);
      const a = await page.evaluate(() => ({ sum: document.getElementById('rtSummary').textContent, hash: location.hash }));
      await page.reload(); await page.waitForTimeout(1000);
      const b = await page.evaluate(() => ({ sum: document.getElementById('rtSummary').textContent, msg: document.getElementById('rtLinkMsg').textContent }));
      if (errors.length || !a.sum || a.sum !== b.sum || /isn’t valid/.test(b.msg) || a.hash.length > 600) out.push(`${JSON.stringify(name).slice(0, 14)}: ${errors[0] || 'summary ' + JSON.stringify(a.sum.slice(0, 24)) + ' → ' + JSON.stringify(b.sum.slice(0, 24))}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || '4 names: no errors, link reopens with the same trip' };
  });
  await test('M01c · damaged saved trips are removed, not kept', async () => {
    const out = [];
    for (const v of [JSON.stringify({ a: '@36.7523,-119.7734,My%20location', b: 'nyc', w: '50', v: 'zzz' }), JSON.stringify({ a: 'lax', b: 'nyc', w: '13', v: '' }), '{not json', JSON.stringify({ a: '@36.71,-119.75,Shared%20start%20point', b: 'nyc', w: '50', v: '' })]) {
      const { ctx, page, errors } = await open(APP, { storage: { lorewayRoute: v } }); await page.click('#home .routeEntry'); await page.waitForTimeout(600);
      const r = await page.evaluate(() => ({ saved: localStorage.getItem('lorewayRoute'), result: !document.getElementById('rtResult').hidden }));
      if (errors.length || r.saved !== null || r.result) out.push(`${v.slice(0, 30)}: ${errors[0] || 'saved now ' + r.saved}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || '4 damaged or shared snapshots: removed, nothing planned, no errors' };
  });
  await test('M01c · an old exact-position link that cannot make a route still has its position cleaned from the address bar', async () => {
    const { ctx, page, errors } = await open(APP + '#route=@36.7523,-119.7734,My%20location~@64.84,-147.72,Fairbanks~50~');
    const r = await page.evaluate(() => ({ hash: decodeURIComponent(location.hash), saved: localStorage.getItem('lorewayRoute') || '' }));
    await ctx.close();
    return { ok: !errors.length && !/36\.752|119\.773/.test(r.hash + r.saved), detail: `address bar now "${r.hash.slice(0, 48)}"; saved "${r.saved}"` };
  });

  // ---- M01d · GPS and playback session reliability (issue #4) ----
  // fakeGeo replaces navigator.geolocation: tests send fixes and errors by hand. late() replays every callback the page ever
  // registered, including watches it already cleared, the way a fix that was already queued can still arrive after Stop.
  const fakeGeo = () => { const live = new Map(), ever = []; let n = 0;
    const pending = [];
    const g = { watchPosition(ok, err, o) { const id = ++n; live.set(id, { ok, err, o }); ever.push({ ok, err }); return id; }, clearWatch(id) { live.delete(id); }, getCurrentPosition(ok, err) { pending.push({ ok, err }); } };
    try { Object.defineProperty(navigator, 'geolocation', { value: g, configurable: true }); } catch (e) {}
    const pos = (lat, lon, acc, age) => ({ coords: { latitude: lat, longitude: lon, accuracy: acc, altitude: null, heading: null, speed: null }, timestamp: Date.now() - age });
    window.__geo = { live, ever,
      fix(lat, lon, acc = 15, age = 0) { for (const w of [...live.values()]) w.ok(pos(lat, lon, acc, age)); },
      fail(code) { for (const w of [...live.values()]) w.err && w.err({ code, message: 'test', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 }); },
      late(lat, lon) { for (const w of ever) w.ok(pos(lat, lon, 15, 0)); for (const w of ever) w.err && w.err({ code: 3, message: 'late' }); },
      pending, answer(lat, lon) { for (const r of pending.splice(0)) r.ok(pos(lat, lon, 20, 0)); }, refuse(code) { for (const r of pending.splice(0)) r.err && r.err({ code, message: 'test' }); } }; };
  // playStub: speech and recorded audio both simulated. Records each spoken text, counts overlaps (anything starting while
  // something else is audible), and can make every utterance fail. dur = how long one sentence "speaks", in ms.
  const playStub = (voices, { fail = false, dur = 300 } = {}) => `(() => { const V = ${JSON.stringify(voices)}; const S = window.speechSynthesis; if (!S) return;
    window.__spk = []; window.__spkV = []; window.__cancel = 0; window.__cur = null; window.__overlap = 0; window.__aud = new Set(); window.__plays = 0; S.getVoices = () => V;
    const busy = me => !!window.__cur || [...window.__aud].some(a => a !== me);
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; this.voice = null; this.lang = ''; this.rate = 1; this.pitch = 1; } };
    Object.defineProperty(S, 'speaking', { get: () => !!window.__cur, configurable: true }); Object.defineProperty(S, 'pending', { get: () => false, configurable: true }); Object.defineProperty(S, 'paused', { get: () => false, configurable: true });
    S.speak = u => { window.__spk.push(u.text); window.__spkV.push(u.voice ? u.voice.voiceURI : null); if (busy(null)) window.__overlap++;
      if (${fail}) { setTimeout(() => u.onerror && u.onerror({ error: 'synthesis-failed', utterance: u }), 10); return; }
      window.__cur = u; setTimeout(() => u.onstart && u.onstart(), 10); setTimeout(() => { if (window.__cur === u) { window.__cur = null; u.onend && u.onend(); } }, ${dur}); };
    S.cancel = () => { window.__cancel++; window.__cur = null; }; S.pause = () => {}; S.resume = () => {};
    const P = HTMLMediaElement.prototype;
    P.play = function () { window.__plays++; if (busy(this)) window.__overlap++; window.__aud.add(this); const a = this; clearTimeout(a.__t);
      a.__t = setTimeout(() => { if (window.__aud.delete(a)) { Object.defineProperty(a, 'ended', { value: true, configurable: true }); a.onended && a.onended(); } }, 600); return Promise.resolve(); };
    P.pause = function () { window.__aud.delete(this); clearTimeout(this.__t); };
    Object.defineProperty(P, 'paused', { get() { return !window.__aud.has(this); }, configurable: true }); })()`;
  const inits = (...fs) => fs.map(f => typeof f === 'function' ? `(${f})()` : f).join(';');
  const noGeo = () => { try { Object.defineProperty(navigator, 'geolocation', { value: undefined, configurable: true }); } catch (e) {} };
  const openPlay = (opts = {}, url = APP) => open(url, { init: inits(opts.geo === false ? noGeo : fakeGeo, playStub(opts.voices || LOCAL, opts)) }).then(async o => { await o.page.evaluate(() => loadVoices()); return o; });
  const txt = (page, id) => page.evaluate(i => (document.getElementById(i) || {}).textContent || '', id);
  const audible = page => page.evaluate(() => !!window.__cur || window.__aud.size > 0);
  // Road trip LA → New York. run: 'gps' | 'sim'. Returns the first stops' positions.
  async function routeTrip(page, { role = 'Passenger', run = 'gps' } = {}) {
    const stops = await page.evaluate(() => { go('route'); const t = window.routePlan('lax', 'nyc', 50, ''); return t.list.slice(0, 4).map(s => ({ lat: s.row[3], lon: s.row[4], name: s.row[1] })); });
    await page.waitForTimeout(300); await page.click(`[data-rtrole=${role}]`); await page.selectOption('#rtRun', run); await page.click('#rtStart'); await page.waitForTimeout(200);
    return stops;
  }
  async function followDrive(page) { await page.evaluate(() => go('route')); await page.waitForTimeout(300); await page.click('#rtFollow'); await page.waitForTimeout(150); } // starts in Driver mode
  async function tourStart(page, { role = 'Passenger', run = 'gps' } = {}) {
    await page.evaluate(() => setupTour()); await page.waitForTimeout(200); await page.click(`[data-role=${role}]`); await page.selectOption('#runMode', run); await page.click('#begin'); await page.waitForTimeout(200);
    return page.evaluate(() => stories.slice(0, 3).map(s => ({ lat: s.lat, lon: s.lon })));
  }
  async function trailStart(page) {
    await page.evaluate(() => { go('trails'); trailRender(); }); await page.waitForTimeout(200);
    const ids = await page.evaluate(() => [...document.querySelectorAll('#walkList [data-hear]')].map(b => +b.dataset.hear));
    await page.click('#hikeGPS'); await page.waitForTimeout(100);
    return page.evaluate(ids => ids.map(i => ({ lat: paths[i][1], lon: paths[i][2], name: paths[i][0] })), ids);
  }
  const live = page => page.evaluate(() => window.__geo.live.size);

  await test('M01d · road trip GPS ignores inaccurate and out-of-date location fixes', async () => {
    const { ctx, page, errors } = await openPlay();
    const s = await routeTrip(page);
    await page.evaluate(p => window.__geo.fix(p.lat, p.lon, 5000), s[0]); await page.waitForTimeout(150);
    const coarse = { spk: await page.evaluate(() => window.__spk.length), status: await txt(page, 'rtStatus') };
    await page.evaluate(p => window.__geo.fix(p.lat, p.lon, 15, 10 * 60 * 1000), s[0]); await page.waitForTimeout(150);
    const old = { spk: await page.evaluate(() => window.__spk.length), status: await txt(page, 'rtStatus') };
    await page.evaluate(p => window.__geo.fix(p.lat, p.lon, 15), s[0]); await page.waitForTimeout(150);
    const good = await page.evaluate(() => window.__spk.length);
    await ctx.close();
    return { ok: !errors.length && coarse.spk === 0 && /accurate/i.test(coarse.status) && old.spk === 0 && /accurate|fresh/i.test(old.status) && good > 0,
      detail: `5 km-accuracy fix → ${coarse.spk} spoken ("${coarse.status.slice(0, 50)}"); 10-minute-old fix → ${old.spk} ("${old.status.slice(0, 50)}"); good fix → ${good} spoken${errors.length ? '; errors: ' + errors[0] : ''}` };
  });
  await test('M01d · road trip GPS: pause is respected (new fixes don\'t restart the story) and ▶ continues from the paused sentence', async () => {
    const { ctx, page, errors } = await openPlay();
    const s = await routeTrip(page);
    await page.evaluate(p => window.__geo.fix(p.lat, p.lon), s[0]); await page.waitForTimeout(1800);
    await page.click('#rtPlay'); await page.waitForTimeout(100);
    const paused = await page.evaluate(() => ({ n: window.__spk.length, last: window.__spk[window.__spk.length - 1], first: window.__spk[0], said: window.__spk.slice() }));
    for (let k = 0; k < 3; k++) { await page.evaluate(p => window.__geo.fix(p.lat, p.lon), s[0]); await page.waitForTimeout(300); }
    const held = { n: await page.evaluate(() => window.__spk.length), on: await audible(page), status: await txt(page, 'rtStatus') };
    await page.click('#rtPlay'); await page.waitForTimeout(100);
    const resumed = await page.evaluate(n => window.__spk[n], held.n);
    const overlap = await page.evaluate(() => window.__overlap);
    await ctx.close();
    return { ok: !errors.length && paused.n > 1 && held.n === paused.n && !held.on && /paused/i.test(held.status) && (resumed === paused.last || (resumed && !paused.said.includes(resumed))) && resumed !== paused.first && !overlap, // the paused sentence, or the next one if paused between two
      detail: `paused after ${paused.n} sentences; 3 more fixes at the stop → ${held.n - paused.n} spoken, status "${held.status.slice(0, 40)}"; ▶ resumed with ${resumed === paused.last ? 'the paused sentence' : resumed && !paused.said.includes(resumed) ? 'the next sentence' : JSON.stringify(String(resumed).slice(0, 30))}; overlaps ${overlap}` };
  });
  await test('M01d · road trip GPS: a stop whose voice fails is not retried on every fix', async () => {
    const { ctx, page, errors } = await openPlay({ fail: true });
    const s = await routeTrip(page);
    await page.evaluate(p => window.__geo.fix(p.lat, p.lon), s[0]); await page.waitForTimeout(200);
    const once = await page.evaluate(() => window.__spk.length);
    for (let k = 0; k < 4; k++) { await page.evaluate(p => window.__geo.fix(p.lat, p.lon), s[0]); await page.waitForTimeout(150); }
    const after = await page.evaluate(() => window.__spk.length);
    await ctx.close();
    return { ok: !errors.length && once === 1 && after === once, detail: `first fix: ${once} attempt; 4 more fixes at the same stop: ${after - once} more attempts` };
  });
  await test('M01d · a simulated drive keeps going after pause and resume', async () => {
    const { ctx, page, errors } = await openPlay({ dur: 20 });
    await routeTrip(page, { run: 'sim' }); await page.waitForTimeout(700);
    await page.click('#rtPlay'); await page.waitForTimeout(300); await page.click('#rtPlay');
    let no = '';
    for (let k = 0; k < 40 && !/^STOP 2 /.test(no); k++) { await page.waitForTimeout(500); no = await txt(page, 'rtNo'); }
    const mode = await txt(page, 'rtMode');
    await ctx.close();
    return { ok: !errors.length && /^STOP 2 /.test(no), detail: `after pause and ▶: now "${no.slice(0, 30)}"; label "${mode}"` };
  });
  await test('M01d · live GPS and simulated sessions are clearly labelled (road trip, follow, California tour, trail)', async () => {
    const got = {};
    { const { ctx, page } = await openPlay(); await routeTrip(page, { run: 'gps' }); got.gps = await txt(page, 'rtMode'); await page.click('#rtEnd');
      await page.selectOption('#rtRun', 'sim'); await page.click('#rtStart'); got.sim = await txt(page, 'rtMode'); await page.click('#rtEnd');
      await page.click('#rtList li:first-child button'); got.preview = await txt(page, 'rtMode'); await page.click('#rtEnd'); await ctx.close(); }
    { const { ctx, page } = await openPlay(); await followDrive(page); got.follow = await txt(page, 'rtMode'); await ctx.close(); }
    { const { ctx, page } = await openPlay(); await tourStart(page, { run: 'gps' }); got.tourGps = await txt(page, 'sessionMode'); await page.click('#endTour');
      await tourStart(page, { run: 'sim' }); got.tourSim = await txt(page, 'sessionMode'); await ctx.close(); }
    { const { ctx, page } = await openPlay(); const p = await trailStart(page); await page.evaluate(q => window.__geo.fix(q.lat, q.lon), p[0]); await page.waitForTimeout(100); got.trail = await txt(page, 'hikeMessage'); await ctx.close(); }
    const ok = /live gps/i.test(got.gps) && /simulat/i.test(got.sim) && /not using your location/i.test(got.sim) && /preview/i.test(got.preview) && /not using your location/i.test(got.preview)
      && /live gps/i.test(got.follow) && /live gps/i.test(got.tourGps) && /simulat/i.test(got.tourSim) && /live gps/i.test(got.trail);
    return { ok, detail: Object.entries(got).map(([k, v]) => `${k} "${v.slice(0, 44)}"`).join('; ') };
  });
  await test('M01d · location permission denied: every GPS player says how to fix it and stops watching', async () => {
    const out = [];
    for (const [label, start, statusId] of [
      ['California tour', p => tourStart(p), 'gpsStatus'], ['road trip GPS', p => routeTrip(p), 'rtStatus'],
      ['follow my drive', p => followDrive(p), 'rtStatus'], ['trail GPS', p => trailStart(p), 'hikeMessage']]) {
      const { ctx, page, errors } = await openPlay();
      await start(page); const before = await live(page);
      await page.evaluate(() => window.__geo.fail(1)); await page.waitForTimeout(150);
      const r = { before, after: await live(page), status: await txt(page, statusId), errors };
      if (r.before !== 1 || r.after !== 0 || !/permission/i.test(r.status) || !/settings/i.test(r.status) || errors.length) out.push(`${label}: watches ${r.before} → ${r.after}, message "${r.status.slice(0, 60)}"${errors.length ? ', error ' + errors[0] : ''}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || 'California tour, road trip GPS, follow my drive and trail GPS: watch removed; message names location permission and browser settings' };
  });
  await test('M01d · a short GPS dropout (timeout or no signal) doesn\'t switch GPS off', async () => {
    const out = [];
    for (const [label, start, statusId] of [
      ['California tour', p => tourStart(p), 'gpsStatus'], ['road trip GPS', p => routeTrip(p), 'rtStatus'], ['trail GPS', p => trailStart(p), 'hikeMessage']]) {
      const { ctx, page, errors } = await openPlay();
      const stops = await start(page);
      await page.evaluate(() => { window.__geo.fail(3); window.__geo.fail(2); }); await page.waitForTimeout(100);
      const mid = { live: await live(page), status: await txt(page, statusId) };
      await page.evaluate(q => window.__geo.fix(q.lat, q.lon), stops[0]); await page.waitForTimeout(300);
      const played = await page.evaluate(() => window.__spk.length + window.__plays);
      if (mid.live !== 1 || !/searching/i.test(mid.status) || !played || errors.length) out.push(`${label}: watches after dropout ${mid.live}, message "${mid.status.slice(0, 50)}", story played after signal returned: ${!!played}${errors.length ? ', error ' + errors[0] : ''}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || 'California tour, road trip GPS and trail GPS keep watching, say "Searching for GPS signal", and play when a fix returns' };
  });
  await test('M01d · after End: no location watch, nothing more plays, and late location callbacks do nothing', async () => {
    const out = [];
    const sessions = [
      ['California tour GPS', async p => { const s = await tourStart(p); await p.evaluate(q => window.__geo.fix(q.lat, q.lon), s[0]); return s[0]; }, p => p.click('#endTour'), 'gpsStatus'],
      ['California tour simulated', async p => (await tourStart(p, { run: 'sim' }))[1], p => p.click('#endTour'), 'gpsStatus'],
      ['road trip GPS', async p => { const s = await routeTrip(p); await p.evaluate(q => window.__geo.fix(q.lat, q.lon), s[0]); return s[1]; }, p => p.click('#rtEnd'), 'rtStatus'],
      ['road trip simulated', async p => (await routeTrip(p, { run: 'sim' }))[1], p => p.click('#rtEnd'), 'rtStatus'],
      ['follow my drive', async p => { await followDrive(p); const q = await p.evaluate(() => { const r = window.PLACES.find(r => r[2] === 'CA'); return { lat: r[3], lon: r[4] }; }); await p.evaluate(q => window.__geo.fix(q.lat, q.lon), q); return q; }, p => p.click('#rtEnd'), 'rtStatus'],
      ['trail GPS', async p => { const s = await trailStart(p); await p.evaluate(q => window.__geo.fix(q.lat, q.lon), s[0]); return s[1]; }, p => p.click('#hikeGPS'), 'hikeMessage']];
    for (const [label, start, end, statusId] of sessions) {
      const { ctx, page, errors } = await openPlay();
      const near = await start(page); await page.waitForTimeout(400);
      const playing = await page.evaluate(() => window.__spk.length + window.__plays > 0); // playback had started
      await end(page); await page.waitForTimeout(100);
      const at = await page.evaluate(() => ({ n: window.__spk.length + window.__plays }));
      const status = await txt(page, statusId);
      await page.evaluate(q => window.__geo.late(q.lat, q.lon), near); await page.waitForTimeout(3500);
      const r = await page.evaluate(() => ({ n: window.__spk.length + window.__plays, live: window.__geo.live.size, on: !!window.__cur || window.__aud.size > 0, overlap: window.__overlap }));
      const status2 = await txt(page, statusId);
      if (!playing || r.live || r.n !== at.n || r.on || r.overlap || status2 !== status || errors.length)
        out.push(`${label}: was playing ${playing}; watches ${r.live}; ${r.n - at.n} started after End; still audible ${r.on}; status "${status.slice(0, 30)}" → "${status2.slice(0, 30)}"${errors.length ? '; error ' + errors[0] : ''}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || sessions.map(s => s[0]).join(', ') + ': 0 watches, nothing new for 3.5 s, late callbacks ignored, no errors' };
  });
  await test('M01d · only one narration at a time, switching between every player', async () => {
    const { ctx, page, errors } = await openPlay({}, APP + '?place=57');
    const steps = [];
    const snap = async label => steps.push({ label, ...(await page.evaluate(() => ({ overlap: window.__overlap, us: (document.querySelector('.usListen') || {}).textContent || '', rt: document.getElementById('rtPlay').textContent, walk: document.getElementById('walkPause').hidden }))) });
    await page.click('#usList details[open] .usListen'); await page.waitForTimeout(400); await snap('US Listen');
    await page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); }); await page.waitForTimeout(300); await page.click('[data-rtrole=Passenger]'); await page.click('#rtList li:first-child button'); await page.click('#rtPlay'); await page.waitForTimeout(400); await snap('road trip');
    await page.evaluate(() => { go('trails'); trailRender(); }); await page.waitForTimeout(150); await page.click('#walkList [data-hear]'); await page.waitForTimeout(200); await snap('trail Listen');
    await page.evaluate(() => go('america')); await page.waitForTimeout(400); await page.click('#usList details[open] .usListen'); await page.waitForTimeout(300); await snap('US Listen again');
    await tourStart(page, { run: 'sim' }); await page.waitForTimeout(400); await snap('California tour');
    await page.click('#endTour'); await page.waitForTimeout(100);
    const s = await routeTrip(page); await page.evaluate(q => { window.__geo.fix(q[0].lat, q[0].lon); window.__geo.fix(q[1].lat, q[1].lon); }, s); await page.waitForTimeout(800); await snap('two road-trip stops in range');
    const t = await tourStart(page); await page.evaluate(q => { window.__geo.fix(q[0].lat, q[0].lon); window.__geo.fix(q[1].lat, q[1].lon); }, t); await page.waitForTimeout(800); await snap('two tour chapters in range');
    await ctx.close();
    const last = steps[steps.length - 1];
    const bad = steps.filter(x => x.overlap) ;
    const usReset = steps[1].us === '▶ Listen', rtReset = steps[2].rt === '▶', walkReset = steps[3].walk;
    return { ok: !errors.length && !last.overlap && usReset && rtReset && walkReset,
      detail: `overlaps ${last.overlap}${bad.length ? ' (first at ' + bad[0].label + ')' : ''}; previous player reset: US ${usReset}, road trip ${rtReset}, trail ${walkReset}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M01d · audio-only roles hide photos, story text and trivia while moving (drive, train, hike, bike, California tour)', async () => {
    const out = [];
    for (const [label, start] of [['drive', p => routeTrip(p, { role: 'Driver', run: 'sim' })],
      ...[['train', 'zephyr'], ['hike', 'jmt'], ['bike', 'pacificbike']].map(([k, id]) => [k, async p => { await p.evaluate(([k, id]) => window.lwTrip(k, id), [k, id]); await p.waitForTimeout(400); await p.click('[data-rtrole=Driver]'); await p.click('#rtStart'); await p.waitForTimeout(200); }])]) {
      const { ctx, page, errors } = await openPlay();
      await start(page);
      const r = await page.evaluate(() => ({ cls: document.body.classList.contains('rtDriver'), shown: ['rtText', 'rtQuiz', 'rtImg', 'rtRefs'].filter(id => { const e = document.getElementById(id); return e && e.offsetParent !== null && e.getBoundingClientRect().height > 0; }), big: document.getElementById('rtPlay').getBoundingClientRect().width }));
      if (!r.cls || r.shown.length || r.big < 90 || errors.length) out.push(`${label}: audio-only ${r.cls}, visible ${r.shown.join(',') || 'none'}, play button ${Math.round(r.big)} px`);
      await ctx.close();
    }
    for (const role of ['Driver', 'Cycling']) {
      const { ctx, page } = await openPlay(); await tourStart(page, { role, run: 'sim' });
      const r = await page.evaluate(() => ({ safety: document.body.classList.contains('safety'), visuals: !!document.getElementById('visuals').offsetParent }));
      if (!r.safety || r.visuals) out.push(`California tour ${role}: safety ${r.safety}, visuals shown ${r.visuals}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || 'drive, train, hike, bike (audio-only role) and California tour Driver/Cycling: no photos, text or trivia; big play button' };
  });
  await test('M01d · coming back after the page was in the background says GPS was paused', async () => {
    const { ctx, page, errors } = await openPlay();
    const s = await routeTrip(page);
    await page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: true, configurable: true }); Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
    await page.waitForTimeout(3300);
    await page.evaluate(() => { Object.defineProperty(document, 'hidden', { value: false, configurable: true }); Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
    await page.waitForTimeout(100);
    const msg = await txt(page, 'toast');
    await ctx.close();
    return { ok: !errors.length && /background|screen/i.test(msg) && /paus/i.test(msg) && s.length > 0, detail: `message on return: "${msg.slice(0, 90)}"` };
  });

  // ---- M01d review round 1 (Mike, PR #15 at fa0ae7c) ----
  const driverScreen = page => page.evaluate(() => ({ cls: document.body.classList.contains('rtDriver'), shown: ['rtText', 'rtQuiz', 'rtImg', 'rtRefs', 'rtStopNav'].filter(id => { const e = document.getElementById(id); return e && e.offsetParent !== null && e.getBoundingClientRect().height > 0; }), big: Math.round(document.getElementById('rtPlay').getBoundingClientRect().width), mode: document.getElementById('rtMode').textContent, title: document.getElementById('rtTitle').textContent }));
  await test('M01d · Follow my drive always starts in Driver mode: no photos, text or trivia, big buttons (after a Passenger trip, and fresh)', async () => {
    const out = [];
    for (const label of ['after a Passenger trip', 'fresh']) {
      const { ctx, page, errors } = await openPlay();
      if (label !== 'fresh') { await page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); }); await page.waitForTimeout(300); await page.click('[data-rtrole=Passenger]'); await page.click('#rtList li:first-child button'); await page.waitForTimeout(200); await page.click('#rtEnd'); await page.waitForTimeout(100); }
      else { await page.evaluate(() => go('route')); await page.waitForTimeout(300); }
      await page.click('#rtFollow'); await page.waitForTimeout(100);
      const q = await page.evaluate(() => { const r = window.PLACES.find(r => r[2] === 'CA'); return { lat: r[3], lon: r[4] }; });
      await page.evaluate(q => window.__geo.fix(q.lat, q.lon), q); await page.waitForTimeout(400);
      const r = await driverScreen(page);
      if (!r.cls || r.shown.length || r.big < 90 || !r.title || errors.length) out.push(`${label}: Driver screen ${r.cls}, visible ${r.shown.join(',') || 'none'}, play button ${r.big} px, story "${r.title}"${errors.length ? ', error ' + errors[0] : ''}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || 'after a Passenger trip and fresh: a story near you plays in Driver mode, photos, text, trivia and directions hidden, play button ≥ 90 px' };
  });
  await test('M01d · a late "Use my location" answer never overwrites a newer start, link or planner (success and error)', async () => {
    const out = [];
    const state = page => page.evaluate(() => ({ from: document.getElementById('rtFromQ').value, to: document.getElementById('rtToQ').value, hash: location.hash, saved: localStorage.getItem('lorewayRoute') || '', msg: document.getElementById('rtLinkMsg').textContent,
      result: !document.getElementById('rtResult').hidden, player: !document.getElementById('rtPlayer').hidden, summary: document.getElementById('rtSummary').textContent }));
    const cases = [
      ['typed a different start', p => p.evaluate(() => window.routePlan('lax', 'nyc', 50, ''))],
      ['opened a valid link', p => p.evaluate(() => { location.hash = '#route=lax~nyc~50~'; })],
      ['opened a broken link', p => p.evaluate(() => { location.hash = '#route=constructor~nyc~50'; })],
      ['left and reopened the planner', p => p.evaluate(() => { go('home'); go('route'); })],
      ['swapped start and destination', async p => { await p.fill('#rtToQ', 'Chicago'); await p.press('#rtToQ', 'Enter'); await p.waitForTimeout(200); await p.click('#rtSwap'); }]];
    for (const [label, act] of cases) for (const outcome of ['success', 'error']) {
      const { ctx, page, errors } = await openPlay();
      await page.evaluate(() => go('route')); await page.waitForTimeout(300);
      await page.click('#rtHere'); const asked = await page.evaluate(() => window.__geo.pending.length);
      await act(page); await page.waitForTimeout(500);
      const before = await state(page);
      await page.evaluate(() => { document.getElementById('toast').textContent = ''; });
      await page.evaluate(o => o === 'success' ? window.__geo.answer(36.17, -115.14) : window.__geo.refuse(2), outcome); await page.waitForTimeout(400);
      const after = await state(page);
      const extra = await page.evaluate(() => ({ btn: document.getElementById('rtHere').textContent, off: document.getElementById('rtHere').disabled, toast: document.getElementById('toast').textContent }));
      const changed = Object.keys(before).filter(k => before[k] !== after[k]);
      if (asked !== 1 || changed.length || extra.off || !/Use my location/.test(extra.btn) || /find your location|turned off/i.test(extra.toast) || errors.length)
        out.push(`${label} (${outcome}): changed ${changed.map(k => `${k} ${JSON.stringify(String(before[k]).slice(0, 20))}→${JSON.stringify(String(after[k]).slice(0, 20))}`).join(', ') || 'nothing'}; button "${extra.btn}"${extra.off ? ' (disabled)' : ''}${extra.toast ? '; message "' + extra.toast.slice(0, 30) + '"' : ''}${errors.length ? '; error ' + errors[0] : ''}`);
      await ctx.close();
    }
    // control: the request still counts after only choosing a destination, and the device position stays out of the link and storage
    const { ctx, page, errors } = await openPlay();
    await page.evaluate(() => go('route')); await page.waitForTimeout(300); await page.click('#rtHere');
    await page.fill('#rtToQ', 'Chicago'); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(300);
    await page.evaluate(() => window.__geo.answer(36.17, -115.14)); await page.waitForTimeout(500);
    const ctl = await state(page);
    await ctx.close();
    const ctlOk = /^📍 My location/.test(ctl.from) && ctl.result && /^#route=here~/.test(ctl.hash) && !/36\.17|115\.14/.test(ctl.hash + ctl.saved) && !errors.length;
    if (!ctlOk) out.push(`control (destination chosen, then location arrives): start "${ctl.from}", result shown ${ctl.result}, link "${ctl.hash.slice(0, 30)}"${errors.length ? ', error ' + errors[0] : ''}`);
    return { ok: !out.length, detail: out.join(' | ') || `${cases.length} cases × success/error: start, destination, link, saved trip, message, result, player and summary unchanged, button restored, no message; control: after choosing only a destination the answer still plans "${ctl.summary.slice(0, 40)}…" from "here", no position in link or storage` };
  });
  await test('M01d · California tour: pausing between sentences holds (no restart, GPS waits) and ▶ continues with the next sentence', async () => {
    const { ctx, page, errors } = await openPlay();
    const t = await tourStart(page);
    await page.evaluate(q => window.__geo.fix(q.lat, q.lon), t[0]);
    await page.waitForFunction(() => window.__spk.length >= 2 && !window.__cur, null, { timeout: 8000, polling: 10 });
    await page.click('#play');
    const said = await page.evaluate(() => window.__spk.slice());
    for (let k = 0; k < 4; k++) { await page.evaluate(q => { window.__geo.fix(q[0].lat, q[0].lon); window.__geo.fix(q[1].lat, q[1].lon); }, t); await page.waitForTimeout(900); } // 3.6 s: past the 3.2 s voice-start check
    const held = await page.evaluate(() => ({ n: window.__spk.length, on: !!window.__cur || window.__aud.size > 0, plays: window.__plays, status: document.getElementById('status').textContent, btn: document.getElementById('play').textContent }));
    await page.click('#play'); await page.waitForTimeout(150);
    const resumed = await page.evaluate(n => window.__spk[n], said.length);
    const overlap = await page.evaluate(() => window.__overlap);
    await ctx.close();
    const ok = !errors.length && said.length >= 2 && held.n === said.length && !held.on && !held.plays && /paused/i.test(held.status) && held.btn === '▶' && resumed && !said.includes(resumed) && !overlap;
    return { ok, detail: `paused in the gap after ${said.length} sentences; during 3.6 s of GPS fixes: ${held.n - said.length} spoken, recordings ${held.plays}, status "${held.status}"; ▶ resumed with ${!resumed ? 'nothing' : said.includes(resumed) ? (resumed === said[0] ? 'the chapter start (restart)' : 'a repeated sentence') : 'the next sentence'}; overlaps ${overlap}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M01d · California tour recorded audio (no device voice) still pauses and resumes', async () => {
    const { ctx, page, errors } = await openPlay({ voices: [] });
    await tourStart(page, { run: 'sim' }); await page.waitForTimeout(300);
    const a = await page.evaluate(() => ({ plays: window.__plays, on: window.__aud.size, src: document.getElementById('localTrack').currentSrc || document.getElementById('localTrack').src }));
    await page.click('#play'); await page.waitForTimeout(150);
    const p = await page.evaluate(() => ({ on: window.__aud.size, status: document.getElementById('status').textContent }));
    await page.click('#play'); await page.waitForTimeout(150);
    const b = await page.evaluate(() => ({ plays: window.__plays, on: window.__aud.size, spk: window.__spk.length, src: document.getElementById('localTrack').currentSrc || document.getElementById('localTrack').src }));
    await ctx.close();
    return { ok: !errors.length && a.plays === 1 && a.on === 1 && p.on === 0 && /paused/i.test(p.status) && b.on === 1 && b.plays === 2 && b.src === a.src && !b.spk,
      detail: `recording playing ${a.on === 1}; pause → playing ${p.on === 1}, status "${p.status}"; ▶ → playing ${b.on === 1}, same file ${b.src === a.src}, voice used ${b.spk}` };
  });
  await test('M01d · without location support: Follow says unavailable (not live), and a GPS trip falls back to a labelled simulated drive that keeps playing', async () => {
    const { ctx, page, errors } = await openPlay({ geo: false });
    await page.evaluate(() => go('route')); await page.waitForTimeout(300); await page.click('#rtFollow'); await page.waitForTimeout(150);
    const f = { mode: await txt(page, 'rtMode'), status: await txt(page, 'rtStatus') };
    await page.click('#rtEnd'); await page.waitForTimeout(100);
    await routeTrip(page, { run: 'gps' }); await page.waitForTimeout(300);
    const g = await page.evaluate(() => ({ mode: document.getElementById('rtMode').textContent, status: document.getElementById('rtStatus').textContent, btn: document.getElementById('rtPlay').textContent, spk: window.__spk.length }));
    await ctx.close();
    const ok = !errors.length && !/live/i.test(f.mode) && /unavailable/i.test(f.mode) && /isn.t available/i.test(f.status) && /simulat/i.test(g.mode) && g.btn === '❚❚' && g.spk > 0 && /isn.t available/i.test(g.status);
    return { ok, detail: `Follow: label "${f.mode}", status "${f.status.slice(0, 50)}"; GPS trip: label "${g.mode}", play button "${g.btn}", ${g.spk} spoken, status "${g.status.slice(0, 50)}"${errors.length ? '; error ' + errors[0] : ''}` };
  });

  // ---- M01d review round 2 (Mike, PR #15 at 7da105c) ----
  await test('M01d · road trip and Follow: switching Online mode off stops internet-voice narration cleanly (mid-sentence and between sentences), and a local voice carries on', async () => {
    const out = [];
    const cases = [
      ['road trip GPS, mid-sentence', 'trip', false], ['road trip GPS, between sentences', 'trip', true],
      ['Follow my drive, mid-sentence', 'follow', false], ['Follow my drive, between sentences', 'follow', true]];
    for (const [label, kind, gap] of cases) {
      const { ctx, page, errors } = await openPlay({ voices: [...NET, ...LOCAL] });
      await page.evaluate(() => { prefs.voice = 'net-v'; });
      let here, next;
      if (kind === 'trip') { const s = await routeTrip(page); here = s[0]; next = s[1]; }
      else { await followDrive(page); [here, next] = await page.evaluate(() => { const ca = window.PLACES.filter(r => r[2] === 'CA'); const a = ca[0]; const R = Math.PI / 180, mi = (x, y) => 3959 * Math.acos(Math.min(1, Math.sin(x[3] * R) * Math.sin(y[3] * R) + Math.cos(x[3] * R) * Math.cos(y[3] * R) * Math.cos((x[4] - y[4]) * R)));
        const b = ca.find(r => mi(a, r) > 60); return [{ lat: a[3], lon: a[4] }, { lat: b[3], lon: b[4] }]; }); }
      await page.evaluate(q => window.__geo.fix(q.lat, q.lon), here);
      if (gap) await page.waitForFunction(() => window.__spk.length >= 2 && !window.__cur, null, { timeout: 8000, polling: 10 });
      else await page.waitForFunction(() => !!window.__cur, null, { timeout: 8000, polling: 10 });
      const started = await page.evaluate(() => ({ n: window.__spk.length, v: window.__spkV[0] }));
      await page.evaluate(() => lwSetOnline(false)); await page.waitForTimeout(1200);
      const off = await page.evaluate(() => ({ n: window.__spk.length, on: !!window.__cur, btn: document.getElementById('rtPlay').textContent, toast: document.getElementById('toast').textContent }));
      await page.evaluate(q => window.__geo.fix(q.lat, q.lon), next); await page.waitForTimeout(400);
      const after = await page.evaluate(n => ({ n: window.__spk.length, v: window.__spkV.slice(n), btn: document.getElementById('rtPlay').textContent }), off.n);
      const ok = started.n >= 1 && started.v === 'net-v' && off.n === started.n && !off.on && off.btn === '▶' && /Narration stopped/.test(off.toast) && after.n > off.n && after.v.every(v => v === 'local-v') && after.btn === '❚❚' && !errors.length;
      if (!ok) out.push(`${label}: started ${started.n} with ${started.v}; after switching off: ${off.n - started.n} more spoken, button "${off.btn}", message "${off.toast.slice(0, 30)}"; next stop: ${after.n - off.n} spoken with ${[...new Set(after.v)].join(',') || 'nothing'}, button "${after.btn}"${errors.length ? '; error ' + errors[0] : ''}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || 'road trip GPS and Follow, mid-sentence and between sentences: no more internet-voice speech, button back to ▶, "Narration stopped" shown; the next stop then plays with the local voice' };
  });

  // ---- M01e · mobile layout, tap targets, keyboard, offline pack versions ----
  const SCREENS = [
    ['home', '', null], ['US place', '?place=57', null], ['travel modes', '#mode=train', null], ['hike trip', '', "lwTrip('hike','jmt')"], ['bike trip', '', "lwTrip('bike','pacificbike')"],
    ['planner', '', "go('route')"], ['road trip result', '#route=lax-nyc-50', null],
    ['road trip player (passenger)', '#route=lax-nyc-50', "document.querySelector('[data-rtrole=Passenger]').click();document.querySelector('#rtList li button').click()"],
    ['road trip player (driver)', '#route=lax-nyc-50', "document.querySelector('[data-rtrole=Driver]').click();document.getElementById('rtStart').click()"],
    ['tour setup', '', "setupTour()"], ['tour player', '', "setupTour();setTimeout(()=>{document.querySelector('[data-role=Passenger]').click();document.getElementById('begin').click()},200)"],
    ['chapters', '', "go('chapters')"], ['journal', '', "go('journal')"], ['settings', '', "go('settings')"], ['sources', '', "go('refs')"],
    ['trail guide', '', "setupTour();setTimeout(()=>{document.querySelector('[data-role=Walking]').click();document.getElementById('openHike').click()},200)"], ['trivia', '', "challenge()"]];
  async function screen(width, suffix, act) {
    const o = await open(APP + suffix, { width, height: 800 });
    if (act) { await o.page.evaluate(act); await o.page.waitForTimeout(900); }
    return o;
  }
  await test('M01e · no horizontal overflow on every main screen at 320 and 390 px (players, travel modes, tour, trail guide, settings)', async () => {
    const bad = [];
    for (const width of [320, 390]) for (const [label, suffix, act] of SCREENS) {
      const { ctx, page, errors } = await screen(width, suffix, act);
      const r = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - document.documentElement.clientWidth, view: ([...document.querySelectorAll('.view')].find(v => !v.hidden) || {}).id }));
      if (r.over > 1 || errors.length) bad.push(`${label} @${width}: +${r.over}px${errors.length ? ' (error ' + errors[0] + ')' : ''}`);
      await ctx.close();
    }
    return { ok: !bad.length, detail: bad.join(', ') || `${SCREENS.length} screens × 2 widths: no overflow, no errors` };
  });
  await test('M01e · every tap target is at least 24 px (WCAG 2.2 AA), apart from links inside text', async () => {
    const bad = [];
    for (const width of [320, 768]) for (const [label, suffix, act] of SCREENS.filter(x => /US place|passenger|tour player|settings|trail guide/.test(x[0]))) {
      const { ctx, page } = await screen(width, suffix, act);
      const small = await page.evaluate(() => [...document.querySelectorAll('button,a[href],input,select,summary,textarea,[role=button]')].filter(e => {
        if (!e.offsetParent || e.closest('.leaflet-container') || /^(checkbox|radio|range)$/.test(e.type)) return false;
        const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
        if (e.tagName === 'A' && getComputedStyle(e).display === 'inline') return false; // inline links in a sentence are exempt
        return r.height < 24 || r.width < 24; }).map(e => `"${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 20)}" ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`));
      if (small.length) bad.push(`${label} @${width}: ${[...new Set(small)].slice(0, 4).join('; ')}`);
      await ctx.close();
    }
    return { ok: !bad.length, detail: bad.join(' | ') || 'US place, road trip passenger, tour player, settings and trail guide at 320 and 768 px: all ≥ 24 px' };
  });
  await test('M01e · photos that change on tap can also be changed from the keyboard (US guide, road trip)', async () => {
    const out = [];
    { const { ctx, page } = await open(APP);
      const num = await page.evaluate(() => (window.PLACES.find(r => r[7].length + (((window.LORE || {})[r[0]] || {}).pics || []).length > 1) || [])[8]);
      await page.goto(APP + '?place=' + num); await page.waitForTimeout(1300);
      const fig = '#usList details[open] figure.usPic';
      const a = await page.evaluate(f => { const e = document.querySelector(f); return e ? { tab: e.tabIndex, role: e.getAttribute('role'), cap: e.querySelector('figcaption').textContent } : null; }, fig);
      if (!a) out.push(`US guide place #${num}: no photo strip`);
      else { await page.focus(fig); await page.keyboard.press('Enter'); const b = await page.textContent(fig + ' figcaption'); await page.keyboard.press(' '); const c = await page.textContent(fig + ' figcaption');
        if (a.tab !== 0 || a.role !== 'button' || b === a.cap || c === b) out.push(`US guide place #${num}: tabindex ${a.tab}, role ${a.role}, Enter changed photo ${b !== a.cap}, Space changed photo ${c !== b}`); }
      await ctx.close(); }
    { const { ctx, page } = await open(APP + '#route=lax-nyc-50');
      await page.click('[data-rtrole=Passenger]'); await page.click('#rtList li button');
      let found = false;
      for (let k = 0; k < 12 && !found; k++) { found = await page.evaluate(() => document.getElementById('rtImg').getAttribute('role') === 'button' && !document.getElementById('rtImg').hidden); if (!found) await page.click('#rtNext'); }
      if (!found) out.push('road trip: no stop with several photos in the first 12');
      else { const a = await page.textContent('#rtCap'); await page.focus('#rtImg'); await page.keyboard.press('Enter'); const b = await page.textContent('#rtCap'); if (a === b) out.push('road trip: Enter did not change the photo'); }
      await ctx.close(); }
    return { ok: !out.length, detail: out.join(' | ') || 'US guide photo strip and road-trip photo: focusable buttons; Enter and Space show the next photo' };
  });
  if (!/^https?:/.test(BASE)) {
    await test('M01e · in the double-click (file) copy, "Save offline pack" explains it already works offline', async () => {
      const { ctx, page, errors } = await open(APP);
      await page.evaluate(() => go('trails')); await page.click('#downloadPack'); await page.waitForTimeout(200);
      const msg = await page.textContent('#cacheMsg');
      await ctx.close();
      return { ok: /already works without internet/.test(msg) && !errors.length, detail: `message "${msg.slice(0, 90)}"` };
    });
  }

  // ---- Map feel (owner request: smoother, less sensitive, like Apple Maps) ----
  const paneXY = page => page.evaluate(sel => { const p = document.querySelector(sel + ' .leaflet-map-pane'); const m = new DOMMatrix(getComputedStyle(p).transform); return [m.m41, m.m42]; }, page.__sel);
  for (const [label, suffix, sel] of [['US guide', '?place=1', '#usMap'], ['travel modes', '#mode=train', '#modeMap'], ['road trip', '#route=lax-nyc-50', '#rtMap']]) {
    await test(`maps · ${label}: one scroll notch zooms about three-quarters of a level (never more than one, both directions), and a quick flick doesn't fly across the country`, async () => {
      const { ctx, page, errors } = await open(APP + suffix, { width: 390, height: 844 });
      await page.evaluate(sel => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel); await page.waitForTimeout(400);
      const b = await page.locator(sel).boundingBox(); const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      const z0 = await page.evaluate(sel => !!document.querySelector(sel + ' .leaflet-control-zoom'), sel);
      page.__sel = sel;
      const zoom = () => page.evaluate(sel => { const m = (window.lwMaps || []).find(m => m.getContainer() === document.querySelector(sel)); return m ? m.getZoom() : NaN; }, sel);
      const zA = await zoom(); await page.mouse.move(cx, cy); await page.mouse.wheel(0, -100); await page.waitForTimeout(900); const zB = await zoom();
      const levels = zB - zA;
      await page.click(sel + ' .leaflet-control-zoom-in'); await page.waitForTimeout(700); const zC = await zoom(); const button = zC - zB;
      await page.mouse.move(cx, cy); await page.mouse.wheel(0, 100); await page.waitForTimeout(900); const out = (await zoom()) - zC; // one notch back out
      // flick: 160 px in about 60 ms, then let it coast
      const p0 = await paneXY(page);
      await page.mouse.move(cx, cy); await page.mouse.down(); for (let i = 1; i <= 4; i++) { await page.mouse.move(cx - 40 * i, cy, { steps: 1 }); await page.waitForTimeout(15); } await page.mouse.up();
      await page.waitForTimeout(1600); const p1 = await paneXY(page); const moved = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      await ctx.close();
      return { ok: !errors.length && z0 && levels >= 0.6 && levels <= 1 && out <= -0.6 && out >= -1 && Math.abs(button - 0.75) < 0.01 && moved >= 120 && moved <= 480,
        detail: `one notch in = ${levels.toFixed(2)}, out = ${out.toFixed(2)} zoom levels; + button = ${button.toFixed(2)}; 160 px flick moved the map ${Math.round(moved)} px in total; zoom buttons ${z0 ? 'present' : 'missing'}` };
    });
  }

  // Review of 0d08912: the other two maps, 44 px targets, reduced motion for programmatic moves, bounds, Online mode off.
  const mapOf = (page, sel) => page.evaluate(sel => { const m = (window.lwMaps || []).find(m => m.getContainer() === document.querySelector(sel)); return m ? { z: m.getZoom(), min: m.getMinZoom(), max: m.getMaxZoom(), delta: m.options.zoomDelta, wheel: m.options.wheelPxPerZoomLevel, deb: m.options.wheelDebounceTime, anim: m.options.zoomAnimation, inertia: m.options.inertia } : null; }, sel);
  const openRoad = async page => { await page.evaluate(() => { go('chapters'); const d = document.getElementById('roadPanel'); d.open = true; d.dispatchEvent(new Event('toggle')); }); await page.waitForTimeout(900); };
  const openTrail = async page => { await page.evaluate(() => { go('trails'); trailRender(); }); await page.waitForTimeout(900); };
  for (const [label, opener, sel] of [['California road map', openRoad, '#roadMap'], ['John Muir Trail map', openTrail, '#terrain']]) {
    await test(`maps · ${label}: same settings as the other maps, three-quarter-step + button, route in view`, async () => {
      const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
      await opener(page); await page.evaluate(sel => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel); await page.waitForTimeout(300);
      const a = await mapOf(page, sel);
      const inView = await page.evaluate(sel => { const m = window.lwMaps.find(m => m.getContainer() === document.querySelector(sel)); let b = null; m.eachLayer(l => { if (l.getBounds && !(l instanceof L.ImageOverlay)) { const lb = l.getBounds(); if (lb.isValid()) b = b ? b.extend(lb) : L.latLngBounds(lb.getSouthWest(), lb.getNorthEast()); } else if (l.getLatLng) { b = b ? b.extend(l.getLatLng()) : L.latLngBounds(l.getLatLng(), l.getLatLng()); } }); return !!b && m.getBounds().pad(0.05).contains(b.getCenter()); }, sel);
      await page.click(sel + ' .leaflet-control-zoom-in'); await page.waitForTimeout(700); const b = await mapOf(page, sel);
      const size = await page.evaluate(sel => { const r = document.querySelector(sel + ' .leaflet-control-zoom-in').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }, sel);
      await ctx.close();
      return { ok: !errors.length && a && a.delta === 0.75 && a.wheel === 110 && a.deb === 60 && Math.abs(b.z - a.z - 0.75) < 0.01 && size[0] >= 44 && size[1] >= 44 && inView && a.z >= a.min && a.z <= a.max,
        detail: a ? `zoom ${a.z} (allowed ${a.min}–${a.max}); + button = ${(b.z - a.z).toFixed(2)}; button ${size.join('×')} px; route/places in view: ${inView}` : 'map not found' };
    });
  }
  await test('maps · zoom buttons are at least 44 px on every map', async () => {
    const out = [];
    for (const [suffix, sel, opener] of [['?place=1', '#usMap'], ['#mode=train', '#modeMap'], ['#route=lax-nyc-50', '#rtMap']]) {
      const { ctx, page } = await open(APP + suffix); await page.waitForTimeout(400);
      const r = await page.evaluate(sel => [...document.querySelectorAll(sel + ' .leaflet-control-zoom a')].map(a => { const b = a.getBoundingClientRect(); return Math.min(b.width, b.height); }), sel);
      if (r.length !== 2 || r.some(x => x < 44)) out.push(sel + ' ' + r.join('/')); await ctx.close();
    }
    return { ok: !out.length, detail: out.join(', ') || 'US guide, travel modes and road trip: + and − are 44 × 44 px or larger' };
  });
  await test('maps · with "reduce motion" on, zooms and programmatic moves (fit, jump, pan) happen instantly', async () => {
    const run = async motion => { const { ctx, page } = await open(APP + '?place=1', { motion }); await page.waitForTimeout(500);
      const r = await page.evaluate(() => { const m = window.lwMaps.find(m => m.getContainer() === document.getElementById('usMap')); const c0 = m.getCenter(), p0 = m.latLngToContainerPoint(c0);
        m.panBy([200, 0]); const moved = Math.round(p0.x - m.latLngToContainerPoint(c0).x);
        m.setView([40.7, -74.0], m.getZoom()); const jumped = m.getCenter().distanceTo(L.latLng(40.7, -74.0)) < 2000;
        return { moved, jumped, anim: m.options.zoomAnimation, inertia: m.options.inertia }; });
      await ctx.close(); return r; };
    const calm = await run('reduce'), normal = await run('no-preference');
    return { ok: calm.moved === 200 && calm.jumped && calm.anim === false && calm.inertia === false && normal.anim === true && normal.moved < 200,
      detail: `reduce motion: pan applied at once ${calm.moved}/200 px, jump immediate ${calm.jumped}, zoom animation ${calm.anim}, inertia ${calm.inertia}; normal: first frame ${normal.moved}/200 px (animated)` };
  });
  await test('maps · with Online mode off, the California road map and trail map make no outside requests while used', async () => {
    const log = [];
    const { ctx, page, errors } = await open(APP, { log, storage: { lorewayV2Prefs: JSON.stringify({ role: 'Passenger', voice: 'auto', speed: '1', depth: 'full', online: false }) } });
    for (const [opener, sel] of [[openRoad, '#roadMap'], [openTrail, '#terrain']]) {
      await opener(page); await page.evaluate(sel => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel); await page.waitForTimeout(200);
      await page.click(sel + ' .leaflet-control-zoom-in'); await page.waitForTimeout(500);
      const bx = await page.locator(sel).boundingBox(); await page.mouse.move(bx.x + bx.width / 2, bx.y + bx.height / 2); await page.mouse.down(); await page.mouse.move(bx.x + bx.width / 2 - 120, bx.y + bx.height / 2, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(400);
    }
    const hosts = thirdParty(log); await ctx.close();
    return { ok: !errors.length && !hosts.length, detail: `outside hosts: ${hosts.join(', ') || 'none'}` };
  });


  // ---- M02 · 1B journey map pilot (Highway 395 tour only; issue #13, PR #40 conditions) ----
  // fakeGeo sends fixes by hand; reduce motion makes camera moves instant so positions can be compared exactly.
  const APP395 = APP + '?tour=395';
  const open395 = (opts = {}) => open(APP395, { motion: opts.motion || 'reduce', width: opts.width || 390, log: opts.log || null, storage: opts.storage || null,
    init: inits(fakeGeo, playStub(LOCAL, { dur: opts.dur || 5 })) }).then(async o => { await o.page.evaluate(() => loadVoices()); return o; });
  const jm = page => page.evaluate(() => { const s = lwJourney.state(), g = id => document.getElementById(id);
    return { ...s, chip: g('jmSource').textContent, nextText: g('jmNext').textContent, base: g('jmBase').textContent, shown: !g('jmap').hidden,
      recenter: !g('jmRecenter').hidden, inOrder: !g('jmInOrder').hidden }; });
  // A point between stop k and stop k+1 (fraction f), nudged about 0.3 mi east: a road never sits exactly on the planned line.
  const on395 = (page, k, f = 0) => page.evaluate(([k, f]) => { const a = stories[k], b = stories[Math.min(k + 1, stories.length - 1)]; return { lat: a.lat + (b.lat - a.lat) * f, lon: a.lon + (b.lon - a.lon) * f + 0.005 }; }, [k, f]);
  const gpsScreen = page => page.evaluate(() => { const g = id => document.getElementById(id), shown = e => !!e && !e.hidden && e.offsetParent !== null;
    return { ...lwJourney.state(), pill: g('sessionMode').textContent, pillShown: shown(g('sessionMode')), status: shown(g('gpsStatus')) ? g('gpsStatus').textContent : '', chip: g('jmSource').textContent,
      nextText: g('jmNext').textContent, queue: [...reachedSet()].sort((a, b) => a - b), spk: window.__spk.length }; });
  const rawFix = (page, f) => page.evaluate(f => { for (const w of window.__geo.live.values()) w.ok({ coords: { latitude: f.lat, longitude: f.lon, accuracy: f.acc ?? 15, heading: f.heading ?? null, speed: f.speed ?? null }, timestamp: f.ts === 'now' ? Date.now() : f.ts }); }, f);
  const near = (a, b, tol = 0.002) => !!a && !!b && Math.abs(a.lat - b.lat) < tol && Math.abs((a.lng ?? a.lon) - (b.lng ?? b.lon)) < tol;
  const fixAt = (page, p, acc = 15, age = 0) => page.evaluate(([p, acc, age]) => window.__geo.fix(p.lat, p.lon, acc, age), [p, acc, age]);
  const dragMap = async page => { const b = await page.locator('#jmMap').boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
    await page.mouse.move(b.x + b.width / 2 - 60, b.y + b.height / 2 - 20, { steps: 5 }); await page.mouse.move(b.x + b.width / 2 - 140, b.y + b.height / 2 - 50, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(150); };

  await test('M02 · 1B journey map: a GPS drive from Los Angeles to Bishop moves the marker and camera, advances the next story in tour order, and queues each story once', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { run: 'gps' });
    const first = await jm(page);
    const seen = [], bad = [];
    for (let k = 0; k < 12; k++) for (const f of [0, 0.35, 0.7]) {
      const p = await on395(page, k, f);
      for (let rep = 0; rep < 2; rep++) await fixAt(page, p); // every fix twice: a stop must never be queued again
      await page.waitForTimeout(20);
      const s = await jm(page);
      if (!near(s.me, p, 1e-6) || !near(s.center, p) || s.state !== 'live' || !s.follow) bad.push(`stop ${k + 1}+${f}: marker ${!!s.me}, camera on it ${near(s.center, p)}, state ${s.state}`);
      seen.push(s.next);
    }
    const end = await on395(page, 12, 0); await fixAt(page, end); await fixAt(page, end); await page.waitForTimeout(50);
    const last = await jm(page);
    const q = await page.evaluate(() => ({ trig: [...triggered], wait: waiting.slice(), overlap: window.__overlap }));
    await ctx.close();
    const all = [...q.trig, ...q.wait], uniq = new Set(all);
    const ordered = seen.every((n, i) => i === 0 || n >= seen[i - 1] || n === -1);
    const missing = [...Array(13).keys()].filter(i => !uniq.has(i));
    return { ok: !errors.length && first.shown && first.state === 'waiting' && !first.me && /waiting for gps/i.test(first.chip) && !bad.length && ordered
      && all.length === uniq.size && !missing.length && last.next === 13 && last.doneSegments >= 12 && !q.overlap,
      detail: `before a fix: "${first.chip}", marker ${!!first.me}; ${bad.length ? 'problems: ' + bad.slice(0, 3).join('; ') : '36 fixes: marker and camera on every fix'}; next story sequence ${[...new Set(seen)].map(n => n + 1).join('→')}; stories queued or played ${all.length} (${uniq.size} distinct, missing ${missing.join(',') || 'none'}); at Bishop next = stop ${last.next + 1} (optional Laws), solid planned segments ${last.doneSegments}; overlaps ${q.overlap}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B journey map (passenger): moving the map pauses following while stories still trigger; Recenter returns to the position instantly with reduce motion', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { run: 'gps' });
    const a = await on395(page, 8, 0.4); await fixAt(page, a); await page.waitForTimeout(50);
    const before = await jm(page);
    await dragMap(page);
    const dragged = await jm(page);
    const b = { lat: 36.7284, lon: -118.1478 }; await fixAt(page, b); await page.waitForTimeout(50); // Manzanar: inside story 10's radius
    const away = await jm(page); const queued = await page.evaluate(() => reachedSet().has(9));
    await page.click('#jmRecenter'); const back = await jm(page);
    await page.click('#jmMap .leaflet-control-zoom-in'); await page.waitForTimeout(100); const zoomed = await jm(page);
    await ctx.close();
    return { ok: !errors.length && before.follow && !before.recenter && !dragged.follow && dragged.recenter && near(away.me, b, 1e-6) && !near(away.center, b) && queued && back.follow && near(back.center, b) && !back.recenter && !zoomed.follow && zoomed.recenter,
      detail: `drag → following ${dragged.follow}, Recenter shown ${dragged.recenter}; new fix while looking around → marker moved ${near(away.me, b, 1e-6)}, camera stayed ${!near(away.center, b)}, story 10 queued ${queued}; Recenter → following ${back.follow}, camera on position ${near(back.center, b)} (${back.center && back.center.lat.toFixed(5)},${back.center && back.center.lng.toFixed(5)}); + button also pauses following ${!zoomed.follow}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B journey map (driver): follows automatically — no dragging, zooming, stop popups, Recenter or extra buttons', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { role: 'Driver', run: 'gps' });
    const a = await on395(page, 8, 0.4); await fixAt(page, a); await page.waitForTimeout(50);
    await dragMap(page); await page.mouse.wheel(0, -400); await page.waitForTimeout(100);
    const s = await jm(page);
    const ui = await page.evaluate(() => { const m = lwJourney._map(); return { zoomCtl: !!document.querySelector('#jmMap .leaflet-control-zoom'), drag: m.dragging.enabled(), wheel: m.scrollWheelZoom.enabled(), keys: m.keyboard.enabled(),
      tab: document.getElementById('jmMap').tabIndex, interactivePins: document.querySelectorAll('#jmMap .jmPin.leaflet-interactive').length, z: m.getZoom(), safety: document.body.classList.contains('safety') }; });
    await page.evaluate(() => window.__geo.fail(1)); await page.waitForTimeout(50);
    const denied = await jm(page);
    await ctx.close();
    return { ok: !errors.length && ui.safety && !ui.zoomCtl && !ui.drag && !ui.wheel && !ui.keys && ui.tab === -1 && !ui.interactivePins && s.follow && near(s.center, a) && !s.recenter && ui.z === 10 && !denied.inOrder && /safely stopped/i.test(denied.nextText),
      detail: `zoom buttons ${ui.zoomCtl}, drag ${ui.drag}, wheel ${ui.wheel}, keyboard ${ui.keys}, tabIndex ${ui.tab}, tappable stops ${ui.interactivePins}; after a drag and a wheel: still following ${s.follow}, camera on position ${near(s.center, a)}, zoom ${ui.z}, Recenter ${s.recenter}; location refused → no button (${!denied.inOrder}), "${denied.nextText.slice(0, 60)}"${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B journey map: GPS states are honest — waiting, weak, signal lost, last known (stale), off the corridor', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { run: 'gps' });
    const r = {}; r.waiting = await jm(page);
    const a = await on395(page, 8, 0.4);
    await fixAt(page, a, 5000); r.weak = await jm(page);
    await fixAt(page, a); r.live = await jm(page);
    await page.evaluate(() => window.__geo.fail(3)); r.lost = await jm(page);
    await page.evaluate(() => lwJourney.tick(Date.now() + 90000)); r.stale = await jm(page);
    await fixAt(page, a); r.back = await jm(page);
    const raw = (h, v) => page.evaluate(([p, h, v]) => { for (const w of window.__geo.live.values()) w.ok({ coords: { latitude: p.lat, longitude: p.lon, accuracy: 10, heading: h, speed: v }, timestamp: Date.now() }); }, [a, h, v]);
    await raw(330, 25); r.cone = await page.evaluate(() => !!document.querySelector('#jmMap .jmMe .jmCone'));
    await raw(330, 0.5); r.slowCone = await page.evaluate(() => !!document.querySelector('#jmMap .jmMe .jmCone'));
    r.labels = await page.evaluate(() => document.querySelector('#jmap .jmLabels').textContent);
    const dv = { lat: 36.4612, lon: -116.8723 }; await fixAt(page, dv); r.off = await jm(page); // Death Valley: about 50 miles east of the corridor
    const spoke = await page.evaluate(() => window.__spk.length);
    await ctx.close();
    const ok = /waiting for gps/i.test(r.waiting.chip) && !r.waiting.me && /weak gps/i.test(r.weak.chip) && !r.weak.me && /live gps · ±15 m/i.test(r.live.chip) && r.live.ring
      && /searching/i.test(r.lost.chip) && !!r.lost.me && /last known position · 1 min ago/i.test(r.stale.chip) && r.stale.ghost && !r.stale.ring && !/live/i.test(r.stale.chip) && !/straight-line/.test(r.stale.nextText)
      && r.back.state === 'live' && !r.back.ghost && r.cone && !r.slowCone && /approximate route · not navigation/i.test(r.labels) && r.off.state === 'off' && /outside the planned corridor/i.test(r.off.chip) && near(r.off.me, dv, 1e-6) && /unavailable until/i.test(r.off.nextText) && !errors.length;
    return { ok, detail: `waiting "${r.waiting.chip}" (marker ${!!r.waiting.me}); 5 km fix "${r.weak.chip}" (marker ${!!r.weak.me}); good fix "${r.live.chip}"; dropout "${r.lost.chip}"; 90 s later "${r.stale.chip}" grey ${r.stale.ghost}, accuracy circle ${r.stale.ring}; heading shown when moving ${r.cone}, hidden when nearly still ${!r.slowCone}; off corridor "${r.off.chip}", marker at the real position ${near(r.off.me, dv, 1e-6)}, "${r.off.nextText.slice(-40)}"; spoken ${spoke}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B journey map: location refused — marker removed, nothing plays by position; a passenger can switch to playing in order', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { run: 'gps' });
    await fixAt(page, await on395(page, 8, 0.4));
    await page.evaluate(() => window.__geo.fail(1)); await page.waitForTimeout(50);
    const d = await jm(page); const watches = await live(page);
    await page.click('#jmInOrder'); await page.waitForTimeout(300);
    const s = await jm(page);
    const r = await page.evaluate(() => ({ mode: document.getElementById('sessionMode').textContent, spk: window.__spk.length, watches: window.__geo.live.size, geo: window.__geo.ever.length }));
    await ctx.close();
    return { ok: !errors.length && d.state === 'denied' && !d.me && /location off/i.test(d.chip) && d.inOrder && watches === 0 && s.state === 'sim' && /simulated drive · not your location/i.test(s.chip) && /simulat/i.test(r.mode) && r.spk > 0 && r.watches === 0 && r.geo === 1,
      detail: `refused → "${d.chip}", marker ${!!d.me}, watches ${watches}, button ${d.inOrder}; Play in order instead → "${s.chip}", tour label "${r.mode}", narration started ${r.spk > 0}, location watches ${r.watches} (started ${r.geo} in total)${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B journey map: a simulated drive is labelled in both roles, never uses location, and its marker follows the chapter', async () => {
    const out = [];
    for (const role of ['Passenger', 'Driver']) {
      const { ctx, page, errors } = await open395();
      await tourStart(page, { role, run: 'sim' }); await page.waitForTimeout(100);
      const a = await jm(page); const s0 = await page.evaluate(() => ({ lat: stories[0].lat, lon: stories[0].lon }));
      await page.click('#next'); await page.waitForTimeout(100);
      const b = await jm(page); const s1 = await page.evaluate(() => ({ lat: stories[1].lat, lon: stories[1].lon }));
      const geo = await page.evaluate(() => window.__geo.ever.length + window.__geo.pending.length);
      if (errors.length || !/simulated drive · not your location/i.test(a.chip) || !/simulated drive/i.test(b.chip) || !near(a.me, s0, 1e-6) || !near(b.me, s1, 1e-6) || b.next !== 2 || geo)
        out.push(`${role}: "${a.chip}" → "${b.chip}", marker at stop 1 ${near(a.me, s0, 1e-6)} then stop 2 ${near(b.me, s1, 1e-6)}, next ${b.next + 1}, location calls ${geo}${errors.length ? ', error ' + errors[0] : ''}`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || 'Passenger and Driver: "Simulated drive · not your location" throughout; SIM marker at stop 1, then stop 2 after ▶|; no location calls' };
  });
  await test('M02 · 1B journey map: no outside requests and no map tiles, with Online mode on or off', async () => {
    const out = [];
    for (const online of [true, false]) {
      const log = [];
      const { ctx, page, errors } = await open395({ log, storage: online ? null : { lorewayV2Prefs: JSON.stringify({ role: 'Passenger', voice: 'auto', speed: '1', depth: 'full', online: false }) } });
      await tourStart(page, { run: 'gps' });
      for (const k of [6, 7, 8, 9]) await fixAt(page, await on395(page, k, 0.5));
      await dragMap(page); await page.click('#jmMap .leaflet-control-zoom-out'); await page.click('#jmRecenter'); await page.waitForTimeout(200);
      const r = await page.evaluate(() => ({ tiles: document.querySelectorAll('#jmMap .leaflet-tile, #jmMap img').length, base: document.getElementById('jmBase').textContent }));
      const hosts = thirdParty(log);
      if (errors.length || hosts.length || r.tiles || !/map background not enabled/.test(r.base) || /offline/i.test(r.base) === online) out.push(`Online ${online}: hosts ${hosts.join(',') || 'none'}, tiles ${r.tiles}, label "${r.base}"`);
      await ctx.close();
    }
    return { ok: !out.length, detail: out.join(' | ') || 'Online on and off: no outside hosts, no tile images; label "Route view · map background not enabled", plus "· Offline" only when Online mode is off' };
  });
  await test('M02 · 1B journey map: End removes the map, marker and timer; late location callbacks change nothing; no position is stored', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { run: 'gps' });
    const p = { lat: 36.6712345, lon: -118.1006789 }; await fixAt(page, p); await page.waitForTimeout(100);
    await page.click('#endTour'); await page.waitForTimeout(100);
    const a = await jm(page);
    await page.evaluate(q => window.__geo.late(q.lat, q.lon), p); await page.waitForTimeout(300);
    const b = await jm(page);
    const stored = await page.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }) + location.href);
    await ctx.close();
    return { ok: !errors.length && !a.shown && !a.on && !a.timer && !a.me && !b.on && !b.me && !/36\.67|118\.100/.test(stored),
      detail: `after End: map shown ${a.shown}, session ${a.on}, timer ${a.timer}, marker ${!!a.me}; late callbacks → session ${b.on}, marker ${!!b.me}; position in storage or address ${/36\.67|118\.100/.test(stored)}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B journey map: only on the Highway 395 tour (California tour unchanged), and no horizontal overflow at 320, 375, 390 and 768 px', async () => {
    const bad = [];
    { const { ctx, page } = await openPlay(); await tourStart(page, { run: 'gps' }); const r = await page.evaluate(() => ({ el: !!document.getElementById('jmap'), shown: !!document.getElementById('jmap') && !document.getElementById('jmap').hidden, api: !!window.lwJourney })); if (r.shown || r.api) bad.push(`California tour: map shown ${r.shown}, journey code active ${r.api}`); await ctx.close(); }
    for (const width of [320, 375, 390, 768]) for (const role of ['Passenger', 'Driver']) {
      const { ctx, page } = await open395({ width });
      await tourStart(page, { role, run: 'gps' }); await fixAt(page, await on395(page, 8, 0.4)); await page.waitForTimeout(100);
      const r = await page.evaluate(() => ({ o: document.documentElement.scrollWidth - document.documentElement.clientWidth, w: document.getElementById('jmap').getBoundingClientRect().width, vw: innerWidth }));
      if (r.o > 1 || r.w > r.vw) bad.push(`${width}px ${role}: overflow ${r.o}px, map ${Math.round(r.w)}px`);
      await ctx.close();
    }
    return { ok: !bad.length, detail: bad.join(' | ') || 'California tour: no journey map; Highway 395 Passenger and Driver at 320/375/390/768 px: no overflow' };
  });


  // ---- M02 · 1B review round 1 (Mike, PR #41 at 921c969) ----
  await test('M02 · 1B review · one GPS state on the whole tour screen: status pill, status line, map chip, marker, distance and next-stop highlight agree (waiting, live, weak, silence → last known, lost, location off, ▶| after it)', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { run: 'gps' });
    const r = {}; r.wait = await gpsScreen(page);
    const a = await on395(page, 8, 0.4); await fixAt(page, a); r.live = await gpsScreen(page);
    await fixAt(page, { lat: 36.7284, lon: -118.1478 }, 5000); r.weak = await gpsScreen(page); // inaccurate fix inside story 10's radius
    await fixAt(page, a); r.back = await gpsScreen(page);
    await page.evaluate(() => lwJourney.tick(Date.now() + 50000)); r.silent = await gpsScreen(page); // no callback at all for 50 s
    await fixAt(page, a); await page.evaluate(() => window.__geo.fail(3)); r.lost = await gpsScreen(page);
    await page.evaluate(() => window.__geo.fail(1)); r.denied = await gpsScreen(page);
    await page.click('#next'); await page.waitForTimeout(100); r.after = await gpsScreen(page);
    await ctx.close();
    const bad = [];
    const expect = (k, ok, why) => { if (!ok) bad.push(`${k}: ${why} (pill "${r[k].pill}", status "${r[k].status.slice(0, 40)}", chip "${r[k].chip}", marker ${!!r[k].me}${r[k].ghost ? ' grey' : ''}, ring ${r[k].ring}, highlight [${r[k].highlighted}], next "${r[k].nextText.slice(0, 60)}")`); };
    const quiet = x => !x.status && !/straight-line/.test(x.nextText);
    expect('wait', /waiting for gps/i.test(r.wait.pill) && /waiting for gps/i.test(r.wait.chip) && !/live/i.test(r.wait.pill + r.wait.status) && !r.wait.me && !r.wait.highlighted.length && quiet(r.wait), 'first-fix wait');
    expect('live', r.live.pill === '● Live GPS' && /live gps · ±15 m/i.test(r.live.chip) && !r.live.status && r.live.me && !r.live.ghost && r.live.ring && /mi straight-line/.test(r.live.nextText) && r.live.highlighted.join() === '9', 'accepted fix');
    expect('weak', /weak gps/i.test(r.weak.pill) && /weak gps signal · last known/i.test(r.weak.chip) && r.weak.ghost && !r.weak.ring && !r.weak.cone && quiet(r.weak) && /distance unknown/.test(r.weak.nextText) && !r.weak.queue.includes(9), 'weak fix');
    expect('back', r.back.pill === '● Live GPS' && !r.back.ghost && r.back.ring, 'recovery');
    expect('silent', /last known position/i.test(r.silent.pill) && /last known position/i.test(r.silent.chip) && !/live/i.test(r.silent.pill + r.silent.status) && r.silent.ghost && !r.silent.ring && quiet(r.silent), 'silence, no error callback');
    expect('lost', /searching/i.test(r.lost.pill) && /searching/i.test(r.lost.chip) && r.lost.ghost && !r.lost.ring && quiet(r.lost), 'signal lost');
    expect('denied', /location off/i.test(r.denied.pill) && /location off/i.test(r.denied.chip) && !r.denied.me && !r.denied.highlighted.length && !/next story ·/i.test(r.denied.nextText) && !r.denied.status, 'denied after a fix');
    expect('after', /location off/i.test(r.after.pill) && !r.after.me && !r.after.highlighted.length && !r.after.status, '▶| after denial');
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `waiting, live, weak, recovered, 50 s of silence, lost, location off and ▶| afterwards: pill, status line, chip, marker, accuracy circle, distance and highlight all agree; the inaccurate fix inside story 10's radius queued nothing${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B review · freshness is measured from when a fix was taken: a 60–90 s old fix never shows live or queues a story; a 30 s old fix turns last-known at 45 s measured age; malformed fixes are ignored', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { run: 'gps' });
    const manz = { lat: 36.7284, lon: -118.1478 }, a = await on395(page, 8, 0.4);
    const r = {};
    await fixAt(page, manz, 15, 75000); r.old = await gpsScreen(page); // measured 75 s ago, inside story 10's radius
    await fixAt(page, a, 15, 30000); r.young = await gpsScreen(page); // measured 30 s ago: accepted
    await page.evaluate(() => lwJourney.tick(Date.now() + 16000)); r.crossed = await gpsScreen(page); // 46 s after measurement, 16 s after arrival
    await fixAt(page, manz, 15, 50000); r.late = await gpsScreen(page); // 50 s old, inside story 10's radius: rejected
    const bad = [];
    for (const f of [{ lat: NaN, lon: -118.1, ts: 'now' }, { lat: 95, lon: -118.1, ts: 'now' }, { lat: 36.7, lon: -200, ts: 'now' }, { ...manz, acc: -5, ts: 'now' }, { ...manz, acc: NaN, ts: 'now' },
      { ...manz, ts: 0 }, { ...manz, ts: Date.now() + 10 * 60000 }, { ...manz, ts: NaN }]) {
      await rawFix(page, f); const x = await gpsScreen(page);
      if (x.queue.includes(9) || (x.me && near(x.me, manz, 1e-6)) || x.state === 'live') bad.push(JSON.stringify(f).slice(0, 60));
    }
    await fixAt(page, a); r.ok = await gpsScreen(page);
    // back from the background 60 s later (timers may not have run): the page checks again at once
    await page.evaluate(() => { const real = Date.now; Date.now = () => real() + 60000; document.dispatchEvent(new Event('visibilitychange')); }); r.back = await gpsScreen(page);
    await ctx.close();
    const ok = !errors.length && !r.old.me && r.old.state !== 'live' && !/live/i.test(r.old.pill) && !r.old.queue.length && !r.old.spk
      && r.young.state === 'live' && r.crossed.state === 'stale' && r.crossed.ghost && /last known/i.test(r.crossed.pill) && r.late.state !== 'live' && !r.late.me?.lat?.toString().startsWith('36.7284') && !r.late.queue.includes(9) && !bad.length && r.ok.state === 'live' && r.back.state === 'stale';
    return { ok, detail: `75 s old fix in story 10's radius: state "${r.old.state}", marker ${!!r.old.me}, queued [${r.old.queue}], spoken ${r.old.spk}; 30 s old fix → "${r.young.state}", then 16 s later → "${r.crossed.state}" (pill "${r.crossed.pill}"); 50 s old fix in story 10's radius → "${r.late.state}", queued [${r.late.queue}]; malformed fixes accepted: ${bad.join(', ') || 'none'}; fresh fix → "${r.ok.state}"; back on screen 60 s later → "${r.back.state}"${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B review · Driver and Cycling keep ▶, |◀, ▶| and End on screen without scrolling at 320×700, 375×667, 390×844 and 844×390 (live, simulated, location off, last known); map input off, visuals hidden', async () => {
    const bad = []; let n = 0;
    const sizes = [[320, 700], [375, 667], [390, 844], [844, 390]];
    for (const [w, h] of sizes) for (const role of ['Driver', 'Cycling']) for (const st of (w === 375 ? ['live', 'sim', 'denied', 'stale'] : ['live', 'denied'])) {
      const { ctx, page, errors } = await open(APP395, { width: w, height: h, motion: 'reduce', init: inits(fakeGeo, playStub(LOCAL, { dur: 5 })) });
      await tourStart(page, { role, run: st === 'sim' ? 'sim' : 'gps' });
      if (st !== 'sim') await fixAt(page, await on395(page, 8, 0.4));
      if (st === 'denied') await page.evaluate(() => window.__geo.fail(1));
      if (st === 'stale') await page.evaluate(() => lwJourney.tick(Date.now() + 130000));
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(100);
      const r = await page.evaluate(() => { const box = id => { const q = document.getElementById(id).getBoundingClientRect(); return { t: q.top, b: q.bottom, l: q.left, r: q.right, w: q.width, h: q.height }; }, m = lwJourney._map(), shown = sel => { const e = document.querySelector(sel); return !!e && e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden'; };
        return { vw: innerWidth, vh: innerHeight, c: { play: box('play'), prev: box('prev'), next: box('next'), end: box('endTour') }, header: shown('header'), cover: shown('#tour .cover'), visuals: shown('#visuals'),
          drag: m.dragging.enabled(), wheel: m.scrollWheelZoom.enabled(), zoom: !!document.querySelector('#jmMap .leaflet-control-zoom'), extra: shown('#jmRecenter') || shown('#jmInOrder'), chip: document.getElementById('jmSource').textContent }; });
      const keys = Object.keys(r.c), out = keys.filter(k => { const b = r.c[k]; return b.t < 0 || b.b > r.vh || b.l < 0 || b.r > r.vw || b.w < 44 || b.h < 44; });
      const overlap = []; for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) { const A = r.c[keys[i]], B = r.c[keys[j]]; if (A.l < B.r && B.l < A.r && A.t < B.b && B.t < A.b) overlap.push(keys[i] + '/' + keys[j]); }
      if (errors.length || out.length || overlap.length || r.header || r.cover || r.visuals || r.drag || r.wheel || r.zoom || r.extra)
        bad.push(`${w}×${h} ${role} ${st}: off screen or under 44 px [${out}], overlapping [${overlap}], header ${r.header}, cover ${r.cover}, visuals ${r.visuals}, drag ${r.drag}, wheel ${r.wheel}, zoom buttons ${r.zoom}, extra buttons ${r.extra}${errors.length ? ', error ' + errors[0] : ''}`);
      n++; await ctx.close();
    }
    return { ok: !bad.length, detail: bad.slice(0, 4).join(' | ') || `${n} screens: ▶, |◀, ▶| and End fully on screen at the top of the page, 44 px or more, not overlapping; no header, cover art, visuals, map input or extra buttons` };
  });
  await test('M02 · 1B review · a fix before the first frame is followed (not replaced by the whole-corridor view); a restarted session ignores the old frame; following works with normal motion', async () => {
    const { ctx, page, errors } = await open395({ motion: 'no-preference' });
    await page.evaluate(() => setupTour()); await page.waitForTimeout(150); await page.click('[data-role=Passenger]'); await page.selectOption('#runMode', 'gps');
    const a = await on395(page, 8, 0.4), b = await on395(page, 9, 0.5);
    await page.evaluate(a => { document.getElementById('begin').click(); window.__geo.fix(a.lat, a.lon); }, a); // same task: the fix lands before the first frame
    await page.waitForTimeout(900); const first = await jm(page);
    await fixAt(page, b); await page.waitForTimeout(900); const moved = await jm(page);
    await page.evaluate(a => { lwJourney.start({ mode: 'gps', driver: false }); lwJourney.start({ mode: 'gps', driver: false }); lwJourney.fix({ latitude: a.lat, longitude: a.lon, accuracy: 15 }, Date.now(), new Set()); }, a);
    await page.waitForTimeout(900); const restarted = await jm(page);
    await ctx.close();
    return { ok: !errors.length && near(first.center, a, 0.01) && near(moved.center, b, 0.01) && near(restarted.center, a, 0.01) && restarted.follow,
      detail: `fix before the first frame → camera on it ${near(first.center, a, 0.01)}; next fix with animation → camera followed ${near(moved.center, b, 0.01)}; two quick restarts then a fix → camera on it ${near(restarted.center, a, 0.01)}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B review · joining mid-route marks no earlier stop as done; the solid line covers only the planned route between stories reached; Laws is labelled optional; the northbound rule is shown', async () => {
    const { ctx, page, errors } = await open395();
    await tourStart(page, { run: 'gps' });
    await fixAt(page, { lat: 36.7284, lon: -118.1478 }); const join = await gpsScreen(page); // joining at Manzanar (stops 10 and 11 in range)
    await fixAt(page, { lat: 37.164, lon: -118.289 }); const two = await gpsScreen(page);    // Big Pine (stop 12)
    const r = await page.evaluate(() => ({ done: [...document.querySelectorAll('#jmMap .jmPin.done')].map(e => +e.textContent), laws: (document.querySelector('#jmMap .jmPin.spur') || {}).title || '', legend: document.querySelector('#jmap .jmLegend').textContent }));
    await ctx.close();
    return { ok: !errors.length && join.queue.join() === '9,10' && join.doneSegments === 1 && two.doneSegments === 2 && r.done.every(n => n >= 10) && /optional/i.test(r.laws) && /northbound/i.test(r.legend) && /not a recorded track/i.test(r.legend),
      detail: `joined at Manzanar: reached [${join.queue}], solid segments ${join.doneSegments}; after Big Pine: solid segments ${two.doneSegments}, stops marked done ${r.done.join(',')}; Laws pin "${r.laws}"; legend "${r.legend.slice(0, 80)}…"${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1B review · pause holds while the map keeps moving, ▶ resumes, End then a same-page restart starts clean; Online mode and the browser going offline update the label', async () => {
    const { ctx, page, errors } = await open395({ dur: 300 });
    await tourStart(page, { run: 'gps' });
    await fixAt(page, { lat: 36.6061, lon: -118.0629 }); await page.waitForTimeout(1200);
    await page.click('#play'); await page.waitForTimeout(100); const p0 = await gpsScreen(page);
    await fixAt(page, { lat: 36.7284, lon: -118.1478 }); await page.waitForTimeout(800); const p1 = await gpsScreen(page); const held = await audible(page);
    await page.click('#play'); await page.waitForTimeout(400); const resumed = (await gpsScreen(page)).spk > p1.spk; // speaking again (a sentence gap can make it silent at any one moment)
    await page.click('#endTour'); await page.waitForTimeout(100); const ended = await gpsScreen(page);
    await tourStart(page, { run: 'gps' }); const again = await gpsScreen(page); const watches = await live(page);
    await page.evaluate(() => lwSetOnline(false)); const off1 = await txt(page, 'jmBase');
    await page.evaluate(() => lwSetOnline(true)); const on1 = await txt(page, 'jmBase');
    await ctx.setOffline(true); await page.waitForTimeout(100); const off2 = await txt(page, 'jmBase');
    await ctx.setOffline(false); await page.waitForTimeout(100); const on2 = await txt(page, 'jmBase');
    await ctx.close();
    const ok = !errors.length && p1.spk === p0.spk && !held && near(p1.me, { lat: 36.7284, lon: -118.1478 }, 1e-6) && p1.queue.includes(9) && p1.next > p0.next && resumed
      && !ended.on && again.state === 'waiting' && !again.me && !again.queue.length && !again.highlighted.length && watches === 1 && /offline/i.test(off1) && !/offline/i.test(on1) && /offline/i.test(off2) && !/offline/i.test(on2);
    return { ok, detail: `paused: new fix moved the marker ${near(p1.me, { lat: 36.7284, lon: -118.1478 }, 1e-6)}, next story ${p0.next + 1} → ${p1.next + 1}, story 10 queued ${p1.queue.includes(9)}, ${p1.spk - p0.spk} new sentences, audible ${held}; ▶ → speaking again ${resumed}; End → session ${ended.on}; restart → "${again.state}", marker ${!!again.me}, queue [${again.queue}], watches ${watches}; Online off "${off1}", on "${on1}"; browser offline "${off2}", back "${on2}"${errors.length ? '; error ' + errors[0] : ''}` };
  });


  // ---- M02 · 1A nationwide home (PR #40 design, Mike's 1A conditions) ----
  const homeInfo = page => page.evaluate(() => { const g = id => document.getElementById(id);
    return { nav: [...document.querySelectorAll('header nav button')].map(b => b.textContent.trim()), rows: [...document.querySelectorAll('#hsList .hsRow')].map(b => ({ code: b.dataset.code, text: b.textContent, h: b.getBoundingClientRect().height })),
      count: g('hsCount').textContent, stats: document.querySelector('.heroStats').textContent, resume: g('homeResume').hidden ? '' : g('homeResume').textContent }; });
  await test('M02 · 1A home · navigation is Explore, My journeys and Passport (no California tab), each opening a real screen; California tours stay reachable', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    const h = await homeInfo(page);
    const r = {};
    await page.click('header [data-view=journal]'); r.journal = await page.evaluate(() => !document.getElementById('journal').hidden && /chapters/.test(document.getElementById('journalCount').textContent));
    await page.click('header [data-view=passbook]'); r.pass = await page.evaluate(() => !document.getElementById('passbook').hidden && !!document.querySelector('#passbook #tripForm') && !!document.querySelector('#passbook #collection strong') && document.querySelector('header .nav.active').dataset.view === 'passbook');
    await page.click('header [data-view=home]'); r.tours = await page.evaluate(() => [...document.querySelectorAll('#home .catalog strong')].map(e => e.textContent).join(','));
    r.keys = await page.evaluate(() => [...document.querySelectorAll('header nav button')].every(b => b.tabIndex >= 0));
    await ctx.close();
    const ok = !errors.length && h.nav.join('|') === 'Explore|My journeys|Passport' && r.journal && r.pass && r.tours === 'California,Highway 395,High Sierra' && r.keys;
    return { ok, detail: `nav "${h.nav.join(' · ')}"; My journeys shows progress ${r.journal}; Passport shows trip albums and keepsakes ${r.pass}; guided tours "${r.tours}"${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1A home · state list: real catalog counts, search with a zero-result message, all 56 states and territories, 44 px rows; California opens with its three guided tours, Texas without them', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    const want = await page.evaluate(() => { const c = {}; for (const r of window.PLACES) for (const s of r[2].split(',')) c[s] = (c[s] || 0) + 1; return c; });
    const first = await homeInfo(page);
    await page.click('#hsAll'); const all = await homeInfo(page);
    const shownCounts = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('#hsList .hsRow')].map(b => [b.dataset.code, b.querySelector('.hsNum').textContent])));
    const wrong = all.rows.filter(r => { const t = shownCounts[r.code] || '', n = want[r.code] || 0; return n ? !t.startsWith(n + (n === 1 ? ' place' : ' places')) : !/^no places yet/i.test(t); });
    await page.fill('#hsQ', 'zzq'); const zero = await homeInfo(page);
    await page.fill('#hsQ', 'cali'); const cali = await homeInfo(page);
    await page.keyboard.press('Enter'); await page.waitForTimeout(1000);
    const ca = await page.evaluate(() => ({ view: !document.getElementById('america').hidden, state: document.getElementById('usState').value, count: document.getElementById('usCount').textContent, tours: [...document.querySelectorAll('#usTours .usCaTour strong')].map(e => e.textContent).join(','), pins: document.querySelectorAll('#usMap .numPin').length }));
    await page.click('header [data-view=home]'); await page.fill('#hsQ', 'texas'); await page.click('#hsList [data-code=TX]'); await page.waitForTimeout(800);
    const tx = await page.evaluate(() => ({ state: document.getElementById('usState').value, count: document.getElementById('usCount').textContent, tours: document.querySelectorAll('#usTours .usCaTour').length }));
    await ctx.close();
    const ok = !errors.length && first.rows.length === 6 && first.rows.some(r => r.code === 'CA' && /34 places · 3 guided tours/.test(r.text)) && all.rows.length === 56 && !wrong.length && all.rows.every(r => r.h >= 44)
      && zero.rows.length === 0 && /no state or territory matches/i.test(zero.count) && cali.rows.length === 1 && ca.view && ca.state === 'CA' && /^California · 34 places/.test(ca.count) && ca.tours === 'California,Highway 395,High Sierra' && ca.pins === 34
      && tx.state === 'TX' && /^Texas · 18 places/.test(tx.count) && tx.tours === 0;
    return { ok, detail: `featured rows ${first.rows.length}; all rows ${all.rows.length} (counts wrong: ${wrong.map(r => r.code).join(',') || 'none'}; smallest row ${Math.round(Math.min(...all.rows.map(r => r.h)))} px); "zzq" → "${zero.count.slice(0, 50)}"; "cali" + Enter → US guide "${ca.count}", ${ca.pins} pins, tours "${ca.tours}"; Texas → "${tx.count}", tours ${tx.tours}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1A home · From/To: home → planner → route preview → role → start; ambiguous names show choices; empty boxes say so; swap; no location request unless "Use my location" is tapped', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844, init: inits(fakeGeo, playStub(LOCAL, { dur: 5 })) });
    const geo0 = await page.evaluate(() => window.__geo.ever.length + window.__geo.pending.length);
    await page.click('#hpGo'); const empty = { msg: await txt(page, 'hpMsg'), home: await visible(page, '#home') };
    await page.fill('#hpFrom', 'New York'); await page.fill('#hpTo', 'Los Angeles'); await page.click('#hpSwap');
    const swapped = await page.evaluate(() => [hpFrom.value, hpTo.value].join('→'));
    await page.click('#hpGo'); await page.waitForTimeout(800);
    const planned = await page.evaluate(() => ({ route: !document.getElementById('route').hidden, sum: document.getElementById('rtSummary').textContent }));
    await page.click('[data-rtrole=Passenger]'); await page.selectOption('#rtRun', 'sim'); const can = await page.evaluate(() => !document.getElementById('rtStart').disabled); await page.click('#rtStart'); await page.waitForTimeout(300);
    const started = await page.evaluate(() => ({ player: !document.getElementById('rtPlayer').hidden, mode: document.getElementById('rtMode').textContent }));
    await page.click('#rtEnd'); await page.click('header [data-view=home]'); await page.waitForTimeout(150);
    await page.fill('#hpFrom', 'Springfield'); await page.fill('#hpTo', 'Chicago'); await page.click('#hpGo'); await page.waitForTimeout(600);
    const amb = await page.evaluate(() => ({ chosen: rtFromQ.classList.contains('chosen'), sugs: document.querySelectorAll('#rtFromList li').length, result: !document.getElementById('rtResult').hidden, focus: document.activeElement.id }));
    await page.click('header [data-view=home]'); await page.fill('#hpFrom', ''); await page.fill('#hpTo', 'Denver'); await page.click('#hpGo'); await page.waitForTimeout(400);
    const half = await page.evaluate(() => ({ focus: document.activeElement.id, to: rtToQ.value }));
    const geo1 = await page.evaluate(() => window.__geo.ever.length + window.__geo.pending.length);
    await page.click('header [data-view=home]'); await page.click('#hpHere'); await page.waitForTimeout(300);
    const geo2 = await page.evaluate(() => window.__geo.pending.length);
    await ctx.close();
    const ok = !errors.length && empty.home && /type where/i.test(empty.msg) && swapped === 'Los Angeles→New York' && planned.route && /^Los Angeles, CA to New York, NY/.test(planned.sum) && can && started.player && /simulat/i.test(started.mode)
      && !amb.chosen && amb.sugs >= 2 && !amb.result && amb.focus === 'rtFromQ' && half.focus === 'rtFromQ' && /^Denver/.test(half.to) && geo0 === 0 && geo1 === 0 && geo2 === 1;
    return { ok, detail: `empty → "${empty.msg}"; swap → ${swapped}; preview → "${planned.sum.slice(0, 60)}"; role + start → "${started.mode}"; "Springfield" → ${amb.sugs} choices, nothing picked, focus ${amb.focus}; only To filled → focus ${half.focus}, To "${half.to}"; location requests before the tap ${geo0 + geo1}, after "Use my location" ${geo2}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1A home · resume appears only for a really saved road trip and opens it; hero counts come from the catalog', async () => {
    const a = await open(APP); const none = await homeInfo(a.page); await a.ctx.close();
    const { ctx, page, errors } = await open(APP, { storage: { lorewayRoute: JSON.stringify({ a: 'lax', b: 'nyc', w: '50', v: '' }) } });
    const h = await homeInfo(page);
    await page.click('#homeResume'); await page.waitForTimeout(800);
    const sum = await page.evaluate(() => document.getElementById('rtSummary').textContent);
    const n = await page.evaluate(() => window.PLACES.length);
    await ctx.close();
    return { ok: !errors.length && !none.resume && /Los Angeles, CA → New York, NY/.test(h.resume) && /^Los Angeles, CA to New York, NY/.test(sum) && h.stats.startsWith(n + 'places') && /50states \+ DC/.test(h.stats),
      detail: `no saved trip → resume shown ${!!none.resume}; saved trip → "${h.resume}" → "${sum.slice(0, 50)}"; hero "${h.stats}"${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1A home · 320, 375, 390, 768 and 1440 px: no overflow, new controls at least 44 px, map overview only on wider screens; no outside requests with Online mode off', async () => {
    const bad = [];
    for (const width of [320, 375, 390, 768, 1440]) {
      const log = [];
      const { ctx, page, errors } = await open(APP, { width, height: 900, log, storage: { lorewayV2Prefs: JSON.stringify({ role: 'Passenger', voice: 'auto', speed: '1', depth: 'full', online: false }) } });
      const r = await page.evaluate(() => { const sz = sel => [...document.querySelectorAll(sel)].filter(e => e.offsetParent !== null).map(e => { const q = e.getBoundingClientRect(); return Math.min(q.width, q.height); });
        return { o: document.documentElement.scrollWidth - document.documentElement.clientWidth, small: sz('#homePlan input, #homePlan button:not([hidden]), #hsQ, .hsRow, #hsAll, header nav button').filter(x => x < 44).length, tiles: !!document.getElementById('hsTiles').offsetParent }; });
      await page.fill('#hsQ', 'cal'); await page.keyboard.press('Enter'); await page.waitForTimeout(600); await page.click('header [data-view=home]');
      await page.fill('#hpFrom', 'Boston'); await page.fill('#hpTo', 'Chica'); await page.click('#hpGo'); await page.waitForTimeout(900);
      const hosts = thirdParty(log);
      if (errors.length || r.o > 1 || r.small || r.tiles !== (width >= 600) || hosts.length) bad.push(`${width}px: overflow ${r.o}, controls under 44 px ${r.small}, map overview ${r.tiles}, outside hosts ${hosts.join(',') || 'none'}${errors.length ? ', error ' + errors[0] : ''}`);
      await ctx.close();
    }
    return { ok: !bad.length, detail: bad.join(' | ') || 'all widths: no overflow; plan, state and nav controls ≥ 44 px; map overview from 600 px; with Online mode off, using the state list and planner contacted no outside host' };
  });

  // ---- M02 · 1B field-test prep (Mike's nonblocking follow-ups on PR #41 at 3a405e1) ----
  await test('M02 · 1B field prep · after an off-corridor fix, or at the last stop, weak, lost and last-known GPS say the next story is unknown (never "no more stories"); the northbound rule shows before starting and on the driver screen', async () => {
    const { ctx, page, errors } = await open395();
    await page.evaluate(() => setupTour()); await page.waitForTimeout(150); await page.click('[data-role=Passenger]'); await page.selectOption('#runMode', 'gps');
    const setup = await page.evaluate(() => { const e = document.getElementById('gpsHelp'); return { shown: !e.hidden && e.offsetParent !== null, text: e.textContent }; });
    await page.click('#begin'); await page.waitForTimeout(200);
    const r = {};
    await fixAt(page, { lat: 36.4612, lon: -116.8723 }); r.off = await gpsScreen(page);
    await page.evaluate(() => window.__geo.fail(3)); r.lost = await gpsScreen(page);
    await fixAt(page, { lat: 36.4612, lon: -116.8723 }, 5000); r.weak = await gpsScreen(page);
    await page.evaluate(() => lwJourney.tick(Date.now() + 60000)); r.stale = await gpsScreen(page);
    await fixAt(page, { lat: 37.4005, lon: -118.346 }); r.end = await gpsScreen(page); // at the Laws museum: really the last stop
    await page.evaluate(() => window.__geo.fail(3)); r.endLost = await gpsScreen(page);
    await ctx.close();
    const d = await open395(); await tourStart(d.page, { role: 'Driver', run: 'gps' });
    const drv = await d.page.evaluate(() => { const e = document.querySelector('#jmap .jmLabels'); return { shown: !!e && e.offsetParent !== null, text: e ? e.textContent : '' }; });
    await d.ctx.close();
    const unknown = x => /unknown/i.test(x.nextText) && !/no more stories/i.test(x.nextText) && !x.highlighted.length;
    const ok = !errors.length && !d.errors.length && setup.shown && /northbound/i.test(setup.text) && r.off.state === 'off' && unknown(r.lost) && unknown(r.weak) && r.stale.state === 'stale' && unknown(r.stale)
      && r.end.state === 'live' && /no more stories/i.test(r.end.nextText) && unknown(r.endLost) && drv.shown && /northbound/i.test(drv.text);
    return { ok, detail: `setup note "${setup.text.slice(-60)}"; after off-corridor → lost "${r.lost.nextText}", weak "${r.weak.nextText.slice(0, 50)}", last known "${r.stale.nextText.slice(0, 50)}"; at Laws (live) "${r.end.nextText}", then lost "${r.endLost.nextText}"; driver labels "${drv.text}"${errors.length ? '; error ' + errors[0] : ''}` };
  });


  // ---- M02 · 1A review round 1 (Mike, PR #43 at 1849db3) ----
  const rtState = page => page.evaluate(() => ({ from: rtFromQ.value, fromChosen: rtFromQ.classList.contains('chosen'), to: rtToQ.value, toChosen: rtToQ.classList.contains('chosen'), result: !document.getElementById('rtResult').hidden,
    msg: document.getElementById('rtLinkMsg').textContent, focus: document.activeElement && document.activeElement.id, sugFrom: document.querySelectorAll('#rtFromList li button').length, sugTo: document.querySelectorAll('#rtToList li button').length,
    hash: decodeURIComponent(location.hash), saved: localStorage.getItem('lorewayRoute') || '', via: document.getElementById('rtVia').value, width: document.getElementById('rtWidth').value, sum: document.getElementById('rtSummary').textContent }));
  // The planner's online map search (photon) is answered here, so the result never depends on whether the machine can reach it.
  // byQuery(q, n) gives rows [name, state, lat, lon, type] (type: 'city', 'town', 'poi', or none = no type information), or
  // { rows, delay } to answer late, or { abort: true } to fail; n counts the requests for that query, from 1.
  const mapSearch = async (ctx, byQuery = () => []) => { const seen = {};
    await ctx.route('https://photon.komoot.io/api/**', async r => { const q = new URL(r.request().url()).searchParams.get('q') || ''; seen[q] = (seen[q] || 0) + 1;
      let a = byQuery(q, seen[q]); if (Array.isArray(a)) a = { rows: a }; if (a.abort) return r.abort().catch(() => {}); if (a.delay) await new Promise(res => setTimeout(res, a.delay));
      const props = ([name, state, , , type]) => ({ name, state, countrycode: 'US', ...(type === 'city' || type === 'town' ? { osm_key: 'place', osm_value: type, type: 'city' } : type === 'poi' ? { osm_key: 'tourism', osm_value: 'attraction', type: 'house' } : {}) });
      r.fulfill({ contentType: 'application/json', body: JSON.stringify({ features: a.rows.map(x => ({ properties: props(x), geometry: { coordinates: [x[3], x[2]] } })) }) }).catch(() => {}); }); };
  const fromHome = async (page, f, t) => { await page.click('header [data-view=home]'); await page.waitForTimeout(150); await page.fill('#hpFrom', f); await page.fill('#hpTo', t); await page.click('#hpGo'); await page.waitForTimeout(700); };
  await test('M02 · 1A review · an ambiguous or partial start or destination is never guessed: Enter and Plan keep asking (both boxes) until a suggestion is chosen, which then plans', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 }); await mapSearch(ctx);
    const r = {};
    await fromHome(page, 'Springfield', 'Denver'); r.handoff = await rtState(page);
    await page.press('#rtFromQ', 'Enter'); await page.waitForTimeout(300); r.enter = await rtState(page);
    await page.click('#rtPlan'); await page.waitForTimeout(300); r.plan = await rtState(page);
    await page.click('#rtFromList li:nth-child(2) button'); await page.waitForTimeout(800); r.picked = await rtState(page);
    await fromHome(page, 'Denver', 'Springfield'); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(300); r.toEnter = await rtState(page);
    await page.click('#rtPlan'); await page.waitForTimeout(300); r.toPlan = await rtState(page);
    await fromHome(page, 'Los Angeles', 'Chica'); r.partial = await rtState(page);
    await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(300); r.partialEnter = await rtState(page);
    await ctx.close();
    const asking = (x, box) => !x.result && /choose which|no place called/i.test(x.msg) && x.focus === (box === 'from' ? 'rtFromQ' : 'rtToQ') && !x[box + 'Chosen'] && x[box === 'from' ? 'sugFrom' : 'sugTo'] >= (box === 'from' || /spring/i.test(x.to) ? 2 : 1);
    const bad = Object.entries({ handoff: asking(r.handoff, 'from'), enter: asking(r.enter, 'from'), plan: asking(r.plan, 'from'), toEnter: asking(r.toEnter, 'to'), toPlan: asking(r.toPlan, 'to'), partial: asking(r.partial, 'to'), partialEnter: asking(r.partialEnter, 'to') }).filter(([, ok]) => !ok).map(([k]) => `${k}: result ${r[k].result}, msg "${r[k].msg.slice(0, 40)}", focus ${r[k].focus}`);
    const ok = !errors.length && !bad.length && r.picked.result && r.picked.fromChosen && /^Springfield Armory/.test(r.picked.from) && /^Springfield Armory/.test(r.picked.sum);
    return { ok, detail: bad.join(' | ') || `start "Springfield" and destination "Springfield": after hand-off, Enter and Plan → still asking ("${r.enter.msg.slice(0, 50)}"), nothing planned or saved; partial "Chica" → asks too; choosing the 2nd suggestion → "${r.picked.sum.slice(0, 50)}"${errors.length ? '; error ' + errors[0] : ''}` };
  });
  await test('M02 · 1A review · a new From/To is a new trip (no inherited stopover, detour or old link); Resume opens exactly the saved trip; a shared-start link is not brought back; no location request', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844, init: inits(fakeGeo), storage: { lorewayRoute: JSON.stringify({ a: 'lax', b: 'nyc', w: '100', v: 'abq' }) } }); await mapSearch(ctx);
    const r = {};
    r.label = await txt(page, 'homeResume');
    await fromHome(page, 'Springfield', 'Chicago'); r.half = await rtState(page);
    await page.click('header [data-view=home]'); await page.waitForTimeout(200); r.label2 = await txt(page, 'homeResume');
    await page.click('#homeResume'); await page.waitForTimeout(900); r.resume = await rtState(page);
    await fromHome(page, 'Boston', 'Chicago'); r.fresh = await rtState(page);
    await page.goto(APP + '#route=@36.71,-119.75,Shared%20start%20point~nyc~50~'); await page.waitForTimeout(1300); r.shared = await rtState(page);
    await fromHome(page, 'Springfield', ''); r.afterShared = await rtState(page);
    await page.click('header [data-view=home]'); await page.click('#home .routeEntry'); await page.waitForTimeout(800); r.reopen = await rtState(page);
    const geo = await page.evaluate(() => window.__geo.ever.length + window.__geo.pending.length);
    await ctx.close();
    const ok = !errors.length && /Los Angeles, CA → New York, NY/.test(r.label)
      && !r.half.result && r.half.via === '' && r.half.width === '50' && !/^#route=/.test(r.half.hash) && /"b":"nyc"/.test(r.half.saved) && /"v":"abq"/.test(r.half.saved) && /Los Angeles, CA → New York, NY/.test(r.label2)
      && r.resume.result && /^Los Angeles, CA to New York, NY/.test(r.resume.sum) && /Albuquerque/.test(r.resume.sum) && r.resume.width === '100'
      && r.fresh.result && /^Boston, MA to Chicago, IL/.test(r.fresh.sum) && !/through/.test(r.fresh.sum) && r.fresh.via === '' && r.fresh.width === '50' && /"w":"50"/.test(r.fresh.saved) && /"v":""/.test(r.fresh.saved)
      && /shared start/i.test(r.shared.from) && !/shared start/i.test(r.afterShared.from + r.afterShared.sum) && !/^#route=/.test(r.afterShared.hash) && !/shared start/i.test(r.reopen.from) && !/36\.71|119\.75/.test(r.afterShared.saved + r.afterShared.hash + r.reopen.saved + r.reopen.hash) && geo === 0;
    return { ok, detail: `saved LA→NY via Albuquerque at 100 mi: label "${r.label.slice(0, 60)}"; half-filled new trip → result ${r.half.result}, stopover "${r.half.via}", detour ${r.half.width}, link "${r.half.hash.slice(0, 20)}", saved trip kept ${/"v":"abq"/.test(r.half.saved)}; Resume → "${r.resume.sum.slice(0, 70)}" (detour ${r.resume.width}); Boston → Chicago → "${r.fresh.sum.slice(0, 50)}", stopover "${r.fresh.via}", detour ${r.fresh.width}; shared-start link then a new entry → start "${r.afterShared.from}", link "${r.afterShared.hash.slice(0, 20)}"; reopened planner start "${r.reopen.from.slice(0, 30)}"; location requests ${geo}${errors.length ? '; error ' + errors[0] : ''}` };
  });
  const toList = page => page.evaluate(() => [...document.querySelectorAll('#rtToList li button')].map(b => b.querySelector('strong').textContent + ' · ' + b.querySelector('small').textContent));
  const previewOn = page => page.evaluate(() => !document.getElementById('rtResult').hidden && !!document.getElementById('rtStart').offsetParent);
  await test('M02 · 1A review 2 · place identity in Online mode: "Denver, Colorado" (a city) is Denver, CO; a non-city or untyped "Denver" asks; two "Columbus, Ohio" results far apart both stay and ask; three Springfields and two built-in Portlands ask; one map-only "Bishop" is used', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    let variant = 'city';
    await mapSearch(ctx, q => /^denver$/i.test(q) ? (variant === 'city' ? [['Denver', 'Colorado', 39.74, -104.98, 'city']] : variant === 'poi' ? [['Denver', 'Colorado', 39.75, -105.0, 'poi']] : [['Denver', 'Colorado', 39.74, -104.98]])
      : /^columbus$/i.test(q) ? [['Columbus', 'Ohio', 39.96, -83.0, 'city'], ['Columbus', 'Ohio', 41.0, -84.4, 'town']]
      : /^springfield$/i.test(q) ? [['Springfield', 'Illinois', 39.8, -89.65, 'city'], ['Springfield', 'Missouri', 37.21, -93.29, 'city'], ['Springfield', 'Oregon', 44.05, -123.02, 'city']]
      : /^bishop$/i.test(q) ? [['Bishop', 'California', 37.36, -118.4, 'town']] : []);
    const r = {};
    await fromHome(page, 'Los Angeles', 'Denver'); await page.waitForTimeout(400); r.city = await rtState(page);
    for (const v of ['poi', 'none']) { variant = v; await fromHome(page, 'Los Angeles', 'Denver'); await page.waitForTimeout(400); r[v] = await rtState(page); r[v + 'List'] = await toList(page); }
    await fromHome(page, 'Los Angeles', 'Columbus'); await page.waitForTimeout(400); r.col = await rtState(page); r.colList = await toList(page);
    await fromHome(page, 'Los Angeles', 'Springfield'); await page.waitForTimeout(400); r.spr = await rtState(page); r.sprList = await toList(page);
    await fromHome(page, 'Los Angeles', 'Bishop'); await page.waitForTimeout(400); r.bishop = await rtState(page);
    await fromHome(page, 'Los Angeles', 'Portland'); await page.waitForTimeout(400); r.port = await rtState(page); r.portList = await toList(page);
    await ctx.close();
    const asking = x => !x.result && /choose which/i.test(x.msg) && x.focus === 'rtToQ' && !x.toChosen;
    const bad = [];
    if (!(r.city.result && r.city.toChosen && r.city.to === 'Denver, CO')) bad.push(`city "Denver, Colorado": chose "${r.city.to}", planned ${r.city.result}, "${r.city.msg}"`);
    if (!asking(r.poi) || !r.poiList.some(t => /^Denver, Colorado/.test(t))) bad.push(`non-city "Denver": planned ${r.poi.result}, "${r.poi.msg}"`);
    if (!asking(r.none)) bad.push(`untyped "Denver": planned ${r.none.result}, "${r.none.msg}"`);
    const cols = r.colList.filter(t => /^Columbus, Ohio ·/.test(t));
    if (!asking(r.col) || cols.length !== 2 || cols[0] === cols[1]) bad.push(`two "Columbus, Ohio": ${JSON.stringify(r.colList)}, "${r.col.msg}"`);
    if (!asking(r.spr) || r.sprList.filter(t => /Map search/.test(t)).length < 3) bad.push(`Springfield: ${r.sprList.length} choices, "${r.spr.msg}"`);
    if (!asking(r.port) || !r.portList.some(t => /^Portland, OR/.test(t)) || !r.portList.some(t => /^Portland, ME/.test(t))) bad.push(`two built-in Portlands: ${JSON.stringify(r.portList)}, "${r.port.msg}"`);
    if (!(r.bishop.result && /^Bishop, California/.test(r.bishop.to))) bad.push(`one map-only "Bishop": chose "${r.bishop.to}", planned ${r.bishop.result}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `city → Denver, CO, planned; non-city and untyped → "${r.poi.msg.slice(0, 30)}…"; Columbus → ${cols.join(' / ')}; Springfield → ${r.sprList.length} choices; Bishop → "${r.bishop.to}"` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });
  await test('M02 · 1A review 2 · "Kansas City" in Online mode (Kansas City, MO built in; Kansas City, Kansas 3 miles away from the map search): the hand-off, Enter and Plan ask, before and after a late map reply, and nothing is chosen while it is pending; with no answer (failed, or none in 6 s) the person confirms', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    let delay = 1500, fail = false;
    await mapSearch(ctx, q => /^kansas city$/i.test(q) ? (fail ? { abort: true } : { rows: [['Kansas City', 'Kansas', 39.115, -94.627, 'city'], ['Kansas City', 'Missouri', 39.1, -94.58, 'city']], delay }) : []);
    const r = {}, snap = async k => { r[k] = await rtState(page); r[k].preview = await previewOn(page); r[k].list = await toList(page); };
    await fromHome(page, 'Los Angeles', 'Kansas City'); await snap('handoffBefore'); await page.waitForTimeout(1300); await snap('handoffAfter');
    delay = 0; await fromHome(page, 'Los Angeles', 'Kansas City'); await page.waitForTimeout(300); await snap('handoffQuick');
    delay = 1500; await fromHome(page, 'Los Angeles', 'Denv'); await page.waitForTimeout(300);
    await page.fill('#rtToQ', 'Kansas City'); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(300); await snap('enterBefore'); await page.waitForTimeout(1600); await snap('enterAfter');
    await fromHome(page, 'Los Angeles', 'Denv'); await page.waitForTimeout(300);
    await page.fill('#rtToQ', 'Kansas City'); await page.click('#rtPlan'); await page.waitForTimeout(300); await snap('planBefore'); await page.waitForTimeout(1600); await snap('planAfter');
    fail = true; await fromHome(page, 'Los Angeles', 'Kansas City'); await page.waitForTimeout(300); await snap('failed');
    fail = false; delay = 8000; await fromHome(page, 'Los Angeles', 'Kansas City'); await page.waitForTimeout(5800); await snap('timeout');
    await ctx.close();
    const pending = x => !x.result && !x.preview && !x.toChosen && /^Checking the online map search for places called “Kansas City”/.test(x.msg);
    const asking = x => !x.result && !x.preview && !x.toChosen && /choose which “Kansas City”/i.test(x.msg) && x.focus === 'rtToQ' && x.list.some(t => /^Kansas City, Kansas/.test(t)) && x.list.some(t => /^Kansas City, MO/.test(t));
    const confirm = x => !x.result && !x.preview && !x.toChosen && /^The online map search didn’t answer, so there may be other places called “Kansas City”/.test(x.msg) && x.focus === 'rtToQ' && x.list.some(t => /^Kansas City, MO/.test(t));
    const bad = Object.entries({ handoffBefore: pending(r.handoffBefore), handoffAfter: asking(r.handoffAfter), handoffQuick: asking(r.handoffQuick), enterBefore: pending(r.enterBefore), enterAfter: asking(r.enterAfter), planBefore: pending(r.planBefore), planAfter: asking(r.planAfter), failed: confirm(r.failed), timeout: confirm(r.timeout) })
      .filter(([, v]) => !v).map(([k]) => `${k}: chose "${r[k].to}" (${r[k].toChosen}), planned ${r[k].result}, "${r[k].msg.slice(0, 60)}", list ${JSON.stringify(r[k].list)}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `hand-off, Enter and Plan: "${r.enterBefore.msg.slice(0, 45)}…" while the reply is late, nothing chosen or previewed; then "${r.planAfter.msg.slice(0, 40)}…" with ${r.planAfter.list.length} choices incl. Kansas City, Kansas; a failed search and one with no answer in 6 s → "${r.timeout.msg.slice(0, 45)}…"` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });
  await test('M02 · 1A review 2 · a reply to an earlier entry of the same text is ignored (query generation, not text); choosing "Kansas City, Kansas" or typing a full name plans; a state-qualified built-in name needs no search', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    let plan = {};
    await mapSearch(ctx, (q, n) => /^kansas city$/i.test(q) ? (plan[n] || { rows: [] }) : /^kansas city, kansas$/i.test(q) ? { rows: [['Kansas City', 'Kansas', 39.115, -94.627, 'city']], delay: 400 } : /^kansas city, mo$/i.test(q) ? { rows: [], delay: 5000 } : []); // "Kansas City, MO": the search answers only after 5 s
    const r = {};
    await page.click('header [data-view=home]'); await page.fill('#hpFrom', 'Los Angeles'); await page.fill('#hpTo', 'Kansas City'); // 1st entry: late reply naming Kansas, Kansas
    plan = { 1: { rows: [['Kansas City', 'Kansas', 39.115, -94.627, 'city']], delay: 1500 }, 2: { rows: [['Kansas City', 'Missouri', 39.1, -94.58, 'city']], delay: 2800 } };
    await page.click('#hpGo'); await page.waitForTimeout(300); await page.click('header [data-view=home]'); await page.fill('#hpTo', 'Kansas City'); await page.click('#hpGo'); // 2nd entry of the same text
    await page.waitForTimeout(1700); r.mid = await rtState(page); r.midList = await toList(page);
    await page.waitForTimeout(1600); r.end = await rtState(page);
    plan = { 3: { rows: [['Kansas City', 'Kansas', 39.115, -94.627, 'city']] } };
    await fromHome(page, 'Los Angeles', 'Kansas City'); await page.waitForTimeout(300);
    await page.locator('#rtToList li button', { hasText: 'Kansas City, Kansas' }).first().click(); await page.waitForTimeout(600); r.picked = await rtState(page);
    await fromHome(page, 'Los Angeles', 'Kansas City, MO'); r.qualified = await rtState(page);
    await fromHome(page, 'Los Angeles', 'Kansas City, Kansas'); await page.waitForTimeout(600); r.fullWeb = await rtState(page);
    await ctx.close();
    const bad = [];
    if (r.mid.toChosen || r.mid.result || r.midList.some(t => /Kansas City, Kansas/.test(t))) bad.push(`stale reply used: chose "${r.mid.to}" (${r.mid.toChosen}), list ${JSON.stringify(r.midList)}, "${r.mid.msg}"`);
    if (!(r.end.result && r.end.toChosen && r.end.to === 'Kansas City, MO')) bad.push(`after the current reply: chose "${r.end.to}", planned ${r.end.result}, "${r.end.msg}"`);
    if (!(r.picked.result && /^Kansas City, Kansas/.test(r.picked.to) && /Kansas City, Kansas/.test(r.picked.sum))) bad.push(`choosing Kansas City, Kansas: "${r.picked.to}", planned ${r.picked.result}`);
    if (!(r.qualified.result && r.qualified.to === 'Kansas City, MO')) bad.push(`"Kansas City, MO" with the search still running: "${r.qualified.to}", planned ${r.qualified.result}, "${r.qualified.msg}"`);
    if (!(r.fullWeb.result && /^Kansas City, Kansas/.test(r.fullWeb.to))) bad.push(`"Kansas City, Kansas": "${r.fullWeb.to}", planned ${r.fullWeb.result}, "${r.fullWeb.msg}"`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `earlier entry's late reply ignored (still "${r.mid.msg.slice(0, 40)}…"); current reply → Kansas City, MO planned; picked → "${r.picked.to}"; "Kansas City, MO" planned at once; "Kansas City, Kansas" → "${r.fullWeb.to}"` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });
  await test('M02 · 1A review 2 · Online mode off: no map-search request, built-in names still plan and the planner says what it searched; Springfield still asks. Editing a planned trip withdraws its preview and Start button; the saved trip still opens from Resume', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    let calls = 0; page.on('request', q => { if (/photon\.komoot\.io/.test(q.url())) calls++; });
    const r = {};
    await page.evaluate(() => lwSetOnline(false));
    await fromHome(page, 'Los Angeles', 'Kansas City'); r.off = await rtState(page); r.scope = await page.evaluate(() => { const e = document.getElementById('rtScope'); return e && !e.hidden ? e.textContent : ''; });
    await fromHome(page, 'Los Angeles', 'Springfield'); r.offSpr = await rtState(page); r.offList = await page.evaluate(() => document.getElementById('rtToList').textContent);
    r.calls = calls;
    await page.evaluate(() => lwSetOnline(true));
    await fromHome(page, 'Los Angeles', 'Denver'); await page.waitForTimeout(400); r.planned = await rtState(page); r.plannedPreview = await previewOn(page); r.scopeOn = await page.evaluate(() => document.getElementById('rtScope').hidden);
    await page.fill('#rtToQ', 'Kansas City'); await page.waitForTimeout(200); r.edited = await rtState(page); r.editedPreview = await previewOn(page);
    await page.click('header [data-view=home]'); await page.waitForTimeout(200); r.label = await page.evaluate(() => document.getElementById('homeResume').textContent);
    await page.click('#homeResume'); await page.waitForTimeout(900); r.resume = await rtState(page);
    await ctx.close();
    const bad = [];
    if (!(r.off.result && r.off.to === 'Kansas City, MO')) bad.push(`offline "Kansas City": "${r.off.to}", planned ${r.off.result}, "${r.off.msg}"`);
    if (!/built-in cities and Loreway places/.test(r.scope)) bad.push(`scope note "${r.scope}"`);
    if (!(!r.offSpr.result && /choose which/i.test(r.offSpr.msg) && /only built-in cities and Loreway places are searched/i.test(r.offList))) bad.push(`offline Springfield: planned ${r.offSpr.result}, "${r.offSpr.msg}", list "${r.offList.slice(-80)}"`);
    if (r.calls) bad.push(`${r.calls} map-search requests with Online mode off`);
    if (!(r.planned.result && r.plannedPreview && r.scopeOn)) bad.push(`online Denver plan: ${r.planned.result}, preview ${r.plannedPreview}, scope note hidden ${r.scopeOn}`);
    if (r.edited.result || r.editedPreview || r.edited.sum || /^#route=/.test(r.edited.hash)) bad.push(`after editing: preview ${r.editedPreview}, result ${r.edited.result}, summary "${r.edited.sum}", link "${r.edited.hash}"`);
    if (!/Los Angeles, CA → Denver, CO/.test(r.label) || !(r.resume.result && /Denver, CO/.test(r.resume.sum))) bad.push(`Resume: "${r.label}" → "${r.resume.sum}"`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `offline: Kansas City → Kansas City, MO with "${r.scope.slice(0, 40)}…", Springfield asks, 0 map-search requests; editing a planned LA → Denver trip hides its preview and Start; Resume still "${r.label.trim().slice(0, 60)}"` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });
  await test('M02 · 1A review · choosing a state wins over Near me: a late location reply or error is ignored, a finished Near me is switched off; Online mode off', async () => {
    const off = { lorewayV2Prefs: JSON.stringify({ role: 'Passenger', voice: 'auto', speed: '1', depth: 'full', online: false }) };
    const us = page => page.evaluate(() => ({ state: document.getElementById('usState').value, count: document.getElementById('usCount').textContent, btn: document.getElementById('usNear').textContent, on: document.getElementById('usNear').classList.contains('on'), busy: document.getElementById('usNear').disabled, tours: document.querySelectorAll('#usTours .usCaTour').length, q: document.getElementById('usQ').value }));
    const out = [];
    for (const late of ['answer', 'refuse']) {
      const { ctx, page, errors } = await open(APP, { width: 390, height: 844, init: inits(fakeGeo), storage: off });
      await page.click('#home [data-view=america]'); await page.waitForTimeout(900); await page.click('#usNear'); await page.waitForTimeout(100);
      await page.click('header [data-view=home]'); await page.fill('#hsQ', 'texas'); await page.click('#hsList [data-code=TX]'); await page.waitForTimeout(500);
      await page.evaluate(l => l === 'answer' ? window.__geo.answer(37.33, -121.89) : window.__geo.refuse(1), late); await page.waitForTimeout(400);
      const r = await us(page);
      if (errors.length || r.state !== 'TX' || !/^Texas · 18 places/.test(r.count) || r.on || r.busy || !/📍 Near me/.test(r.btn)) out.push(`late ${late}: state ${r.state}, "${r.count.slice(0, 40)}", button "${r.btn}"${r.busy ? ' (busy)' : ''}${errors.length ? ', error ' + errors[0] : ''}`);
      await ctx.close();
    }
    { const { ctx, page, errors } = await open(APP, { width: 390, height: 844, init: inits(fakeGeo), storage: off });
      await page.click('#home [data-view=america]'); await page.waitForTimeout(900); await page.click('#usNear'); await page.evaluate(() => window.__geo.answer(37.33, -121.89)); await page.waitForTimeout(400);
      const nearOn = await us(page);
      await page.click('header [data-view=home]'); await page.click('#hsList [data-code=CA]'); await page.waitForTimeout(500);
      const r = await us(page);
      const copy = await page.evaluate(() => { go('home'); document.getElementById('hsAll').scrollIntoView(); return { all: document.getElementById('hsAll').textContent, road: document.querySelector('#home .routeEntry').textContent }; });
      if (errors.length || !nearOn.on || r.state !== 'CA' || !/^California · 34 places/.test(r.count) || r.on || r.tours !== 3 || !/50 states, DC and 5 territories/.test(copy.all) || !/lower 48/i.test(copy.road))
        out.push(`finished Near me (${nearOn.on ? 'on' : 'off'}) then California: state ${r.state}, "${r.count.slice(0, 40)}", Near me on ${r.on}, tours ${r.tours}; "${copy.all}"; "${copy.road.trim().slice(0, 50)}"${errors.length ? ', error ' + errors[0] : ''}`);
      await ctx.close(); }
    return { ok: !out.length, detail: out.join(' | ') || 'Near me pending → Texas chosen → late answer and late refusal both ignored (Texas · 18 places, button reset); finished Near me → California chosen → Near me off, California · 34 places with its 3 tours; copy says "50 states, DC and 5 territories" and "Lower 48"' };
  });

  // ---- #50 · street addresses in From and To (owner-reported; Mike's acceptance criteria) ----
  // Public civic addresses only. The answers follow the shape of the live map search (Photon) captured on 20 Dec 2026.
  const PH = (o, lat, lon) => ({ properties: { countrycode: 'US', type: 'house', ...o }, geometry: { coordinates: [lon, lat] } });
  const AD = {
    laHall: PH({ osm_key: 'amenity', osm_value: 'townhall', name: 'Los Angeles City Hall', housenumber: '200', street: 'North Spring Street', city: 'Los Angeles', district: 'Downtown', locality: 'Civic Center', state: 'California', postcode: '90012' }, 34.0537, -118.24292),
    laDiner: PH({ osm_key: 'amenity', osm_value: 'restaurant', name: 'Homeboy Diner', housenumber: '200', street: 'North Spring Street', city: 'Los Angeles', state: 'California', postcode: '90012' }, 34.05367, -118.24303),
    ar: PH({ osm_key: 'building', osm_value: 'yes', housenumber: '200', street: 'North Spring Street', city: 'Fordyce', state: 'Arkansas', postcode: '71742' }, 33.81481, -92.41168),
    va: PH({ osm_key: 'building', osm_value: 'yes', housenumber: '200', street: 'North Spring Street', city: 'Falls Church', state: 'Virginia', postcode: '22046' }, 38.89026, -77.17997),
    ncEast: PH({ osm_key: 'building', osm_value: 'yes', housenumber: '200', street: 'East Spring Street', city: 'Seven Springs', state: 'North Carolina', postcode: '28578' }, 35.22712, -77.8447),
    sfHall: PH({ osm_key: 'amenity', osm_value: 'townhall', name: 'San Francisco City Hall', housenumber: '1', street: 'Dr. Carlton B. Goodlett Place', city: 'San Francisco', locality: 'Civic Center', state: 'California', postcode: '94102' }, 37.77929, -122.41926),
    sfStair: PH({ osm_key: 'information', osm_value: 'board', name: 'Staircase', housenumber: '1', street: 'Dr. Carlton B. Goodlett Place', city: 'San Francisco', state: 'California', postcode: '94102' }, 37.77923, -122.41922),
    wh: PH({ osm_key: 'office', osm_value: 'government', name: 'White House', housenumber: '1600', street: 'Pennsylvania Avenue Northwest', city: 'Washington', district: 'Ward 2', state: 'District of Columbia', postcode: '20500' }, 38.89764, -77.03655),
    // a street without the house number (what comes back when the number isn't known), and a different house number
    springSt: PH({ osm_key: 'highway', osm_value: 'secondary', type: 'street', name: 'North Spring Street', city: 'Los Angeles', state: 'California', postcode: '90012' }, 34.056, -118.243),
    // synthetic: two different addresses with the same street, number and town, one ZIP apart and a mile apart
    main1: PH({ osm_key: 'building', osm_value: 'yes', housenumber: '100', street: 'Main Street', city: 'Springfield', state: 'Illinois', postcode: '62701' }, 39.80, -89.65),
    main2: PH({ osm_key: 'building', osm_value: 'yes', housenumber: '100', street: 'Main Street', city: 'Springfield', state: 'Illinois', postcode: '62702' }, 39.815, -89.65),
    // #51 review: a numbered street and streets with no street word (public addresses)
    sev: PH({ osm_key: 'building', osm_value: 'yes', housenumber: '200', street: '7th Avenue', city: 'New York', state: 'New York', postcode: '10011' }, 40.7405, -73.9977),
    bway: PH({ osm_key: 'building', osm_value: 'yes', name: 'Bowling Green Offices', housenumber: '1', street: 'Broadway', city: 'New York', state: 'New York', postcode: '10004' }, 40.7055, -74.0136),
    emb: PH({ osm_key: 'building', osm_value: 'yes', housenumber: '100', street: 'The Embarcadero', city: 'San Francisco', state: 'California', postcode: '94105' }, 37.7932, -122.3924),
    // #52: a public New York civic building
    nyMuni: PH({ osm_key: 'building', osm_value: 'yes', name: 'David N. Dinkins Manhattan Municipal Building', housenumber: '1', street: 'Centre Street', city: 'New York', state: 'New York', postcode: '10007' }, 40.71303, -74.00347),
  };
  // byQuery(q, n) → features, or { features, delay } to answer late, or { abort: true }; every request URL is kept
  const addrSearch = async (ctx, byQuery) => { const urls = [], seen = {};
    await ctx.route('https://photon.komoot.io/api/**', async r => { const u = r.request().url(), q = new URL(u).searchParams.get('q') || ''; urls.push(u); seen[q] = (seen[q] || 0) + 1;
      let a = byQuery(q, seen[q]) || []; if (Array.isArray(a)) a = { features: a }; if (a.abort) return r.abort().catch(() => {}); if (a.delay) await new Promise(res => setTimeout(res, a.delay));
      r.fulfill({ contentType: 'application/json', body: JSON.stringify({ features: a.features }) }).catch(() => {}); });
    return urls; };
  const SPRING = q => /^200 n(orth)? spring st(reet)?$/i.test(q) || /^200 n spring st, ca$/i.test(q);
  const civic = q => { const n = q.toLowerCase();
    if (/^20[01] n(orth)? spring/.test(n) && /(los angeles|90012)/.test(n)) return [AD.laHall, AD.laDiner];
    if (/^200 n(orth)? spring/.test(n)) return [AD.laHall, AD.ar, AD.va, AD.laDiner, AD.ncEast];
    if (/^123 n spring/.test(n)) return [AD.springSt];
    if (/^1 d(octo)?r\.? carlton/.test(n)) return [AD.sfHall, AD.sfStair];
    if (/^1600 penn/.test(n)) return [AD.wh];
    if (/^100 main st/.test(n)) return [AD.main1, AD.main2];
    if (/^200 (7|7th|seventh) av/.test(n)) return [AD.sev];
    if (/^1 broadway/.test(n)) return [AD.bway];
    if (/^100 the embarcadero/.test(n)) return [AD.emb];
    if (/^1 centre st/.test(n)) return [AD.nyMuni];
    return []; };
  const st50 = page => page.evaluate(() => ({ from: rtFromQ.value, fromChosen: rtFromQ.classList.contains('chosen'), to: rtToQ.value, toChosen: rtToQ.classList.contains('chosen'),
    result: !document.getElementById('rtResult').hidden, msg: document.getElementById('rtLinkMsg').textContent, retry: !!document.getElementById('rtRetry') && !document.getElementById('rtRetry').hidden, sum: document.getElementById('rtSummary').textContent,
    focus: document.activeElement && document.activeElement.id, hash: decodeURIComponent(location.hash), saved: localStorage.getItem('lorewayRoute'), priv: !!document.getElementById('rtPrivNote') && !document.getElementById('rtPrivNote').hidden,
    google: document.getElementById('rtGoogle').getAttribute('href') || '', lists: [...document.querySelectorAll('#rtFromList li, #rtToList li')].map(l => l.textContent), ends: window.routeEnds ? JSON.stringify(window.routeEnds()) : '' }));
  const LA = '200 North Spring Street, Los Angeles, CA 90012', SF = '1 Dr. Carlton B. Goodlett Place, San Francisco, CA 94102';

  await test('#50 · full street addresses resolve in From and To from the home page and the planner (commas or none, ZIP, N/St/Dr/Pl/Ave/NW abbreviations; Enter and Plan), with the ZIP in the label and the returned coordinates as the endpoints', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 }); await addrSearch(ctx, civic);
    const r = {};
    await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102'); await page.waitForTimeout(900); r.home = await st50(page);
    await page.fill('#rtFromQ', '1600 Pennsylvania Ave NW Washington DC 20500'); await page.press('#rtFromQ', 'Enter'); await page.waitForTimeout(1200); r.enterFrom = await st50(page);
    await page.fill('#rtToQ', '200 N Spring St Los Angeles CA 90012'); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200); r.enterTo = await st50(page);
    await page.fill('#rtFromQ', '1 Doctor Carlton B Goodlett Place San Francisco 94102'); await page.fill('#rtToQ', '1600 Pennsylvania Avenue Northwest, Washington, District of Columbia'); await page.click('#rtPlan'); await page.waitForTimeout(1500); r.plan = await st50(page);
    await page.fill('#rtToQ', '200 N Spring St'); await page.focus('#rtToQ'); await page.waitForTimeout(1200); r.list = await st50(page);
    await ctx.close();
    const bad = [];
    if (!(r.home.result && r.home.from === LA && r.home.to === SF && r.home.sum.startsWith(LA + ' to ' + SF) && r.home.ends === '[[34.0537,-118.24292],[37.77929,-122.41926]]' && r.home.google.includes('origin=' + encodeURIComponent(LA)) && r.home.google.includes('destination=' + encodeURIComponent(SF))))
      bad.push(`home: "${r.home.from}" → "${r.home.to}", planned ${r.home.result}, "${r.home.msg.slice(0, 60)}", endpoints ${r.home.ends}, maps "${r.home.google.slice(0, 160)}"`);
    if (!(r.enterFrom.fromChosen && r.enterFrom.from === '1600 Pennsylvania Avenue Northwest, Washington, DC 20500')) bad.push(`Enter in From (no commas): "${r.enterFrom.from}" chosen ${r.enterFrom.fromChosen}, "${r.enterFrom.msg.slice(0, 60)}"`);
    if (!(r.enterTo.result && r.enterTo.to === LA)) bad.push(`Enter in To (no commas): "${r.enterTo.to}", planned ${r.enterTo.result}, "${r.enterTo.msg.slice(0, 60)}"`);
    if (!(r.plan.result && r.plan.from === SF && /^1600 Pennsylvania Avenue Northwest, Washington, DC 20500/.test(r.plan.to))) bad.push(`Plan (spelled out, ZIP only / state name only): "${r.plan.from}" → "${r.plan.to}", planned ${r.plan.result}, "${r.plan.msg.slice(0, 70)}"`);
    if (!(r.list.lists.some(t => t === LA + 'Address · Los Angeles City Hall') && r.list.lists.some(t => /^200 North Spring Street, Fordyce, AR 71742/.test(t)))) bad.push(`suggestions: ${JSON.stringify(r.list.lists)}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `home hand-off → "${r.home.sum.slice(0, 90)}…" (endpoints are the returned coordinates; the maps link carries the full address text); Enter and Plan resolve unpunctuated and spelled-out addresses; suggestions read "${LA} · Address · Los Angeles City Hall"` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#50 · an address is never guessed: no city or ZIP, a state alone, a different house number, a street without the number, or two addresses that both fit → the person chooses; same street and number in another city or ZIP is told apart; different addresses are never merged', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 }); await addrSearch(ctx, civic);
    const r = {}, typeTo = async (q, k) => { await page.fill('#rtToQ', q); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200); r[k] = await st50(page); };
    await fromHome(page, 'Denver', 'San Diego'); await page.waitForTimeout(600);
    await typeTo('200 N Spring St', 'noCity'); await typeTo('200 N Spring St, CA', 'stateOnly'); await typeTo('201 N Spring St, Los Angeles, CA 90012', 'otherNumber');
    await typeTo('100 Main St, Springfield, IL', 'twoFit'); await typeTo('100 Main St, Springfield, IL 62702', 'zipPicks');
    await typeTo('200 N Spring St, Fordyce, AR', 'otherCity'); await typeTo('200 N Spring St 22046', 'zipCity'); await typeTo('200 N Spring St, Falls Church', 'cityOnly');
    await typeTo('123 N Spring St, Los Angeles, CA 90012', 'partial');
    if (await page.$('#rtToList li button')) await page.click('#rtToList li button'); await page.waitForTimeout(900); r.partialChosen = await st50(page);
    await ctx.close();
    const asks = (x, re) => !x.toChosen && !x.result && re.test(x.msg) && x.focus === 'rtToQ';
    const bad = [];
    if (!(asks(r.noCity, /^Add the city or ZIP code to “200 N Spring St”/) && r.noCity.lists.filter(t => /^200 (North|East) Spring Street/.test(t)).length === 4)) bad.push(`no city: chosen ${r.noCity.toChosen}, "${r.noCity.msg.slice(0, 60)}", ${JSON.stringify(r.noCity.lists)}`);
    if (!asks(r.stateOnly, /^Add the city or ZIP code/)) bad.push(`state only: "${r.stateOnly.to}" chosen ${r.stateOnly.toChosen}, "${r.stateOnly.msg.slice(0, 60)}"`);
    if (!asks(r.otherNumber, /^No exact match for the address/)) bad.push(`201 vs 200: "${r.otherNumber.to}" chosen ${r.otherNumber.toChosen}, "${r.otherNumber.msg.slice(0, 60)}"`);
    if (!(asks(r.twoFit, /^More than one address matches/) && r.twoFit.lists.filter(t => /^100 Main Street, Springfield, IL 6270[12]Address/.test(t)).length === 2)) bad.push(`two 100 Main Streets: chosen ${r.twoFit.toChosen}, "${r.twoFit.msg.slice(0, 60)}", ${JSON.stringify(r.twoFit.lists)}`);
    if (!(r.zipPicks.toChosen && r.zipPicks.to === '100 Main Street, Springfield, IL 62702')) bad.push(`ZIP picks: "${r.zipPicks.to}" chosen ${r.zipPicks.toChosen}`);
    if (!(r.otherCity.toChosen && r.otherCity.to === '200 North Spring Street, Fordyce, AR 71742')) bad.push(`Fordyce: "${r.otherCity.to}" chosen ${r.otherCity.toChosen}, "${r.otherCity.msg.slice(0, 60)}"`);
    if (!(r.zipCity.toChosen && r.zipCity.to === '200 North Spring Street, Falls Church, VA 22046')) bad.push(`ZIP 22046: "${r.zipCity.to}" chosen ${r.zipCity.toChosen}`);
    if (!(r.cityOnly.toChosen && r.cityOnly.to === '200 North Spring Street, Falls Church, VA 22046')) bad.push(`city without a state: "${r.cityOnly.to}" chosen ${r.cityOnly.toChosen}, "${r.cityOnly.msg.slice(0, 60)}"`);
    if (!(asks(r.partial, /^No exact match for the address/) && r.partial.lists.some(t => /not an exact address/.test(t)))) bad.push(`street without number: chosen ${r.partial.toChosen}, "${r.partial.msg.slice(0, 60)}", ${JSON.stringify(r.partial.lists)}`);
    if (!(r.partialChosen.toChosen && r.partialChosen.result && r.partialChosen.priv && !r.partialChosen.hash && !r.partialChosen.saved)) bad.push(`choosing the street on purpose: chosen ${r.partialChosen.toChosen}, planned ${r.partialChosen.result}, private ${r.partialChosen.priv}, link "${r.partialChosen.hash}", saved ${!!r.partialChosen.saved}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `asks for: no city (4 distinct addresses listed, East Spring kept apart), a state alone, 201 vs 200, two 100 Main Streets (both listed, ZIPs shown); ZIP 62702 and "Fordyce, AR" and "22046" pick exactly; a street without the number is used only when chosen` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#50 · looking up, failure and Try again, no answer in 6 s, late answers after an edit, swapping and editing: the newest entry always wins and nothing stale is used', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    let mode = 'ok'; await addrSearch(ctx, q => mode === 'failAll' || (mode === 'fail' && /^\d/.test(q)) ? { abort: true } : mode === 'slow' ? { features: civic(q), delay: 1500 } : mode === 'never' && /^\d/.test(q) ? { features: civic(q), delay: 9000 } : civic(q));
    const r = {};
    mode = 'failAll'; await fromHome(page, 'Denver', '200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(400); r.failedCity = await st50(page);
    mode = 'fail'; await fromHome(page, 'Denver', '200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(400); r.failed = await st50(page);
    mode = 'ok'; if (r.failed.retry) await page.click('#rtRetry'); else await page.evaluate(() => document.getElementById('rtPlan').click()); await page.waitForTimeout(1200); r.retried = await st50(page); // an old build has no Try again
    mode = 'never'; await fromHome(page, 'Denver', '1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102'); await page.waitForTimeout(400); r.waiting = await st50(page); await page.focus('#rtToQ'); await page.waitForTimeout(150); r.waitingList = (await st50(page)).lists; await page.waitForTimeout(6000); r.noAnswer = await st50(page);
    mode = 'slow'; await fromHome(page, 'Denver', '200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(300);
    await page.fill('#rtToQ', '1600 Pennsylvania Ave NW, Washington, DC 20500'); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(2600); r.edited = await st50(page);
    mode = 'ok'; await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102'); await page.waitForTimeout(900);
    await page.evaluate(() => document.getElementById('rtSwap').click()); await page.waitForTimeout(900); r.swapped = await st50(page);
    await page.fill('#rtToQ', '1600 Pennsylvania'); await page.waitForTimeout(300); r.editing = await st50(page);
    await ctx.close();
    const bad = [];
    if (!(!r.failedCity.fromChosen && r.failedCity.retry && /^The online map search didn’t answer, so there may be other places called “Denver”/.test(r.failedCity.msg))) bad.push(`both searches failed: Denver chosen ${r.failedCity.fromChosen}, retry ${r.failedCity.retry}, "${r.failedCity.msg.slice(0, 60)}"`);
    if (!(!r.failed.toChosen && !r.failed.result && r.failed.retry && /^The online map search didn’t answer, so the address “200 N Spring St, Los Angeles, CA 90012” couldn’t be looked up/.test(r.failed.msg))) bad.push(`failed: chosen ${r.failed.toChosen}, retry button ${r.failed.retry}, "${r.failed.msg.slice(0, 70)}"`);
    if (!(r.retried.result && r.retried.to === LA && !r.retried.retry && !r.retried.msg)) bad.push(`Try again: "${r.retried.to}", planned ${r.retried.result}, "${r.retried.msg.slice(0, 60)}"`);
    if (!(!r.waiting.toChosen && /^Looking up the address/.test(r.waiting.msg) && r.waitingList.includes('Searching the online map…'))) bad.push(`while looking up: "${r.waiting.msg.slice(0, 60)}", ${JSON.stringify(r.waitingList)}`);
    if (!(!r.noAnswer.toChosen && !r.noAnswer.result && r.noAnswer.retry && /^The online map search didn’t answer/.test(r.noAnswer.msg))) bad.push(`no answer in 6 s: chosen ${r.noAnswer.toChosen}, "${r.noAnswer.msg.slice(0, 60)}"`);
    if (!(r.edited.result && r.edited.to === '1600 Pennsylvania Avenue Northwest, Washington, DC 20500')) bad.push(`late answer after an edit: "${r.edited.to}", planned ${r.edited.result}, "${r.edited.msg.slice(0, 60)}"`);
    if (!(r.swapped.result && r.swapped.from === SF && r.swapped.to === LA && r.swapped.sum.startsWith(SF + ' to ' + LA) && !r.swapped.hash && !r.swapped.saved)) bad.push(`swap: "${r.swapped.from}" → "${r.swapped.to}", planned ${r.swapped.result}, link "${r.swapped.hash}", saved ${!!r.swapped.saved}`);
    if (r.editing.result || r.editing.toChosen || r.editing.sum) bad.push(`editing a planned address trip: preview ${r.editing.result}, summary "${r.editing.sum}"`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `failure → "${r.failed.msg.slice(0, 55)}…" + Try again → planned; "Looking up the address…" and "Searching the online map…" while waiting; no answer in 6 s → failure message; an older late reply never overrides the edited box; swap keeps both exact addresses; editing withdraws the preview` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#50 · privacy and Online mode: the notice says what is sent before anything is typed; no position or bias is sent; a trip with a street address is not put in the link or saved (old links and saved trips too); Online mode off sends nothing and explains addresses need it', async () => {
    const r = {};
    { const { ctx, page, errors } = await open(APP + '#route=lax-den-50', { width: 390, height: 844 }); const urls = await addrSearch(ctx, civic);
      r.cityHash = await page.evaluate(() => location.hash); r.notice = await page.evaluate(() => { const e = document.getElementById('rtGeoNote'); return e && !e.hidden ? e.textContent : ''; });
      await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102'); await page.waitForTimeout(900); r.addr = await st50(page);
      await page.click('header [data-view=home]'); await page.waitForTimeout(200); r.resume = await page.evaluate(() => !document.getElementById('homeResume').hidden);
      r.urls = urls.slice(); r.errors = errors.slice(); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP + '#route=@34.0537,-118.2429,200%20North%20Spring%20Street%2C%20Los%20Angeles%2C%20California~sfo~50~', { width: 390, height: 844 }); await addrSearch(ctx, civic);
      r.oldLink = await st50(page); r.errors.push(...errors); await ctx.close(); }
    { const old = { lorewayRoute: JSON.stringify({ a: '@34.0537,-118.2429,' + encodeURIComponent('200 North Spring Street, Los Angeles, California'), b: 'sfo', w: '50', v: '' }) };
      const { ctx, page, errors } = await open(APP, { width: 390, height: 844, storage: old }); r.oldSaved = await page.evaluate(() => ({ resume: !document.getElementById('homeResume').hidden, saved: localStorage.getItem('lorewayRoute') })); r.errors.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP, { width: 390, height: 844 }); const urls = await addrSearch(ctx, civic);
      await page.evaluate(() => lwSetOnline(false)); await fromHome(page, 'Denver', '200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(900); r.off = await st50(page);
      r.offNotes = await page.evaluate(() => ({ scope: document.getElementById('rtScope').hidden ? '' : document.getElementById('rtScope').textContent, geo: !!document.getElementById('rtGeoNote') && !document.getElementById('rtGeoNote').hidden }));
      r.offCalls = urls.length; r.errors.push(...errors); await ctx.close(); }
    const bad = [];
    if (!/^#route=lax~den~50/.test(r.cityHash)) bad.push(`a city trip link still works: "${r.cityHash}"`);
    if (!(/sent there/.test(r.notice) && /Photon/.test(r.notice) && /device location is never sent/i.test(r.notice) && /lower 48/.test(r.notice))) bad.push(`notice before typing: "${r.notice}"`);
    if (!r.urls.length || r.urls.some(u => { const p = new URL(u).searchParams; return [...p.keys()].sort().join() !== 'bbox,lang,limit,q'; })) bad.push(`map-search requests: ${JSON.stringify(r.urls.map(u => new URL(u).search.slice(0, 80)))}`);
    if (!(r.addr.result && r.addr.priv && !r.addr.hash && !r.addr.saved && !r.resume)) bad.push(`address trip: planned ${r.addr.result}, note ${r.addr.priv}, link "${r.addr.hash}", saved ${!!r.addr.saved}, Resume shown ${r.resume}`);
    if (!(r.oldLink.result && /^200 North Spring Street, Los Angeles, California to San Francisco, CA/.test(r.oldLink.sum) && !r.oldLink.hash && !r.oldLink.saved && r.oldLink.priv)) bad.push(`old link with an address: planned ${r.oldLink.result}, "${r.oldLink.sum.slice(0, 60)}", link "${r.oldLink.hash}", saved ${!!r.oldLink.saved}`);
    if (r.oldSaved.resume || r.oldSaved.saved) bad.push(`old saved address trip: Resume shown ${r.oldSaved.resume}, still saved ${!!r.oldSaved.saved}`);
    if (!(r.offCalls === 0 && !r.off.toChosen && !r.off.result && /^Street addresses need Online mode/.test(r.off.msg) && /Street addresses need Online mode/.test(r.offNotes.scope) && !r.offNotes.geo)) bad.push(`Online mode off: ${r.offCalls} requests, chosen ${r.off.toChosen}, "${r.off.msg.slice(0, 60)}", scope "${r.offNotes.scope}", notice shown ${r.offNotes.geo}`);
    return { ok: !r.errors.length && !bad.length, detail: bad.join(' | ') || `notice "${r.notice.slice(0, 60)}…"; map-search requests carry only q, limit, lang and bbox; address trip: no link, not saved, no Resume, note shown; old address link and old saved address trip are not kept; Online mode off: 0 requests, "${r.off.msg.slice(0, 50)}…"` + (r.errors.length ? ' | errors: ' + r.errors.join('; ') : '') };
  });


  // ---- #58 review · one part differs: say which, let the person decide, never choose it for them (public addresses) ----
  await test('#58 review · a different ZIP code, direction or highway type is named and never chosen for the person; the person can still choose it', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    const H = (housenumber, street, city, state, postcode, lat, lon) => PH({ osm_key: 'building', osm_value: 'yes', housenumber, street, city, state, postcode }, lat, lon);
    const hits = { '4 j': [H('4', 'Jersey Street', 'Boston', 'Massachusetts', '02115', 42.3467, -71.0985)], '264': [H('2648', 'West Grand Boulevard', 'Detroit', 'Michigan', '48200', 42.3641, -83.0885)],
      '200': [H('200', 'South Spring Street', 'Los Angeles', 'California', '90012', 34.0520, -118.2465)], '992': [H('9922', 'West Front Street', 'Empire', 'Michigan', '49630', 44.8117, -86.0600)],
      '365': [H('3655', 'US Highway 211 West', 'Luray', 'Virginia', '22835', 38.6640, -78.4900)], '130': [H('13000', 'Highway 244', 'Keystone', 'South Dakota', '57751', 43.8770, -103.4560)] };
    await addrSearch(ctx, q => hits[q.toLowerCase().slice(0, 3)] || []);
    await fromHome(page, 'Denver', 'San Diego'); await page.waitForTimeout(600);
    const bad = [], cases = [['4 Jersey St, Boston, MA 02215', 'ZIP code 02115, not 02215'], ['2648 W Grand Blvd, Detroit, MI 48208', 'ZIP code 48200, not 48208'], ['200 N Spring St, Los Angeles, CA 90012', 'listed as South Spring Street'],
      ['9922 Front St, Empire, MI 49630', 'listed as West Front Street'], ['3655 US Highway 211 E, Luray, VA 22835', 'listed as US Highway 211 West'], ['13000 SD Highway 244, Keystone, SD 57751', 'listed as Highway 244']];
    for (const [q, why] of cases) { await page.fill('#rtToQ', q); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200); const r = await st50(page);
      if (r.toChosen || r.result || r.focus !== 'rtToQ' || !r.msg.includes('it’s different: ' + why) || !r.lists.some(t => t.includes('Different: ' + why))) bad.push(`"${q}": chosen ${r.toChosen}, planned ${r.result}, "${r.msg.slice(0, 160)}", ${JSON.stringify(r.lists)}`); }
    await page.fill('#rtToQ', cases[0][0]); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200); if (await page.$('#rtToList li button')) await page.click('#rtToList li button'); await page.waitForTimeout(900); const c = await st50(page);
    if (!(c.toChosen && c.result && c.to === '4 Jersey Street, Boston, MA 02115' && !c.msg && !c.hash && !c.saved)) bad.push(`choosing it on purpose: "${c.to}", planned ${c.result}, message "${c.msg.slice(0, 80)}", link "${c.hash}", saved ${!!c.saved}`);
    await ctx.close(); return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || '6 single differences named in the message and the list, none chosen; choosing the Boston one on purpose plans it with its listed ZIP, privately' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  // ---- #70 · one slip of the keyboard: the map's spelling is named, never chosen for the person (public library address) ----
  await test('address search · one word spelled differently ("Hutnsville") is named with the map’s spelling, listed first and never chosen; four-letter words, two slips and a word one slip from two map words are not offered (#70)', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    const lib = PH({ osm_key: 'amenity', osm_value: 'library', housenumber: '915', street: 'Monroe Street', city: 'Huntsville', state: 'Alabama', postcode: '35801' }, 34.7278, -86.5853);
    const town = { properties: { countrycode: 'US', osm_key: 'place', osm_value: 'city', type: 'city', name: 'Huntsville', state: 'Alabama' }, geometry: { coordinates: [-86.5861, 34.7304] } };
    await addrSearch(ctx, q => /^915 /.test(q) ? [town, lib] : []);
    await fromHome(page, 'Denver', 'San Diego'); await page.waitForTimeout(600);
    const bad = [], cases = [['915 Monroe St, Hutnsville, AL 35801', 'spelled Huntsville, not Hutnsville'], ['915 Mnoroe St, Huntsville, AL 35801', 'spelled Monroe, not Mnoroe'], ['915 Monroe St, Huntsvile, AL', 'spelled Huntsville, not Huntsvile']];
    for (const [q, why] of cases) { await page.fill('#rtToQ', q); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200); const r = await st50(page);
      if (r.toChosen || r.result || r.focus !== 'rtToQ' || !r.msg.includes('it’s different: ' + why) || !(r.lists[0] || '').includes('Different: ' + why)) bad.push(`"${q}": chosen ${r.toChosen}, planned ${r.result}, "${r.msg.slice(0, 160)}", ${JSON.stringify(r.lists)}`); }
    await page.fill('#rtToQ', cases[0][0]); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200); if (await page.$('#rtToList li button')) await page.click('#rtToList li button'); await page.waitForTimeout(900); const c = await st50(page);
    if (!(c.toChosen && c.result && c.to === '915 Monroe Street, Huntsville, AL 35801' && !c.msg && !c.hash && !c.saved)) bad.push(`choosing it on purpose: "${c.to}", planned ${c.result}, message "${c.msg.slice(0, 80)}", link "${c.hash}", saved ${!!c.saved}`);
    const u = await page.evaluate(() => { const { addrWhy, near1 } = routeAddr, out = [], e = (hn, street, city, postcode) => ({ addr: true, hn, street, city, st: 'AL', postcode });
      for (const [a, b, want] of [['hutnsville', 'huntsville', true], ['huntsvile', 'huntsville', true], ['monroee', 'monroe', true], ['monrow', 'monroe', true], ['mnoroe', 'monroe', true],
        ['mian', 'main', false], ['hutnsvlile', 'huntsville', false], ['monroe', 'monroe', false], ['monore', 'moneer', false], ['main1', 'maina', false]]) if (near1(a, b) !== want) out.push(`near1("${a}", "${b}") ${!want}`);
      const L = e('915', 'Monroe Street', 'Huntsville', '35801');
      for (const q of ['915 Mnoroe St, Hutnsville, AL 35801', '915 Monroe St, Hutnsville, AL 35802', '917 Monroe St, Hutnsville, AL 35801', '915 Monroe St, Huntsville, AL 35801'])
        if (addrWhy(q, L)) out.push(`"${q}": "${addrWhy(q, L)}"`); // two slips; a slip and another ZIP code; a slip and another number; no difference at all
      if (addrWhy('12 Mian St, Salem, AL 36000', e('12', 'Main Street', 'Salem', '36000'))) out.push('a four-letter word is named');
      if (addrWhy('5 Brooke Brooks Rd, Salem, AL 36000', e('5', 'Brook Brooks Road', 'Salem', '36000'))) out.push('a word one slip from two map words is guessed');
      return out; });
    await ctx.close(); bad.push(...u);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || '3 single slips named with the map’s spelling, listed ahead of the town and not chosen; choosing it on purpose plans it privately; 10 word pairs and 6 refusals checked' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#58 review · matching: SD Highway = State Highway inside South Dakota only, the usual USPS street words, and nothing else loosened; several places at one address are named as that', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    const N = (name, lat, lon) => PH({ osm_key: 'amenity', osm_value: 'restaurant', name, housenumber: '600', street: 'East Grand Avenue', city: 'Chicago', state: 'Illinois', postcode: '60611' }, lat, lon);
    await addrSearch(ctx, q => /^600/.test(q) ? [N('Pier East', 41.8911, -87.6026), N('Pier West', 41.8919, -87.6091)] : []);
    const bad = await page.evaluate(() => { const e = (hn, street, city, st, postcode) => ({ addr: true, hn, street, city, st, postcode }), out = [];
      const T = [['13000 SD Highway 244, Keystone, SD 57751', ['13000', 'State Highway 244', 'Keystone', 'SD', '57751'], 'exact'], ['1000 US Route 36, Estes Park, CO', ['1000', 'US Highway 36', 'Estes Park', 'CO', '80517'], 'exact'],
        ['12 Fox Run Cv, Austin, TX 78701', ['12', 'Fox Run Cove', 'Austin', 'TX', '78701'], 'exact'], ['8 Pine Rdg, Salem, OR', ['8', 'Pine Ridge', 'Salem', 'OR', '97301'], 'exact'], ['5 Oak Hollow Trce, Salem, OR', ['5', 'Oak Holw Trace', 'Salem', 'OR', '97301'], 'exact'],
        ['13000 SD Highway 244, Keystone, SD 57751', ['13000', 'US Highway 244', 'Keystone', 'SD', '57751'], ''], ['13000 SD Highway 244, Keystone, SD 57751', ['13000', 'Highway 244', 'Keystone', 'SD', '57751'], ''], ['9 County Road 5, Salem, OR', ['9', 'State Highway 5', 'Salem', 'OR', '97301'], ''],
        ['12 Fox Run Cv, Austin, TX 78701', ['12', 'Fox Run Court', 'Austin', 'TX', '78701'], ''], ['4 Jersey St, Boston, MA 02215', ['4', 'Jersey Street', 'Boston', 'MA', '02115'], ''], ['1 Main St, Kansas City, MO', ['1', 'Main Street', 'Kansas City', 'KS', '66101'], ''], ['200 N Spring St, Los Angeles, CA 90012', ['200', 'South Spring Street', 'Los Angeles', 'CA', '90012'], '']];
      for (const [q, a, want] of T) { const got = routeAddr.addrFit(q, e(...a)); if (got !== want) out.push(`"${q}" and "${a[1]}, ${a[2]} ${a[4]}": "${got}", expected "${want}"`); }
      if (routeAddr.addrWhy && routeAddr.addrWhy('200 N Spring St, Los Angeles, CA 90012', e('200', 'South Spring Street', 'Los Angeles', 'CA', '90013'))) out.push('two differences are offered as one'); return out; });
    await fromHome(page, 'Denver', '600 E Grand Ave, Chicago, IL 60611'); await page.waitForTimeout(900); const r = await st50(page); await ctx.close();
    if (!(!r.toChosen && !r.result && /^Several places share the address “600 E Grand Ave/.test(r.msg) && r.lists.some(t => /Pier East/.test(t)) && r.lists.some(t => /Pier West/.test(t)))) bad.push(`one address, two places: chosen ${r.toChosen}, "${r.msg.slice(0, 90)}", ${JSON.stringify(r.lists)}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || '5 equal spellings match, 7 different claims don’t; "Several places share the address…" lists both by name' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#59 review · directions and state abbreviations are never confused: Northeast is not Nebraska, Mount is not Montana, Court is not Connecticut; every pair of directions and highway types matches only itself', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
    await addrSearch(ctx, q => /^77/.test(q) ? [PH({ osm_key: 'building', osm_value: 'yes', housenumber: '77', street: 'State Highway 2', city: 'Sampleton', state: 'Nebraska', postcode: '68000' }, 41.1, -99.1)] : []);
    const r = await page.evaluate(() => { const { addrFit, addrWhy } = routeAddr, out = []; let n = 0;
      const e = (street, st) => ({ addr: true, hn: '77', street, city: 'Sampleton', st, postcode: '68000' }), q = (s, st) => `77 ${s}, Sampleton, ${st} 68000`;
      const is = (typed, listed, st, want) => { n++; const got = addrFit(q(typed, st), e(listed, st)); if ((got === 'exact') !== want) out.push(`${st}: "${typed}" and "${listed}": "${got}"`); };
      // named cases
      for (const [a, b, st, want] of [['Northeast Highway 2', 'State Highway 2', 'NE', false], ['State Highway 2', 'Northeast Highway 2', 'NE', false], ['NE Highway 2', 'State Highway 2', 'NE', false], ['NE Highway 2', 'Northeast Highway 2', 'NE', false], ['NE Highway 2', 'NE Highway 2', 'NE', true], ['Northeast Highway 2', 'Northeast Highway 2', 'NE', true],
        ['NE Highway 2', 'Northeast Highway 2', 'IA', true], ['Northeast Route 2', 'State Route 2', 'NE', false], ['Mount Highway 2', 'State Highway 2', 'MT', false], ['MT Highway 2', 'State Highway 2', 'MT', true], ['Court Highway 2', 'State Highway 2', 'CT', false], ['CT Route 2', 'State Route 2', 'CT', true], ['CT Route 2', 'State Highway 2', 'CT', true],
        ['CO Highway 9', 'State Highway 9', 'CO', false], ['CO Highway 9', 'County Highway 9', 'CO', false], ['CO Highway 9', 'CO Highway 9', 'CO', true], ['SD Highway 2', 'State Highway 2', 'NE', false], ['N SD Highway 244', 'North State Highway 244', 'SD', true], ['N SD Highway 244', 'State Highway 244', 'SD', false]]) is(a, b, st, want);
      // every direction before and after a street, against every other
      const D = [['', ''], ['N', 'North'], ['S', 'South'], ['E', 'East'], ['W', 'West'], ['NE', 'Northeast'], ['NW', 'Northwest'], ['SE', 'Southeast'], ['SW', 'Southwest']], j = (...a) => a.filter(Boolean).join(' ');
      for (const a of D) for (const b of D) for (const c of D) for (const d of D) { is(j(a[0], 'Spring St', b[0]), j(c[1], 'Spring Street', d[1]), 'NE', a === c && b === d);
        const w = addrWhy(q(j(a[0], 'Spring St', b[0]), 'NE'), e(j(c[1], 'Spring Street', d[1]), 'NE')), k = (a !== c) + (b !== d); if (!!w !== (k === 1)) out.push(`${k} direction(s) differ, "${j(a[0], 'Spring St', b[0])}" and "${j(c[1], 'Spring Street', d[1])}": "${w}"`); }
      // every direction word and highway type before a numbered highway, against every other, in every state
      const ST = 'AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' '), W = ['', 'State', 'US', 'County', 'Mount', 'Court', ...D.slice(1).map(x => x[1])];
      for (const st of ST) { for (const a of W) for (const b of W) is(j(a, 'Highway 2'), j(b, 'Highway 2'), st, a === b); for (const b of W) is(st + ' Highway 2', j(b, 'Highway 2'), st, b === 'State' && st !== 'NE' && st !== 'CO'); }
      return { n, out: out.slice(0, 8), bad: out.length }; });
    const bad = r.bad ? [`${r.bad} wrong of ${r.n}: ${r.out.join(' | ')}`] : [];
    await fromHome(page, 'Denver', '77 Northeast Highway 2, Sampleton, NE 68000'); await page.waitForTimeout(900); const p = await st50(page); await ctx.close();
    if (p.toChosen || p.result || !/^No exact match/.test(p.msg)) bad.push(`in the planner: chosen ${p.toChosen}, planned ${p.result}, "${p.msg.slice(0, 90)}"`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `${r.n} made-up pairs compared, each matches only itself; one direction differing is named, two are not offered as a near match; the planner refuses Northeast for State` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#51 review · old links and saved trips whose name is an address without a street word ("1 Broadway, New York, NY", "100 The Embarcadero, San Francisco, CA", older full-state labels) are private: opened but not linked, saved or offered as Resume; an ordinary place link still is', async () => {
    const names = ['1 Broadway, New York, NY', '100 The Embarcadero, San Francisco, CA', '1 Broadway, New York, New York', '200 7th Avenue, New York, New York'], out = [], errs = [];
    const tokOf = (lat, lon, n) => '@' + lat + ',' + lon + ',' + encodeURIComponent(n);
    const coords = { '1 Broadway': [40.7055, -74.0136], '100 The Embarcadero': [37.7932, -122.3924], '200 7th Avenue': [40.7405, -73.9977] };
    for (const n of names) {
      const [lat, lon] = coords[n.split(',')[0]];
      { const { ctx, page, errors } = await open(APP + '#route=' + tokOf(lat, lon, n) + '~den~50~', { width: 390, height: 844 }); await addrSearch(ctx, civic);
        const r = await st50(page); errs.push(...errors);
        if (!(r.result && r.sum.startsWith(n + ' to Denver, CO') && r.priv && !r.hash && !r.saved)) out.push(`link "${n}": planned ${r.result}, "${r.sum.slice(0, 50)}", note ${r.priv}, link "${r.hash}", saved ${!!r.saved}`);
        await ctx.close(); }
      { const saved = { lorewayRoute: JSON.stringify({ a: 'den', b: tokOf(lat, lon, n), w: '50', v: '' }) };
        const { ctx, page, errors } = await open(APP, { width: 390, height: 844, storage: saved }); errs.push(...errors);
        const r = await page.evaluate(() => ({ resume: !document.getElementById('homeResume').hidden, saved: localStorage.getItem('lorewayRoute') }));
        if (r.resume || r.saved) out.push(`saved "${n}": Resume shown ${r.resume}, still saved ${!!r.saved}`);
        await ctx.close(); }
    }
    { const place = { lorewayRoute: JSON.stringify({ a: 'den', b: tokOf(36.0544, -112.1401, 'Grand Canyon National Park, AZ'), w: '50', v: '' }) };
      const { ctx, page, errors } = await open(APP, { width: 390, height: 844, storage: place }); errs.push(...errors);
      const r = await page.evaluate(() => ({ label: document.getElementById('homeResume').hidden ? '' : document.getElementById('homeResume').textContent }));
      if (!/Denver, CO → Grand Canyon National Park, AZ/.test(r.label)) out.push(`ordinary saved place no longer offered: "${r.label}"`);
      await ctx.close(); }
    return { ok: !errs.length && !out.length, detail: out.join(' | ') || `${names.length} legacy address names: each link opens and plans, then the link is cleared, nothing is saved and the private note shows; each saved copy is removed and Resume hidden; an ordinary saved place (Grand Canyon) is still offered` + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  await test('#51 review · numbered streets ("200 7 Avenue", "7th Ave", "Seventh Avenue") and streets with no street word ("1 Broadway", "100 The Embarcadero") resolve; a stray number is never dropped ("… 99, …" asks), a marked unit is ("Ste 100", "# 4"); "New York" or "Washington" alone reads as the town', async () => {
    const { ctx, page, errors } = await open(APP, { width: 390, height: 844 }); await addrSearch(ctx, civic);
    const r = {}, typeTo = async (q, k) => { await page.fill('#rtToQ', q); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200); r[k] = await st50(page); };
    await fromHome(page, '1 Broadway, New York, NY', '100 The Embarcadero, San Francisco, CA'); await page.waitForTimeout(900); r.home = await st50(page);
    await fromHome(page, 'Denver', 'San Diego'); await page.waitForTimeout(600);
    await typeTo('200 7 Avenue, New York, NY', 'num'); await typeTo('200 Seventh Ave New York 10011', 'word'); await typeTo('200 7th Avenue, New York', 'cityOnly');
    await typeTo('200 7 Avenue 99, New York, NY', 'stray'); await typeTo('200 N Spring St 99, Los Angeles, CA 90012', 'stray2');
    await typeTo('200 N Spring St Ste 100, Los Angeles, CA 90012', 'unit'); await typeTo('200 N Spring St # 4, Los Angeles, CA 90012', 'hash');
    await typeTo('1600 Pennsylvania Ave NW, Washington', 'dc');
    await ctx.close();
    const SEV = '200 7th Avenue, New York, NY 10011', bad = [];
    if (!(r.home.result && r.home.from === '1 Broadway, New York, NY 10004' && r.home.to === '100 The Embarcadero, San Francisco, CA 94105' && r.home.priv && !r.home.hash && !r.home.saved)) bad.push(`home 1 Broadway → The Embarcadero: "${r.home.from}" → "${r.home.to}", planned ${r.home.result}, "${r.home.msg.slice(0, 60)}", link "${r.home.hash}", saved ${!!r.home.saved}`);
    for (const k of ['num', 'word', 'cityOnly']) if (!(r[k].toChosen && r[k].to === SEV)) bad.push(`${k}: "${r[k].to}" chosen ${r[k].toChosen}, "${r[k].msg.slice(0, 60)}"`);
    for (const k of ['stray', 'stray2']) if (r[k].toChosen || r[k].result || !/^No exact match for the address/.test(r[k].msg)) bad.push(`${k} (stray number): "${r[k].to}" chosen ${r[k].toChosen}, "${r[k].msg.slice(0, 60)}"`);
    for (const k of ['unit', 'hash']) if (!(r[k].toChosen && r[k].to === LA)) bad.push(`${k} (marked unit): "${r[k].to}" chosen ${r[k].toChosen}, "${r[k].msg.slice(0, 60)}"`);
    if (!(r.dc.toChosen && r.dc.to === '1600 Pennsylvania Avenue Northwest, Washington, DC 20500')) bad.push(`"…, Washington": "${r.dc.to}" chosen ${r.dc.toChosen}, "${r.dc.msg.slice(0, 60)}"`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `1 Broadway → 100 The Embarcadero planned (private); "200 7 Avenue", "Seventh Ave … 10011" and "7th Avenue, New York" → ${SEV}; "… 99, …" asks (twice); "Ste 100" and "# 4" resolve; "…, Washington" → the White House address` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#51 review 2 · a received shared start can never put a typed address into the link: one guarded writer for every #route= link; the share box isn\'t offered on a street-address trip, and forcing it changes nothing; ordinary shared-start removal still works; the note says Maps links send the chosen endpoints', async () => {
    const r = {}, errs = [], SH = '@34.05,-118.24,Shared%20start%20point';
    const SFTOK = '@37.7793,-122.4193,' + encodeURIComponent('1 Dr. Carlton B. Goodlett Place, San Francisco, California');
    const forceUntick = page => page.evaluate(() => { const c = document.getElementById('rtShare'); c.checked = false; c.dispatchEvent(new Event('change')); });
    const shareShown = page => page.evaluate(() => !document.getElementById('rtShareWrap').hidden);
    // (a) an old link: shared approximate start → a typed street address
    { const { ctx, page, errors } = await open(APP + '#route=' + SH + '~' + SFTOK + '~50~', { width: 390, height: 844 }); await addrSearch(ctx, civic);
      r.aOpen = await st50(page); r.aShare = await shareShown(page); await forceUntick(page); await page.waitForTimeout(300); r.aUntick = await st50(page); errs.push(...errors); await ctx.close(); }
    // (b) an ordinary received shared-start link, destination then edited to a street address and planned
    { const { ctx, page, errors } = await open(APP + '#route=' + SH + '~den~50~', { width: 390, height: 844 }); await addrSearch(ctx, civic);
      r.bOpenShare = await shareShown(page);
      await page.fill('#rtToQ', '1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102'); await page.click('#rtPlan'); await page.waitForTimeout(1200);
      r.bPlan = await st50(page); r.bShare = await shareShown(page); await forceUntick(page); await page.waitForTimeout(300); r.bUntick = await st50(page);
      r.note = await page.evaluate(() => document.getElementById('rtPrivNote').textContent); errs.push(...errors); await ctx.close(); }
    // (c) unchanged: removing a received shared start from an ordinary trip still rewrites its link without the start
    { const { ctx, page, errors } = await open(APP + '#route=' + SH + '~den~50~', { width: 390, height: 844 });
      await page.click('#rtShare'); await page.waitForTimeout(300); r.c = await st50(page); errs.push(...errors); await ctx.close(); }
    const src = fs.readFileSync(path.join(ROOT, 'dist/route.js'), 'utf8'), writers = (src.match(/'#route='\s*\+/g) || []).length, replaces = (src.match(/history\.replaceState/g) || []).length;
    const clean = x => !x.hash && !x.saved, bad = [];
    if (!(r.aOpen.result && /^Shared start point to 1 Dr\. Carlton B\. Goodlett Place/.test(r.aOpen.sum) && clean(r.aOpen) && !r.aShare)) bad.push(`(a) opened: planned ${r.aOpen.result}, link "${r.aOpen.hash}", saved ${!!r.aOpen.saved}, share box offered ${r.aShare}`);
    if (!clean(r.aUntick)) bad.push(`(a) after forcing the share box off: link "${r.aUntick.hash}", saved ${!!r.aUntick.saved}`);
    if (!(r.bOpenShare && r.bPlan.result && r.bPlan.to === SF && clean(r.bPlan) && !r.bShare)) bad.push(`(b) edited to an address: offered first ${r.bOpenShare}, planned ${r.bPlan.result} "${r.bPlan.to}", link "${r.bPlan.hash}", saved ${!!r.bPlan.saved}, share box still offered ${r.bShare}`);
    if (!clean(r.bUntick)) bad.push(`(b) after forcing the share box off: link "${r.bUntick.hash}", saved ${!!r.bUntick.saved}`);
    if (!(r.c.hash === '#route=here~den~50~' && /"a":"here"/.test(r.c.saved || '') && /^The shared starting point was removed from this link/.test(r.c.msg))) bad.push(`(c) ordinary removal: link "${r.c.hash}", saved ${r.c.saved}, "${r.c.msg.slice(0, 60)}"`);
    if (writers !== 1 || replaces !== 2) bad.push(`route.js has ${writers} '#route=' writers and ${replaces} replaceState calls (expected 1 and 2: setRouteHash and clearRouteHash only)`);
    if (!/Start navigation shows exactly what will be sent before a maps app opens/.test(r.note || '') || /stays on this screen only/.test(r.note || '')) bad.push(`privacy note: "${r.note}"`);
    return { ok: !errs.length && !bad.length, detail: bad.join(' | ') || `(a) old shared-start → address link: planned, no link, nothing saved, no share box, forcing it off changes nothing; (b) a shared-start trip edited to an address: same; (c) an ordinary shared start is still removed as "#route=here~den~50~"; one guarded #route= writer; the note says Maps links send the chosen endpoints` + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  // ---- #52 Start navigation: Apple Maps or Google Maps, preview between the two places or drive from the maps app's own location ----
  const NYM = '1 Centre Street, New York, NY 10007';
  const navState = page => page.evaluate(() => { const q = s => document.querySelector(s), go = q('#rtNavGo');
    return { panel: !!q('#rtNav') && !q('#rtNav').hidden, plain: !q('#rtResult .rtMapsBtns').hidden, send: !!q('#rtNavSend') && !q('#rtNavSend').hidden,
      go: go && !go.hidden ? { text: go.textContent, href: go.getAttribute('href') || '', target: go.target, rel: go.rel } : null,
      list: q('#rtNavList') ? [...q('#rtNavList').children].map(li => li.textContent) : [], head: (q('#rtNavSendH') || {}).textContent || '', fine: (q('#rtNavFine') || {}).textContent || '',
      pressed: [...document.querySelectorAll('#rtNav [aria-pressed=true]')].map(b => b.dataset.navapp || b.dataset.navmode),
      prevOff: !!q('#rtNav [data-navmode=preview]') && q('#rtNav [data-navmode=preview]').disabled, prevSub: (q('#rtNavPrevSub') || {}).textContent || '',
      google: q('#rtGoogle').getAttribute('href') || '', apple: q('#rtApple').getAttribute('href') || '', hash: location.hash, saved: localStorage.getItem('lorewayRoute') || '',
      ends: window.routeEnds ? JSON.stringify(window.routeEnds()) : '' }; });
  const pick = async (page, app, mode) => { if (app) await page.click(`#rtNav [data-navapp=${app}]`); if (mode) await page.click(`#rtNav [data-navmode=${mode}]`, { force: true }); await page.waitForTimeout(150); return navState(page); };

  await test('#52 · Start navigation: choose Apple Maps or Google Maps, then Preview (start and destination sent as the full address, house number and ZIP) or Drive from current location (start not sent; Google gets dir_action=navigate); nothing opens until both are chosen, and what will be sent is listed first', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); await addrSearch(ctx, civic);
    await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Centre St, New York, NY 10007'); await page.waitForTimeout(900);
    const r = { none: await navState(page) };
    r.appOnly = await pick(page, 'apple', null);
    r.applePrev = await pick(page, null, 'preview'); r.appleDrive = await pick(page, null, 'drive');
    r.googleDrive = await pick(page, 'google', null); r.googlePrev = await pick(page, null, 'preview');
    await ctx.close();
    const E = encodeURIComponent, bad = [];
    if (!(r.none.panel && !r.none.plain && !r.none.go && !r.none.send && !r.none.pressed.length)) bad.push(`before choosing: panel ${r.none.panel}, plain buttons ${r.none.plain}, Open link ${!!r.none.go}, sent-list ${r.none.send}`);
    if (r.appOnly.go || r.appOnly.send) bad.push('an app alone already offers to open');
    const ap = r.applePrev;
    if (!(ap.go && ap.go.text === 'Open Apple Maps' && ap.go.href === 'https://maps.apple.com/?dirflg=d&saddr=' + E(LA) + '&daddr=' + E(NYM) && ap.go.target === '_blank' && ap.go.rel === 'noopener noreferrer'
      && JSON.stringify(ap.list) === JSON.stringify(['Start: ' + LA, 'Destination: ' + NYM]) && /sent to Apple Maps/.test(ap.head) && /does not pass your phone’s live GPS location/.test(ap.fine)))
      bad.push(`Apple preview: ${JSON.stringify(ap.go)} ${JSON.stringify(ap.list)}`);
    const ad = r.appleDrive;
    if (!(ad.go && ad.go.href === 'https://maps.apple.com/?dirflg=d&daddr=' + E(NYM) && /^Start: not sent/.test(ad.list[0]) && ad.list[1] === 'Destination: ' + NYM && /tap Go/.test(ad.fine))) bad.push(`Apple drive: ${JSON.stringify(ad.go)} ${JSON.stringify(ad.list)} "${ad.fine}"`);
    const gd = r.googleDrive;
    if (!(gd.go && gd.go.text === 'Open Google Maps' && gd.go.href === 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + E(NYM) + '&dir_action=navigate' && /^Start: not sent/.test(gd.list[0]) && /Maps history/.test(gd.fine)))
      bad.push(`Google drive: ${JSON.stringify(gd.go)} ${JSON.stringify(gd.list)}`);
    const gp = r.googlePrev;
    if (!(gp.go && gp.go.href === 'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=' + E(LA) + '&destination=' + E(NYM) && gp.list[0] === 'Start: ' + LA && JSON.stringify(gp.pressed) === '["google","preview"]'))
      bad.push(`Google preview: ${JSON.stringify(gp.go)} pressed ${JSON.stringify(gp.pressed)}`);
    if ([r.none, ap, ad, gd, gp].some(x => x.hash || x.saved)) bad.push('an address trip was linked or saved');
    if (gp.ends !== '[[34.0537,-118.24292],[40.71303,-74.00347]]') bad.push(`endpoints ${gp.ends}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `nothing opens until an app and a way are chosen; Apple and Google get "${LA}" → "${NYM}" in Preview, and only the destination in Drive (Google: dir_action=navigate); listed before opening; no link, nothing saved` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#52 · Start navigation never sends the device location: from "My location" Preview is unavailable and explained, Drive sends only the destination; a shared start goes rounded to about 1 km and says so; cities go by name; a through city is a Google stop, and Apple (one stop) is told only the through city', async () => {
    const r = {}, errs = [];
    { const { ctx, page, errors } = await open(APP, { geo: GEO, width: 375, height: 812 });
      await page.click('#home .routeEntry'); await page.waitForTimeout(400); await page.click('#rtHere'); await page.waitForTimeout(800);
      await page.fill('#rtToQ', 'new york'); await page.waitForTimeout(300); await page.click('#rtToList li:first-child button'); await page.waitForTimeout(800);
      r.here0 = await navState(page); r.herePrev = await pick(page, 'google', 'preview'); r.hereDrive = await pick(page, null, 'drive'); r.hereApple = await pick(page, 'apple', null); errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP + '#route=@36.75,-119.77,Shared%20start%20point~nyc~50~', { width: 375, height: 812 });
      r.shared = await pick(page, 'google', 'preview'); errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP, { width: 375, height: 812 });
      await page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, 'den'); }); await page.waitForTimeout(600);
      r.viaG = await pick(page, 'google', 'preview'); r.viaA = await pick(page, 'apple', null); errs.push(...errors); await ctx.close(); }
    const E = encodeURIComponent, bad = [], all = x => [x.google, x.apple, x.go ? x.go.href : '', ...x.list, x.hash, x.saved].join(' ');
    if ([r.here0, r.herePrev, r.hereDrive, r.hereApple].some(x => DEVICE.test(all(x)))) bad.push('the device position reached a maps link or the sent list');
    if (!(r.here0.prevOff && /Loreway never sends/.test(r.here0.prevSub) && !r.herePrev.pressed.includes('preview') && !r.herePrev.go)) bad.push(`My location → Preview: disabled ${r.here0.prevOff}, chosen ${r.herePrev.pressed}, opens ${!!r.herePrev.go}`);
    if (!(r.hereDrive.go && !/origin=/.test(r.hereDrive.go.href) && /destination=New%20York/.test(r.hereDrive.go.href) && /^Start: not sent/.test(r.hereDrive.list[0]))) bad.push(`My location → Drive (Google): ${JSON.stringify(r.hereDrive.go)}`);
    if (!(r.hereApple.go && !/saddr=/.test(r.hereApple.go.href))) bad.push(`My location → Drive (Apple): ${JSON.stringify(r.hereApple.go)}`);
    if (!(r.shared.go && /&origin=36\.75,-119\.77&/.test(r.shared.go.href) && /^Start: shared approximate start point, within about 1 km \(36\.75,-119\.77\)$/.test(r.shared.list[0]))) bad.push(`shared start: ${JSON.stringify(r.shared.go)} ${JSON.stringify(r.shared.list)}`);
    if (!(r.viaG.go && r.viaG.go.href === 'https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=' + E('Los Angeles, CA') + '&destination=' + E('New York, NY') + '&waypoints=' + E('Denver, CO')
      && JSON.stringify(r.viaG.list) === JSON.stringify(['Start: Los Angeles, CA', 'Through: Denver, CO', 'Destination: New York, NY']))) bad.push(`cities via Denver (Google): ${JSON.stringify(r.viaG.go)} ${JSON.stringify(r.viaG.list)}`);
    if (!(r.viaA.go && r.viaA.go.href === 'https://maps.apple.com/?dirflg=d&saddr=' + E('Los Angeles, CA') + '&daddr=' + E('Denver, CO') && r.viaA.list[1] === 'Destination: Denver, CO. This Apple Maps link opens the first leg only; your final destination (New York, NY) isn’t sent.' && !r.viaA.list.join(' ').includes('Destination: New York')))
      bad.push(`cities via Denver (Apple): ${JSON.stringify(r.viaA.go)} ${JSON.stringify(r.viaA.list)}`);
    return { ok: !errs.length && !bad.length, detail: bad.join(' | ') || 'My location: Preview disabled with a reason, Drive sends only the destination, no device position anywhere; shared start sent as 36.75,-119.77 and labelled; cities by name; Denver is a Google stop and Apple is told only Denver' + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  await test('#52 · the full chosen address (house number and ZIP) stays readable under each box on a phone, follows a swap, and clears when the box is edited; ordinary places show no extra line; scenic-drive and bike trips keep their plain Maps buttons, and hike and train trips still show none; none of them gets the Start navigation panel', async () => {
    const r = {}, errs = [];
    const full = page => page.evaluate(() => ['rtFromFull', 'rtToFull'].map(id => { const el = document.getElementById(id); if (!el || el.hidden) return null; const b = el.getBoundingClientRect(); return { t: el.textContent, inside: b.right <= innerWidth && b.width > 0 && b.height > 0 }; }));
    { const { ctx, page, errors } = await open(APP, { width: 320, height: 640 }); await addrSearch(ctx, civic);
      await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Centre St, New York, NY 10007'); await page.waitForTimeout(900);
      r.cut = await page.evaluate(() => { const i = document.getElementById('rtFromQ'); return i.scrollWidth > i.clientWidth; });
      r.both = await full(page); await page.click('#rtSwap'); await page.waitForTimeout(900); r.swap = await full(page);
      await page.fill('#rtFromQ', '1 Centre St'); await page.waitForTimeout(200); r.edit = await full(page);
      await page.fill('#rtFromQ', 'denver'); await page.waitForTimeout(300); await page.click('#rtFromList li:first-child button'); await page.waitForTimeout(600); r.city = await full(page);
      errs.push(...errors); await ctx.close(); }
    const CUST = { 'drive-route66': true, 'bike-katy': true, 'hike-jmt': false, 'train-zephyr': false };
    for (const t of Object.keys(CUST)) { const { ctx, page, errors } = await open(APP + '#trip=' + t, { width: 375, height: 812 }); await page.waitForTimeout(900);
      r[t] = await page.evaluate(() => ({ plain: !document.querySelector('#rtResult .rtMapsBtns').hidden && !!document.getElementById('rtGoogle').getAttribute('href'), nav: !!document.getElementById('rtNav') && !document.getElementById('rtNav').hidden }));
      errs.push(...errors); await ctx.close(); }
    const bad = [], line = a => a && a.inside ? a.t : (a && 'outside: ' + a.t);
    if (!(line(r.both[0]) === 'Chosen address: ' + LA && line(r.both[1]) === 'Chosen address: ' + NYM)) bad.push(`after choosing: ${JSON.stringify(r.both)}`);
    if (!(r.swap[0] && r.swap[0].t === 'Chosen address: ' + NYM && r.swap[1] && r.swap[1].t === 'Chosen address: ' + LA)) bad.push(`after swap: ${JSON.stringify(r.swap)}`);
    if (!(r.edit[0] === null && r.edit[1] && r.edit[1].t === 'Chosen address: ' + LA)) bad.push(`after editing From: ${JSON.stringify(r.edit)}`);
    if (r.city[0] !== null) bad.push(`a city shows "${r.city[0] && r.city[0].t}"`);
    for (const t of Object.keys(CUST)) if (!(r[t].plain === CUST[t] && !r[t].nav)) bad.push(`${t}: plain buttons ${r[t].plain}, panel ${r[t].nav}`);
    return { ok: !errs.length && !bad.length, detail: bad.join(' | ') || `at 320 px the box cuts the address off (${r.cut}) and the line under it shows "${r.both[0].t.slice(16)}" in full; follows a swap, clears on edit, none for a city; drive and bike trips keep the plain buttons, hike and train trips unchanged, no panel on any of them` + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  // ---- #52 review (Mike at 005dc59) ----
  const qp = h => { if (!h) return null; const u = new URL(h); return u.origin + u.pathname + ' ' + JSON.stringify(Object.fromEntries([...u.searchParams].sort((a, b) => a[0] < b[0] ? -1 : 1))); };
  const want = (base, o) => base + ' ' + JSON.stringify(Object.fromEntries(Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1)));
  const G = o => want('https://www.google.com/maps/dir/', { api: '1', travelmode: 'driving', ...o }), AP = o => want('https://maps.apple.com/', { dirflg: 'd', ...o });
  const OLD_A = '200 North Spring Street, Los Angeles, California 90012', OLD_B = '1 Centre Street, New York, New York';
  const LTOK = (lat, lon, n) => '@' + lat + ',' + lon + ',' + encodeURIComponent(n);
  const anyHref = (page, re) => page.evaluate(src => { const r = new RegExp(src); return [...document.querySelectorAll('a[href]')].map(a => decodeURIComponent(a.getAttribute('href'))).filter(h => r.test(h)); }, re.source);

  await test('#52 review · an address from an older Loreway link (From and To) goes to Apple Maps and Google Maps as its own text, in both Preview and Drive, with a note that it was not looked up again (no ZIP invented); the full line shows it the same way; a non-address pin and a shared approximate start stay coordinates; no link, no save, no Resume, no GPS request', async () => {
    const r = {}, errs = [];
    { const { ctx, page, errors } = await open(APP + '#route=' + LTOK('34.0537', '-118.2429', OLD_A) + '~' + LTOK('40.7130', '-74.0035', OLD_B) + '~50~', { width: 375, height: 812, init: countGeo }); await page.waitForTimeout(900);
      r.open = await page.evaluate(() => ({ sum: document.getElementById('rtSummary').textContent, hash: location.hash, saved: localStorage.getItem('lorewayRoute'), resume: window.routeSavedLabel ? window.routeSavedLabel() : '',
        full: ['rtFromFull', 'rtToFull'].map(id => document.getElementById(id).hidden ? null : document.getElementById(id).textContent) }));
      r.ap = await pick(page, 'apple', 'preview'); r.ad = await pick(page, null, 'drive'); r.gd = await pick(page, 'google', null); r.gp = await pick(page, null, 'preview');
      r.geo = await page.evaluate(() => window.__geoCalls || 0); errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP + '#route=@34.05,-118.24,Shared%20start%20point~' + LTOK('40.7130', '-74.0035', OLD_B) + '~50~', { width: 375, height: 812 }); await page.waitForTimeout(900);
      r.sh = await pick(page, 'google', 'preview'); errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP + '#route=' + LTOK('34.0537', '-118.2429', OLD_A) + '~' + LTOK('40.7130', '-74.0035', 'Pinned spot') + '~50~', { width: 375, height: 812 }); await page.waitForTimeout(900);
      r.pin = await pick(page, 'apple', 'preview'); r.pinFull = await page.evaluate(() => document.getElementById('rtToFull').hidden); errs.push(...errors); await ctx.close(); }
    const bad = [], SA = 'Start: ' + OLD_A + ' (from an older Loreway link, sent as written)', DB = 'Destination: ' + OLD_B + ' (from an older Loreway link, sent as written)';
    const line = n => 'Address from an older Loreway link: ' + n + '. It wasn’t looked up again; check the house number and ZIP in the maps app.';
    if (!(/^200 North Spring Street, Los Angeles, California 90012 to 1 Centre Street, New York, New York/.test(r.open.sum) && !r.open.hash && !r.open.saved && !r.open.resume)) bad.push(`opened: "${r.open.sum.slice(0, 60)}", link "${r.open.hash}", saved ${!!r.open.saved}, Resume "${r.open.resume}"`);
    if (!(r.open.full[0] === line(OLD_A) && r.open.full[1] === line(OLD_B))) bad.push(`full lines ${JSON.stringify(r.open.full)}`);
    if (!(r.ap.go && qp(r.ap.go.href) === AP({ saddr: OLD_A, daddr: OLD_B }) && JSON.stringify(r.ap.list) === JSON.stringify([SA, DB]) && /An address from an older Loreway link is sent as written, without a new lookup/.test(r.ap.fine))) bad.push(`Apple preview ${r.ap.go && qp(r.ap.go.href)} ${JSON.stringify(r.ap.list)}`);
    if (!(r.ad.go && qp(r.ad.go.href) === AP({ daddr: OLD_B }) && r.ad.list[1] === DB)) bad.push(`Apple drive ${r.ad.go && qp(r.ad.go.href)}`);
    if (!(r.gd.go && qp(r.gd.go.href) === G({ destination: OLD_B, dir_action: 'navigate' }) && /^Start: not sent/.test(r.gd.list[0]))) bad.push(`Google drive ${r.gd.go && qp(r.gd.go.href)}`);
    if (!(r.gp.go && qp(r.gp.go.href) === G({ origin: OLD_A, destination: OLD_B }))) bad.push(`Google preview ${r.gp.go && qp(r.gp.go.href)}`);
    if (r.geo !== 0) bad.push(`${r.geo} location requests`);
    if (!(r.sh.go && qp(r.sh.go.href) === G({ origin: '34.05,-118.24', destination: OLD_B }) && /approximate point \(about 1 km\) from the Loreway link you received/.test(r.sh.fine))) bad.push(`shared start + old address ${r.sh.go && qp(r.sh.go.href)} "${r.sh.fine.slice(0, 80)}"`);
    if (!(r.pin.go && qp(r.pin.go.href) === AP({ saddr: OLD_A, daddr: '40.71300,-74.00350' }) && r.pin.list[1] === 'Destination: Pinned spot (map point 40.71300,-74.00350)' && r.pinFull)) bad.push(`old address + pin ${r.pin.go && qp(r.pin.go.href)} ${JSON.stringify(r.pin.list)}`);
    return { ok: !errs.length && !bad.length, detail: bad.join(' | ') || 'old From and To addresses go as written to Apple and Google in Preview and Drive, noted as not looked up again (no ZIP added); a pin and a shared start stay coordinates; no link, save, Resume or location request' + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  await test('#52 review · choices are per trip: switching app or way on the same trip works, but editing a box, planning a new trip, swapping, changing the through city, opening a hike trip, reopening the planner or starting Follow my drive clears both choices and every old link (none left in hidden links), and Open waits for two new choices', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); await addrSearch(ctx, civic);
    await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Centre St, New York, NY 10007'); await page.waitForTimeout(900);
    const r = {};
    r.a1 = await pick(page, 'apple', 'preview'); r.a2 = await pick(page, 'google', null); r.a3 = await pick(page, null, 'drive');
    await page.fill('#rtToQ', '1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102'); await page.waitForTimeout(150);
    r.edit = await navState(page); r.editLinks = await anyHref(page, /Centre Street|North Spring Street|Goodlett Place/);
    await page.click('#rtPlan'); await page.waitForTimeout(1300); r.b0 = await navState(page); r.bLinks = await anyHref(page, /Centre Street/);
    r.b1 = await pick(page, 'google', 'drive');
    await page.click('#rtSwap'); await page.waitForTimeout(1300); r.s0 = await navState(page); r.s1 = await pick(page, 'apple', 'preview');
    await page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); }); await page.waitForTimeout(600); r.c1 = await pick(page, 'google', 'preview');
    await page.selectOption('#rtVia', 'den'); await page.click('#rtPlan'); await page.waitForTimeout(800); r.v0 = await navState(page);
    await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Centre St, New York, NY 10007'); await page.waitForTimeout(900); await pick(page, 'apple', 'preview');
    await page.evaluate(() => window.lwTrip('hike', 'jmt')); await page.waitForTimeout(900); r.hikeLinks = await anyHref(page, /Centre Street|North Spring Street/);
    await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Centre St, New York, NY 10007'); await page.waitForTimeout(900); await pick(page, 'google', 'drive');
    await page.click('header [data-view=home]'); await page.waitForTimeout(200); await page.click('#home .routeEntry'); await page.waitForTimeout(700); r.reopenLinks = await anyHref(page, /Centre Street|North Spring Street/);
    await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Centre St, New York, NY 10007'); await page.waitForTimeout(900); await pick(page, 'apple', 'preview');
    await page.click('#rtFollow'); await page.waitForTimeout(700); r.followLinks = await anyHref(page, /Centre Street|North Spring Street/);
    await ctx.close();
    const E = encodeURIComponent, bad = [], reset = x => !x.go && !x.send && !x.pressed.length && !x.list.length && !x.fine;
    if (!(r.a1.go && qp(r.a1.go.href) === AP({ saddr: LA, daddr: NYM }) && r.a2.go && qp(r.a2.go.href) === G({ origin: LA, destination: NYM }) && r.a3.go && qp(r.a3.go.href) === G({ destination: NYM, dir_action: 'navigate' })))
      bad.push(`same trip, switching: ${[r.a1, r.a2, r.a3].map(x => x.go && qp(x.go.href)).join(' / ')}`);
    if (!(reset(r.edit) && !r.editLinks.length)) bad.push(`after editing To: Open ${!!r.edit.go}, chosen ${r.edit.pressed}, old links ${JSON.stringify(r.editLinks)}`);
    if (!(reset(r.b0) && !r.bLinks.length)) bad.push(`new trip B: Open ${!!r.b0.go}, chosen ${r.b0.pressed}, links to A ${JSON.stringify(r.bLinks)}`);
    if (!(r.b1.go && qp(r.b1.go.href) === G({ destination: SF, dir_action: 'navigate' }) && r.b1.list[1] === 'Destination: ' + SF)) bad.push(`trip B: ${r.b1.go && qp(r.b1.go.href)}`);
    if (!(reset(r.s0) && r.s1.go && qp(r.s1.go.href) === AP({ saddr: SF, daddr: LA }))) bad.push(`swap: reset ${reset(r.s0)}, then ${r.s1.go && qp(r.s1.go.href)}`);
    if (!(r.c1.go && reset(r.v0))) bad.push(`through-city change: Open ${!!r.v0.go}, chosen ${r.v0.pressed}`);
    if (r.hikeLinks.length) bad.push(`hike trip still holds ${JSON.stringify(r.hikeLinks)}`);
    if (r.reopenLinks.length) bad.push(`reopening the planner still holds ${JSON.stringify(r.reopenLinks)}`);
    if (r.followLinks.length) bad.push(`Follow my drive still holds ${JSON.stringify(r.followLinks)}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'same trip: Apple→Google and Preview→Drive switch in place; editing, a new trip, a swap, a through-city change, a hike trip, reopening the planner and Follow my drive each clear both choices and every old link; Open returns only after two new choices, with only the new trip' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#52 review · disclosure says what the link carries and no more: the exact parameters for Preview and Drive in both apps with a through city (Google: the through city as a stop; Apple: the first leg only); bounded privacy wording; no promise of automatic spoken directions; noopener noreferrer; the web-version notice shows before anything is chosen; GPS mode and the Follow my drive box say background stories are not supported', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 });
    await page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, 'den'); }); await page.waitForTimeout(600);
    const r = { none: await navState(page) };
    r.notice = await page.evaluate(() => { const n = document.getElementById('rtNavWeb'), go = document.getElementById('rtNavGo');
      return { text: n && !n.hidden && n.getBoundingClientRect().height > 0 ? n.textContent : '', before: !!(n && n.compareDocumentPosition(go) & Node.DOCUMENT_POSITION_FOLLOWING), drive: document.querySelector('#rtNav [data-navmode=drive] small').textContent }; });
    r.gp = await pick(page, 'google', 'preview'); r.gd = await pick(page, null, 'drive'); r.ad = await pick(page, 'apple', null); r.ap = await pick(page, null, 'preview');
    r.follow = await page.evaluate(() => (document.querySelector('.rtFollowBox') || {}).innerText || '');
    r.run = await page.evaluate(async () => { const n = () => document.getElementById('rtRunNote'); const a = n() ? n().hidden : null; const s = document.getElementById('rtRun');
      s.value = 'gps'; s.dispatchEvent(new Event('change')); const b = n() ? { hidden: n().hidden, t: n().textContent } : null; s.value = 'sim'; s.dispatchEvent(new Event('change')); return { a, b, c: n() ? n().hidden : null }; });
    await ctx.close();
    const bad = [], LAc = 'Los Angeles, CA', NYc = 'New York, NY', DEN = 'Denver, CO';
    const NOTICE = 'This web version does not reliably trigger new GPS stories while another app is in front. Navigation opens separately; background narration and automatic resume are not yet supported.';
    if (!(r.notice.text === NOTICE && r.notice.before && !r.none.go)) bad.push(`notice before choosing: "${r.notice.text.slice(0, 50)}", above Open ${r.notice.before}`);
    if (/spoken directions/i.test(r.notice.drive) || !/starts guidance when it can/.test(r.notice.drive)) bad.push(`Drive button promises: "${r.notice.drive}"`);
    if (!(r.gp.go && qp(r.gp.go.href) === G({ origin: LAc, destination: NYc, waypoints: DEN }) && JSON.stringify(r.gp.list) === JSON.stringify(['Start: ' + LAc, 'Through: ' + DEN, 'Destination: ' + NYc]))) bad.push(`Google preview ${r.gp.go && qp(r.gp.go.href)}`);
    if (!(r.gd.go && qp(r.gd.go.href) === G({ destination: NYc, waypoints: DEN, dir_action: 'navigate' }) && JSON.stringify(r.gd.list) === JSON.stringify(['Start: not sent. Google Maps uses its own current location.', 'Through: ' + DEN, 'Destination: ' + NYc])
      && /It starts navigation when it can; otherwise it shows the route first\./.test(r.gd.fine))) bad.push(`Google drive ${r.gd.go && qp(r.gd.go.href)} ${JSON.stringify(r.gd.list)}`);
    const first = 'Destination: Denver, CO. This Apple Maps link opens the first leg only; your final destination (New York, NY) isn’t sent.';
    if (!(r.ad.go && qp(r.ad.go.href) === AP({ daddr: DEN }) && r.ad.list[1] === first && /tap Go there to start guidance/.test(r.ad.fine))) bad.push(`Apple drive ${r.ad.go && qp(r.ad.go.href)} ${JSON.stringify(r.ad.list)}`);
    if (!(r.ap.go && qp(r.ap.go.href) === AP({ saddr: LAc, daddr: DEN }) && r.ap.list[1] === first)) bad.push(`Apple preview ${r.ap.go && qp(r.ap.go.href)}`);
    for (const k of ['gp', 'gd', 'ad', 'ap']) { const f = r[k].fine;
      if (!(f.startsWith('Loreway puts only the route details listed above into the navigation link. It does not pass your phone’s live GPS location.') && /handles its own location permissions, connection data, privacy and history/.test(f) && !/Nothing else is sent|Come back to Loreway/.test(f) && r[k].go.rel === 'noopener noreferrer'))
        bad.push(`${k} fine print/rel: "${f.slice(0, 90)}…" rel "${r[k].go.rel}"`); }
    if (!(r.run.a === true && r.run.b && !r.run.b.hidden && /starts stories by GPS only while Loreway is open on screen/.test(r.run.b.t) && /background narration and automatic resume aren’t supported yet/.test(r.run.b.t) && r.run.c === true)) bad.push(`GPS-mode note ${JSON.stringify(r.run)}`);
    if (!/Keep Loreway open on screen: your maps app can keep giving directions in the background, but this web version can’t reliably start new stories while another app is in front or the phone is locked, and background narration isn’t supported yet\./.test(r.follow)) bad.push(`Follow my drive box: "${r.follow.slice(0, 120)}"`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'exact parameters for all four with Denver (Google keeps it as a stop; Apple opens the first leg only); bounded wording, no automatic-audio promise, noopener noreferrer; web notice above Open before any choice; GPS-mode note shows only for "When I get close"; the Follow my drive box carries the same caveat' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  // ---- #52 follow-up (Mike at a1d88d4): a route-input change withdraws the armed link at once, before any replan ----
  // The location answer is held until the test releases it, so the state while it is pending can be checked.
  const heldGeo = () => { window.__geo = []; Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { getCurrentPosition: (ok, err) => window.__geo.push({ ok, err }), watchPosition: () => 1, clearWatch() {} } }); };
  const geoFix = (page, lat, lon, i = -1) => page.evaluate(([a, b, n]) => window.__geo.at(n).ok({ coords: { latitude: a, longitude: b, accuracy: 20 }, timestamp: Date.now() }), [lat, lon, i]);
  const geoDeny = page => page.evaluate(() => window.__geo.at(-1).err({ code: 1 }));
  // Withdrawn: no result, nothing chosen, no Open link, nothing listed, no href left anywhere, and pressing the (hidden) choices can't rearm it.
  const withdrawn = async (page, re) => { const read = async () => { const n = await navState(page), x = await page.evaluate(() => ({ res: document.getElementById('rtResult').hidden, ends: window.routeEnds() }));
      return !n.go && !n.send && !n.pressed.length && !n.list.length && !n.fine && !n.google && !n.apple && x.res && !x.ends && !(await anyHref(page, re)).length; };
    const now = await read(); await page.evaluate(() => { for (const s of ['[data-navapp=apple]', '[data-navmode=preview]', '[data-navapp=google]', '[data-navmode=drive]']) document.querySelector('#rtNav ' + s).click(); });
    const go = (await navState(page)).go, left = await anyHref(page, re); return { now, rearmed: !!go || left.length > 0 }; };

  await test('#52 follow-up · changing the through city withdraws the armed Open link, the sent list and every old map link at once, before Plan is tapped; it can\'t be rearmed until the new trip is planned, and then holds only the new route; the trip link goes too and the saved trip stays', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); const bad = [], RE = /Los Angeles|New York|Denver|Chicago/;
    await page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); }); await page.waitForTimeout(500);
    for (const [app, mode, via, name] of [['google', 'preview', 'den', 'Denver, CO'], ['apple', 'drive', 'chi', 'Chicago, IL'], ['google', 'drive', '', '']]) {
      const armed = await pick(page, app, mode), saved = armed.saved; if (!armed.go) bad.push(`not armed before changing to "${via}"`);
      await page.selectOption('#rtVia', via); const w = await withdrawn(page, RE), n = await navState(page);
      if (!w.now) bad.push(`through "${via}": old route still open or listed before Plan (${n.google || n.apple})`); if (w.rearmed) bad.push(`through "${via}": rearmed without a plan`);
      if (n.hash || n.saved !== saved) bad.push(`through "${via}": link "${n.hash}", saved trip changed ${n.saved !== saved}`);
      await page.click('#rtPlan'); await page.waitForTimeout(500); const fresh = await navState(page); if (!fresh.panel || fresh.go || fresh.pressed.length) bad.push(`through "${via}": new trip starts armed, or has no panel`);
      const g = await pick(page, 'google', 'preview'); if (!(g.go && qp(g.go.href) === G({ origin: 'Los Angeles, CA', destination: 'New York, NY', ...(name ? { waypoints: name } : {}) }))) bad.push(`through "${via}": new link ${g.go && qp(g.go.href)}`);
    }
    await ctx.close();
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'none → Denver → Chicago → none: withdrawn before Plan each time, not rearmable, then only the new route' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#52 follow-up · tapping Use my location withdraws the armed Open link while the request is pending; denied, outside the lower 48, too close to the destination and success each leave no old route; after a denial Plan brings the typed trip back with nothing chosen; a late answer after typing a new start changes nothing', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812, init: heldGeo }); await addrSearch(ctx, civic); const bad = [], RE = /Centre Street|North Spring Street|Los Angeles|New York/;
    const arm = async () => { await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Centre St, New York, NY 10007'); await page.waitForTimeout(900); const a = await pick(page, 'google', 'preview'); if (!a.go) bad.push('not armed'); };
    const gone = async what => { const w = await withdrawn(page, RE); if (!w.now) bad.push(`${what}: old route still open, listed or linked`); if (w.rearmed) bad.push(`${what}: rearmed without a plan`); };
    const tap = async what => { await page.click('#rtHere'); await gone(what + ', pending'); };
    await arm(); await tap('denied'); await geoDeny(page); await gone('denied');
    const typed = await page.evaluate(() => [rtFromQ.value, rtToQ.value]); if (typed[0] !== LA || typed[1] !== NYM) bad.push(`denied: boxes changed ${JSON.stringify(typed)}`);
    await page.click('#rtPlan'); await page.waitForTimeout(500); let n = await navState(page); if (!n.panel || n.go || n.pressed.length) bad.push('denied, then Plan: not a fresh trip');
    n = await pick(page, 'apple', 'preview'); if (!(n.go && qp(n.go.href) === AP({ saddr: LA, daddr: NYM }))) bad.push('denied, then Plan: wrong link');
    await arm(); await tap('outside'); await geoFix(page, 51.5, -0.12); await gone('outside');
    await arm(); await tap('too close'); await geoFix(page, 40.7135, -74.004); await gone('too close');
    // the plan can also be remade while the request is pending; a too-close answer must still withdraw it
    await arm(); await tap('replanned'); await page.click('#rtPlan'); await page.waitForTimeout(400); n = await pick(page, 'google', 'drive'); if (!n.go) bad.push('replanned while pending: not armed');
    await geoFix(page, 40.7135, -74.004); await gone('replanned, then too close');
    await arm(); await tap('success'); await geoFix(page, 39.7392, -104.9903); await page.waitForTimeout(1300); /* the page scrolls smoothly to the result; clicks wait for it */ n = await navState(page); if (!n.panel || n.go || n.pressed.length || !n.prevOff) bad.push('success: not a fresh trip from the device location');
    await pick(page, 'google', null); await page.click('#rtNav [data-navmode=drive]'); /* not forced: waits until the earlier message no longer covers it */ n = await navState(page); if (!(n.go && qp(n.go.href) === G({ destination: NYM, dir_action: 'navigate' }) && !/39\.7|104\.9/.test(n.go.href + n.google + n.apple + n.hash + n.saved))) bad.push(`success: ${n.go && qp(n.go.href)}`);
    await arm(); await tap('late'); await page.fill('#rtFromQ', '1 Dr Carlton B Goodlett Pl, San Francisco, CA 94102'); await geoFix(page, 39.7392, -104.9903); await gone('late answer');
    if (!/^1 Dr Carlton/.test(await page.evaluate(() => rtFromQ.value))) bad.push('late answer replaced the typed start');
    const kept = await page.evaluate(() => localStorage.getItem('lorewayRoute') || ''); if (/Centre|Spring|39\.7|40\.71/.test(kept)) bad.push('a private trip was saved');
    await ctx.close();
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'pending, denied, outside, too close, replanned-then-too-close, success and late: no old route is left or can be rearmed; the device position is never in a link' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('#52 follow-up · a trip that can\'t be planned never leaves the previous one armed (too close, outside the lower 48); switching app or way on an unchanged trip still works, and the detour width, which isn\'t part of the navigation link, leaves it alone', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); const bad = [], RE = /Los Angeles|New York/;
    const plan = () => page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); });
    for (const [what, f, t] of [['too close', { name: 'Pin A', lat: 40, lon: -100 }, { name: 'Pin B', lat: 40.01, lon: -100 }], ['outside', { name: 'Pin A', lat: 40, lon: -100 }, { name: 'Pin C', lat: 61.2, lon: -149.9 }]]) {
      await plan(); await page.waitForTimeout(300); if (!(await pick(page, 'google', 'preview')).go) bad.push('not armed');
      await page.evaluate(([a, b]) => window.routePlan(a, b, 50, ''), [f, t]); const w = await withdrawn(page, RE); if (!w.now || w.rearmed) bad.push(`${what}: previous trip ${w.now ? 'can be rearmed' : 'still armed'}`);
    }
    await plan(); await page.waitForTimeout(300); await pick(page, 'google', 'preview'); await page.selectOption('#rtWidth', '100'); const same = await navState(page); if (!same.go || !same.panel) bad.push('detour width withdrew an unchanged route');
    const a = await pick(page, 'apple', null), d = await pick(page, null, 'drive'); if (!(a.go && qp(a.go.href) === AP({ saddr: 'Los Angeles, CA', daddr: 'New York, NY' }) && d.go && qp(d.go.href) === AP({ daddr: 'New York, NY' }))) bad.push('switching app or way on the same trip broke');
    await ctx.close();
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'failed plans leave nothing armed; same-trip switching works' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  // ---- Waze hand-off (after #52): destination only, per Waze's documented deep links ----
  await test('Waze · destination only: Preview is unavailable and explained; Drive opens waze.com/ul with the full address as text, a city by name or a pin as its map point, plus navigate=yes and nothing else; the sent list names Waze, the start and any through city are listed as not sent; the device location is never sent', async () => {
    const { ctx, page, errors } = await open(APP, { width: 320, height: 700, geo: { latitude: 39.7392, longitude: -104.9903 } }); await addrSearch(ctx, civic); const bad = [], r = {};
    const W = o => want('https://waze.com/ul', { ...o, navigate: 'yes' });
    const chk = (n, x, href, dest) => { if (!(x.go && x.go.text === 'Open Waze' && qp(x.go.href) === href && x.go.rel === 'noopener noreferrer' && x.go.target === '_blank' && x.list[0] === 'Start: not sent. Waze uses its own current location.' && x.list.at(-1) === 'Destination: ' + dest && /sent to Waze \(waze\.com\)/.test(x.head) && /does not pass your phone’s live GPS location/.test(x.fine) && /Waze handles its own location permissions, connection data, privacy and history\./.test(x.fine)))
      bad.push(`${n}: ${x.go && qp(x.go.href)} ${JSON.stringify(x.list)} "${x.fine}"`); };
    await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', '1 Centre St, New York, NY 10007'); await page.waitForTimeout(900);
    // from an armed Apple preview: choosing Waze must not carry the preview (which includes the start) over
    r.ap = await pick(page, 'apple', 'preview'); r.w0 = await pick(page, 'waze', null);
    if (!(r.ap.go && !r.w0.go && !r.w0.send && r.w0.prevOff && /links take only a destination/.test(r.w0.prevSub) && JSON.stringify(r.w0.pressed) === '["waze"]')) bad.push(`Apple preview → Waze: Open ${!!r.w0.go}, Preview off ${r.w0.prevOff}, pressed ${r.w0.pressed}`);
    r.forced = await pick(page, null, 'preview'); if (r.forced.go) bad.push('Waze Preview can be chosen');
    r.addr = await pick(page, null, 'drive'); chk('address', r.addr, W({ q: NYM }), NYM); if (!/searches for the destination text/.test(r.addr.fine)) bad.push('address: no advice to check what Waze found');
    if (r.addr.go && decodeURIComponent(r.addr.go.href).includes('Spring')) bad.push('the start went to Waze'); if (r.addr.hash || r.addr.saved) bad.push('address trip linked or saved');
    r.back = await pick(page, 'google', null); if (!(r.back.go && qp(r.back.go.href) === G({ destination: NYM, dir_action: 'navigate' }) && !r.back.prevOff)) bad.push('Waze → Google on the same trip');
    r.over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (r.over > 1) bad.push(`overflow ${r.over}px at 320`);
    await page.selectOption('#rtVia', 'den'); await page.click('#rtPlan'); await page.waitForTimeout(500); r.reset = await navState(page); if (r.reset.go || r.reset.pressed.length) bad.push('a new trip kept the Waze choice');
    await page.evaluate(() => window.routePlan('lax', 'nyc', 50, 'den')); await page.waitForTimeout(300); r.via = await pick(page, 'waze', 'drive'); chk('through city', r.via, W({ q: 'New York, NY' }), 'New York, NY');
    if (r.via.list[1] !== 'Through: not sent. Waze links take no stops, so Waze goes straight to your destination, not through Denver, CO.') bad.push(`through: ${r.via.list[1]}`);
    await page.evaluate(() => window.routePlan('lax', { name: 'Pinned spot', lat: 37.3639, lon: -118.3951 }, 50, '')); await page.waitForTimeout(300); r.pin = await pick(page, 'waze', 'drive'); chk('pin', r.pin, W({ ll: '37.36390,-118.39510' }), 'Pinned spot (map point 37.36390,-118.39510)');
    await page.evaluate(() => window.routePlan({ name: 'My location', lat: 39.7392, lon: -104.9903, here: true }, 'nyc', 50, '')); await page.waitForTimeout(300); r.here = await pick(page, 'waze', 'drive'); chk('My location', r.here, W({ q: 'New York, NY' }), 'New York, NY');
    if (/39\.7|104\.9/.test(JSON.stringify(r.here))) bad.push('the device location is in the Waze hand-off');
    await ctx.close();
    { const o = await open(APP + '#route=lax~' + LTOK('40.7130', '-74.0035', OLD_B) + '~50~', { width: 375, height: 812 }); await o.page.waitForTimeout(900); r.old = await pick(o.page, 'waze', 'drive'); errors.push(...o.errors); await o.ctx.close();
      chk('older-link address', r.old, W({ q: OLD_B }), OLD_B + ' (from an older Loreway link, sent as written)'); if (!/without a new lookup/.test(r.old.fine)) bad.push('older-link address: no note'); }
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'address and city as text, pin as its point, nothing but the destination; Preview unavailable; stops and start listed as not sent' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  // ---- Direct address hand-off: the destination can still be opened when Loreway can't look it up, or the trip is too short ----
  const rawState = page => page.evaluate(() => { const q = s => document.querySelector(s), go = q('#rtRawGo'); return { on: !q('#rtRaw').hidden, why: q('#rtRawWhy').textContent, send: !q('#rtRawSend').hidden, dest: q('#rtRawDest').textContent, head: q('#rtRawH2').textContent, fine: q('#rtRawFine').textContent,
    go: go.hidden ? null : { text: go.textContent, href: go.getAttribute('href') || '', rel: go.rel, target: go.target }, href: go.getAttribute('href') || '', pressed: [...document.querySelectorAll('#rtRaw [aria-pressed=true]')].map(b => b.dataset.rawapp),
    result: !q('#rtResult').hidden, ends: window.routeEnds(), hash: location.hash, saved: localStorage.getItem('lorewayRoute') || '' }; });
  const rawPick = async (page, app) => { await page.click(`#rtRaw [data-rawapp=${app}]`); return rawState(page); };
  const RAWT = '12 Unlisted Ranch Rd, Lone Pine, CA 93545';

  await test('typed address · when no exact match is found, the map search doesn\'t answer, or Online mode is off, the destination can be opened as typed in Apple Maps, Google Maps or Waze: nothing opens or is armed until an app is chosen, the exact text is listed as not checked by Loreway, no start or device location is sent, guidance is not asked to start, and nothing is planned, linked or saved', async () => {
    const bad = [], errs = [];
    for (const [how, why] of [['none', /couldn’t find an exact match/], ['failed', /didn’t answer/], ['offline', /Online mode is off/]]) {
      const { ctx, page, errors } = await open(APP, { width: 320, height: 700, geo: { latitude: 39.7392, longitude: -104.9903 }, storage: how === 'offline' ? OFF : null }); const urls = await addrSearch(ctx, q => how === 'failed' && /unlisted/i.test(q) ? { abort: true } : civic(q));
      await page.evaluate(() => go('route')); await page.fill('#rtFromQ', 'Los Angeles, CA'); await page.fill('#rtToQ', '  12  Unlisted Ranch Rd, Lone Pine, CA 93545 '); await page.click('#rtPlan'); await page.waitForTimeout(900);
      const a = await rawState(page); if (!(a.on && why.test(a.why) && !a.go && !a.href && !a.send && !a.pressed.length && !a.result && !a.ends)) bad.push(`${how}: offered ${a.on} "${a.why.slice(0, 60)}", armed ${!!a.go || !!a.href}, planned ${a.result}`);
      if (how === 'offline' && urls.length) bad.push('offline: a search was sent');
      if (!a.on) { await ctx.close(); continue; }
      for (const [app, name, href] of [['apple', 'Apple Maps', AP({ daddr: RAWT })], ['google', 'Google Maps', G({ destination: RAWT })], ['waze', 'Waze', want('https://waze.com/ul', { q: RAWT })]]) { const x = await rawPick(page, app);
        if (!(x.go && x.go.text === 'Open ' + name && qp(x.go.href) === href && x.go.rel === 'noopener noreferrer' && x.go.target === '_blank' && x.dest === RAWT && x.pressed.join() === app && x.head.includes('sent to ' + name) && /as typed\. Loreway has not checked it/.test(x.fine) && /starting point is not sent/.test(x.fine))) bad.push(`${how} ${app}: ${x.go && qp(x.go.href)} "${x.dest}"`);
        if (/39\.7|104\.9|Los%20Angeles/.test(x.href) || x.hash || x.saved || x.result) bad.push(`${how} ${app}: start, position, link or save leaked`); }
      const o = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 1) bad.push(`${how}: overflow ${o}px`);
      errs.push(...errors); await ctx.close();
    }
    return { ok: !errs.length && !bad.length, detail: bad.join(' | ') || 'offered for all three reasons; exact text to all three apps, destination only' + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  await test('typed address · an ambiguous or incomplete address, or a place name, is never offered as typed (the person picks or completes it); editing, choosing, planning, swapping, the through city, Use my location, Online mode and leaving for Follow my drive each clear the armed link at once', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812, init: heldGeo }); await addrSearch(ctx, civic); const bad = [];
    await page.evaluate(() => go('route')); await page.fill('#rtFromQ', 'Los Angeles, CA');
    for (const t of ['100 Main St, Springfield, IL', '200 N Spring St', 'Nowhere Special']) { await page.fill('#rtToQ', t); await page.click('#rtPlan'); await page.waitForTimeout(900); const x = await rawState(page); if (x.on || x.href) bad.push(`"${t}" is offered as typed`); }
    const arm = async () => { await page.evaluate(() => go('route')); await page.fill('#rtFromQ', 'Los Angeles, CA'); await page.fill('#rtToQ', RAWT); await page.click('#rtPlan'); await page.waitForTimeout(900); if (!(await rawPick(page, 'google')).go) bad.push('not armed'); };
    const acts = { 'edit From': () => page.fill('#rtFromQ', 'Fresno, CA'), 'edit To': () => page.fill('#rtToQ', '13 Unlisted Ranch Rd, Lone Pine, CA 93545'), swap: () => page.click('#rtSwap'), via: () => page.selectOption('#rtVia', 'fat'), here: () => page.click('#rtHere'),
      'Online mode': () => page.evaluate(() => dispatchEvent(new Event('lw-online-change'))), 'Follow my drive': () => page.click('#rtFollow'), 'new trip': () => page.evaluate(() => window.routePlan('lax', 'nyc', 50, '')) };
    for (const [n, act] of Object.entries(acts)) { await arm(); await act(); const x = await rawState(page); await page.evaluate(() => document.querySelector('#rtRaw [data-rawapp=waze]').click()); const y = await rawState(page);
      if (x.on || x.go || x.href || x.dest || x.pressed.length) bad.push(`${n}: still armed`); if (y.go || y.href) bad.push(`${n}: can be rearmed`); if (n === 'Follow my drive') await page.click('#rtEnd'); }
    await ctx.close();
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'not offered for ambiguous, incomplete or non-address text; every change clears it' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('typed address · a trip under 5 miles between known places can still be opened (only the story preview is refused): the looked-up address goes in full and isn\'t called unchecked; from My location the position is not sent; the same place twice offers nothing', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); await addrSearch(ctx, civic); const bad = [];
    await page.evaluate(() => go('route')); await page.waitForTimeout(300); const near = async (f, t) => { await page.evaluate(([a, b]) => { window.routePlan(a, b, 50, ''); }, [f, t]); return rawState(page); };
    const addr = { name: NYM, lat: 40.71303, lon: -74.00347, addr: true, priv: true };
    let x = await near('nyc', addr); if (!(x.on && /under 5 miles/.test(x.why) && !x.go && !x.result)) bad.push(`short trip: ${x.on} "${x.why}"`);
    x = await rawPick(page, 'google'); if (!(x.go && qp(x.go.href) === G({ destination: NYM }) && x.dest === NYM && !/has not checked it/.test(x.fine))) bad.push(`short trip: ${x.go && qp(x.go.href)}`);
    x = await near({ name: 'My location', lat: 40.7301, lon: -74.0101, here: true }, addr); x = await rawPick(page, 'waze'); if (!(x.go && qp(x.go.href) === want('https://waze.com/ul', { q: NYM }) && !/40\.73|74\.01/.test(x.href + x.dest + x.fine + x.hash + x.saved))) bad.push(`from My location: ${x.go && qp(x.go.href)}`);
    x = await near('nyc', 'nyc'); if (x.on || x.href) bad.push('the same city twice is offered');
    await ctx.close();
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'short trips open the destination only; same place offers nothing' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  // ---- Address search branch: providers, fallback, cancellation, map points, saved places, configuration ----
  const BISHOP = '377 W Line St, Bishop, CA 93514';
  const CENSUS = (addr, lat, lon, zip, city, st) => ({ result: { addressMatches: [{ matchedAddress: addr, coordinates: { x: lon, y: lat }, addressComponents: { city, state: st, zip, fromAddress: '301', toAddress: '399' } }] } });
  const CEN_BISHOP = CENSUS('377 W LINE ST, BISHOP, CA, 93514', 37.36279, -118.39925, '93514', 'BISHOP', 'CA');
  // Census answers only by JSONP: the mock replies with a script that calls the page's callback.
  const censusMock = async (ctx, reply, delay) => { const hits = [];
    await ctx.route('https://geocoding.geo.census.gov/**', async r => { const u = new URL(r.request().url()), q = u.searchParams.get('address') || '';
      hits.push({ q, cb: u.searchParams.get('callback') || '', fmt: u.searchParams.get('format') || '' });
      const d = typeof delay === 'function' ? delay(q) : delay; if (d) await new Promise(res => setTimeout(res, d));
      const body = typeof reply === 'function' ? reply(q) : reply;
      r.fulfill({ contentType: 'application/javascript', body: (u.searchParams.get('callback') || 'x') + '(' + JSON.stringify(body || { result: { addressMatches: [] } }) + ')' }).catch(() => {}); });
    return hits; };
  const boxState = page => page.evaluate(() => ({ note: rtGeoNote.textContent, msg: rtLinkMsg.textContent, list: [...document.querySelectorAll('#rtToList li')].map(l => l.textContent),
    result: !rtResult.hidden, to: rtToQ.value, chosen: rtToQ.classList.contains('chosen'), full: rtToFull.hidden ? '' : rtToFull.textContent, hash: location.hash, saved: localStorage.getItem('lorewayRoute') }));

  await test('address search · fallback: with the census flag on, an address the map search can’t find is looked up in U.S. Census address ranges by JSONP; it is labelled an estimated position, explained, never chosen for the person, and stays private; with the flag off (the default) Census is never asked; an exact map-search match never asks Census; a Census reply that differs is not offered as the address', async () => {
    const r = {}, errs = [];
    { const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); await addrSearch(ctx, () => []); const hits = await censusMock(ctx, CEN_BISHOP);
      await fromHome(page, 'Los Angeles, CA', BISHOP); await page.waitForTimeout(1500); r.off = { ...(await boxState(page)), hits: hits.length }; errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP + '?ff=census', { width: 375, height: 812 }); await addrSearch(ctx, () => []); const hits = await censusMock(ctx, CEN_BISHOP);
      await fromHome(page, 'Los Angeles, CA', BISHOP); await page.waitForTimeout(1500); r.on = await boxState(page); r.hits = hits.map(h => ({ ...h }));
      await page.click('#rtToList li button'); await page.waitForTimeout(900); r.chosen = await boxState(page); r.nav = await pick(page, 'google', 'drive');
      errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP + '?ff=census', { width: 375, height: 812 }); await addrSearch(ctx, civic); const hits = await censusMock(ctx, CEN_BISHOP);
      await fromHome(page, 'Denver, CO', '200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(1500); r.exact = { ...(await boxState(page)), hits: hits.length }; errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP + '?ff=census', { width: 375, height: 812 }); await addrSearch(ctx, () => []); await censusMock(ctx, CEN_BISHOP);
      await fromHome(page, 'Los Angeles, CA', '377 W Lyne St, Bishop, CA 93514'); await page.waitForTimeout(1500); r.diff = await boxState(page); errs.push(...errors); await ctx.close(); }
    const bad = [];
    if (!(r.off.hits === 0 && !/Census/.test(r.off.note) && !/Census/.test(r.off.msg) && !r.off.result)) bad.push(`flag off: ${r.off.hits} Census requests, note "${r.off.note.slice(-90)}", msg "${r.off.msg.slice(0, 60)}"`);
    if (!(/also sent to the U\.S\. Census Bureau’s geocoder, which estimates its position/.test(r.on.note) && /Test features on for this page: census\./.test(r.on.note))) bad.push(`notice with the flag on: "${r.on.note}"`);
    if (!(r.hits.length === 1 && r.hits[0].q === BISHOP && r.hits[0].fmt === 'jsonp' && /^__lwJsonp\d+_\d+$/.test(r.hits[0].cb))) bad.push(`Census requests ${JSON.stringify(r.hits)}`);
    if (!(r.on.list.length && /^377 W Line St, Bishop, CA 93514Address · estimated position · Placed along the street from U\.S\. Census address ranges; the building isn’t confirmed/.test(r.on.list[0]))) bad.push(`list ${JSON.stringify(r.on.list)}`);
    if (!(r.on.msg.startsWith('The map search has no exact entry for “' + BISHOP + '”. U.S. Census address ranges have it, but only as an estimated position') && !r.on.result && !r.on.chosen)) bad.push(`before choosing: planned ${r.on.result}, msg "${r.on.msg.slice(0, 90)}"`);
    if (!(r.chosen.result && r.chosen.full === 'Chosen address (position estimated from U.S. Census address ranges): ' + BISHOP && !r.chosen.hash && !r.chosen.saved)) bad.push(`after choosing: planned ${r.chosen.result}, line "${r.chosen.full}", link "${r.chosen.hash}", saved ${!!r.chosen.saved}`);
    if (!(r.nav.go && qp(r.nav.go.href) === G({ destination: BISHOP, dir_action: 'navigate' }) && r.nav.list[1] === 'Destination: ' + BISHOP + ' (Loreway’s own position for it is estimated; the maps app looks the address up itself)')) bad.push(`hand-off ${r.nav.go && qp(r.nav.go.href)} ${JSON.stringify(r.nav.list)}`);
    if (!(r.exact.hits === 0 && r.exact.result)) bad.push(`exact map-search match: ${r.exact.hits} Census requests, planned ${r.exact.result}`);
    if (!(!r.diff.result && !/^The map search has no exact entry/.test(r.diff.msg) && /No exact match/.test(r.diff.msg))) bad.push(`a Census reply for another street: planned ${r.diff.result}, msg "${r.diff.msg.slice(0, 80)}"`);
    return { ok: !errs.length && !bad.length, detail: bad.join(' | ') || 'flag off: Census never asked and never named; flag on: one JSONP request, an estimated-position entry, explained and chosen only by the person, private, sent as text; an exact map-search match skips Census; a misspelled street is not offered as the address' + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  await test('address search · a newer entry cancels the older request: the earlier map-search request is aborted outright, and a late Census reply for an older entry changes nothing', async () => {
    const { ctx, page, errors } = await open(APP + '?ff=census', { width: 375, height: 812 }); const aborted = [];
    page.on('requestfailed', rq => { if (/photon\.komoot\.io/.test(rq.url())) aborted.push(new URL(rq.url()).searchParams.get('q')); });
    await addrSearch(ctx, q => /^111 Old Rd/.test(q) ? { delay: 3000, features: [] } : []);
    const hits = await censusMock(ctx, q => /^333 /.test(q) ? CENSUS('333 OLD RD, BISHOP, CA, 93514', 37.37, -118.40, '93514', 'BISHOP', 'CA') : CENSUS('444 NEW RD, BISHOP, CA, 93514', 37.36, -118.41, '93514', 'BISHOP', 'CA'), q => /^333 /.test(q) ? 2500 : 0);
    await page.evaluate(() => go('route')); await page.waitForTimeout(300);
    await page.fill('#rtToQ', '111 Old Rd, Bishop, CA 93514'); await page.waitForTimeout(900);
    await page.fill('#rtToQ', '222 New Rd, Bishop, CA 93514'); await page.waitForTimeout(400);
    const a = aborted.slice();
    await page.fill('#rtToQ', '333 Old Rd, Bishop, CA 93514'); await page.waitForTimeout(1200);
    await page.fill('#rtToQ', '444 New Rd, Bishop, CA 93514'); await page.waitForTimeout(3500);
    const st = await boxState(page); await ctx.close();
    const bad = [];
    if (!a.includes('111 Old Rd, Bishop, CA 93514')) bad.push(`the older map-search request wasn't cancelled (cancelled: ${JSON.stringify(a)})`);
    if (!(st.list.some(l => /^444 New Rd/.test(l)) && !st.list.some(l => /^333 Old Rd/.test(l)))) bad.push(`list after a late Census reply ${JSON.stringify(st.list)}`);
    if (!hits.some(h => /^333 /.test(h.q))) bad.push('the older Census request was never made, so lateness wasn’t tested');
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'the 111 request was aborted when 222 was typed; the late 333 Census reply arrived after 444 was typed and changed nothing' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('address search · typed coordinates are an exact map point: offered at once with no search request, chosen with Enter, private (no link, no save, no Resume), and sent to a maps app as the coordinates themselves', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); const urls = await addrSearch(ctx, civic);
    await page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); }); await page.waitForTimeout(500);
    await page.fill('#rtToQ', '36.57850, -118.29230'); await page.waitForTimeout(900);
    const r = { list: await page.evaluate(() => [...document.querySelectorAll('#rtToList li')].map(l => l.textContent)), asked: urls.filter(u => /36\.578/.test(decodeURIComponent(u))).length };
    await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(900); r.st = await boxState(page); r.nav = await pick(page, 'google', 'drive');
    r.resume = await page.evaluate(() => window.routeSavedLabel ? window.routeSavedLabel() : '');
    await ctx.close();
    const bad = [], P = 'Map point 36.57850, -118.29230';
    if (!(r.list.length === 1 && r.list[0] === P + 'Map point · the exact position you gave' && r.asked === 0)) bad.push(`offered ${JSON.stringify(r.list)}, ${r.asked} search requests`);
    if (!(r.st.result && r.st.to === P && !r.st.hash && !r.st.saved && !r.resume)) bad.push(`after Enter: planned ${r.st.result}, box "${r.st.to}", link "${r.st.hash}", saved ${!!r.st.saved}, Resume "${r.resume}"`);
    if (!(r.nav.go && qp(r.nav.go.href) === G({ destination: '36.57850,-118.29230', dir_action: 'navigate' }) && r.nav.list[1] === 'Destination: ' + P)) bad.push(`hand-off ${r.nav.go && qp(r.nav.go.href)} ${JSON.stringify(r.nav.list)}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'offered at once with no request, chosen with Enter, private, and handed off as 36.57850,-118.29230' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('address search · Choose on map: the pin in the middle of the map is used exactly as placed (only once zoomed in close enough), private, and Cancel changes nothing', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); await addrSearch(ctx, civic);
    await page.evaluate(() => { go('route'); window.routePlan('lax', 'nyc', 50, ''); }); await page.waitForTimeout(500);
    await page.click('#rtToPin'); await page.waitForTimeout(400);
    const r = { open: await page.evaluate(() => !pinPick.hidden) };
    await page.evaluate(() => window.routePin.set(37.36279, -118.39925, 9)); r.far = await page.evaluate(() => ({ off: pinUse.disabled, hint: pinHint.textContent }));
    await page.click('#pinCancel'); await page.waitForTimeout(200); r.cancel = await page.evaluate(() => ({ open: !pinPick.hidden, to: rtToQ.value }));
    await page.click('#rtToPin'); await page.waitForTimeout(400); await page.evaluate(() => window.routePin.set(37.36279, -118.39925, 16));
    r.coords = await page.evaluate(() => pinCoords.textContent); await page.click('#pinUse'); await page.waitForTimeout(900);
    r.st = await boxState(page); r.closed = await page.evaluate(() => pinPick.hidden); await ctx.close();
    const bad = [], P = 'Map point 37.36279, -118.39925';
    if (!r.open) bad.push('the map did not open');
    if (!(r.far.off && /Zoom in closer/.test(r.far.hint))) bad.push(`zoomed out: Use enabled ${!r.far.off}`);
    if (!(!r.cancel.open && r.cancel.to === 'New York, NY')) bad.push(`Cancel: open ${r.cancel.open}, To "${r.cancel.to}"`);
    if (!(r.coords === '37.36279, -118.39925' && r.closed && r.st.to === P && r.st.result && !r.st.hash && !r.st.saved)) bad.push(`after Use: "${r.st.to}", planned ${r.st.result}, link "${r.st.hash}", saved ${!!r.st.saved}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'Use is off until zoom 12; Cancel keeps New York; Use sets ' + P + ', plans, and keeps it private' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('address search · saved places and recent searches stay on the device: a chosen city becomes a recent search, an address never does; local explicit test opt-in permits private Save, both show when an empty box gets focus, and Settings clears them', async () => {
    const { ctx, page, errors } = await open(APP + '?ff=privatePlaces', { width: 375, height: 812 }); await addrSearch(ctx, civic);
    await page.evaluate(() => go('route')); await page.waitForTimeout(300);
    await page.fill('#rtFromQ', 'denver'); await page.waitForTimeout(400); await page.click('#rtFromList li:first-child button'); await page.waitForTimeout(300);
    await page.fill('#rtToQ', '200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(1300); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200);
    const r = { planned: await page.evaluate(() => !rtResult.hidden), saveBtn: await page.evaluate(() => rtToSave.hidden ? '' : rtToSave.textContent) };
    await page.click('#rtToSave'); await page.waitForTimeout(200); r.after = await page.evaluate(() => rtToSave.textContent);
    r.store = await page.evaluate(() => JSON.parse(localStorage.getItem('lorewayPlaces') || 'null'));
    await page.reload(); await page.waitForTimeout(900); await page.evaluate(() => go('route')); await page.waitForTimeout(300);
    await page.click('#rtToQ'); await page.waitForTimeout(300); r.list = await page.evaluate(() => [...document.querySelectorAll('#rtToList li')].map(l => l.textContent));
    await page.click('#rtToList li:first-child button'); await page.waitForTimeout(300);
    await page.fill('#rtFromQ', 'denver'); await page.waitForTimeout(400); await page.click('#rtFromList li:first-child button'); await page.waitForTimeout(1000);
    r.st = await boxState(page);
    await page.evaluate(() => go('settings')); await page.waitForTimeout(200); r.counts = await page.evaluate(() => [plSavedCount.textContent, plRecentCount.textContent, !plRow.hidden]);
    await page.click('#plClearRecent'); await page.click('#plClearSaved'); r.cleared = await page.evaluate(() => [plSavedCount.textContent, plRecentCount.textContent, localStorage.getItem('lorewayPlaces')]);
    await ctx.close();
    const bad = [];
    if (!(r.planned && r.saveBtn === '☆ Save this place' && r.after === '★ Saved on this device')) bad.push(`save button "${r.saveBtn}" → "${r.after}"`);
    const st = r.store || {};
    if (!(st.v === 1 && st.recent && st.recent.length === 1 && st.recent[0].name === 'Denver, CO' && st.saved && st.saved.length === 1 && st.saved[0].name === LA && st.saved[0].priv === true && st.saved[0].addr === true && !st.recent.some(x => x.addr))) bad.push(`stored ${JSON.stringify(st).slice(0, 220)}`);
    if (!(r.list[0] === LA + 'Saved place · Address' && r.list.some(l => l === 'Denver, CORecent · City'))) bad.push(`empty-box list ${JSON.stringify(r.list)}`);
    if (!(r.st.to === LA && r.st.result && !r.st.hash && !r.st.saved)) bad.push(`trip to the saved address: planned ${r.st.result}, link "${r.st.hash}", saved ${!!r.st.saved}`);
    if (!(r.counts.join() === '1,1,true' && r.cleared[0] === '0' && r.cleared[1] === '0' && JSON.parse(r.cleared[2]).saved.length === 0)) bad.push(`Settings ${JSON.stringify(r.counts)} → ${JSON.stringify(r.cleared)}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'Denver recent, the address only saved by tapping Save and still private; both listed on an empty box after a reload; Settings counted 1 and 1, then cleared both' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('address search · a ZIP code is an approximate area, never an address; the configuration keeps new providers off on the public site and names test features; the log keeps errors on the device without typed text', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 });
    await addrSearch(ctx, q => q === '93514' ? [PH({ osm_key: 'place', osm_value: 'postcode', type: 'postcode', postcode: '93514', name: '93514', city: 'Bishop', state: 'California' }, 37.3639, -118.3951)] : []);
    await page.evaluate(() => go('route')); await page.waitForTimeout(300); await page.fill('#rtToQ', '93514'); await page.waitForTimeout(1300);
    const r = { list: await page.evaluate(() => [...document.querySelectorAll('#rtToList li')].map(l => l.textContent)) };
    r.cfg = await page.evaluate(() => { const C = window.lwComputeConfig, L = (h, p, q, pr) => C({ protocol: pr || 'https:', hostname: h, pathname: p || '/loreway/dist/index.html', search: q || '' });
      const pick = c => [c.env, c.flags.census, c.flags.proxySearch, c.flags.places, c.flags.pins, c.flags.coords, c.overrides.join('+')].join(',');
      return { pub: pick(L('sf7yr8r5n7-cpu.github.io')), pubFF: pick(L('sf7yr8r5n7-cpu.github.io', '', '?ff=census,proxySearch,privatePlaces,-pins')), pubTest: pick(L('sf7yr8r5n7-cpu.github.io', '', '?env=test')),
        stage: pick(L('staging.loreway.example')), local: pick(L('', '/x/dist/index.html', '', 'file:')), test: pick(L('localhost', '', '?env=test')), here: window.LW_CONFIG.env, frozen: Object.isFrozen(window.LW_CONFIG) }; });
    r.log = await page.evaluate(async () => { lwLog.clear(); lwLog.info('search', 'test', { provider: 'photon', n: 3, q: '200 N Spring St' }); setTimeout(() => { throw new Error('boom'); }, 0); await new Promise(res => setTimeout(res, 50)); return lwLog.dump(); });
    await ctx.close();
    const bad = [];
    if (!(r.list.length === 1 && r.list[0] === 'ZIP code 93514, Bishop, CaliforniaZIP code area · approximate')) bad.push(`ZIP list ${JSON.stringify(r.list)}`);
    const c = r.cfg;
    if (c.pub !== 'production,false,false,true,true,true,') bad.push(`public site ${c.pub}`);
    if (c.pubFF !== 'production,false,false,true,false,true,-pins') bad.push(`public site with ?ff ${c.pubFF}`);
    if (c.pubTest !== 'production,false,false,true,true,true,') bad.push(`?env=test on the public site ${c.pubTest}`);
    if (!(c.stage.startsWith('staging,false') && c.local.startsWith('local,false') && c.test.startsWith('test,false') && c.here === 'local' && c.frozen)) bad.push(`environments ${JSON.stringify(c)}`);
    const info = r.log.find(x => x.msg === 'test'), err = r.log.find(x => x.level === 'error' && /boom/.test(x.msg));
    if (!(info && info.extra.provider === 'photon' && info.extra.n === 3 && !('q' in info.extra) && err)) bad.push(`log ${JSON.stringify(r.log).slice(0, 200)}`);
    const pageErr = errors.filter(e => !/boom/.test(e));
    return { ok: !pageErr.length && !bad.length, detail: bad.join(' | ') || 'ZIP 93514 shown as an approximate area; public site: Census and the search server off, ?ff named; staging/local/test detected; the log kept the error and dropped the typed address' + (pageErr.length ? ' | errors: ' + pageErr.join('; ') : '') };
  });

  await test('address search · ranking: a typed street address lists what matches it word for word first (a sure position before an estimated one), then a near miss that differs in one named way; everything else keeps its order; a place name keeps the usual order; nothing is chosen for the person', async () => {
    const r = {}, errs = [], at = (l, re) => l.findIndex(x => re.test(x));
    { const { ctx, page, errors } = await open(APP, { width: 375, height: 812 });
      await addrSearch(ctx, q => /90012$/.test(q) ? [AD.ar, AD.ncEast, AD.va, AD.laHall] : /90013$/.test(q) ? [AD.ar, AD.laHall] : /^spring street$/i.test(q) ? [AD.ar, AD.laHall] : []);
      await page.evaluate(() => go('route')); await page.waitForTimeout(300);
      await page.fill('#rtToQ', '200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(1500); r.exact = await boxState(page);
      await page.fill('#rtToQ', '200 N Spring St, Los Angeles, CA 90013'); await page.waitForTimeout(1500); r.near = await boxState(page);
      await page.fill('#rtToQ', 'Spring Street'); await page.waitForTimeout(1500); r.place = await boxState(page);
      errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP + '?ff=census', { width: 375, height: 812 }); await addrSearch(ctx, () => [AD.ar]); await censusMock(ctx, CEN_BISHOP);
      await page.evaluate(() => go('route')); await page.waitForTimeout(300);
      await page.fill('#rtToQ', BISHOP); await page.waitForTimeout(1800); r.est = await boxState(page); errs.push(...errors); await ctx.close(); }
    const bad = [], E = r.exact.list, N = r.near.list, P = r.place.list, S = r.est.list, FORD = /Fordyce/, LA = /^200 North Spring Street, Los Angeles, CA 90012Address/;
    if (!(LA.test(E[0] || '') && 0 < at(E, FORD) && at(E, FORD) < at(E, /Seven Springs/) && at(E, /Seven Springs/) < at(E, /Falls Church/))) bad.push(`exact match: ${JSON.stringify(E)}`);
    if (!(LA.test(N[0] || '') && /Different: ZIP code 90012, not 90013/.test(N[0]) && at(N, FORD) > 0)) bad.push(`near miss: ${JSON.stringify(N)}`);
    if (!(at(P, FORD) >= 0 && at(P, FORD) < at(P, /Los Angeles, CA 90012/))) bad.push(`place name: ${JSON.stringify(P)}`);
    if (!(/^377 W Line St, Bishop, CA 93514Address · estimated position/.test(S[0] || '') && at(S, FORD) > 0)) bad.push(`estimated position: ${JSON.stringify(S)}`);
    for (const [k, v] of Object.entries(r)) if (v.result || v.chosen) bad.push(`${k}: something was chosen (planned ${v.result}, chosen ${v.chosen})`);
    return { ok: !errs.length && !bad.length, detail: bad.join(' | ') || 'the exact address moved from last to first, the rest in their order; a one-ZIP near miss first; a place name unchanged; an estimated Census position above an unrelated result; nothing chosen' + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  // ---- Highway 395 road pilot: the preview follows a bundled real road line ----
  await test('395 road · a trip whose ends are both on the Los Angeles–Bishop road follows I-5, CA-14 and US-395 in both directions, with the road\'s own length and distances, a plain "approximate, not navigation" note, and no routing request; other trips, a through city and ends off the road keep the city-to-city line', async () => {
    const log = [], { ctx, page, errors } = await open(APP, { width: 375, height: 812, log }); const bad = [];
    await page.evaluate(() => go('route')); await page.waitForTimeout(300);
    const go2 = (f, t, w = 25, v = '') => page.evaluate(([a, b, c, d]) => { const r = window.routePlan(a, b, c, d); return { road: !!r.road, miles: r.miles, pts: r.pts, list: r.list.map(s => [s.row[1], +s.d.toFixed(2)]), note: document.getElementById('rtRoad').hidden ? '' : document.getElementById('rtRoad').innerText, sum: document.getElementById('rtSummary').textContent }; }, [f, t, w, v]);
    const BIS = { name: 'Bishop City Hall', lat: 37.3622, lon: -118.3957 }, LP = { name: 'Lone Pine', lat: 36.6061, lon: -118.0629 };
    const n = await go2('lax', BIS), s = await go2(BIS, 'lax'), part = await go2(LP, BIS);
    const man = x => (x.list.find(y => /Manzanar/.test(y[0])) || [])[1];
    if (!(n.road && n.miles > 262 && n.miles < 272 && man(n) < 1 && /about 270 miles/.test(n.sum))) bad.push(`north: road ${n.road}, ${n.miles} mi, Manzanar ${man(n)} mi, "${n.sum}"`);
    if (!/I-5, CA-14 and US-395.*approximate and not navigation.*Olancha was rebuilt in 2025/.test(n.note) || /Olancha/.test(part.note)) bad.push(`note "${n.note}" / "${part.note}"`);
    if (!(s.road && Math.abs(s.miles - n.miles) < .5 && s.list.map(x => x[0]).join() === n.list.map(x => x[0]).reverse().join() && s.pts[0][0] > 37 && s.pts.at(-1)[0] < 34.2)) bad.push('southbound is not the same road reversed');
    if (!(part.road && part.miles > 50 && part.miles < 66 && Math.abs(part.pts[0][0] - LP.lat) < .01 && Math.abs(part.pts.at(-1)[0] - BIS.lat) < .01)) bad.push(`Lone Pine to Bishop: ${part.miles} mi from ${part.pts[0]} to ${part.pts.at(-1)}`);
    for (const [what, r] of [['through city', await go2('lax', BIS, 25, 'bfl')], ['other trip', await go2('lax', 'nyc')], ['end off the road', await go2('lax', { name: 'Mammoth Lakes', lat: 37.6485, lon: -118.9721 })]]) if (r.road || r.note) bad.push(`${what}: uses the road line`);
    await go2('lax', BIS); await page.evaluate(() => window.lwTrip('hike', 'jmt')); await page.waitForTimeout(500); if (await visible(page, '#rtRoad')) bad.push('the note stays on a hike trip');
    if (log.some(u => /route\/v1|directions|router/i.test(u))) bad.push('a routing request was made');
    await ctx.close();
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `${n.miles.toFixed(1)} mi north and south, Manzanar ${man(n)} mi from the road; other trips unchanged` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('place search · a typed state lists that state’s map results first (Loreway’s own places stay on top, nothing else moves); a corner gets a plain note and Choose on map, never a street standing in for it; place names with "and" are left alone', async () => {
    const spr = [PH({ osm_key: 'place', osm_value: 'city', type: 'city', name: 'Springfield', state: 'Missouri' }, 37.209, -93.2923), PH({ osm_key: 'place', osm_value: 'city', type: 'city', name: 'Springfield', state: 'Massachusetts' }, 42.1015, -72.5898),
      PH({ osm_key: 'place', osm_value: 'city', type: 'city', name: 'Springfield', state: 'Illinois' }, 39.7817, -89.6501), PH({ osm_key: 'place', osm_value: 'city', type: 'city', name: 'Springfield', state: 'Oregon' }, 44.0462, -123.022)];
    const street = PH({ osm_key: 'highway', osm_value: 'residential', type: 'street', name: 'Main Street', city: 'Bishop', state: 'California' }, 37.3635, -118.3951);
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 });
    await addrSearch(ctx, q => /springfield/i.test(q) ? spr : /main/i.test(q) ? [street] : []);
    await page.evaluate(() => go('route')); await page.waitForTimeout(300);
    const r = {}, typeIn = async (v, k) => { await page.fill('#rtToQ', v); await page.waitForTimeout(1500); r[k] = await boxState(page); };
    await typeIn('Springfield, IL', 'code'); await typeIn('Springfield, Illinois', 'name'); await typeIn('Springfield', 'plain');
    await typeIn('Main St & Line St, Bishop, CA', 'corner'); r.cornerPin = await page.evaluate(() => !!document.querySelector('#rtToList .rtSugPin'));
    if (r.cornerPin) { await page.click('#rtToList .rtSugPin'); await page.waitForTimeout(600); r.pinOpen = await page.evaluate(() => !document.getElementById('pinPick').hidden); await page.click('#pinCancel'); await page.waitForTimeout(300); }
    const cross = await page.evaluate(() => ['Main St & Elm Ave', 'US 395 and W Line St', 'N 1st St at W Elm St', 'I-5 & CA-14', 'Lewis and Clark Trail', 'Bed and Breakfast Inn', 'AT&T Store', '200 Main St & Elm Ave', 'Starbucks at Main St'].map(q => [q, window.routeAddr.crossLike(q)]));
    await ctx.close();
    const bad = [], at = (l, re) => l.findIndex(x => re.test(x)), IL = /^Springfield, Illinois/, MO = /^Springfield, Missouri/, MA = /^Springfield, Massachusetts/, OR = /^Springfield, Oregon/;
    for (const k of ['code', 'name']) { const L = r[k].list; if (!(at(L, IL) >= 0 && at(L, IL) < at(L, MO) && at(L, MO) < at(L, MA) && at(L, MA) < at(L, OR))) bad.push(`${k}: ${JSON.stringify(L)}`); }
    { const L = r.plain.list; if (!(at(L, MO) >= 0 && at(L, MO) < at(L, MA) && at(L, MA) < at(L, IL) && at(L, IL) < at(L, OR))) bad.push(`no state typed, order changed: ${JSON.stringify(L)}`); }
    { const L = r.corner.list; if (!(/^Corners can’t be looked up yet/.test(L[0] || '') && /Choose on map/.test(L[0]) && r.cornerPin && r.pinOpen && at(L, /^Main Street, Bishop, California/) > 0)) bad.push(`corner: pin ${r.cornerPin}/${r.pinOpen} ${JSON.stringify(L)}`); }
    const want = { 'Main St & Elm Ave': true, 'US 395 and W Line St': true, 'N 1st St at W Elm St': true, 'I-5 & CA-14': true, 'Lewis and Clark Trail': false, 'Bed and Breakfast Inn': false, 'AT&T Store': false, '200 Main St & Elm Ave': false, 'Starbucks at Main St': false };
    for (const [q, v] of cross) if (v !== want[q]) bad.push(`corner test "${q}": ${v}`);
    for (const [k, v] of Object.entries(r)) if (v && typeof v === 'object' && (v.result || v.chosen)) bad.push(`${k}: something was chosen`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || 'IL first for "IL" and "Illinois", the rest in their order; no state typed: unchanged; a corner shows the note and opens Choose on map, the street still listed below; 9 corner and non-corner phrasings judged right' + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('address search · matching from the national sweep: any apostrophe is one apostrophe ("Coeur D`alene") and a town\'s leading "The" is set aside only with a matching ZIP code ("Bronx, NY 10463" = The Bronx; without the ZIP it isn\'t used); a direction on the other side of the name ("N 5th Av" for "5th Avenue North") stays unnamed and unused, as #59\'s review decided', async () => {
    const F = { cda: PH({ osm_key: 'amenity', osm_value: 'library', housenumber: '702', street: 'East Front Avenue', city: "Coeur d'Alene", state: 'Idaho', postcode: '83814' }, 47.6747, -116.7783),
      bronx: PH({ osm_key: 'amenity', osm_value: 'library', housenumber: '650', street: 'West 235th Street', city: 'New York', district: 'The Bronx', state: 'New York', postcode: '10463' }, 40.8858, -73.9083),
      waite: PH({ osm_key: 'amenity', osm_value: 'library', housenumber: '253', street: '5th Avenue North', city: 'Waite Park', state: 'Minnesota', postcode: '56387' }, 45.5571, -94.2236),
      mill: PH({ osm_key: 'amenity', osm_value: 'library', housenumber: '101', street: 'North Mill Street', city: 'Rushford', state: 'Minnesota', postcode: '55971' }, 43.8105, -91.7535) };
    const by = q => /spring st/i.test(q) ? [AD.laHall] : /coeur/i.test(q) ? [F.cda] : /235/.test(q) ? [F.bronx] : /waite/i.test(q) ? [F.waite] : /rushford/i.test(q) ? [F.mill] : [];
    const r = {}, errs = [];
    for (const [k, to] of [['cda', '702 E Front Ave, Coeur D`alene, ID 83814'], ['bronx', '650 W 235th St, Bronx, NY 10463'], ['bronxNoZip', '650 W 235th St, Bronx, NY']]) {
      const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); await addrSearch(ctx, by);
      await fromHome(page, '200 N Spring St, Los Angeles, CA 90012', to); await page.waitForTimeout(1500); r[k] = await boxState(page); errs.push(...errors); await ctx.close(); }
    { const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); await addrSearch(ctx, by);
      await page.evaluate(() => go('route')); await page.waitForTimeout(300);
      await page.fill('#rtToQ', '253 N 5th Av, Waite Park, MN 56387'); await page.waitForTimeout(1500); r.swap = await boxState(page);
      await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(600); r.swapEnter = await boxState(page);
      await page.fill('#rtToQ', '101 Mill Street S, Rushford, MN 55971'); await page.waitForTimeout(1500); r.opposite = await boxState(page);
      errs.push(...errors); await ctx.close(); }
    const bad = [];
    if (!(r.cda.chosen && r.cda.result && /702 East Front Avenue, Coeur d.Alene, ID 83814/.test(r.cda.full + r.cda.to))) bad.push(`Coeur d'Alene not used: ${JSON.stringify(r.cda)}`);
    if (!(r.bronx.chosen && r.bronx.result && /650 West 235th Street/.test(r.bronx.full + r.bronx.to))) bad.push(`Bronx not used: ${JSON.stringify(r.bronx)}`);
    if (r.bronxNoZip.chosen || r.bronxNoZip.result || !r.bronxNoZip.list.some(x => /650 West 235th Street/.test(x))) bad.push(`Bronx without a ZIP code (article alone): ${JSON.stringify({ chosen: r.bronxNoZip.chosen, planned: r.bronxNoZip.result, list: r.bronxNoZip.list })}`);
    if (!(r.swap.list.length && !r.swap.list.some(x => /Different/.test(x)) && !r.swap.chosen && !r.swapEnter.chosen && !r.swapEnter.result)) bad.push(`moved direction: ${JSON.stringify(r.swap.list)} enter chosen ${r.swapEnter.chosen} planned ${r.swapEnter.result}`);
    if (!(!r.opposite.chosen && !r.opposite.list.some(x => /Different/.test(x)))) bad.push(`opposite direction: ${JSON.stringify(r.opposite.list)}`);
    return { ok: !errs.length && !bad.length, detail: bad.join(' | ') || 'Coeur d’Alene and the Bronx (with its ZIP code) used; the Bronx without a ZIP code listed, not used; "N 5th Av" against 5th Avenue North: listed with no difference named, not used even with Enter; "Mill Street S" against North Mill Street: the same' + (errs.length ? ' | errors: ' + errs.join('; ') : '') };
  });

  await test('address search · Choose on map works from the keyboard: focus moves into the picker (to the map) even while "Use" is off, arrows move the map, Tab and Shift+Tab stay inside, Escape closes and returns to the box', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 });
    await page.evaluate(() => go('route')); await page.waitForTimeout(300);
    await page.click('#rtToPin'); await page.waitForTimeout(500);
    const st = () => page.evaluate(() => { const a = document.activeElement; return { id: a ? a.id : '', inside: !!(a && a.closest('#pinPick')), coords: document.getElementById('pinCoords').textContent, use: document.getElementById('pinUse').disabled, open: !document.getElementById('pinPick').hidden, label: document.getElementById('pinMap').getAttribute('aria-label') || '' }; });
    const r = { start: await st() };
    for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight'); await page.waitForTimeout(500); r.moved = await st();
    // Tab through every control: focus must never leave the dialog
    const seen = []; for (let i = 0; i < 12; i++) { await page.keyboard.press('Tab'); seen.push(await page.evaluate(() => !!document.activeElement.closest('#pinPick'))); }
    for (let i = 0; i < 12; i++) { await page.keyboard.press('Shift+Tab'); seen.push(await page.evaluate(() => !!document.activeElement.closest('#pinPick'))); }
    await page.keyboard.press('Escape'); await page.waitForTimeout(300); r.closed = await st();
    await ctx.close();
    const bad = [];
    if (!(r.start.open && r.start.inside && r.start.id === 'pinMap' && r.start.use)) bad.push(`focus on open: ${JSON.stringify(r.start)}`);
    if (!/Arrow keys move it/.test(r.start.label)) bad.push('the map has no keyboard label');
    if (r.moved.coords === r.start.coords) bad.push(`arrows did not move the map (${r.start.coords})`);
    if (seen.some(x => !x)) bad.push(`focus left the dialog: ${JSON.stringify(seen)}`);
    if (!(!r.closed.open && r.closed.id === 'rtToQ')) bad.push(`Escape: ${JSON.stringify(r.closed)}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `focus on the map with Use off; arrows moved ${r.start.coords} → ${r.moved.coords}; 24 Tab and Shift+Tab presses stayed inside; Escape returned to the To box` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('airport codes · "lax" or "BIH" offers the airport from Loreway\'s own FAA list, offline too; capitals put it first, "San" keeps Loreway\'s places first; Enter picks a code typed in capitals and only offers one typed otherwise', async () => {
    const log = [], { ctx, page, errors } = await open(APP, { width: 375, height: 812, log });
    await page.evaluate(() => { lwSetOnline(false); go('route'); }); await page.waitForTimeout(300);
    const r = {}, typeIn = async (v, k) => { await page.fill('#rtToQ', v); await page.waitForTimeout(900); r[k] = await boxState(page); };
    await typeIn('lax', 'lax'); await typeIn('SAN', 'SAN'); await typeIn('San', 'San');
    await page.fill('#rtToQ', 'bih'); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(600); r.lower = await boxState(page);
    await page.fill('#rtToQ', 'BIH'); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(600); r.enter = await boxState(page);
    r.count = await page.evaluate(() => Array.isArray(window.LW_AIRPORTS) ? window.LW_AIRPORTS.length : 0);
    await ctx.close();
    const bad = [], at = (l, re) => l.findIndex(x => re.test(x));
    if (r.count < 300) bad.push(`list has ${r.count} airports`);
    if (!/^Los Angeles International Airport \(LAX\)Airport · code LAX · Los Angeles, CA/.test(r.lax.list[0] || '')) bad.push(`lax: ${JSON.stringify(r.lax.list)}`);
    if (!/^San Diego International Airport \(SAN\)/.test(r.SAN.list[0] || '')) bad.push(`SAN not first: ${JSON.stringify(r.SAN.list.slice(0, 4))}`);
    { const L = r.San.list, a = at(L, /\(SAN\)/); if (!(a > 0 && L.slice(0, a).every(x => /City$|Loreway place #\d+$/.test(x)))) bad.push(`San: ${JSON.stringify(L)}`); }
    if (!(!r.lower.chosen && r.lower.list.some(x => /^Bishop Airport \(BIH\)/.test(x)))) bad.push(`Enter on "bih": ${JSON.stringify({ chosen: r.lower.chosen, to: r.lower.to, list: r.lower.list })}`);
    if (!(r.enter.chosen && /^Bishop Airport \(BIH\)/.test(r.enter.to))) bad.push(`Enter on "BIH": ${JSON.stringify({ chosen: r.enter.chosen, to: r.enter.to })}`);
    if (log.some(u => /photon|komoot|census|arcgis/i.test(u))) bad.push('a request was sent while offline: ' + log.filter(u => /photon|komoot|census|arcgis/i.test(u)).slice(0, 2).join(' '));
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `${r.count} airports on the device; "lax" → LAX first; "SAN" → San Diego first; "San" → Loreway places first; Enter on "bih" offers Bishop Airport (BIH) and Enter on "BIH" chooses it; nothing sent (Online off)` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('airport codes · a town spelled like a code ("Ord", Nebraska) is never swapped for the airport (Chicago O\'Hare, ORD); "ORD" in capitals still picks the airport', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 });
    const town = { properties: { countrycode: 'US', osm_key: 'place', osm_value: 'town', type: 'city', name: 'Ord', state: 'Nebraska', county: 'Valley County' }, geometry: { coordinates: [-98.926, 41.6033] } };
    await addrSearch(ctx, q => /^ord$/i.test(q.trim()) ? [town] : []);
    await fromHome(page, 'Denver', 'San Diego'); await page.waitForTimeout(600);
    const r = {}, enter = async (v, k) => { await page.fill('#rtToQ', v); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1500); r[k] = await boxState(page); };
    await enter('Ord', 'town'); await enter('ORD', 'code');
    await ctx.close(); const bad = [];
    if (/O'Hare/.test(r.town.to || '') || (r.town.chosen && !/^Ord\b/.test(r.town.to || ''))) bad.push(`"Ord": ${JSON.stringify({ chosen: r.town.chosen, to: r.town.to, list: r.town.list })}`);
    if (!(r.code.chosen && /^Chicago O'Hare International Airport \(ORD\)/.test(r.code.to))) bad.push(`"ORD": ${JSON.stringify({ chosen: r.code.chosen, to: r.code.to })}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `"Ord" → ${r.town.chosen ? 'chose “' + r.town.to + '”' : 'asks, list ' + JSON.stringify(r.town.list.slice(0, 3))}, never O'Hare; "ORD" → Chicago O'Hare (ORD)` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('Amtrak stations · "Amtrak Reno" or "Truckee train station" picks the town’s one station from Loreway’s own list, offline and with nothing sent; two stations in a town are listed; a typed code is still the airport; no Amtrak or train word, no station (#71)', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 }); let sent = 0;
    await ctx.route(/photon\.komoot\.io|geocoding\.geo\.census\.gov/, r => { sent++; return r.fulfill({ status: 200, contentType: 'application/json', body: '{"features":[]}' }); });
    await fromHome(page, 'Denver', 'San Diego'); await page.evaluate(() => lwSetOnline(false)); await page.waitForTimeout(500); sent = 0; // count only what the station searches send
    const r = {}, enter = async (v, k) => { await page.fill('#rtToQ', v); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(700); r[k] = await boxState(page); };
    await enter('Amtrak Reno', 'reno'); await enter('Truckee train station', 'truckee'); await enter('amtrak reno nv', 'renoNV'); await enter('Portland Oregon Amtrak', 'portland');
    await enter('Amtrak Saint Louis', 'stl'); await enter('Toronto Amtrak, ON', 'toronto'); await enter('Amtrak Vancouver', 'vancouver'); await enter('train station in Sacramento, CA', 'sac'); await enter('Amtrak Springfield', 'spring');
    await enter('LAX', 'lax'); await enter('fire station Reno', 'fire'); await enter('Amtrak Bishop', 'bishop');
    const u = await page.evaluate(() => ({ none: routeAddr.stationsFor('Amtrak').length + routeAddr.stationsFor('Reno').length + routeAddr.stationsFor('Union Station Los Angeles').length, la: routeAddr.stationsFor('Los Angeles Amtrak').map(e => e.name),
      // every station in the list is offered when its town is typed the way #60's sweep typed it: "<Town> Amtrak Station, <ST>"
      missed: LW_STATIONS.filter(r => !routeAddr.stationsFor(r[1] + ' Amtrak Station, ' + r[2]).some(e => e.name === r[0])).map(r => r[0] + ', ' + r[2]), total: LW_STATIONS.length }));
    await ctx.close(); const bad = [], one = (k, re) => { if (!(r[k].chosen && re.test(r[k].to))) bad.push(`${k}: ${JSON.stringify({ chosen: r[k].chosen, to: r[k].to, msg: r[k].msg.slice(0, 90) })}`); };
    one('reno', /^Reno Amtrak Station$/); one('truckee', /^Truckee Amtrak Station$/); one('renoNV', /^Reno Amtrak Station$/); one('portland', /^Portland Amtrak Station$/);
    one('stl', /^St\. Louis Amtrak Station$/); one('toronto', /^Toronto Amtrak Station$/);
    if (!(!r.vancouver.chosen && /^There are 2 Amtrak stations in towns called Vancouver\./.test(r.vancouver.msg))) bad.push(`vancouver (WA and BC): ${JSON.stringify({ chosen: r.vancouver.chosen, to: r.vancouver.to, msg: r.vancouver.msg })}`); one('lax', /^Los Angeles International Airport \(LAX\)$/);
    if (!(!r.sac.chosen && /^There are 2 Amtrak stations in Sacramento, CA\./.test(r.sac.msg) && r.sac.list.slice(0, 2).every(x => /Sacramento/.test(x) && /Amtrak/.test(x)))) bad.push(`sac: ${JSON.stringify({ chosen: r.sac.chosen, msg: r.sac.msg, list: r.sac.list.slice(0, 3) })}`);
    if (!(!r.spring.chosen && /^There are \d Amtrak stations in towns called Springfield\./.test(r.spring.msg) && r.spring.list.filter(x => /Springfield Amtrak Station/.test(x)).length >= 2)) bad.push(`spring: ${JSON.stringify({ chosen: r.spring.chosen, msg: r.spring.msg, list: r.spring.list.slice(0, 4) })}`);
    if (r.fire.chosen || r.fire.list.some(x => /Amtrak/.test(x))) bad.push(`"fire station Reno" offered a station: ${JSON.stringify(r.fire.list.slice(0, 3))}`);
    if (r.bishop.chosen || r.bishop.list.some(x => /Amtrak/.test(x))) bad.push(`"Amtrak Bishop" (no station there): ${JSON.stringify({ chosen: r.bishop.chosen, to: r.bishop.to, list: r.bishop.list.slice(0, 3) })}`);
    if (u.none) bad.push(`${u.none} stations for "Amtrak", "Reno" or "Union Station Los Angeles"`);
    if (!(u.la.length === 2 && u.la.includes('Los Angeles Union Station (Amtrak)'))) bad.push(`Los Angeles: ${JSON.stringify(u.la)}`);
    if (sent) bad.push(`${sent} requests sent with Online off`);
    if (u.missed.length || u.total < 500) bad.push(`${u.missed.length} of ${u.total} stations not offered for "<Town> Amtrak Station, <ST>": ${u.missed.slice(0, 5).join('; ')}`);
    return { ok: !errors.length && !bad.length, detail: bad.join(' | ') || `7 single matches chosen (Reno, Truckee, "reno nv", Portland Oregon, Saint Louis, Toronto ON, and LAX still the airport); Sacramento, Springfield and Vancouver (WA and BC) listed; no station without an Amtrak or train word or where there is none; all ${u.total} stations offered for "<Town> Amtrak Station, <ST>"; nothing sent (Online off)` + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  await test('Amtrak stations · online, "Maricopa Amtrak Station, AZ" picks Maricopa from Loreway’s list even though the map search would list Flagstaff’s first (#60’s sweep)', async () => {
    const { ctx, page, errors } = await open(APP, { width: 375, height: 812 });
    await addrSearch(ctx, () => [{ properties: { countrycode: 'US', osm_key: 'railway', osm_value: 'station', name: 'Flagstaff Amtrak Station', city: 'Flagstaff', state: 'Arizona' }, geometry: { coordinates: [-111.6487, 35.1977] } }]);
    await fromHome(page, 'Denver', 'San Diego'); await page.waitForTimeout(600);
    await page.fill('#rtToQ', 'Maricopa Amtrak Station, AZ'); await page.press('#rtToQ', 'Enter'); await page.waitForTimeout(1200); const r = await boxState(page);
    await ctx.close();
    const ok = r.chosen && r.to === 'Maricopa Amtrak Station';
    return { ok: !errors.length && ok, detail: ok ? 'Maricopa Amtrak Station chosen; Flagstaff’s never offered first' : JSON.stringify({ chosen: r.chosen, to: r.to, msg: r.msg, list: r.list.slice(0, 3) }) + (errors.length ? ' | errors: ' + errors.join('; ') : '') };
  });

  // ---- Mike's #61 privacy review: prove each production default and each input path ----
  await test('#61 privacy · public and staging URL flags cannot authorize providers or private storage; local opt-in still works', async () => {
    const { ctx, page, errors } = await open(APP), urls = await addrSearch(ctx, () => []), hits = await censusMock(ctx, CEN_BISHOP);
    const r = await page.evaluate(async () => {
      const C = lwComputeConfig, mk = (hostname, pathname, search, protocol = 'https:') => C({ hostname, pathname, search, protocol });
      const url = '?env=test&ff=census,proxySearch,privatePlaces,-pins', keys = ['census','proxySearch','privatePlaces'];
      const publicCases = [
        mk('sf7yr8r5n7-cpu.github.io','/loreway/dist/index.html',url),
        mk('staging.example.com','/',url),
        mk('example.com','/loreway-staging/',url),
        mk('example.com','/', '?ff=-census,census,privatePlaces,proxySearch')
      ];
      const local = mk('localhost','/',url,'http:'), file = mk('','/dist/index.html',url,'file:');
      const blocked = await Promise.all([
        LWSearch.PROVIDERS.census.search('377 W Line St, Bishop, CA 93514'),
        LWSearch.PROVIDERS.proxy.search('377 W Line St, Bishop, CA 93514'),
        LWSearch.jsonp('https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=377%20W%20Line%20St')
      ].map(p => p.then(() => false, () => true)));
      return { denied: publicCases.every(c => keys.every(k => !c.flags[k]) && !c.overrides.some(k => keys.includes(k))),
        publicPins: publicCases[0].flags.pins, local: keys.every(k => local.flags[k] && file.flags[k]),
        defaults: keys.every(k => !LW_CONFIG.flags[k]), blocked, frozen: Object.isFrozen(LW_CONFIG.flags) };
    });
    await ctx.close();
    return { ok: !errors.length && r.denied && !r.publicPins && r.local && r.defaults && r.blocked.every(Boolean) && r.frozen && !urls.length && !hits.length,
      detail: JSON.stringify({ ...r, photon: urls.length, census: hits.length, errors }) };
  });

  await test('#61 privacy · coordinate prefixes and complete points never reach search providers through typing, Plan, Enter, Home or disabled coordinates', async () => {
    const { ctx, page, errors } = await open(APP + '?ff=census', { width: 375, height: 812 });
    const urls = await addrSearch(ctx, civic), hits = await censusMock(ctx, CEN_BISHOP);
    const P = '36.57850, -118.29230', Q = '37.36340, -118.39920', bad = [];
    await page.evaluate(() => { go('route'); routePlan('lax','nyc',50,''); });
    await page.waitForTimeout(300);
    for (const q of ['36.', '36.57850', '36.57850,', '36.57850, -118', 'N 36', 'N 36.57850 W 118', '36.57850° N, 118.2', '36 -']) {
      await page.fill('#rtToQ', q); await page.waitForTimeout(650);
    }
    const invalid = await boxState(page);
    await page.click('#rtPlan'); await page.waitForTimeout(300);
    if ((await boxState(page)).result || !/Enter valid coordinates/.test((await boxState(page)).msg)) bad.push('incomplete point did not fail locally');
    await page.fill('#rtToQ', P); await page.click('#rtPlan'); await page.waitForTimeout(500);
    let st = await boxState(page);
    if (!st.result || st.to !== 'Map point '+P || st.hash || st.saved) bad.push('Plan did not choose private coordinate');
    await page.fill('#rtFromQ', Q); await page.waitForTimeout(700); await page.press('#rtFromQ','Enter'); await page.click('#rtPlan'); await page.waitForTimeout(400);
    st = await boxState(page);
    if (!st.result || st.hash || st.saved || !(await page.inputValue('#rtFromQ')).startsWith('Map point '+Q)) bad.push('From Enter/Plan did not preserve private coordinate');
    await fromHome(page, Q, P); await page.waitForTimeout(700);
    st = await boxState(page); if (!st.result || st.hash || st.saved) bad.push('Home points did not plan privately');
    await fromHome(page, P, ''); await page.waitForTimeout(500);
    if (!(await page.inputValue('#rtFromQ')).startsWith('Map point '+P)) bad.push('Home single coordinate did not select locally');
    const direct = await page.evaluate(async q => Promise.all(Object.values(LWSearch.PROVIDERS).map(p => p.search(q).then(() => false, () => true))), P);
    if (!direct.every(Boolean)) bad.push('direct provider adapter bypass');
    if (urls.length || hits.length) bad.push('coordinate requests: '+JSON.stringify({ photon: urls.map(u => new URL(u).searchParams.get('q')), census: hits.length }));
    // Normal numbered addresses and ZIPs remain searchable.
    await page.fill('#rtToQ','200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(800);
    await page.fill('#rtToQ','93514'); await page.waitForTimeout(800);
    if (!urls.some(u => new URL(u).searchParams.get('q')==='200 N Spring St, Los Angeles, CA 90012') || !urls.some(u => new URL(u).searchParams.get('q')==='93514')) bad.push('ordinary address or ZIP suppressed');
    await ctx.close();
    const off = await open(APP+'?ff=-coords', {width:375,height:812}); const offUrls=await addrSearch(off.ctx,civic);
    await off.page.evaluate(() => { go('route'); routePlan('lax','nyc',50,''); });
    await off.page.fill('#rtToQ',P); await off.page.waitForTimeout(700); await off.page.click('#rtPlan'); await off.page.waitForTimeout(300);
    const offState=await boxState(off.page);
    if (offUrls.length || offState.result || !/Typed coordinates are disabled/.test(offState.msg)) bad.push('disabled coordinate flag leaked or selected input');
    errors.push(...off.errors); await off.ctx.close();
    return {ok: !errors.length && !bad.length, detail: bad.join(' | ') || '8 paused prefixes, invalid Plan, To Plan, From Enter/Plan, Home both/one, direct adapters and feature off: zero coordinate search requests; normal address and ZIP requested' + (errors.length ? ' | errors '+errors.join('; ') : '')};
  });

  await test('#61 privacy · private saving is off by default, including hidden-button calls, map points and old private records; public saves work', async () => {
    const { ctx, page, errors } = await open(APP,{width:375,height:812}); await addrSearch(ctx,civic);
    const bad = [];
    await fromHome(page,'Denver, CO','200 N Spring St, Los Angeles, CA 90012'); await page.waitForTimeout(800);
    const first = await page.evaluate(() => {
      const before = {from:rtFromSave.hidden,to:rtToSave.hidden};
      rtFromSave.click(); rtToSave.click();
      return {...before,store:JSON.parse(localStorage.getItem('lorewayPlaces')||'null')};
    });
    if(first.from || !first.to || first.store?.saved?.length!==1 || first.store.saved[0].name!=='Denver, CO' || first.store.recent.some(e=>e.addr||e.priv)) bad.push('address or public save gate '+JSON.stringify(first));
    await page.fill('#rtToQ','36.57850, -118.29230'); await page.click('#rtPlan'); await page.waitForTimeout(400);
    const point = await page.evaluate(() => { rtToSave.click(); return {hidden:rtToSave.hidden,n:JSON.parse(localStorage.getItem('lorewayPlaces')).saved.length}; });
    if(!point.hidden||point.n!==1) bad.push('coordinate saved without approval');
    await page.click('#rtToPin'); await page.waitForTimeout(300);
    await page.evaluate(()=>routePin.set(37.36279,-118.39925,16)); await page.click('#pinUse'); await page.waitForTimeout(500);
    const pin = await page.evaluate(()=>{rtToSave.click();return {hidden:rtToSave.hidden,n:JSON.parse(localStorage.getItem('lorewayPlaces')).saved.length};});
    if(!pin.hidden||pin.n!==1) bad.push('map point saved without approval');
    await page.evaluate(() => {
      const v=JSON.parse(localStorage.getItem('lorewayPlaces'));
      v.saved.unshift({name:'12 Private Rd, Example, CA',lat:37.1,lon:-118.1,addr:true,priv:true});
      v.recent.unshift({name:'Map point 37.10000, -118.10000',lat:37.1,lon:-118.1,pin:true,priv:true});
      localStorage.setItem('lorewayPlaces',JSON.stringify(v));
    });
    await page.fill('#rtToQ',''); await page.click('#rtFromQ'); await page.waitForTimeout(250); await page.click('#rtToQ'); await page.waitForTimeout(250);
    const list = await page.evaluate(()=>[...rtToList.querySelectorAll('li')].map(l=>l.textContent));
    if(list.some(x=>/Private Rd|Map point/.test(x)) || !list.some(x=>/Denver/.test(x))) bad.push('previous private record was resurfaced, or public result lost: '+JSON.stringify(list));
    await ctx.close();
    return {ok:!errors.length&&!bad.length, detail:bad.join(' | ')||'public save succeeded; private address, typed coordinate and chosen map pin not saved even by direct hidden-button click; previous private records not surfaced' + (errors.length?' | errors '+errors.join('; '):'')};
  });

  // ---- Responsive overflow at PLAN.md widths ----
  // M01e fixed the baseline finding (the road-trip stop list was wider than phone screens); these are required again.
  const KNOWN_OVERFLOW = false;
  for (const width of [320, 375, 390, 768, 1440]) {
    await test(`${width < 768 && KNOWN_OVERFLOW ? 'M01e · ' : ''}no horizontal overflow at ${width}px (home, US guide, train mode, road trip)`, async () => {
      const bad = [];
      for (const [label, suffix] of [['home', ''], ['us', '?place=1'], ['train', '#mode=train'], ['route', '#route=lax-nyc-50']]) {
        const { ctx, page } = await open(APP + suffix, { width, height: 900 });
        const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (o > 1) bad.push(`${label} +${o}px`);
        await ctx.close();
      }
      return { ok: !bad.length, detail: bad.join(', ') };
    }, width < 768 && KNOWN_OVERFLOW);
  }

  await browser.close();
  const n = s => results.filter(r => r.status === s).length;
  console.log(`\n${n('PASS')} passed, ${n('FAIL')} failed, ${n('KNOWN')} known issues`);
  console.log('Third-party hosts requested during the run: ' + ([...external].sort().join(', ') || 'none'));
  process.exit(n('FAIL') ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
