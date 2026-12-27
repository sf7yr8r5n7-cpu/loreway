// Node-only privacy checks for #61. Executes the actual config, provider adapters and planner source
// with a tiny DOM and controlled timers. Browser behavior also has independent smoke.js coverage.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { test } from 'node:test';

const read = f => readFileSync(new URL('../dist/' + f, import.meta.url), 'utf8');
function harness(host = 'localhost', query = '') {
  const nodes = new Map(), disk = new Map(), requests = [], timers = new Map();
  const make = () => ({
    value: '', hidden: true, textContent: '', disabled: false, dataset: {},
    classList: { toggle() {}, remove() {}, add() {} }, setAttribute() {}, removeAttribute() {},
    replaceChildren() {}, append() {}, remove() {}, focus() {}, querySelector() { return make(); },
    querySelectorAll() { return []; }
  });
  const get = id => { if (!nodes.has(id)) nodes.set(id, make()); return nodes.get(id); };
  const document = { getElementById: get, createElement: make, querySelectorAll: () => [],
    head: { appendChild(s) { requests.push(s.src); } }, activeElement: null };
  let serial = 0;
  const sandbox = {
    document, URL, URLSearchParams, AbortController, DOMException, navigator: { onLine: true },
    location: { hostname: host, protocol: 'https:', pathname: '/dist/index.html', search: query, hash: '' },
    localStorage: { getItem: k => disk.get(k) ?? null, setItem: (k,v) => disk.set(k,v), removeItem: k => disk.delete(k) },
    addEventListener() {}, setTimeout(fn, ms) { const id=++serial; timers.set(id,{fn,ms}); return id; }, clearTimeout(id) { timers.delete(id); },
    fetch(url) { requests.push(url); return Promise.resolve({ok:true,json:()=>Promise.resolve({features:[]})}); },
    lwOnline: () => true
  };
  sandbox.window = sandbox;
  const c = vm.createContext(sandbox);
  for (const f of ['config.js','search.js']) vm.runInContext(read(f),c,{filename:f});
  // Export existing private functions solely in this harness; no production test-only bypass is added.
  const source = read('route.js'), replaced = source.replace(/\ninit\(\);\s*\n\}\)\(\);\s*$/, '\nwindow.reviewHooks={online,onType,startSearch,pickTyped,savePlace,rememberRecent,myPlaces,coordEnd,ends,sugs,qGen};\n})();');
  assert.notEqual(replaced,source,'planner IIFE injection point changed');
  vm.runInContext(replaced,c,{filename:'route.js'});
  const flushDebounce = () => { for(const [id,t] of [...timers]) if(t.ms===550){timers.delete(id);t.fn();} };
  return {c,get,disk,requests,flushDebounce,route:c.reviewHooks};
}
const plain = x => JSON.parse(JSON.stringify(x));
const sensitive = ['census','proxySearch','privatePlaces'];
const flags = '?env=test&ff=census,proxySearch,privatePlaces,-pins';
test('production and staging URL overrides cannot authorize providers or private storage', () => {
  for(const host of ['www.example.com','sf7yr8r5n7-cpu.github.io','staging.example.com']) {
    const {c}=harness(host,flags);
    for(const k of sensitive) assert.equal(!!c.LW_CONFIG.flags[k],false,host+' '+k);
    assert.equal(c.LW_CONFIG.flags.pins,false);
    assert.ok(Object.isFrozen(c.LW_CONFIG.flags));
    assert.deepEqual(plain(c.LW_CONFIG.overrides),['-pins']);
  }
  const {c}=harness('localhost',flags);
  for(const k of sensitive) assert.equal(c.LW_CONFIG.flags[k],true,k);
  const d=harness('localhost').c;
  for(const k of sensitive) assert.equal(!!d.LW_CONFIG.flags[k],false,k);
});
test('all recognized complete, partial and invalid coordinate input is local only; place and ZIP search still work', async () => {
  const h=harness('localhost','?ff=census'), {c,route,get,requests}=h;
  const samples=['36.', '36.57850','36.57850,','36.57850, -118','36.57850, -118.29230',
    'N 36','N 36.57850 W 118','N 36.57850 W 118.29230','36.57850° N, 118.2','36 -','99.999, -118.292','Map point 36.57850, -118.29230','36° 34′ 42″ N'];
  for (const q of samples) {
    for(const w of ['from','to']) {
      const box=get(w==='from'?'rtFromQ':'rtToQ');
      box.value=q;route.onType(w);h.flushDebounce();route.startSearch(w);route.online(w,q,route.qGen[w]);
      assert.equal(requests.length,0,w+' '+q);
    }
    assert.equal(c.LWSearch.coordinateInput(q),true,q);
    for(const provider of Object.values(c.LWSearch.PROVIDERS)) await assert.rejects(provider.search(q));
  }
  for (const q of ['93514','93514-1234','200 N Spring St, Los Angeles, CA 90012','Bishop, CA','Route 66']) assert.equal(c.LWSearch.coordinateInput(q),false,q);
  get('rtToQ').value='93514';route.onType('to');h.flushDebounce();
  assert.equal(new URL(requests.at(-1)).searchParams.get('q'),'93514');
});
test('Plan entry and local selection never dispatch points, even with the coordinate feature off', () => {
  for(const query of ['', '?ff=-coords']){
    const h=harness('localhost',query), {route,get,requests}=h;
    get('rtFromQ').value='36.57850, -118.29230';
    route.startSearch('from');
    const state=route.pickTyped('from');
    assert.equal(requests.length,0);
    if(!query){assert.equal(state,'chosen');assert.equal(route.ends.from.priv,true);assert.equal(route.ends.from.pin,true);}
    else{assert.equal(state,'choose');assert.match(get('rtLinkMsg').textContent,/Typed coordinates are disabled/);}
  }
});
test('private saves, recents and resurfacing are gated independently of button visibility', () => {
  const publicCity={name:'Denver, CO',lat:39.74,lon:-104.99,kind:'City'};
  const privateItems=[
    {name:'12 Example Rd, Bishop, CA',lat:37.36,lon:-118.4,kind:'Address',addr:true,priv:true},
    {name:'Private point',lat:37.36,lon:-118.4,pin:true,priv:true},
    {name:'200 Old Rd, Bishop, CA',lat:37.36,lon:-118.4,oldAddr:true},
    {name:'Map point 37.36000, -118.40000',lat:37.36,lon:-118.4}
  ];
  for(const [host,query] of [['localhost',''],['www.example.com',flags],['staging.example.com',flags]]){
    const {route,disk}=harness(host,query);
    assert.equal(route.savePlace(publicCity),true);
    for(const e of privateItems){assert.equal(route.savePlace(e),false,e.name);route.rememberRecent(e);}
    assert.deepEqual(JSON.parse(disk.get('lorewayPlaces')).saved.map(e=>e.name),['Denver, CO']);
    assert.deepEqual(JSON.parse(disk.get('lorewayPlaces')).recent,[]);
    disk.set('lorewayPlaces',JSON.stringify({v:1,saved:[publicCity,...privateItems],recent:privateItems}));
    assert.deepEqual(plain(route.myPlaces('to')).map(e=>e.name),['Denver, CO']);
  }
  const {route,disk}=harness('localhost','?ff=privatePlaces');
  assert.equal(route.savePlace(privateItems[0]),true);
  route.rememberRecent(privateItems[0]);
  assert.equal(JSON.parse(disk.get('lorewayPlaces')).saved[0].priv,true);
  assert.deepEqual(JSON.parse(disk.get('lorewayPlaces')).recent,[]);
});
test('provider methods and direct JSONP cannot bypass the disabled flag', async () => {
  const {c,requests}=harness('www.example.com',flags);
  const settled = Promise.allSettled([c.LWSearch.PROVIDERS.census.search('12 Example Rd'),c.LWSearch.PROVIDERS.proxy.search('12 Example Rd'),c.LWSearch.jsonp('https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=12%20Example%20Rd')]);
  assert.deepEqual(requests,[]);
  assert.ok((await settled).every(r=>r.status==='rejected'));
});
