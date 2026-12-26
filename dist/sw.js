const CACHE='loreway-pack-60';
// Packs are named loreway-pack-<version> (older builds) or loreway-pack-<version>-<saved-at>-<id>. A pack counts only once it is
// complete ('pack-ok' is written last). The newest complete pack is served, so a pack saved by an earlier version keeps the
// app working offline until a new one is complete. Unfinished packs are never served.
const packInfo=n=>{const m=/^loreway-pack-(\d+)(?:-(\d+)(?:-([0-9a-z]+))?)?$/.exec(n);return m?{name:n,ver:+m[1],at:+(m[2]||0),id:m[3]||''}:null};
const packOrder=(a,b)=>a.ver-b.ver||a.at-b.at||(a.id>b.id?1:a.id<b.id?-1:0); // > 0: a is newer
async function packCache(){const list=(await caches.keys()).map(packInfo).filter(Boolean).sort((a,b)=>packOrder(b,a));
 for(const p of list){const c=await caches.open(p.name);if(await c.match('pack-ok'))return c}return null}
// The page asks which build is in control before saving (field.js packWorker), so a download is never answered by an older worker.
self.addEventListener('message',e=>{if(e.data==='lw-version'&&e.ports&&e.ports[0])e.ports[0].postMessage(CACHE)});
// Pages, scripts, styles and data go back to the page marked 'no-cache', so the browser's memory cache can't reuse a copy from an
// earlier online visit after going offline; every load comes back here and gets the saved pack's version.
const shell=p=>/\.(js|css|json|html)$/.test(p)||p.endsWith('/');
const noReuse=r=>{if(!r||r.type==='opaqueredirect'||r.type==='opaque')return r;const h=new Headers(r.headers);h.set('Cache-Control','no-cache');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})};
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin)return;
 if(req.headers.get('x-loreway-pack'))return; // pack downloads always go to the network, never to a saved pack
 event.respondWith((async()=>{
 const c=await packCache();
 const cached=c&&await c.match(req,{ignoreSearch:true});
 if(!cached)return shell(u.pathname)?noReuse(await fetch(req)):fetch(req);
 if(req.headers.has('range')){
 const m=/bytes=(\d+)-(\d*)/.exec(req.headers.get('range'));if(!m)return cached;
 const b=await cached.arrayBuffer(),s=+m[1],end=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
 if(s>end)return new Response(null,{status:416});
 return new Response(b.slice(s,end+1),{status:206,headers:{'Content-Type':cached.headers.get('content-type'),'Content-Range':'bytes '+s+'-'+end+'/'+b.byteLength,'Content-Length':end-s+1,'Accept-Ranges':'bytes'}})}
 // Online: pages, scripts, styles and data come fresh from the server. 'no-cache' makes the browser check with the server instead of
 // reusing its own HTTP cache, so offline these requests fail and the saved pack answers. Without it, an offline reload could mix
 // a page or script from the browser cache with photos and audio from the pack.
 if(req.mode==='navigate')try{return noReuse(await fetch(req.url,{cache:'no-cache',credentials:'same-origin',redirect:'manual'}))}catch{}
 if(req.mode!=='navigate'&&/\.(js|css|json)$/.test(u.pathname))try{return noReuse(await fetch(req,{cache:'no-cache'}))}catch{}
 return shell(u.pathname)?noReuse(cached):cached
 })())
})
