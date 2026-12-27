// Loreway configuration: environments, feature flags and search providers in one place (address-search branch).
// Nothing here is secret. Provider keys never live in the page: paid providers are reached only through Loreway's own search
// server, whose address goes in search.proxy once Edward has chosen hosting.
(function () {
  // Which environment a page is running in, from its address alone:
  //   local       file:// (double-click), localhost, *.localhost, *.test
  //   test        local with ?env=test (the automated tests); never on the public site
  //   staging     a host or path marked as staging below
  //   production  everything else (the public GitHub Pages site)
  const STAGING = [/^staging\./, /-staging\./, /\/loreway-staging\//];
  function envOf(loc) {
    const host = loc.hostname || '', path = loc.pathname || '', q = new URLSearchParams(loc.search || '');
    const local = loc.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host) || /\.(localhost|test)$/.test(host);
    const env = local ? 'local' : STAGING.some(r => r.test(host) || r.test(path)) ? 'staging' : 'production';
    return env === 'local' && q.get('env') === 'test' ? 'test' : env;
  }
  // Feature flags: on by default only in the listed environments. A flag that sends what people type to a provider Loreway
  // doesn't use today stays off in production until Edward authorizes that provider (decision list).
  // URL flags may disable features anywhere. Only local/test builds may enable unapproved providers or private-place saving.
  const FLAGS = {
    census:      { envs: [], sends: 'U.S. Census Bureau geocoder', note: 'Address fallback: the U.S. Census Bureau geocoder, with estimated positions' },
    proxySearch: { envs: [], sends: 'Loreway search server', note: 'Address search through Loreway’s own search server (HERE), once one is configured' },
    pins:        { envs: ['local', 'test', 'staging', 'production'], note: 'Choose a point on the map' },
    places:      { envs: ['local', 'test', 'staging', 'production'], note: 'Saved places and recent searches, on this device only' },
    privatePlaces: { envs: [], localOnly: true, note: 'Save private addresses or map points on this device (local testing only)' },
    coords:      { envs: ['local', 'test', 'staging', 'production'], note: 'Typed coordinates as an exact map point' }
  };
  function compute(loc) {
    const env = envOf(loc), on = {}, overrides = [];
    for (const k in FLAGS) on[k] = FLAGS[k].envs.includes(env);
    for (const t of (new URLSearchParams(loc.search || '').get('ff') || '').split(',').map(s => s.trim()).filter(Boolean)) {
      const off = t[0] === '-', k = off ? t.slice(1) : t;
      if (!Object.prototype.hasOwnProperty.call(FLAGS, k)) continue;
      if (!off && (FLAGS[k].sends || FLAGS[k].localOnly) && env !== 'local' && env !== 'test') continue;
      if (on[k] === off) { on[k] = !off; overrides.push((off ? '-' : '') + k); }
    }
    return {
      env, flags: on, overrides,
      search: {
        primary: 'photon',              // the map search used today (free; its public server has no availability promise)
        fallback: ['census', 'proxy'],  // asked only for a typed street address the primary can't match, each only if its flag is on
        proxy: '',                      // Loreway's search server, e.g. https://search.example/v1 (not chosen yet: decision list)
        timeoutMs: 6000
      }
    };
  }
  const cfg = compute(location);
  window.LW_CONFIG = Object.freeze({ ...cfg, flags: Object.freeze(cfg.flags), FLAGS });
  window.lwFlag = k => !!cfg.flags[k];
  window.lwComputeConfig = compute; // for tests
})();
