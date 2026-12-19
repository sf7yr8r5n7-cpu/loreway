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
 *
 * Results: PASS / FAIL / KNOWN. KNOWN marks a documented defect that a later
 * milestone owns (see PLAN.md M01c/M01e); it is reported but does not fail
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
  async function test(name, fn, known = false) {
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
    for (const v of ['chapters', 'journal', 'settings', 'home']) { await page.click(`header [data-view=${v}]`); await page.waitForTimeout(250); if (await visible(page, '#' + v)) seen.push(v); }
    await page.click('#home [data-view=america]'); await page.waitForTimeout(900); if (await visible(page, '#america')) seen.push('america');
    for (const m of ['drive', 'train', 'hike', 'bike']) {
      await page.click('header [data-view=home]'); await page.click(`[data-mode=${m}]`); await page.waitForTimeout(500);
      if (await visible(page, '#modes') && (await page.$$('.routeCard')).length) seen.push('mode:' + m);
    }
    await page.click('header [data-view=home]'); await page.click('#home .routeEntry'); await page.waitForTimeout(600); if (await visible(page, '#route')) seen.push('route');
    await ctx.close();
    return { ok: !errors.length && seen.length === 10, detail: seen.join(', ') + (errors.length ? ' · errors: ' + errors.join(' | ') : '') };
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
  await test('M01b · control: with Online mode on, the same late address and place-name replies are shown', async () => {
    const { ctx, page } = await open(APP, { geo: { latitude: 36.7123, longitude: -119.7456 } });
    await delayed(ctx, 'https://photon.komoot.io/api/**', PHOTON);
    await delayed(ctx, 'https://photon.komoot.io/reverse**', JSON.stringify({ features: [{ properties: { name: 'Zqx Reverse', city: 'Zqx City', state: 'Nevada' } }] }));
    await page.click('#home .routeEntry'); await page.waitForTimeout(400);
    await page.click('#rtHere'); await page.waitForTimeout(2200);
    const from = await page.inputValue('#rtFromQ');
    await page.fill('#rtToQ', 'zqx late'); await page.waitForTimeout(2600);
    const sug = await page.evaluate(() => document.getElementById('rtToList').textContent);
    await ctx.close();
    return { ok: /Zqx City/.test(from) && /Zqx Late Reply/.test(sug), detail: `start box "${from}"; suggestions include late reply: ${/Zqx Late Reply/.test(sug)} (proves the cancel tests are not passing vacuously)` };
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
  await test('M01b · "My location" place-name lookup in flight is dropped when switched off', async () => {
    const { ctx, page } = await open(APP, { geo: { latitude: 36.7123, longitude: -119.7456 } });
    const st = await delayed(ctx, 'https://photon.komoot.io/reverse**', JSON.stringify({ features: [{ properties: { name: 'Zqx Reverse', city: 'Zqx City', state: 'Nevada' } }] }));
    await page.click('#home .routeEntry'); await page.waitForTimeout(400);
    await page.click('#rtHere'); for (let t = 0; t < 40 && !st.began; t++) await page.waitForTimeout(100);
    await page.evaluate(() => lwSetOnline(false)); await page.waitForTimeout(2200);
    const from = await page.inputValue('#rtFromQ');
    await ctx.close();
    return { ok: st.began >= 1 && !/Zqx/.test(from) && /My location/.test(from), detail: `lookup began: ${st.began}; start box "${from}"` };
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
  await test('M01c · malformed #route hash is rejected without a script error', async () => {
    const { ctx, page, errors } = await open(APP + '#route=%E0%A4%A~nyc~50');
    await ctx.close();
    return { ok: !errors.length, detail: errors.length ? 'uncaught: ' + errors[0] : '' };
  }, true);
  // Location privacy. A distinctive test position makes leaks easy to spot.
  const GEO = { latitude: 36.7123, longitude: -119.7456 };
  const LEAK = /36\.712|-119\.745|-119%2C|36\.71%2C/;
  const countGeo = () => { window.__geoCalls = 0; const g = navigator.geolocation; if (!g) return;
    for (const f of ['getCurrentPosition', 'watchPosition']) { const orig = g[f].bind(g); g[f] = (...a) => { window.__geoCalls++; return orig(...a); }; } };
  await test('M01c · opening the planner does not ask for location by itself', async () => {
    const { ctx, page } = await open(APP, { geo: GEO, init: countGeo });
    await page.click('#home .routeEntry'); await page.waitForTimeout(1500);
    const calls = await page.evaluate(() => window.__geoCalls);
    await ctx.close();
    return { ok: calls === 0, detail: `location requested ${calls} time(s) with no tap on "Use my location"` };
  }, true);
  await test('M01c · "Use my location" route keeps precise coordinates out of links, storage and third parties', async () => {
    const log = [];
    const { ctx, page, errors } = await open(APP, { geo: GEO, log });
    await page.click('#home .routeEntry'); await page.waitForTimeout(800);
    await page.click('#rtHere'); await page.waitForTimeout(1200);
    await page.fill('#rtToQ', 'grand canyon'); await page.waitForTimeout(300);
    const pick = await page.$('#rtToList li:first-child button');
    if (pick) { await page.click('#rtToList li:first-child button'); await page.waitForTimeout(1000); }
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
    const inHash = LEAK.test(r.hash), inStore = LEAK.test(r.saved);
    return { ok: !inHash && !inStore && !third.length,
      detail: `route made (${r.stops} stops); coordinates in link: ${inHash}, in localStorage: ${inStore}, sent to: ${third.join(', ') || 'none'}` };
  }, true);

  // ---- Map feel (owner request: smoother, less sensitive, like Apple Maps) ----
  const paneXY = page => page.evaluate(sel => { const p = document.querySelector(sel + ' .leaflet-map-pane'); const m = new DOMMatrix(getComputedStyle(p).transform); return [m.m41, m.m42]; }, page.__sel);
  for (const [label, suffix, sel] of [['US guide', '?place=1', '#usMap'], ['travel modes', '#mode=train', '#modeMap'], ['road trip', '#route=lax-nyc-50', '#rtMap']]) {
    await test(`maps · ${label}: one scroll notch zooms half a level or less, and a quick flick doesn't fly across the country`, async () => {
      const { ctx, page, errors } = await open(APP + suffix, { width: 390, height: 844 });
      await page.evaluate(sel => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel); await page.waitForTimeout(400);
      const b = await page.locator(sel).boundingBox(); const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      const z0 = await page.evaluate(sel => !!document.querySelector(sel + ' .leaflet-control-zoom'), sel);
      page.__sel = sel;
      const zoom = () => page.evaluate(sel => { const m = (window.lwMaps || []).find(m => m.getContainer() === document.querySelector(sel)); return m ? m.getZoom() : NaN; }, sel);
      const zA = await zoom(); await page.mouse.move(cx, cy); await page.mouse.wheel(0, -100); await page.waitForTimeout(900); const zB = await zoom();
      const levels = zB - zA;
      await page.click(sel + ' .leaflet-control-zoom-in'); await page.waitForTimeout(700); const zC = await zoom(); const button = zC - zB;
      // flick: 160 px in about 60 ms, then let it coast
      const p0 = await paneXY(page);
      await page.mouse.move(cx, cy); await page.mouse.down(); for (let i = 1; i <= 4; i++) { await page.mouse.move(cx - 40 * i, cy, { steps: 1 }); await page.waitForTimeout(15); } await page.mouse.up();
      await page.waitForTimeout(1600); const p1 = await paneXY(page); const moved = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      await ctx.close();
      return { ok: !errors.length && z0 && levels > 0.1 && levels <= 0.55 && Math.abs(button - 0.5) < 0.01 && moved >= 120 && moved <= 480,
        detail: `one notch = ${levels.toFixed(2)} zoom levels; + button = ${button.toFixed(2)}; 160 px flick moved the map ${Math.round(moved)} px in total; zoom buttons ${z0 ? 'present' : 'missing'}` };
    });
  }

  // Review of 0d08912: the other two maps, 44 px targets, reduced motion for programmatic moves, bounds, Online mode off.
  const mapOf = (page, sel) => page.evaluate(sel => { const m = (window.lwMaps || []).find(m => m.getContainer() === document.querySelector(sel)); return m ? { z: m.getZoom(), min: m.getMinZoom(), max: m.getMaxZoom(), delta: m.options.zoomDelta, wheel: m.options.wheelPxPerZoomLevel, anim: m.options.zoomAnimation, inertia: m.options.inertia } : null; }, sel);
  const openRoad = async page => { await page.evaluate(() => { go('chapters'); const d = document.getElementById('roadPanel'); d.open = true; d.dispatchEvent(new Event('toggle')); }); await page.waitForTimeout(900); };
  const openTrail = async page => { await page.evaluate(() => { go('trails'); trailRender(); }); await page.waitForTimeout(900); };
  for (const [label, opener, sel] of [['California road map', openRoad, '#roadMap'], ['John Muir Trail map', openTrail, '#terrain']]) {
    await test(`maps · ${label}: same calm settings, half-step + button, route in view`, async () => {
      const { ctx, page, errors } = await open(APP, { width: 390, height: 844 });
      await opener(page); await page.evaluate(sel => document.querySelector(sel).scrollIntoView({ block: 'center' }), sel); await page.waitForTimeout(300);
      const a = await mapOf(page, sel);
      const inView = await page.evaluate(sel => { const m = window.lwMaps.find(m => m.getContainer() === document.querySelector(sel)); let b = null; m.eachLayer(l => { if (l.getBounds && !(l instanceof L.ImageOverlay)) { const lb = l.getBounds(); if (lb.isValid()) b = b ? b.extend(lb) : L.latLngBounds(lb.getSouthWest(), lb.getNorthEast()); } else if (l.getLatLng) { b = b ? b.extend(l.getLatLng()) : L.latLngBounds(l.getLatLng(), l.getLatLng()); } }); return !!b && m.getBounds().pad(0.05).contains(b.getCenter()); }, sel);
      await page.click(sel + ' .leaflet-control-zoom-in'); await page.waitForTimeout(700); const b = await mapOf(page, sel);
      const size = await page.evaluate(sel => { const r = document.querySelector(sel + ' .leaflet-control-zoom-in').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; }, sel);
      await ctx.close();
      return { ok: !errors.length && a && a.delta === 0.5 && a.wheel === 150 && Math.abs(b.z - a.z - 0.5) < 0.01 && size[0] >= 44 && size[1] >= 44 && inView && a.z >= a.min && a.z <= a.max,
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

  // ---- Responsive overflow at PLAN.md widths ----
  // Baseline finding (M01e owns the fix): on phones the road trip stop list
  // (#rtList buttons) is wider than the screen. Remove this flag once fixed.
  const KNOWN_OVERFLOW = true;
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
