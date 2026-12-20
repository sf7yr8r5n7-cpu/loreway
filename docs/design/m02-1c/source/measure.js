const { chromium } = require('/opt/node-tools/node_modules/playwright-core');
const fs = require('fs');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const files = fs.readdirSync('local').filter(f => f.endsWith('.html') && !f.startsWith('States') && (process.argv[2] ? f.includes(process.argv[2]) : true)).sort();
  const ctx = await b.newContext({ deviceScaleFactor: 1 });
  await ctx.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  const page = await ctx.newPage(); const out = [];
  fs.mkdirSync('shots', { recursive: true });
  for (const f of files) {
    const m = f.match(/(\d+)x(\d+)\.html$/); if (!m) continue; const W = +m[1], H = +m[2];
    await page.setViewportSize({ width: W, height: H });
    await page.goto('file://' + process.cwd() + '/local/' + f);
    const base = f.replace('.html', '');
    await page.evaluate(() => { const f = document.querySelector('[data-scroll] .focus'); if (f) f.scrollIntoView({ block: 'nearest' }); });
    await page.screenshot({ path: `shots/${base}-top.png` });
    const r = await page.evaluate(async () => {
      const root = document.querySelector('.lw'), sc = root.querySelector('[data-scroll]');
      const W = root.offsetWidth, out = {};
      out.overflowX = [...root.querySelectorAll('*')].filter(e => { const q = e.getBoundingClientRect(); return q.width && q.right > W + 0.5; }).length;
      const scr = sc.getBoundingClientRect();
      out.scrollable = sc.scrollHeight > sc.clientHeight + 1;
      sc.scrollTop = sc.scrollHeight; await new Promise(r => requestAnimationFrame(() => r()));
      const inner = sc.lastElementChild, last = inner.lastElementChild || inner;
      const lr = last.getBoundingClientRect();
      out.lastReachable = lr.bottom <= scr.bottom + 0.5;
      out.lastGap = Math.round(scr.bottom - lr.bottom);
      sc.scrollTop = 0;
      const ctl = [...root.querySelectorAll('a, button, summary, [role=switch]')];
      out.small = ctl.map(e => { const q = e.getBoundingClientRect(); return { t: (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 24), w: Math.round(q.width), h: Math.round(q.height) }; })
        .filter(x => x.w < 44 || x.h < 44);
      out.controls = ctl.length;
      // focus every control; it must end up fully visible, not under the pinned top bar, the sticky bar or the player bar
      const sticky = sc.querySelector('[style*="position:sticky"]');
      let hidden = [];
      for (const e of ctl) {
        e.focus({ preventScroll: false }); await new Promise(r => requestAnimationFrame(() => r()));
        const q = e.getBoundingClientRect(); const inSc = sc.contains(e) && !(sticky && sticky.contains(e));
        const topLimit = inSc ? scr.top : 0, botLimit = inSc ? scr.bottom : root.getBoundingClientRect().bottom;
        const sr = sticky && inSc ? sticky.getBoundingClientRect() : null;   // the sticky bar where it is now
        const underSticky = sr && q.top < sr.bottom - 0.5 && q.bottom > sr.top + 0.5;
        if (q.top < topLimit - 0.5 || q.bottom > botLimit + 0.5 || underSticky) hidden.push((e.getAttribute('aria-label') || e.textContent).trim().slice(0, 24) + `(${Math.round(q.top)}-${Math.round(q.bottom)} vs ${Math.round(topLimit)}-${Math.round(botLimit)})`);
      }
      out.focusHidden = hidden;
      sc.scrollTop = sc.scrollHeight;
      return out;
    });
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.screenshot({ path: `shots/${base}-end.png` });
    out.push({ f: base, W, H, ...r });
  }
  fs.writeFileSync('measure.json', JSON.stringify(out, null, 1));
  const bad = out.filter(x => x.overflowX || !x.lastReachable || x.small.length || x.focusHidden.length);
  console.log('pages', out.length, 'problems', bad.length);
  for (const x of bad.slice(0, 30)) console.log(x.f, 'ox', x.overflowX, 'last', x.lastReachable, x.lastGap, 'small', JSON.stringify(x.small).slice(0, 200), 'hidden', JSON.stringify(x.focusHidden).slice(0, 300));
  await b.close();
})();
