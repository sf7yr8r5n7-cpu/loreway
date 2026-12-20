// ---- Journey map pilot (M02 · 1B, issue #13): the Highway 395 tour only ----
// A local map with no background: a neutral grid, the planned corridor drawn straight between the tour's own stops,
// numbered stops and the device's own filtered position. It makes no network request, whatever the Online setting:
// no tiles, fonts, geocoding or routing. It never starts a location watch or a narration either: app.js owns the one
// watch (lwWatch) and the one narration (lwClaim) and reports what happened here. Positions stay in memory, are never
// stored, and are never shown as coordinates. Rules and states: docs/LIVE-MAP-PILOT.md.
(function(){
if(typeof statewide==='undefined'||statewide||!window.L||!document.getElementById('jmap'))return;
const $j=id=>document.getElementById(id);
const OFF_MI=8,STALE_MS=45000,FOLLOW_Z=10,SIM_Z=9.5,HEADING_MPS=2;
const N=stories.length,MAIN=13; // stops 1–13 (Los Angeles to Bishop) form the corridor; stop 14 (Laws museum) is an optional spur
const pts=stories.map(s=>[s.lat,s.lon]),line=pts.slice(0,MAIN);
const segs=[];for(let i=0;i<N-1;i++)segs.push(i<MAIN-1?[i,i+1]:[MAIN-1,N-1]); // the last segment is the spur Bishop → Laws
// Distances on a flat projection around each point: fine at corridor scale (miles).
const flat=(a,o)=>[(a[1]-o[1])*69.17*Math.cos(o[0]*Math.PI/180),(a[0]-o[0])*69.0];
const segLen=segs.map(([a,b])=>Math.hypot(...flat(pts[b],pts[a])));
const along=[0];for(let i=1;i<N;i++)along[i]=along[segs[i-1][0]]+segLen[i-1]; // each stop's distance along the planned route
// Where a position sits relative to the corridor: miles off it, and miles along it (projected, never shown as a snapped marker).
function place(lat,lon){let best={off:Infinity,along:0};
 segs.forEach(([a,b],k)=>{const p=flat([lat,lon],pts[a]),q=flat(pts[b],pts[a]),L2=q[0]*q[0]+q[1]*q[1]||1,t=Math.max(0,Math.min(1,(p[0]*q[0]+p[1]*q[1])/L2)),
  d=Math.hypot(p[0]-q[0]*t,p[1]-q[1]*t);if(d<best.off)best={off:d,along:along[a]+segLen[k]*t}});return best}
// Next story: the first stop ahead on the planned route (tour order, northbound) that hasn't been reached in this session.
function nextFrom(at,reached){for(let i=0;i<N;i++)if(!reached.has(i)&&along[i]>at-0.25)return i;return -1}
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),short=i=>stories[i].place.split(' · ')[0].replace(/ (National Historic Site|State Park)$/,'');
const J={on:false,mode:'',driver:false,follow:true,state:'',last:null,reached:new Set(),done:-1,next:-1,cur:0,off:false,timer:null};
let map=null,grid,doneLine,aheadLine,spur,pins=[],me=null,ring=null;
function build(){
 map=L.map('jmMap',lwMapFeel({minZoom:6,maxZoom:14,attributionControl:false,zoomControl:false}));
 map.createPane('jmGrid').style.zIndex=250;
 const g=[];for(let a=33.6;a<=37.81;a+=0.1)g.push([[a,-119.4],[a,-117.2]]);for(let o=-119.4;o<=-117.19;o+=0.1)g.push([[33.6,o],[37.8,o]]); // a plain 0.1° grid, so movement is visible without a map background
 grid=L.polyline(g,{pane:'jmGrid',color:'#d6e0e3',weight:1,interactive:false}).addTo(map);
 L.polyline(line,{color:'#fff',weight:9,opacity:1,interactive:false,lineCap:'round',lineJoin:'round'}).addTo(map);
 aheadLine=L.polyline(line,{color:'#126d80',weight:4,dashArray:'2 9',interactive:false,lineCap:'round'}).addTo(map);
 doneLine=L.polyline([],{color:'#126d80',weight:5,interactive:false,lineCap:'round',lineJoin:'round'}).addTo(map);
 spur=L.polyline([pts[MAIN-1],pts[N-1]],{color:'#8a9aa3',weight:3,dashArray:'2 7',interactive:false}).addTo(map);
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
 addEventListener('lw-online-change',()=>J.on&&paint());
}
function manual(){if(!J.on||J.driver)return;if(J.follow){J.follow=false;paint()}}
function setRole(){const on=!J.driver;
 for(const h of ['dragging','touchZoom','doubleClickZoom','scrollWheelZoom','boxZoom','keyboard'])map[h]&&map[h][on?'enable':'disable']();
 if(on&&!map.zoomControl){map.zoomControl=L.control.zoom({position:'topright'}).addTo(map)}else if(!on&&map.zoomControl){map.removeControl(map.zoomControl);map.zoomControl=null}
 const box=$j('jmMap');box.tabIndex=on?0:-1;box.setAttribute('aria-label',on?'Journey map. Drag or zoom to look around; Recenter returns to following.':'Journey map. Follows automatically while driving.')}
function drawPins(){pins.forEach(p=>p.remove());pins=pts.map((p,i)=>{const m=L.marker(p,{interactive:!J.driver,keyboard:false,
  icon:L.divIcon({className:'jmPin'+(i===N-1?' spur':''),html:String(i+1),iconSize:[26,26]}),title:'Stop '+(i+1)+': '+stories[i].place,alt:'Stop '+(i+1)}).addTo(map);
  if(!J.driver)m.bindTooltip(esc('Stop '+(i+1)+' · '+stories[i].place),{direction:'top',offset:[0,-12]});return m})}
function markNext(){pins.forEach((m,i)=>{const el=m.getElement();if(!el)return;el.classList.toggle('next',i===J.next);el.classList.toggle('done',J.reached.has(i));m.setZIndexOffset(i===J.next?500:0);
  if(i===J.next){if(!m.__lbl){m.__lbl=L.tooltip({permanent:true,direction:'auto',offset:[12,0],className:'jmLabel'}).setContent(esc(short(i)));m.bindTooltip(m.__lbl).openTooltip()}}
  else if(m.__lbl){m.unbindTooltip();m.__lbl=null;if(!J.driver)m.bindTooltip(esc('Stop '+(i+1)+' · '+stories[i].place),{direction:'top',offset:[0,-12]})}})}
// The completed planned section: from the start to the last stop reached in this session (not a recorded track).
function drawDone(){const k=J.done;doneLine.setLatLngs(k>=1?line.slice(0,Math.min(k,MAIN-1)+1):[]);aheadLine.setLatLngs(k>=1?line.slice(Math.min(k,MAIN-1)):line)}
function meIcon(cls,heading){return L.divIcon({className:'jmMe '+cls,iconSize:[30,30],html:(heading!=null?'<i class="jmCone" style="transform:rotate('+Math.round(heading)+'deg)"></i>':'')+'<i class="jmDot">'+(cls==='sim'?'SIM':'')+'</i>'})}
function putMe(pos,cls,heading,acc){
 if(!me)me=L.marker(pos,{icon:meIcon(cls,heading),interactive:false,keyboard:false,zIndexOffset:1000}).addTo(map);else{me.setLatLng(pos);me.setIcon(meIcon(cls,heading))}
 if(acc){if(!ring)ring=L.circle(pos,{radius:acc,color:'#1f6fd1',weight:1,fillOpacity:.08,interactive:false}).addTo(map);else{ring.setLatLng(pos);ring.setRadius(acc)}}
 else if(ring){ring.remove();ring=null}}
function clearMe(){if(me){me.remove();me=null}if(ring){ring.remove();ring=null}}
function camera(force){if(!map||!(J.follow||force))return;const z=J.mode==='sim'?SIM_Z:FOLLOW_Z;
 if(J.mode==='sim')return map.setView(pts[J.cur],z);if(J.last)map.setView([J.last.lat,J.last.lon],z)}
function recenter(){if(!J.on)return;J.follow=true;camera(true);paint()}
function fitAll(){map.fitBounds(L.latLngBounds(pts),{padding:[18,18]})}
const CHIP={live:['live',''],sim:['sim','Simulated drive · not your location'],waiting:['warn','Waiting for GPS…'],weak:['warn','Weak GPS signal'],
 fresh:['warn','Waiting for a fresh location'],lost:['warn','Searching for GPS signal…'],stale:['warn',''],off:['warn','Outside the planned corridor'],denied:['off','Location off']};
function paint(now=Date.now()){if(!J.on)return;const st=J.state,[tone,text]=CHIP[st]||['warn',''],chip=$j('jmSource');
 let t=text;if(st==='live')t='● Live GPS · ±'+Math.round(J.last.acc)+' m';
 if(st==='stale'){const m=Math.floor((now-J.last.at)/60000);t='Last known position · '+(m<1?'under 1 min':m+' min')+' ago'}
 if(chip.textContent!==t)chip.textContent=t;chip.dataset.tone=tone;if(J.said!==st){J.said=st;$j('jmSay').textContent=st==='live'?'Live GPS':t} // announce state changes, not every accuracy change
 $j('jmap').dataset.state=st;$j('jmap').dataset.role=J.driver?'driver':'passenger';
 const base='Route view · map background not enabled'+(lwOnline()?'':' · Offline');if($j('jmBase').textContent!==base)$j('jmBase').textContent=base;
 let n='';
 if(st==='denied')n=J.driver?'Stories won’t start on their own. End the tour when safely stopped and choose “Play in order”.':'Stories won’t start on their own. Allow location for this site in your browser settings, or play the stories in order.';
 else if(J.next>=0){n='Next story · '+(J.next+1)+' '+stories[J.next].title;
  if(J.mode==='gps'&&J.last&&(st==='live'||st==='weak'||st==='fresh'||st==='lost')&&!J.off){const d=miles(J.last.lat,J.last.lon,stories[J.next].lat,stories[J.next].lon);n+=' · '+(d<0.1?'here':d.toFixed(1)+' mi straight-line')}
  else if(J.mode==='gps'&&J.off)n+=' · distance not shown outside the corridor'}
 else if(J.mode==='sim'||J.last)n='No more stories ahead on this route.';
 if($j('jmNext').textContent!==n)$j('jmNext').textContent=n;
 $j('jmRecenter').hidden=J.driver||J.follow||!(me||J.mode==='sim');
 $j('jmInOrder').hidden=!(st==='denied'&&!J.driver)}
function locate(){if(J.mode==='gps'&&J.last){const p=place(J.last.lat,J.last.lon);J.off=p.off>OFF_MI;J.at=p.along}}
function update(){locate();
 J.next=J.mode==='sim'?(J.cur+1<N?J.cur+1:-1):J.last?nextFrom(J.at,J.reached):-1;
 J.done=J.reached.size?Math.max(...J.reached):-1;drawDone();markNext();paint()}
const api={
 start(o){if(!map)build();stop(true);J.on=true;J.mode=o.mode==='sim'?'sim':'gps';J.driver=!!o.driver;J.follow=true;J.last=null;J.reached=new Set();J.cur=o.current|0;J.said='';J.off=false;J.at=0;
  $j('jmap').hidden=false;setRole();drawPins();clearMe();
  requestAnimationFrame(()=>{if(!J.on)return;map.invalidateSize();J.mode==='sim'?camera(true):fitAll()});
  if(J.mode==='sim'){J.state='sim';api.chapter(J.cur)}else{J.state='waiting';J.timer=setInterval(()=>api.tick(),5000);update()}},
 // A valid fix (lwWatch already dropped inaccurate and out-of-date ones). reached: stories played or queued in this session.
 fix(c,reached){if(!J.on||J.mode!=='gps')return;J.last={lat:c.latitude,lon:c.longitude,acc:c.accuracy,at:Date.now(),
  heading:Number.isFinite(c.heading)&&Number.isFinite(c.speed)&&c.speed>=HEADING_MPS?c.heading:null};
  if(reached)J.reached=new Set(reached);locate();J.state=J.off?'off':'live';
  putMe([J.last.lat,J.last.lon],'live',J.last.heading,J.last.acc);update();camera()},
 wait(msg){if(!J.on||J.mode!=='gps'||J.state==='denied')return;J.state=/fresh/i.test(msg)?'fresh':'weak';api.tick()||paint()},
 lost(){if(!J.on||J.mode!=='gps'||J.state==='denied')return;J.state='lost';api.tick()||paint()},
 denied(){if(!J.on||J.mode!=='gps')return;J.state='denied';J.last=null;clearMe();clearInterval(J.timer);J.timer=null;J.next=-1;paint()},
 // No fresh fix for a while: show the last known position in grey, say how old it is, and never call it live.
 tick(now=Date.now()){if(!J.on||J.mode!=='gps'||!J.last||J.state==='denied')return false;if(now-J.last.at<=STALE_MS)return false;
  J.state='stale';putMe([J.last.lat,J.last.lon],'ghost',null,0);paint(now);return true},
 chapter(i,reached){if(!J.on)return;J.cur=i;if(J.mode==='sim'){J.reached=new Set();for(let k=0;k<=i;k++)J.reached.add(k);putMe(pts[i],'sim',null,0);camera()}
  else if(reached)J.reached=new Set(reached);update()},
 stop:()=>stop(false),
 state:()=>({on:J.on,mode:J.mode,state:J.state,follow:J.follow,driver:J.driver,next:J.next,done:J.done,off:J.off,timer:!!J.timer,me:me?me.getLatLng():null,ring:!!ring,
  ghost:!!(me&&me.getElement()&&me.getElement().classList.contains('ghost')),center:map?map.getCenter():null}),
 _place:place,_map:()=>map};
function stop(quiet){clearInterval(J.timer);J.timer=null;J.on=false;J.state='';J.last=null;J.reached=new Set();if(map){clearMe();pins.forEach(p=>p.remove());pins=[]}
 if(!quiet&&$j('jmap'))$j('jmap').hidden=true}
window.lwJourney=api;
})();
