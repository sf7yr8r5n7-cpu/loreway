// Loreway log: one place for messages and errors, kept in memory on this device only. Nothing is sent anywhere.
// Callers log what happened (a provider, a status, a count), never what someone typed: no addresses, places or positions.
(function () {
  const MAX = 200, ring = [], env = (window.LW_CONFIG || {}).env || 'production';
  // only short values that can't identify a place or a person: numbers, booleans, and short words without digits or @
  function scrub(o) {
    const out = {};
    for (const k in o) {
      const v = o[k];
      if (typeof v === 'number' || typeof v === 'boolean') out[k] = v;
      else if (typeof v === 'string' && v.length <= 40 && !/[0-9@]/.test(v)) out[k] = v;
    }
    return out;
  }
  function add(level, area, msg, extra) {
    const r = { t: new Date().toISOString(), level, area: String(area).slice(0, 24), msg: String(msg).slice(0, 200) };
    if (extra && typeof extra === 'object') r.extra = scrub(extra);
    ring.push(r); if (ring.length > MAX) ring.shift();
    if (env !== 'production' || level === 'error') (console[level === 'debug' ? 'log' : level] || console.log)('[loreway]', r.area, r.msg, r.extra || '');
  }
  const log = {
    debug: (a, m, x) => add('debug', a, m, x), info: (a, m, x) => add('info', a, m, x),
    warn: (a, m, x) => add('warn', a, m, x), error: (a, m, x) => add('error', a, m, x),
    dump: () => ring.map(r => ({ ...r })), clear: () => { ring.length = 0; }
  };
  // Every uncaught error and rejected promise lands here too (a cancelled request is not an error).
  addEventListener('error', e => add('error', 'page', (e.message || 'error') + ' @ ' + String(e.filename || '').split('/').pop() + ':' + (e.lineno || 0)));
  addEventListener('unhandledrejection', e => { const r = e.reason; if (r && r.name === 'AbortError') return; add('error', 'promise', (r && r.message) || String(r)); });
  window.lwLog = log;
})();
