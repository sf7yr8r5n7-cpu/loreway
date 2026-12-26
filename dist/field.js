const readLocal=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},keep=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const badgeList=[
['Big Sur jade','Monterey','A coastal detour · Big Sur. NOAA permits loose jade only in a defined zone from southern Sand Dollar Beach to Cape San Martin, from mean high tide to 90 feet deep. This is not permission to dig, pry or enter unsafe surf. Verify boundaries, access and restrictions before visiting.','https://montereybay.noaa.gov/materials/maps.html'],
['Trilobite','Mojave Preserve','Regional detour · Marble Mountains, Mojave Trails National Monument, outside the preserve. BLM allows limited personal collecting of common invertebrate fossils on eligible land with negligible disturbance. Check current rules and boundaries. Leave vertebrate fossils in place.','https://www.blm.gov/sites/blm.gov/files/uploads/NLCS_CA_Mojave-TrailsNM_Marble-Mountains-trilobite-fossil-colection.pdf'],
['Ancient tracks','Death Valley','In Death Valley, mud preserved the tracks of ancient animals. Photograph from permitted areas only. Never remove fossils from the park.','https://www.nps.gov/deva/learn/news/fossils-stolen-from-death-valley-national-park.htm'],
['Railway token','Bishop · Optional museum stop','The first train came to Laws in 1883. Your virtual ticket celebrates the depot.','https://lawsmuseum.org/welcome-museum'],
['Silver star','Cerro Gordo · Inyo Mountains','A virtual souvenir of the silver trade. Respect private land and stay outside mine workings.','https://www.cerrogordomines.com/'],
['Golden bell','Santa Barbara · US 101','A marker along today’s highway recalls the mission corridor.','https://dot.ca.gov/programs/public-affairs/faqs']];
let found=readLocal('fieldFinds',[]);
function shelf(){
 $('collection').innerHTML='<strong>Hidden finds · '+found.length+' / '+badgeList.length+'</strong><p>Finish a story to earn digital keepsakes. No physical collection needed.</p>'+badgeList.map(([title,where,desc,src],i)=>found.includes(i)?'<details><summary>✦ '+title+'</summary><p>'+desc+'</p>'+trailLink(src,'Field reference')+'</details>':'<p>◇ Explore '+where+'</p>').join('')
}
function unlock(i){
 const n=badgeList.findIndex(b=>b[1]===stories[i].place);
 if(n<0||found.includes(n))return;
 found.push(n);keep('fieldFinds',found);shelf();
 if(!safe()){$('surprise').hidden=false;$('surprise').textContent='✦ '+badgeList[n][0]+' unlocked · See My journeys'}
}
let fieldMap,routeMarkers,locDot,errCircle,road,baseLayer,box,linesReady;
function fix(c,focus=false){
 if(!fieldMap)return;
 const pos=[c.latitude,c.longitude];if(locDot){locDot.remove();errCircle.remove()}
 locDot=L.circleMarker(pos,{radius:7,color:'white',fillColor:'#1467eb',fillOpacity:1}).addTo(fieldMap);
 errCircle=L.circle(pos,{color:'#1467eb',radius:c.accuracy,weight:1}).addTo(fieldMap);
 $('coords').textContent=pos.map(x=>x.toFixed(5)).join(', ')+' · ±'+Math.round(c.accuracy)+' m';
 if(focus)fieldMap.setView(pos,15)
}
function mapWalk(ids,el){
 if(!window.L)return;
 if(!fieldMap){
 fieldMap=L.map('terrain',lwMapFeel({preferCanvas:true,minZoom:7,maxZoom:18}));
 fieldMap.attributionControl.addAttribution('© OpenStreetMap contributors · NPS · Mapzen');
 baseLayer=L.imageOverlay('relief.webp',[[36.31512515,-120.234375],[38.27268854,-117.773438]]).addTo(fieldMap);
 fieldMap.on('zoomend',()=>baseLayer.setOpacity(fieldMap.getZoom()>13?.26:.92));
 routeMarkers=L.layerGroup().addTo(fieldMap);
 linesReady=(window.LINES?Promise.resolve(window.LINES):fetch('lines.json').then(r=>r.json())).then(([main,network])=>{
 for(const [name,pts] of network){let l=L.polyline(pts,{color:'#17615f',weight:2.4}).addTo(fieldMap);if(name&&name!=='none')l.bindTooltip(name)}
 L.polyline(main,{weight:6,color:'#4a3c26'}).addTo(fieldMap);L.polyline(main,{weight:3,color:'#ffce59'}).addTo(fieldMap)
 }).catch(()=>$('coords').textContent='Trail data unavailable. Use an independent map.')
 }
 routeMarkers.clearLayers();box=L.latLngBounds(ids.map(i=>paths[i].slice(1,3)));
 ids.forEach((i,n)=>L.marker(paths[i].slice(1,3),{icon:L.divIcon({className:'pinNo',html:String(n+1),iconSize:[28,28]}),title:paths[i][0]}).addTo(routeMarkers).bindPopup(paths[i][0]));
 $('fitAll').onclick=()=>fieldMap.invalidateSize().fitBounds(box,{padding:[28,28]});
 $('fitAll').onclick();
 $('findMe').onclick=()=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>fix(p.coords,true),()=>$('coords').textContent='GPS unavailable. Check permissions.',{enableHighAccuracy:true,timeout:15000}):$('coords').textContent='Location unsupported.';
}
function roadMap(){
 if(!$('roadPanel').open||!window.L)return;
 if(!road){
 road=L.map('roadMap',lwMapFeel());lwBaseTiles(road);
 stories.forEach((s,i)=>L.marker([s.lat,s.lon],{icon:L.divIcon({className:'pinNo',html:String(i+1),iconSize:[28,28]}),title:s.place}).addTo(road).bindPopup(s.place))
 }
 road.invalidateSize().fitBounds(stories.map(s=>[s.lat,s.lon]),{padding:[24,24]})
}
const tasks=['Confirm entry permit, exit rules, closures, food storage and fire restrictions.','Check forecast, snow, stream crossings, water sources and escape routes. Set a turnaround time.','Leave your route, return time and overdue plan with a trusted person.','Pack paper topo map, compass and offline navigation. Test GPS and satellite SOS service before departure.','Pack headlamp, spare batteries, power bank and cables.','Bring sun protection, rain gear, warm layers and dry socks.','Pack first aid, personal medicines and repair tools.','Bring emergency shelter, sleep system and emergency warmth. Observe fire bans.','Carry water, treatment and extra food. Pack an approved bear canister where required.','Open the saved pack in airplane mode. Review your limits, altitude plan and daily exit options.'];
function checklist(){
 let key='prep-'+$('hikeRoute').value,checks=readLocal(key,[]);
 const count=()=>$('prepTitle').textContent='Before leaving · '+checks.filter(Boolean).length+' / '+tasks.length;
 $('checks').replaceChildren();tasks.forEach((t,i)=>{let l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=!!checks[i];c.onchange=()=>{checks[i]=c.checked;keep(key,checks);count()};l.append(c,t);$('checks').append(l)});count();$('fresh').onclick=()=>{keep(key,[]);checklist()}
}
function campList(){
 $('camp').innerHTML=[4,5,12,14,23,38].map(i=>'<details><summary>'+photos[i][0].label+'</summary>'+photos[i].map(s=>'<img loading="lazy" alt="'+escUS(s.label)+'" src="'+s.photo+'">'+trailLink(s.url,s.by)).join('')+'</details>').join('')
}
function showRefs(){
 const bundle=(title,body)=>'<details class="panel"><summary>'+title+'</summary>'+body+'</details>';
 $('refList').innerHTML=bundle('Cover photography',trailLink(photos[19][0].url,photos[19][0].by)+trailLink(photos[33][0].url,photos[33][0].by)+trailLink('https://commons.wikimedia.org/wiki/File:Yosemite_National_Park%27s_Half_Dome_at_sunset_%28Unsplash%29.jpg','Half Dome · Pierre Le Vaillant · CC0')+trailLink('https://commons.wikimedia.org/wiki/File:Mammoth_Mtn_ski_area_%2816126219736%29.jpg','Mammoth · Murray Foubister · CC BY-SA 2.0 · resized'))+bundle('Trail maps, permits & safety',trailLink(yose+'contacts.htm'.replace('contacts.htm','wilderness_safety.htm'),'NPS · Yosemite wilderness safety')+trailLink(park+'articles/10essentials.htm','NPS · Ten Essentials')+trailLink(park+'yose/contacts.htm','Yosemite contacts')+trailLink(park+'seki/contacts.htm','Sequoia and Kings Canyon contacts')+trailLink(rec+'445859','Yosemite permits')+trailLink(rec+'445860','Whitney permits')+trailLink(yose+'climbingpermits.htm','Overnight climbing rules')+trailLink('https://www.openstreetmap.org/relation/1244828','OpenStreetMap · JMT, ODbL')+trailLink('https://services1.arcgis.com/4TXrdeWh0RyCqPgB/ArcGIS/rest/services/YOSE_Trails/FeatureServer/0','Yosemite trail inventory')+trailLink('https://github.com/tilezen/joerd/blob/master/docs/attribution.md','Terrain tile credits')+trailLink('leaflet-license.txt','Leaflet license'))+bundle('Trail history',paths.map(p=>trailLink(p[5],p[0]+' · '+p[3])).join(''))+bundle('Mammoth Mountain',$('ski').querySelector('.panel').innerHTML+trailLink('https://www.skiinghistory.org/lives/dave-mccoy','Skiing History · Dave McCoy'))+bundle('Field discoveries',badgeList.map(b=>trailLink(b[3],b[0])).join(''))+stories.map((s,i)=>bundle(s.place,trailLink(s.url,s.source)+(s.url2?trailLink(s.url2,s.source2):'')+(s.refs||[]).map(([label,url])=>trailLink(url,label)).join("")+(photos[mediaIndex(i)]||[]).map(f=>trailLink(f.url,f.label+' · '+f.by)).join(''))).join('')
}
function mediaIndex(i){return statewide?(i>=25?i+14:i===19?24:i>19?i-1:i):25+i}
const LW_PACK='loreway-pack-58',LW_VER=58,PACK_MB=85;
// Offline pack (M01e). pack.json lists this build's files with the SHA-256 of each (tools/make_pack.py). A save downloads every
// file from the network into its own new cache, checks each file's bytes against the list, and only then marks the pack complete
// and removes older complete packs. Until then the earlier complete pack keeps working. Where the browser has cross-tab locks,
// only one tab saves at a time; without them, a save never deletes another tab's unfinished pack or any newer pack.
const packInfo=n=>{const m=/^loreway-pack-(\d+)(?:-(\d+)(?:-([0-9a-z]+))?)?$/.exec(n);return m?{name:n,ver:+m[1],at:+(m[2]||0),id:m[3]||''}:null};
const packOrder=(a,b)=>a.ver-b.ver||a.at-b.at||(a.id>b.id?1:a.id<b.id?-1:0); // > 0: a is newer (same order as sw.js)
async function packs(){const out=[];for(const n of await caches.keys()){const p=packInfo(n);if(!p)continue;p.ok=!!(await (await caches.open(n)).match('pack-ok'));out.push(p)}return out.sort((a,b)=>packOrder(b,a))}
function swVersion(sw){return new Promise(res=>{if(!sw)return res(null);const ch=new MessageChannel(),t=setTimeout(()=>res(null),2000);ch.port1.onmessage=e=>{clearTimeout(t);res(e.data)};try{sw.postMessage('lw-version',[ch.port2])}catch(e){clearTimeout(t);res(null)}})}
// Downloads pass through the worker in control, so that worker must be this build's (an older one would answer from the old pack).
async function packWorker(){const reg=await navigator.serviceWorker.register('./sw.js');try{await reg.update()}catch(e){}
 await Promise.race([navigator.serviceWorker.ready,new Promise((_,fail)=>setTimeout(()=>fail(Error('Offline storage could not start. Reload the page, then tap Save again.')),12000))]);
 for(let k=0;k<20;k++){const c=navigator.serviceWorker.controller;if(!c||await swVersion(c)===LW_PACK)return;await new Promise(r=>setTimeout(r,500))}
 throw Error('Loreway was updated in the background. Reload the page, then tap Save again.')}
