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
const LW_PACK='loreway-pack-34',isPack=n=>/^loreway-pack-\d+$/.test(n);
async function savePack(){
 let b=$('downloadPack'),msg=$('cacheMsg');
 if(location.protocol==='file:'){msg.textContent='This copy opens from files on your device, so it already works without internet. Saving an offline pack is for the web version of Loreway.';return}
 b.disabled=true;
 try{
 if(!navigator.serviceWorker)throw Error('Offline storage unavailable in this browser.');
 const reg=await navigator.serviceWorker.register('./sw.js');
 const ready=await Promise.race([navigator.serviceWorker.ready,new Promise((_,fail)=>setTimeout(()=>fail(Error('Offline storage could not start.')),12000))]);
 const urls=await (await fetch('pack.json')).json();
 const c=await caches.open(LW_PACK);let n=0;
 for(let j=0;j<urls.length;j+=5){await Promise.all(urls.slice(j,j+5).map(async u=>{const res=await fetch(u,{cache:'reload'});if(!res.ok||(!['./','index.html'].includes(u)&&res.headers.get('content-type')?.includes('text/html')))throw Error('Incomplete download. Reconnect and retry.');await c.put(u,res);n++;msg.textContent='Saving '+n+' / '+urls.length} ))}
 await c.put('pack-ok',new Response('ready'));for(const k of await caches.keys())if(isPack(k)&&k!==LW_PACK)await caches.delete(k); // the new pack replaces any older one
 msg.textContent='Saved on this device. Open the main Loreway link in airplane mode to test before departure. External sites require internet.';
 }catch(e){msg.textContent='Pack not confirmed. '+(e&&e.name==='QuotaExceededError'?'Not enough free storage on this device for the pack (about 85 MB). Free up space, then tap Save again.':e.message)}finally{b.disabled=false}
}
function initField(){
 $('downloadPack').onclick=savePack;
 $('roadPanel').ontoggle=roadMap;
 $('trailEntry').onclick=()=>{setupTour();$('selectedStory').textContent='High Sierra · Select Walking to open trails';$('backRole').onclick=()=>go('home')};
 $('refEntry').onclick=()=>{go('refs');showRefs()};
 if(window.caches)(async()=>{if(await (await caches.open(LW_PACK)).match('pack-ok')){$('cacheMsg').textContent='Pack saved in this browser. Test in airplane mode before departure. Refresh the pack online for updates.';return}
  for(const k of await caches.keys())if(isPack(k)&&await (await caches.open(k)).match('pack-ok')){$('cacheMsg').textContent='A pack from an earlier version of Loreway is saved and still opens offline. Save the pack again while online to update it.';return}})().catch(()=>{});
 shelf();
}
