const CACHE='loreway-pack-34';
// Serve from the newest complete pack (one with 'pack-ok'). After an app update the cache name changes; until the pack is
// saved again, the earlier complete pack keeps the app working offline instead of nothing being found (M01e).
async function packCache(){const names=(await caches.keys()).filter(n=>/^loreway-pack-\d+$/.test(n)).sort((a,b)=>b.split('-').pop()-a.split('-').pop());
 for(const n of names){const c=await caches.open(n);if(await c.match('pack-ok'))return c}return caches.open(CACHE)}
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin)return;
 event.respondWith((async()=>{
 const c=await packCache();
 const cached=await c.match(req,{ignoreSearch:true});
 if(!cached)return fetch(req);
 if(req.headers.has('range')){
 const m=/bytes=(\d+)-(\d*)/.exec(req.headers.get('range'));if(!m)return cached;
 const b=await cached.arrayBuffer(),s=+m[1],end=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
 if(s>end)return new Response(null,{status:416});
 return new Response(b.slice(s,end+1),{status:206,headers:{'Content-Type':cached.headers.get('content-type'),'Content-Range':'bytes '+s+'-'+end+'/'+b.byteLength,'Content-Length':end-s+1,'Accept-Ranges':'bytes'}})}
 if(req.mode==='navigate'||/\.(js|css|json)$/.test(u.pathname))try{return await fetch(req)}catch{}
 return cached
 })())
})
