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

  async function open(url, { width = 390, height = 844, geo = null, storage = null, init = null, log = null } = {}) {
    const ctx = await browser.newContext({ viewport: { width, height }, ...(geo ? { geolocation: geo, permissions: ['geolocation'] } : {}) });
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
    await visit('?place=57', async () => { await page.click('#usList details[open] .usPic img, #usList details[open] figcaption').catch(() => {}); });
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
    return { ok: !hosts.length && !errors.length && tiles && /Online mode/.test(note) && /Online mode/.test(regMsg), detail: `${steps.length} flows; third-party hosts: ${hosts.join(', ') || 'none'}; historic search says "${regMsg.slice(0, 50)}"; map shows no-background state: ${tiles}; address hint shown: ${/Online mode/.test(note)}${errors.length ? '; errors: ' + errors.join(' | ') : ''}` };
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
  await test('M01b · an address-search reply that arrives after switching off is ignored', async () => {
    const { ctx, page } = await open(APP);
    await page.route('https://photon.komoot.io/**', async r => { await new Promise(t => setTimeout(t, 1500)); await r.fulfill({ contentType: 'application/json', body: JSON.stringify({ features: [{ properties: { name: 'Zqx Late Reply', city: 'Testville', state: 'Nevada', countrycode: 'US' }, geometry: { coordinates: [-115, 36] } }] }) }); });
    await page.click('#home .routeEntry'); await page.waitForTimeout(500);
    await page.fill('#rtToQ', 'zqx late'); await page.waitForTimeout(700);
    await page.evaluate(() => lwSetOnline(false)); await page.waitForTimeout(2000);
    const late = await page.evaluate(() => /Zqx Late Reply/.test(document.getElementById('rtToList').textContent));
    await ctx.close();
    return { ok: !late, detail: late ? 'late reply was shown' : 'late reply discarded' };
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