const getPack=async u=>{const res=await fetch(u,{cache:'reload',headers:{'x-loreway-pack':LW_PACK}});if(!res.ok)throw Error('DOWNLOAD');return res};
const sha256=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const packId=()=>[...crypto.getRandomValues(new Uint8Array(5))].map(x=>x.toString(36)).join('');
async function savePack(){
 let b=$('downloadPack'),msg=$('cacheMsg');
 if(location.protocol==='file:'){msg.textContent='This copy opens from files on your device, so it already works without internet. Saving an offline pack is for the web version of Loreway.';return}
 if(!window.caches||!navigator.serviceWorker||!window.crypto||!crypto.subtle){msg.textContent='Pack not confirmed. Offline storage unavailable in this browser.';return}
 if(navigator.locks&&navigator.locks.request){ // one save at a time across this browser's tabs and windows
  const done=await navigator.locks.request('loreway-pack-save',{ifAvailable:true},async lock=>{if(!lock)return false;await savePackNow(b,msg,true);return true});
  if(!done)msg.textContent='Another Loreway tab or window is saving the pack right now. When it finishes, the pack works offline here too.';
 }else await savePackNow(b,msg,false);
}
async function savePackNow(b,msg,locked){
 const before=await packs().catch(()=>[]),kept=()=>before.some(p=>p.ok)?' Your earlier saved pack still works offline.':'';
 if(!navigator.onLine){msg.textContent='You’re offline, so the pack can’t be saved or updated now.'+kept();return}
 b.disabled=true;let stage=null,stop=false; // stop: files still downloading after a failure are dropped, and can't overwrite the message
 try{
 if(before.some(p=>p.ok&&p.ver>LW_VER))throw Error('NEWER'); // an old open tab must not replace or delete a newer pack
 await packWorker();
 const man=await (await getPack('pack.json')).json();
 if(!man||man.build!==LW_PACK||!man.files)throw Error('BUILD'); // the website has a different build than this page
 const urls=Object.keys(man.files);
 stage=LW_PACK+'-'+Date.now()+'-'+packId();const mine=packInfo(stage),c=await caches.open(stage);let n=0;
 for(let j=0;j<urls.length;j+=5){await Promise.all(urls.slice(j,j+5).map(async u=>{const res=await getPack(u);if(stop)return;
  const buf=await res.arrayBuffer();if(await sha256(buf)!==man.files[u])throw Error('MISMATCH'); // every byte must be this build's
  if(stop)return;await c.put(u,new Response(buf,{status:res.status,statusText:res.statusText,headers:res.headers}));n++;if(!stop)msg.textContent='Saving '+n+' / '+urls.length}))}
 for(const u of urls)if(!(await c.match(u)))throw Error('DOWNLOAD');
 // Another tab may have finished a newer pack meanwhile: then this one isn't needed.
 const newest=(await packs()).find(p=>p.ok);
 if(newest&&packOrder(newest,mine)>0){await caches.delete(stage);stage=null;if(newest.ver>LW_VER)throw Error('NEWER');
  msg.textContent='Saved on this device (another Loreway tab finished saving at the same time). Test it in airplane mode before departure.';return}
 await c.put('pack-ok',new Response(JSON.stringify({build:LW_PACK,files:urls.length,at:mine.at})));
 if(!(await caches.has(stage))||!(await (await caches.open(stage)).match('pack-ok')))throw Error('LOST'); // still there, under its name
 stage=null; // committed: from here on, nothing deletes it
 for(const p of await packs()){if(p.name===mine.name||packOrder(p,mine)>0)continue; // never this pack or a newer one
  if(p.ok||(locked&&p.at))try{await caches.delete(p.name)}catch(e){}} // older complete packs; unfinished ones only while holding the lock
 msg.textContent='Saved on this device. Open the main Loreway link in airplane mode to test before departure. External sites require internet.';
 }catch(e){
 stop=true;if(stage)try{await caches.delete(stage)}catch(x){} // only this save's own unfinished pack is removed
 const old=before.some(p=>p.ok),k=e&&e.message;
 const why=e&&e.name==='QuotaExceededError'?'Not enough free storage on this device. The pack needs about '+PACK_MB+' MB'+(old?' more while updating, because your saved pack is kept until the new one is complete':'')+'. Free up space, then tap Save again.'
  :k==='NEWER'?'A newer version of Loreway is saved on this device. Reload the page while online to use it.'
  :k==='BUILD'?'Loreway has been updated since this page was opened. Reload the page, then tap Save again.'
  :k==='MISMATCH'?'Some downloaded files didn’t match this version of Loreway (the website may have been updated during the save, or a download was damaged). Reload the page, then tap Save again.'
  :k==='LOST'?'The new pack was removed before it could be confirmed (perhaps by another tab or by clearing site data). Tap Save again.'
  :k==='DOWNLOAD'||e instanceof TypeError?'The download stopped before it finished. Check your connection, then tap Save again.':k;
 msg.textContent='Pack not confirmed. '+why+(k==='NEWER'?'':kept());
 }finally{b.disabled=false}
}
function initField(){
 $('downloadPack').onclick=savePack;
 $('roadPanel').ontoggle=roadMap;
 $('trailEntry').onclick=()=>{setupTour();$('selectedStory').textContent='High Sierra · Select Walking to open trails';$('backRole').onclick=()=>go('home')};
 $('refEntry').onclick=()=>{go('refs');showRefs()};
 if(window.caches)packs().then(list=>{const p=list.find(p=>p.ok);if(!p)return;
  $('cacheMsg').textContent=p.ver===LW_VER?'Pack saved in this browser. Test in airplane mode before departure. Refresh the pack online for updates.'
   :p.ver<LW_VER?'A pack from an earlier version of Loreway is saved and still opens offline. Save the pack again while online to update it (about '+PACK_MB+' MB more free space is needed while both are kept).'
   :'A newer version of Loreway is saved on this device. Reload the page while online to use it.'}).catch(()=>{});
 shelf();
}
