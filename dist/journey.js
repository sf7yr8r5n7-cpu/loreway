// ---- Journey map pilot (M02 · 1B, issue #13): the Highway 395 tour only ----
// A local map with no background: a neutral grid, the planned corridor drawn straight between the tour's own stops,
// numbered stops and the device's own filtered position. It makes no network request, whatever the Online setting:
// no tiles, fonts, geocoding or routing. It never starts a location watch or a narration either: app.js owns the one
// watch (lwWatch) and the one narration (lwClaim) and reports what happened here. Positions stay in memory, are never
// stored, and are never shown as coordinates. Rules and states: docs/LIVE-MAP-PILOT.md.
//
// While a Highway 395 session runs, this module is the only thing that describes GPS on the tour screen: the map chip,
// the tour's status pill and the next-story line all come from render(), and app.js leaves them alone (owns()).
(function(){
if(typeof statewide==='undefined'||statewide||!window.L||!document.getElementById('jmap'))return;
const $j=id=>document.getElementById(id);
// Said before starting too: the live map's story order assumes the tour's direction.
if($j('gpsHelp'))$j('gpsHelp').append(' The live map orders stories northbound, Los Angeles → Bishop.');
const OFF_MI=8,STALE_MS=45000,FOLLOW_Z=10,SIM_Z=9.5,HEADING_MPS=2; // pilot values (docs/LIVE-MAP-PILOT.md)
const N=stories.length,MAIN=13,LAWS=N-1; // stops 1–13 (Los Angeles to Bishop) form the corridor; stop 14 (Laws museum) is an optional spur
const pts=stories.map(s=>[s.lat,s.lon]),line=pts.slice(0,MAIN);
const segs=[];for(let i=0;i<N-1;i++)segs.push(i<MAIN-1?[i,i+1]:[MAIN-1,LAWS]); // the last segment is the spur Bishop → Laws
// Distances on a flat projection around each point: fine at corridor scale (miles).
const flat=(a,o)=>[(a[1]-o[1])*69.17*Math.cos(o[0]*Math.PI/180),(a[0]-o[0])*69.0];
const segLen=segs.map(([a,b])=>Math.hypot(...flat(pts[b],pts[a])));
const along=[0];for(let i=1;i<N;i++)along[i]=along[segs[i-1][0]]+segLen[i-1]; // each stop's distance along the planned route
// Where a position sits relative to the corridor: miles off it, and miles along it. Only used to order the stops ahead;
// the marker is always drawn at the real position.
function place(lat,lon){let best={off:Infinity,along:0};
 segs.forEach(([a,b],k)=>{const p=flat([lat,lon],pts[a]),q=flat(pts[b],pts[a]),L2=q[0]*q[0]+q[1]*q[1]||1,t=Math.max(0,Math.min(1,(p[0]*q[0]+p[1]*q[1])/L2)),
  d=Math.hypot(p[0]-q[0]*t,p[1]-q[1]*t);if(d<best.off)best={off:d,along:along[a]+segLen[k]*t}});return best}
// Next story: the first stop ahead on the planned route (tour order, northbound) that hasn't been reached in this session.
function nextFrom(at,reached){for(let i=0;i<N;i++)if(!reached.has(i)&&along[i]>at-0.25)return i;return -1}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const short=i=>stories[i].place.split(' · ')[0].replace(/ (National Historic Site|State Park)$/,'')+(i===LAWS?' (optional)':'');
const pinName=i=>'Stop '+(i+1)+(i===LAWS?' (optional, beyond Bishop)':'')+': '+stories[i].place;
// A fix the map can use: finite, in range, with a real measurement time. lwWatch already rejects these; this is a second guard.
function usable(c,at){return !!c&&Number.isFinite(c.latitude)&&Number.isFinite(c.longitude)&&Math.abs(c.latitude)<=90&&Math.abs(c.longitude)<=180&&Number.isFinite(c.accuracy)&&c.accuracy>=0&&Number.isFinite(at)}
function headingOf(c){const h=c.heading,v=c.speed;return Number.isFinite(h)&&Number.isFinite(v)&&v>=HEADING_MPS?((h%360)+360)%360:null}
// src: what the location source last said ('waiting','live','weak','fresh','lost','denied'; 'sim' for a simulated drive).
// last: the last accepted fix, with its measurement time (at), never the time the callback arrived.
const J={on:false,gen:0,mode:'',driver:false,follow:true,src:'',last:null,reached:new Set(),cur:0,off:false,at:0,timer:null,said:'',view:{}};
let map=null,doneLine,pins=[],me=null,ring=null;
function build(){
 map=L.map('jmMap',lwMapFeel({minZoom:6,maxZoom:14,attributionControl:false,zoomControl:false}));
 map.createPane('jmGrid').style.zIndex=250;
 const g=[];for(let a=33.6;a<=37.81;a+=0.1)g.push([[a,-119.4],[a,-117.2]]);for(let o=-119.4;o<=-117.19;o+=0.1)g.push([[33.6,o],[37.8,o]]); // a plain 0.1° grid, so movement is visible without a map background
 L.polyline(g,{pane:'jmGrid',color:'#d6e0e3',weight:1,interactive:false}).addTo(map);
 L.polyline(line,{color:'#fff',weight:9,opacity:1,interactive:false,lineCap:'round',lineJoin:'round'}).addTo(map);
 L.polyline(line,{color:'#126d80',weight:4,dashArray:'2 9',interactive:false,lineCap:'round'}).addTo(map);
 L.polyline([pts[MAIN-1],pts[LAWS]],{color:'#8a9aa3',weight:3,dashArray:'2 7',interactive:false}).addTo(map);
 doneLine=L.polyline([],{color:'#126d80',weight:5,interactive:false,lineCap:'round',lineJoin:'round'}).addTo(map);
 const box=$j('jmMap');
 // A person moving the map pauses following. Only real input counts (drag, pinch, wheel, keys, the zoom buttons),
 // never the map's own follow moves, so programmatic camera moves can't switch following off.
 map.on('dragstart',manual);
 box.addEventListener('wheel',manual,{passive:true});
 box.addEventListener('touchstart',e=>{if(e.touches&&e.touches.length>1)manual()},{passive:true});
 box.addEventListener('dblclick',manual);
 box.addEventListener('keydown',e=>{if(/^(Arrow|\+|-|=)/.test(e.key))manual()});
 box.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.leaflet-control-zoom'))manual()},true);
 $j('jmRecenter').onclick=recenter;
 $j('jmInOrder').onclick=()=>window.lwInOrderInstead&&window.lwInOrderInstead();
 addEventListener('lw-online-change',()=>render());
 // Timers are throttled in the background: check freshness again as soon as the page is back on screen.
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
}
function manual(){if(!J.on||J.driver)return;if(J.follow){J.follow=false;render()}}
function setRole(){const on=!J.driver;
 for(const h of ['dragging','touchZoom','doubleClickZoom','scrollWheelZoom','boxZoom','keyboard'])map[h]&&map[h][on?'enable':'disable']();
 if(on&&!map.zoomControl){map.zoomControl=L.control.zoom({position:'topright'}).addTo(map)}else if(!on&&map.zoomControl){map.removeControl(map.zoomControl);map.zoomControl=null}
 const box=$j('jmMap');box.tabIndex=on?0:-1;box.setAttribute('aria-label',on?'Journey map. Drag or zoom to look around; Recenter returns to following.':'Journey map. Follows automatically while driving.')}
function drawPins(){pins.forEach(p=>p.remove());pins=pts.map((p,i)=>{const m=L.marker(p,{interactive:!J.driver,keyboard:false,
  icon:L.divIcon({className:'jmPin'+(i===LAWS?' spur':''),html:String(i+1),iconSize:[26,26]}),title:pinName(i),alt:'Stop '+(i+1)}).addTo(map);
  if(!J.driver)m.bindTooltip(esc(pinName(i)),{direction:'top',offset:[0,-12]});return m})}
function markPins(next){pins.forEach((m,i)=>{const el=m.getElement();if(!el)return;el.classList.toggle('next',i===next);el.classList.toggle('done',J.reached.has(i));m.setZIndexOffset(i===next?500:0);
  if(i===next){if(m.__lbl!==i){m.unbindTooltip();m.__lbl=i;m.bindTooltip(L.tooltip({permanent:true,direction:'auto',offset:[12,0],className:'jmLabel'}).setContent(esc(short(i)))).openTooltip()}}
  else if(m.__lbl!=null){m.unbindTooltip();m.__lbl=null;if(!J.driver)m.bindTooltip(esc(pinName(i)),{direction:'top',offset:[0,-12]})}})}
// Solid line: the planned route between consecutive stories reached on this trip. Not a recorded track, and nothing
// before the first story reached is drawn solid, so joining mid-route doesn't mark earlier stops as visited.
function drawDone(){const s=[];for(let i=0;i<MAIN-1;i++)if(J.reached.has(i)&&J.reached.has(i+1))s.push([pts[i],pts[i+1]]);
 if(J.reached.has(MAIN-1)&&J.reached.has(LAWS))s.push([pts[MAIN-1],pts[LAWS]]);doneLine.setLatLngs(s)}
function meIcon(cls,heading){return L.divIcon({className:'jmMe '+cls,iconSize:[30,30],html:(heading!=null?'<i class="jmCone" style="transform:rotate('+Math.round(heading)+'deg)"></i>':'')+'<i class="jmDot">'+(cls==='sim'?'SIM':'')+'</i>'})}
function putMe(pos,cls,heading,acc){const key=cls+'|'+heading;
 if(!me){me=L.marker(pos,{icon:meIcon(cls,heading),interactive:false,keyboard:false,zIndexOffset:1000}).addTo(map);me.__k=key}else{me.setLatLng(pos);if(me.__k!==key){me.setIcon(meIcon(cls,heading));me.__k=key}}
 if(acc){if(!ring)ring=L.circle(pos,{radius:acc,color:'#1f6fd1',weight:1,fillOpacity:.08,interactive:false}).addTo(map);else{ring.setLatLng(pos);ring.setRadius(acc)}}
 else if(ring){ring.remove();ring=null}}
function clearMe(){if(me){me.remove();me=null}if(ring){ring.remove();ring=null}}
function camera(force){if(!map||!(J.follow||force))return;
 if(J.mode==='sim')return map.setView(pts[J.cur],SIM_Z);if(J.last)map.setView([J.last.lat,J.last.lon],FOLLOW_Z)}
function recenter(){if(!J.on)return;J.follow=true;camera(true);render()}
function fitAll(){map.fitBounds(L.latLngBounds(pts),{padding:[18,18]})}
// What the screen shows, worked out from the facts in one place.
function viewOf(now){const gps=J.mode==='gps',L0=J.last,fresh=!!L0&&now-L0.at<=STALE_MS;
 if(!gps)return{st:'sim'};
 if(J.src==='denied')return{st:'denied'};
 if(!L0)return{st:J.src==='weak'||J.src==='fresh'||J.src==='lost'?J.src:'waiting'};
 if(!fresh)return{st:'stale'};
 if(J.src==='live')return{st:J.off?'off':'live'};
 return{st:J.src}} // weak / fresh / lost with a recent last-known position
const TONE={live:'live',sim:'sim',denied:'off'};
const PILL={live:'● Live GPS',off:'● Live GPS · off route',waiting:'Waiting for GPS',weak:'Weak GPS',fresh:'Weak GPS',lost:'Searching for GPS',stale:'Last known position',denied:'Location off',sim:'Simulated · no GPS'};
function render(now=Date.now()){if(!J.on)return;
 if(J.mode==='gps'&&J.last){const p=place(J.last.lat,J.last.lon);J.off=p.off>OFF_MI;J.at=p.along}else J.off=false;
 const v=viewOf(now),st=v.st,L0=J.last,lastKnown=!!L0&&st!=='live'&&st!=='off'&&st!=='denied'&&st!=='waiting'&&st!=='sim';
 // marker: live (fresh fix) with accuracy and credible heading; grey last-known for weak/lost/stale; none while waiting or denied
 if(st==='sim')putMe(pts[J.cur],'sim',null,0);
 else if(st==='live'||st==='off')putMe([L0.lat,L0.lon],'live',L0.heading,L0.acc);
 else if(lastKnown)putMe([L0.lat,L0.lon],'ghost',null,0);
 else clearMe();
 // next story: only from a usable position on the corridor; never projected from a far-away or missing position
 const next=st==='sim'?(J.cur+1<N?J.cur+1:-1):(L0&&!J.off&&st!=='denied')?nextFrom(J.at,J.reached):-1;
 J.view={st,next};drawDone();markPins(next);
 let chip={live:'● Live GPS · ±'+(L0?Math.round(L0.acc):0)+' m',off:'Outside the planned corridor · GPS ±'+(L0?Math.round(L0.acc):0)+' m',waiting:'Waiting for GPS…',
  weak:'Weak GPS signal',fresh:'Waiting for a fresh location',lost:'Searching for GPS signal…',denied:'Location off',sim:'Simulated drive · not your location'}[st]||'';
 if(st==='stale'){const m=Math.floor((now-L0.at)/60000);chip='Last known position · '+(m<1?'under 1 min':m+' min')+' ago'}
 else if(lastKnown)chip+=' · last known position shown';
 const c=$j('jmSource');if(c.textContent!==chip)c.textContent=chip;c.dataset.tone=TONE[st]||'warn';
 if(J.said!==st){J.said=st;$j('jmSay').textContent=st==='live'?'Live GPS':chip} // announce state changes, not every accuracy change
 // the tour's own labels say the same thing (one GPS state on the whole screen)
 const pill=$j('sessionMode');if(pill&&pill.textContent!==PILL[st])pill.textContent=PILL[st];
 const gs=$j('gpsStatus');if(gs){gs.textContent='';gs.hidden=true}
 $j('jmap').dataset.state=st;$j('jmap').dataset.role=J.driver?'driver':'passenger';
 const base='Route view · map background not enabled'+(lwOnline()?'':' · Offline');if($j('jmBase').textContent!==base)$j('jmBase').textContent=base;
 let n;const title=i=>'Next story · '+(i+1)+' '+stories[i].title+(i===LAWS?' (optional stop beyond Bishop)':'');
 if(st==='denied')n=J.driver?'Stories won’t start on their own. End the tour when safely stopped and choose “Play in order”.':'Stories won’t start on their own. Allow location for this site in your browser settings, or play the stories in order.';
 else if(st==='sim')n=next>=0?title(next):'No more stories on this route.';
 else if(st==='waiting'||!L0)n='The next story appears once GPS finds your position.';
 else if(st==='off')n='Next story unavailable until you’re back on the planned corridor.';
 else if(J.off)n='Next story unknown: the last known position is outside the planned corridor.'; // weak/lost/stale after an off-corridor fix
 else if(next<0)n=st==='live'?'No more stories ahead on this route.':'Next story unknown until GPS is clear.';
 else if(st==='live'){const d=miles(L0.lat,L0.lon,stories[next].lat,stories[next].lon);n=title(next)+' · '+(d<0.1?'here':d.toFixed(1)+' mi straight-line')}
 else n=title(next)+' · distance unknown until GPS is clear';
 if($j('jmNext').textContent!==n)$j('jmNext').textContent=n;
 $j('jmRecenter').hidden=J.driver||J.follow||!me;
 $j('jmInOrder').hidden=!(st==='denied'&&!J.driver)}
const api={
 start(o){if(!map)build();stop(true);J.on=true;const gen=++J.gen;J.mode=o.mode==='sim'?'sim':'gps';J.driver=!!o.driver;J.follow=true;J.last=null;J.reached=new Set();
  J.cur=o.current|0;J.off=false;J.at=0;J.said='';J.src=J.mode==='sim'?'sim':'waiting';
  $j('jmap').hidden=false;document.body.classList.add('jmOn');document.body.classList.toggle('jmDrive',J.driver);setRole();drawPins();clearMe();
  // Size and frame the map on the next frame, for this session only: a newer session, a fix that already arrived, or the
  // person looking around all win over the initial "whole corridor" view.
  requestAnimationFrame(()=>{if(gen!==J.gen||!J.on)return;map.invalidateSize();if(J.mode==='sim'||J.last)camera();else fitAll()});
  if(J.mode==='sim')api.chapter(J.cur);else{J.timer=setInterval(()=>render(),5000);render()}},
 owns:()=>J.on,
 // An accepted fix: at = when it was measured (lwWatch already dropped inaccurate, malformed and out-of-date ones).
 // reached: stories played or queued in this session.
 fix(c,at,reached){if(!J.on||J.mode!=='gps'||!usable(c,at))return;if(Date.now()-at>STALE_MS){J.src='fresh';return render()}
  J.last={lat:c.latitude,lon:c.longitude,acc:c.accuracy,at,heading:headingOf(c)};J.src='live';if(reached)J.reached=new Set(reached);render();camera()},
 wait(msg){if(!J.on||J.mode!=='gps'||J.src==='denied')return;J.src=/fresh/i.test(msg)?'fresh':'weak';render()},
 lost(){if(!J.on||J.mode!=='gps'||J.src==='denied')return;J.src='lost';render()},
 denied(){if(!J.on||J.mode!=='gps')return;J.src='denied';J.last=null;clearInterval(J.timer);J.timer=null;render()},
 tick(now=Date.now()){if(J.on)render(now)},
 chapter(i,reached){if(!J.on)return;J.cur=i;if(J.mode==='sim'){J.reached=new Set();for(let k=0;k<=i;k++)J.reached.add(k);render();camera()}
  else{if(reached)J.reached=new Set(reached);render()}},
 stop:()=>stop(false),
 state:()=>({on:J.on,mode:J.mode,state:J.view.st||'',src:J.src,follow:J.follow,driver:J.driver,next:J.on?J.view.next:-1,off:J.off,timer:!!J.timer,me:me?me.getLatLng():null,ring:!!ring,
  ghost:!!(me&&me.getElement()&&me.getElement().classList.contains('ghost')),cone:!!(me&&me.getElement()&&me.getElement().querySelector('.jmCone')),
  highlighted:pins.map((m,i)=>m.getElement()&&m.getElement().classList.contains('next')?i:-1).filter(i=>i>=0),
  doneSegments:doneLine?doneLine.getLatLngs().length:0,center:map?map.getCenter():null,gen:J.gen}),
 _place:place,_map:()=>map};
function stop(quiet){clearInterval(J.timer);J.timer=null;J.on=false;J.gen++;J.src='';J.last=null;J.reached=new Set();J.view={};
 if(map){clearMe();pins.forEach(p=>p.remove());pins=[];doneLine.setLatLngs([])}
 document.body.classList.remove('jmOn','jmDrive');const gs=$j('gpsStatus');if(gs)gs.hidden=false;
 if(!quiet&&$j('jmap'))$j('jmap').hidden=true}
window.lwJourney=api;
})();
