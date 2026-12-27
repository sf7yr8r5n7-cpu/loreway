// Loreway place and address search: one shape for every provider's answer, so the planner's matching rules (route.js) treat
// them all alike and a provider can be swapped or added without touching the boxes.
//
// A record: { source, precision, hn, street, unit, name, city, locality, district, county, state, zip, lat, lon, cc, cls, osmKey, osmValue }
//   precision  'point'     an address point or building from map data
//              'estimated' placed along the street from address ranges (Census): the number is in a known range, the building isn't confirmed
//              'area'      a ZIP code, town or region
//   cls        'address' | 'place' | 'city' | 'postcode'
// Providers:
//   photon  the map search used today (OpenStreetMap data, run by Komoot); suggestions as you type
//   census  U.S. Census Bureau geocoder: free, U.S. street addresses only, positions estimated. It doesn't allow calls from web
//           pages (no CORS), only JSONP, so its reply runs as a script from geocoding.geo.census.gov (see the review package).
//           Off unless the 'census' flag is on.
//   proxy   Loreway's own search server (server/search-proxy), which holds a paid provider's key (HERE). Off unless the
//           'proxySearch' flag is on and a server address is configured.
(function () {
  const E = encodeURIComponent, cfg = window.LW_CONFIG || { flags: {}, search: {} }, log = window.lwLog || { info() {}, warn() {} };
  const flag = k => !!(cfg.flags || {})[k];

  // ---- small helpers ----
  const title = s => String(s || '').toLowerCase().replace(/(^|[\s\-/'(])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  const lead = s => { const m = /^\s*(\d+[A-Za-z]?(?:[-\/]\d+[A-Za-z]?)?)\s+(.*)$/.exec(s || ''); return m ? [m[1], m[2]] : ['', s || '']; };
  const okPoint = (lat, lon) => isFinite(lat) && isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && !(lat === 0 && lon === 0);
  const abortError = () => { try { return new DOMException('Aborted', 'AbortError'); } catch (e) { const x = Error('Aborted'); x.name = 'AbortError'; return x; } };

  // Typed coordinates are an exact point the person chose, so no search is needed and nothing is sent.
  // "36.5785, -118.2923", "36.5785 -118.2923", "36.5785° N, 118.2923° W", "N 36.5785 W 118.2923"
  const coordinateText = q => String(q || '').trim().toUpperCase().replace(/^MAP POINT\s+/, '').replace(/−/g, '-');
  function parseCoords(q) {
    const s = coordinateText(q).replace(/[°º]/g, ' ').replace(/\s+/g, ' ');
    let m, lat, lon;
    if ((m = /^([+-]?\d{1,2}\.\d{3,})\s*[, ]\s*([+-]?\d{1,3}\.\d{3,})$/.exec(s))) { lat = +m[1]; lon = +m[2]; }
    else if ((m = /^(\d{1,2}\.\d{3,})\s*([NS])\s*,?\s*(\d{1,3}\.\d{3,})\s*([EW])$/.exec(s))) { lat = +m[1] * (m[2] === 'S' ? -1 : 1); lon = +m[3] * (m[4] === 'W' ? -1 : 1); }
    else if ((m = /^([NS])\s*(\d{1,2}\.\d{3,})\s*,?\s*([EW])\s*(\d{1,3}\.\d{3,})$/.exec(s))) { lat = +m[2] * (m[1] === 'S' ? -1 : 1); lon = +m[4] * (m[3] === 'W' ? -1 : 1); }
    else return null;
    return okPoint(lat, lon) ? { lat, lon } : null;
  }
  const isZip = q => /^\s*\d{5}(?:-\d{4})?\s*$/.test(String(q || ''));
  // A coordinate can be recognizable well before it is complete or valid. Reserve numeric/compass prefixes
  // for local entry, even when the coordinate feature is off. A normal street or ZIP search still works.
  function coordinateInput(q) {
    const s = coordinateText(q);
    if (parseCoords(s) || /^MAP POINT\s+[-+]?\d/i.test(String(q || '').trim())) return true;
    if (!s || isZip(s) || !/\d/.test(s) || !/^[\d.,+\-°º'"′″NSEW\s]+$/.test(s)) return false;
    return /[.,°º'"′″]/.test(s) || /^[NSEW+\-]/.test(s) || /[NSEW]/.test(s) || /\d\s+[+\-]?(?:\d|$)/.test(s) || /\d\s+[+\-]$/.test(s);
  }

  // ---- providers ----
  // Turning Online mode off cancels every search request still in flight, like every other online request in the app.
  const inFlight = new Set();
  addEventListener('lw-online-change', () => { if (window.lwOnline && !lwOnline()) for (const c of [...inFlight]) c.abort(); });
  const online = () => !window.lwOnline || lwOnline();
  function fetchJSON(url, signal, ms) {
    if (!online()) return Promise.reject(Error('offline'));
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms || cfg.search.timeoutMs || 6000);
    const stop = () => c.abort(); if (signal) { if (signal.aborted) c.abort(); else signal.addEventListener('abort', stop); }
    inFlight.add(c);
    return fetch(url, { signal: c.signal }).then(r => { if (!r.ok) throw Error('HTTP ' + r.status); return r.json(); })
      .finally(() => { clearTimeout(t); inFlight.delete(c); if (signal) signal.removeEventListener('abort', stop); });
  }
  // JSONP, for the Census geocoder only: a fixed host, a callback name Loreway makes up, a time limit, and cancellation.
  // A cancelled or late reply finds a do-nothing callback, so it can't change anything.
  let jn = 0;
  function jsonp(url, signal, ms) {
    return new Promise((resolve, reject) => {
      if (!flag('census')) return reject(Error('Census disabled'));
      if (!/^https:\/\/geocoding\.geo\.census\.gov\//.test(url)) return reject(Error('jsonp host not allowed'));
      if (coordinateInput(new URL(url).searchParams.get('address'))) return reject(Error('Coordinate search blocked'));
      if (signal && signal.aborted) return reject(abortError());
      if (!online()) return reject(Error('offline'));
      const own = new AbortController(); inFlight.add(own); // Online mode off cancels it too
      if (signal) signal.addEventListener('abort', () => own.abort());
      signal = own.signal;
      const name = '__lwJsonp' + (++jn) + '_' + Math.floor(Math.random() * 1e9), s = document.createElement('script');
      let done = false;
      const finish = () => { done = true; clearTimeout(t); inFlight.delete(own); signal.removeEventListener('abort', onAbort); window[name] = function () {}; s.remove(); setTimeout(() => { try { delete window[name]; } catch (e) { window[name] = undefined; } }, 60000); };
      const onAbort = () => { if (!done) { finish(); reject(abortError()); } };
      const t = setTimeout(() => { if (!done) { finish(); reject(Error('timeout')); } }, ms || cfg.search.timeoutMs || 6000);
      window[name] = data => { if (done) return; finish(); resolve(data); };
      s.onerror = () => { if (!done) { finish(); reject(Error('network')); } };
      if (signal) signal.addEventListener('abort', onAbort);
      s.src = url + (url.includes('?') ? '&' : '?') + 'format=jsonp&callback=' + name;
      s.async = true; s.referrerPolicy = 'no-referrer';
      document.head.appendChild(s);
    });
  }

  function photonRecords(j) {
    const out = [];
    for (const f of (j && j.features) || []) {
      const p = f.properties || {}, c = (f.geometry || {}).coordinates || [], lat = +c[1], lon = +c[0];
      if (!okPoint(lat, lon)) continue;
      const city = p.osm_key === 'place' && /^(city|town|village|hamlet|municipality)$/.test(p.osm_value || '') || p.type === 'city';
      out.push({
        source: 'photon', precision: p.housenumber && p.street ? 'point' : (p.type === 'postcode' || p.osm_value === 'postcode' || city ? 'area' : 'point'),
        hn: p.housenumber ? String(p.housenumber) : '', street: p.street || '', unit: '', name: p.name || '',
        city: p.city || '', locality: p.locality || '', district: p.district || '', county: p.county || '', state: p.state || '', zip: String(p.postcode || '').trim(),
        lat, lon, cc: p.countrycode || '', cls: p.housenumber && p.street ? 'address' : (p.type === 'postcode' || p.osm_value === 'postcode') ? 'postcode' : city ? 'city' : 'place',
        osmKey: p.osm_key || '', osmValue: p.osm_value || '', type: p.type || ''
      });
    }
    return out;
  }
  function censusRecords(j) {
    const out = [];
    for (const m of ((j && j.result && j.result.addressMatches) || [])) {
      const a = m.addressComponents || {}, co = m.coordinates || {}, lat = +co.y, lon = +co.x;
      if (!okPoint(lat, lon) || !m.matchedAddress) continue;
      const [hn, st] = lead(String(m.matchedAddress).split(',')[0]);
      if (!hn || !st) continue;
      out.push({ source: 'census', precision: 'estimated', hn, street: title(st).replace(/\b(Ne|Nw|Se|Sw)\b/g, x => x.toUpperCase()), unit: '', name: '',
        city: title(a.city), locality: '', district: '', county: '', state: String(a.state || '').toUpperCase(), zip: String(a.zip || ''),
        lat, lon, cc: 'US', cls: 'address', range: a.fromAddress && a.toAddress ? a.fromAddress + '–' + a.toAddress : '' });
    }
    return out;
  }
  const PROVIDERS = {
    photon: {
      id: 'photon', name: 'Photon (OpenStreetMap, run by Komoot)', enabled: () => true,
      search: (q, { signal } = {}) => fetchJSON('https://photon.komoot.io/api/?limit=5&lang=en&bbox=-125,24.3,-66.9,49.5&q=' + E(q), signal).then(photonRecords)
    },
    census: {
      id: 'census', name: 'U.S. Census Bureau geocoder', enabled: () => flag('census'), addressOnly: true,
      search: (q, { signal } = {}) => jsonp('https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?benchmark=Public_AR_Current&address=' + E(q), signal).then(censusRecords)
    },
    proxy: {
      id: 'proxy', name: 'Loreway search server', enabled: () => flag('proxySearch') && /^https:\/\//.test(cfg.search.proxy || ''), addressOnly: false,
      search: (q, { signal, session } = {}) => fetchJSON(cfg.search.proxy.replace(/\/$/, '') + '/search?q=' + E(q) + (session ? '&session=' + E(session) : ''), signal)
        .then(j => ((j && j.results) || []).filter(r => r && okPoint(+r.lat, +r.lon)).map(r => ({ ...r, lat: +r.lat, lon: +r.lon, source: 'proxy:' + String(r.source || 'unknown').slice(0, 12) })))
    }
  };
  // Defence in depth: no caller can bypass provider availability or send a recognizable coordinate to a provider.
  for (const p of Object.values(PROVIDERS)) {
    const search = p.search;
    p.search = (q, opts) => !p.enabled() || coordinateInput(q)
      ? Promise.reject(Error('Search disabled for this input')) : search(q, opts);
  }
  const active = () => [cfg.search.primary || 'photon', ...(cfg.search.fallback || [])].filter(id => PROVIDERS[id] && PROVIDERS[id].enabled());
  // Who receives what is typed, in words for the notice above the boxes.
  const recipients = () => active().map(id => PROVIDERS[id].name);

  window.LWSearch = { PROVIDERS, active, recipients, parseCoords, coordinateInput, isZip, photonRecords, censusRecords, jsonp, title,
    primary: () => PROVIDERS[cfg.search.primary || 'photon'],
    fallbacks: () => (cfg.search.fallback || []).map(id => PROVIDERS[id]).filter(p => p && p.enabled()) };
  log.info('search', 'providers ready', { primary: cfg.search.primary || 'photon', fallbacks: (cfg.search.fallback || []).filter(id => PROVIDERS[id] && PROVIDERS[id].enabled()).length });
})();
