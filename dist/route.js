// Loreway road trip planner: pick two cities, get the place stories along the way, in driving order.
(function(){
const $=id=>document.getElementById(id);
// Major cities (lat, lon). Lower 48 only.
const C=Object.assign(Object.create(null),{ // null prototype: names like 'constructor' or '__proto__' are never cities
sea:['Seattle, WA',47.61,-122.33],pdx:['Portland, OR',45.52,-122.68],spo:['Spokane, WA',47.66,-117.43],boi:['Boise, ID',43.62,-116.2],
mso:['Missoula, MT',46.87,-113.99],btm:['Butte, MT',46.0,-112.53],bil:['Billings, MT',45.78,-108.5],
med:['Medford, OR',42.33,-122.87],rdd:['Redding, CA',40.59,-122.39],sac:['Sacramento, CA',38.58,-121.49],sfo:['San Francisco, CA',37.77,-122.42],
fat:['Fresno, CA',36.74,-119.79],bfl:['Bakersfield, CA',35.37,-119.02],lax:['Los Angeles, CA',34.05,-118.24],san:['San Diego, CA',32.72,-117.16],
bar:['Barstow, CA',34.9,-117.02],rno:['Reno, NV',39.53,-119.81],eko:['Elko, NV',40.83,-115.76],las:['Las Vegas, NV',36.17,-115.14],
slc:['Salt Lake City, UT',40.76,-111.89],gjt:['Grand Junction, CO',39.06,-108.55],den:['Denver, CO',39.74,-104.99],
rks:['Rock Springs, WY',41.59,-109.2],cys:['Cheyenne, WY',41.14,-104.82],cpr:['Casper, WY',42.87,-106.31],rap:['Rapid City, SD',44.08,-103.23],
phx:['Phoenix, AZ',33.45,-112.07],tus:['Tucson, AZ',32.22,-110.97],flg:['Flagstaff, AZ',35.2,-111.65],abq:['Albuquerque, NM',35.08,-106.65],
saf:['Santa Fe, NM',35.69,-105.94],elp:['El Paso, TX',31.76,-106.49],vhn:['Van Horn, TX',31.04,-104.83],maf:['Midland, TX',32.0,-102.08],
ama:['Amarillo, TX',35.22,-101.83],dfw:['Dallas, TX',32.78,-96.8],aus:['Austin, TX',30.27,-97.74],sat:['San Antonio, TX',29.42,-98.49],
hou:['Houston, TX',29.76,-95.37],crp:['Corpus Christi, TX',27.8,-97.4],okc:['Oklahoma City, OK',35.47,-97.52],tul:['Tulsa, OK',36.15,-95.99],
ict:['Wichita, KS',37.69,-97.34],mci:['Kansas City, MO',39.1,-94.58],oma:['Omaha, NE',41.26,-95.94],fsd:['Sioux Falls, SD',43.55,-96.73],
bis:['Bismarck, ND',46.81,-100.78],far:['Fargo, ND',46.88,-96.79],msp:['Minneapolis, MN',44.98,-93.27],dlh:['Duluth, MN',46.79,-92.1],
dsm:['Des Moines, IA',41.59,-93.62],msn:['Madison, WI',43.07,-89.4],mke:['Milwaukee, WI',43.04,-87.91],grb:['Green Bay, WI',44.51,-88.01],
mqt:['Marquette, MI',46.54,-87.4],chi:['Chicago, IL',41.88,-87.63],stl:['St. Louis, MO',38.63,-90.2],ind:['Indianapolis, IN',39.77,-86.16],
sdf:['Louisville, KY',38.25,-85.76],cvg:['Cincinnati, OH',39.1,-84.51],cmh:['Columbus, OH',39.96,-83.0],cle:['Cleveland, OH',41.5,-81.69],
dtw:['Detroit, MI',42.33,-83.05],lit:['Little Rock, AR',34.75,-92.29],mem:['Memphis, TN',35.15,-90.05],shv:['Shreveport, LA',32.53,-93.75],
jan:['Jackson, MS',32.3,-90.18],btr:['Baton Rouge, LA',30.45,-91.15],msy:['New Orleans, LA',29.95,-90.07],mob:['Mobile, AL',30.69,-88.04],
bhm:['Birmingham, AL',33.52,-86.8],bna:['Nashville, TN',36.16,-86.78],cha:['Chattanooga, TN',35.05,-85.31],tys:['Knoxville, TN',35.96,-83.92],
atl:['Atlanta, GA',33.75,-84.39],sav:['Savannah, GA',32.08,-81.09],jax:['Jacksonville, FL',30.33,-81.66],tlh:['Tallahassee, FL',30.44,-84.28],
mco:['Orlando, FL',28.54,-81.38],tpa:['Tampa, FL',27.95,-82.46],mia:['Miami, FL',25.76,-80.19],cae:['Columbia, SC',34.0,-81.03],
chs:['Charleston, SC',32.78,-79.93],clt:['Charlotte, NC',35.23,-80.84],avl:['Asheville, NC',35.6,-82.55],rdu:['Raleigh, NC',35.78,-78.64],
roa:['Roanoke, VA',37.27,-79.94],crw:['Charleston, WV',38.35,-81.63],ric:['Richmond, VA',37.54,-77.44],orf:['Norfolk, VA',36.85,-76.29],
dca:['Washington, DC',38.91,-77.04],bwi:['Baltimore, MD',39.29,-76.61],pit:['Pittsburgh, PA',40.44,-80.0],mdt:['Harrisburg, PA',40.27,-76.88],
phl:['Philadelphia, PA',39.95,-75.17],nyc:['New York, NY',40.71,-74.01],hfd:['Hartford, CT',41.76,-72.67],bos:['Boston, MA',42.36,-71.06],
alb:['Albany, NY',42.65,-73.75],syr:['Syracuse, NY',43.05,-76.15],buf:['Buffalo, NY',42.89,-78.88],btv:['Burlington, VT',44.48,-73.21],
pwm:['Portland, ME',43.66,-70.26],bgr:['Bangor, ME',44.8,-68.77]});
const isCity=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(C,k);
// Main highways between them (roughly following the interstates).
const E=`san-lax lax-bfl bfl-fat fat-sac sac-sfo lax-sfo sac-rdd rdd-med med-pdx pdx-sea
lax-phx phx-tus tus-elp elp-vhn vhn-sat sat-hou hou-btr btr-msy msy-mob mob-tlh tlh-jax
lax-bar bar-las las-slc slc-btm bar-flg las-flg flg-abq abq-ama ama-okc okc-lit lit-mem mem-bna bna-tys tys-avl avl-rdu avl-clt
phx-flg abq-saf saf-den elp-abq den-cys cys-cpr cpr-bil
slc-gjt gjt-den den-mci mci-stl stl-ind ind-cmh cmh-pit pit-mdt mdt-phl
sac-rno rno-eko eko-slc slc-rks rks-cys cys-oma oma-dsm dsm-chi chi-cle cle-pit mdt-nyc phl-nyc
sea-spo spo-mso mso-btm btm-bil bil-bis bis-far far-msp msp-msn msn-mke mke-chi bil-rap rap-fsd fsd-msp fsd-oma
chi-dtw dtw-cle cle-buf buf-syr syr-alb alb-bos alb-nyc pdx-boi boi-slc dlh-msp msp-dsm dsm-mci mci-ict ict-okc okc-dfw dfw-aus aus-sat
dfw-hou dfw-shv shv-jan jan-bhm bhm-atl atl-cae cae-clt dfw-maf maf-vhn mem-jan jan-msy mem-stl stl-chi chi-ind ind-sdf sdf-bna bna-bhm bhm-mob
bna-cha cha-atl tys-cha atl-sav sav-jax jax-mco mco-mia mco-tpa atl-tpa sdf-cvg cvg-cmh cvg-ind cmh-cle crw-ric cmh-crw tys-roa roa-mdt
clt-ric rdu-ric ric-dca dca-bwi bwi-phl ric-orf pit-dca nyc-hfd hfd-bos bos-pwm pwm-bgr alb-btv rdu-sav cae-chs chs-sav
mke-grb grb-mqt mqt-dlh sat-crp hou-crp okc-tul tul-mci`.split(/\s+/).filter(Boolean).map(e=>e.split('-'));
const R=Math.PI/180;
function mi(a,b,c,d){let x=(c-a)*R,y=(d-b)*R,t=Math.sin(x/2)**2+Math.cos(a*R)*Math.cos(c*R)*Math.sin(y/2)**2;return 3959*2*Math.atan2(Math.sqrt(t),Math.sqrt(1-t))}
const G={};for(const [a,b] of E){if(!C[a]||!C[b])continue;const d=mi(C[a][1],C[a][2],C[b][1],C[b][2])*1.18;(G[a]=G[a]||[]).push([b,d]);(G[b]=G[b]||[]).push([a,d])}
function path(s,t,X){X=X||{adj:{},pos:{}};const dist={[s]:0},prev={},q=new Set(Object.keys(C).concat(Object.keys(X.pos)));while(q.size){let u=null;for(const k of q)if(dist[k]!==undefined&&(u===null||dist[k]<dist[u]))u=k;if(u===null)break;q.delete(u);if(u===t)break;for(const [v,w] of (G[u]||[]).concat(X.adj[u]||[])){const nd=dist[u]+w;if(dist[v]===undefined||nd<dist[v]){dist[v]=nd;prev[v]=u}}}
 if(dist[t]===undefined)return null;const p=[t];while(p[0]!==s)p.unshift(prev[p[0]]);return{p,miles:dist[t]}}
// Distance from a point to the route line, and how far along the route it is.
function locate(lat,lon,pts){let best=[1e9,0],run=0;const k=Math.cos(lat*R);
 for(let i=0;i<pts.length-1;i++){const [a,b]=pts[i],[c,d]=pts[i+1];const ax=b*k*69,ay=a*69,bx=d*k*69,by=c*69,px=lon*k*69,py=lat*69;const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/L2;t=Math.max(0,Math.min(1,t));const qx=ax+t*dx,qy=ay+t*dy,dd=Math.hypot(px-qx,py-qy),seg=Math.sqrt(L2);if(dd<best[0])best=[dd,run+t*seg];run+=seg}
 return best}
const skip=new Set(['AK','HI','AS','GU','MP','PR','VI']);
const followSeen=new Set();let showPic=null,ovl=null,trip=null,role=null,cur=0,ctl=null,map=null,simT=null,gw=null,heard=new Set(),playingNow=false;
// M01d session state. run: 'preview' | 'sim' | 'gps' | 'follow' | 'off' (GPS refused). fired: stops GPS already started once, so a
// fix never restarts them. held: the person paused, so GPS waits for ▶. resumeAt: where a paused story continues. rtEpoch: bumped by
// stopAll, so callbacks from an ended session are ignored.
let run='preview',fired=new Set(),held=false,resumeAt=null,rtEpoch=0;
function setRun(r){run=r;const m=$('rtMode');if(!m)return;const live=r==='gps'||r==='follow';
 m.textContent=r==='gps'?'● Live GPS · stories play as you get close':r==='follow'?'● Live GPS · following your drive':r==='sim'?'Simulated drive · not using your location':r==='off'?'GPS off · location permission needed':r==='nogps'?'GPS unavailable in this browser':'Story preview · not using your location';m.classList.toggle('live',live)}
const rtDenied=more=>{setRun('off');$('rtStatus').textContent=LW_DENIED+more;toastR('Location permission is off for Loreway.')};
function nearest(lat,lon,n){return Object.keys(C).map(k=>[k,mi(lat,lon,C[k][1],C[k][2])]).sort((a,b)=>a[1]-b[1]).slice(0,n)}
function nodeFor(e,id,X){if(isCity(e.key))return e.key;const near=nearest(e.lat,e.lon,3);if(near[0][1]>350)return null;X.pos[id]=[e.lat,e.lon];X.adj[id]=near.map(([k,d])=>[k,d*1.25]);near.forEach(([k,d])=>(X.adj[k]=X.adj[k]||[]).push([id,d*1.25]));return id}
function cityEnd(k){return isCity(k)?{key:k,name:C[k][0],lat:C[k][1],lon:C[k][2]}:null}
// Highway 395 road pilot: when both ends are within 3 miles of the bundled road line (Los Angeles to Bishop by I-5, CA-14 and US-395;
// tools/road395), the trip follows that road, either way. Every other trip keeps the city-to-city line. Nothing is requested: the line
// ships with the app. It is still a preview; the maps app may choose another road.
const ROAD_NEAR=3;
function onLine(lat,lon,pts){const k=Math.cos(lat*R)*69;let best={d:1e9};for(let i=0;i<pts.length-1;i++){const [a,b]=pts[i],[c,e]=pts[i+1],dx=(e-b)*k,dy=(c-a)*69,px=(lon-b)*k,py=(lat-a)*69,
  t=Math.max(0,Math.min(1,(px*dx+py*dy)/(dx*dx+dy*dy||1))),d=Math.hypot(px-t*dx,py-t*dy);if(d<best.d)best={d,at:i+t,pt:[a+(c-a)*t,b+(e-b)*t]}}return best} // at: position on the line, as point number and fraction
function roadTrip(A,B,width,via){const R0=window.ROAD395&&window.ROAD395.pts;if(!R0||via)return null;const a=onLine(A.lat,A.lon,R0),b=onLine(B.lat,B.lon,R0);if(a.d>ROAD_NEAR||b.d>ROAD_NEAR)return null;
 const [lo,hi]=a.at<b.at?[a,b]:[b,a],pts=[lo.pt,...R0.slice(Math.floor(lo.at)+1,Math.ceil(hi.at)),hi.pt];if(a.at>b.at)pts.reverse();
 let miles=0;for(let i=1;i<pts.length;i++)miles+=mi(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1]);if(miles<5)return null;
 const list=[];for(const row of (window.PLACES||[])){if(skip.has(row[2].split(',')[0]))continue;const o=onLine(row[3],row[4],pts);if(o.d<=width)list.push({row,d:o.d,along:o.at})}
 list.sort((x,y)=>x.along-y.along);return{p:[],pts,miles,list,A,B,width,via,road:true}}
function stops(A,B,width,via){const onRoad=roadTrip(A,B,width,via);if(onRoad)return onRoad;const X={adj:{},pos:{}};const from=nodeFor(A,'_a',X),to=nodeFor(B,'_b',X);if(!from||!to)return{far:true};
 if(!C[from]&&!C[to]){const d=mi(A.lat,A.lon,B.lat,B.lon);if(d<250){X.adj[from].push([to,d*1.25]);X.adj[to].push([from,d*1.25])}}
 let r=path(from,to,X);if(via&&via!==from&&via!==to){const r1=path(from,via,X),r2=path(via,to,X);r=r1&&r2?{p:r1.p.concat(r2.p.slice(1)),miles:r1.miles+r2.miles}:null}if(!r)return null;const pts=r.p.map(k=>C[k]?[C[k][1],C[k][2]]:X.pos[k]);const list=[];
 for(const row of (window.PLACES||[])){if(skip.has(row[2].split(',')[0]))continue;const [d,along]=locate(row[3],row[4],pts);if(d<=width)list.push({row,d,along})}
 list.sort((a,b)=>a.along-b.along);return{...r,pts,list,A,B,width,via}}
function cityOptions(){const keys=Object.keys(C).sort((a,b)=>C[a][0].localeCompare(C[b][0]));for(const id of ['rtVia']){if($(id).options.length)continue;const s=$(id);s.replaceChildren();if(id==='rtVia'){const o=document.createElement('option');o.value='';o.textContent='Fastest way (no stopover)';s.append(o)}keys.forEach(k=>{const o=document.createElement('option');o.value=k;o.textContent=C[k][0];s.append(o)})}if(!$('rtVia').value)$('rtVia').value=''}
function storyOf(row){const lo=(window.LORE||{})[row[0]];return lo?lo.story:row[5]}
function picsOf(row){const lo=(window.LORE||{})[row[0]];return (row[7]||[]).concat(lo&&lo.pics||[])}
// ---- Trip links and saved trips (M01c) ----
// A start from the device location is stored and linked as "here" (no coordinates). Only if the user ticks the
// share box does the link carry an approximate start (2 decimals, about 1 km), labelled "Shared start point".
const WIDTHS=['25','50','100'];
const SHARE_OWN='Put my approximate starting point (within about a kilometer) in this trip’s link. It may show your neighborhood, and anyone with the link can see it. Off by default.';
const SHARE_GOT='This link includes an approximate starting point (within about a kilometer). It isn’t saved on this device. Untick to remove it from the link.';
function safeDecode(x){try{return decodeURIComponent(x)}catch{return null}}
function cleanName(x){return Array.from(String(x).replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g,'').replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim()).slice(0,80).join('')}
const NAME_MAX=180; // longest encoded name a link may carry; untok() accepts up to 200, so everything tok() writes can be read back
function encName(x){let a=Array.from(cleanName(x).replace(/~/g,' '));while(a.length&&encodeURIComponent(a.join('')).length>NAME_MAX)a.pop();return encodeURIComponent(a.join(''))}
function validPoint(lat,lon){return Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180}
function tok(e,forLink){if(e.here)return forLink&&e.share?'@'+(+e.lat).toFixed(2)+','+(+e.lon).toFixed(2)+','+encodeURIComponent('Shared start point'):'here';
 if(e.shared)return '@'+(+e.lat).toFixed(2)+','+(+e.lon).toFixed(2)+','+encodeURIComponent('Shared start point');
 return e.key||('@'+(+e.lat).toFixed(4)+','+(+e.lon).toFixed(4)+','+encName(e.name))}
function untok(t){if(typeof t!=='string'||!t||t.length>240)return null;if(isCity(t))return cityEnd(t);if(t==='here')return{needHere:true};
 const m=/^@(-?\d{1,3}(?:\.\d{1,6})?),(-?\d{1,3}(?:\.\d{1,6})?),([^~]{0,200})$/.exec(t);if(!m)return null;const lat=+m[1],lon=+m[2];if(!validPoint(lat,lon))return null;
 const n=safeDecode(m[3]);if(n===null)return null;let name=cleanName(n)||'Pinned spot';
 // A device position shared by an older version ("My location…") or by the share box is kept only to 2 decimals (about 1 km).
 if(/^(📍\s*)?my location/i.test(name)||name==='Shared start point')return{lat:Math.round(lat*100)/100,lon:Math.round(lon*100)/100,name:'Shared start point',shared:true};
 // A street address (from a link or a trip saved by an older version) is private: used for this trip, never linked or saved (#50).
 return looksAddr(name)?{lat,lon,name,priv:true,oldAddr:true}:{lat,lon,name}}
function parseRoute(raw){if(typeof raw!=='string'||raw.length>600)return{error:'too long'};
 let m=/^([a-z]{3})-([a-z]{3})-(\d{1,3})(?:-([a-z]{3}))?$/.exec(raw);
 if(m)return isCity(m[1])&&isCity(m[2])&&WIDTHS.includes(m[3])&&(!m[4]||isCity(m[4]))?{A:cityEnd(m[1]),B:cityEnd(m[2]),w:m[3],v:m[4]||''}:{error:'unknown city or width'};
 const p=raw.split('~');if(p.length<2||p.length>4)return{error:'wrong number of parts'};const A=untok(p[0]),B=untok(p[1]),w=p[2]||'50',v=p[3]||'';
 if(!A||!B||(B&&B.needHere))return{error:'bad start or destination'};if(!WIDTHS.includes(w))return{error:'bad detour width'};if(v&&!isCity(v))return{error:'bad stopover'};return{A,B,w,v}}
// A shared start (received in a link, or our own after a reload) is link-only: it is never written to storage.
// A trip with a street address (#50) is never saved either: exact typed addresses stay on screen only, by default.
function saveTrip(A,B,w,v){try{if(A.shared||B.shared||B.here||A.priv||B.priv){localStorage.removeItem('lorewayRoute');return}localStorage.setItem('lorewayRoute',JSON.stringify({a:tok(A,false),b:tok(B,false),w:String(w),v:v||''}))}catch{}}
function loadSaved(){let raw=null,o=null;try{raw=localStorage.getItem('lorewayRoute');o=JSON.parse(raw||'null')}catch{}const drop=()=>{try{localStorage.removeItem('lorewayRoute')}catch{}return null};if(raw===null)return null;if(!o||typeof o!=='object')return drop();let a,b;
 const old=e=>e&&typeof e==='object'?(e.here||/^(📍\s*)?my location/i.test(e.name||'')?'here':isCity(e.key)?e.key:'@'+(+e.lat).toFixed(4)+','+(+e.lon).toFixed(4)+','+encName(e.name||'')):'';
 if(typeof o.a==='string'){a=o.a;b=o.b}else if(o.A&&o.B){a=old(o.A);b=old(o.B)}else if(o.f&&o.t){a=o.f;b=o.t}else return drop();
 const r=parseRoute([a,b,String(o.w||50),o.v||''].join('~'));
 // Parse first, then write back only the normalized trip; invalid or shared-start snapshots are removed, never kept.
 const off=r.error||r.A.shared||r.B.shared||r.A.priv||r.B.priv; // a street address saved by an older version is removed too (#50)
 try{if(off)localStorage.removeItem('lorewayRoute');else localStorage.setItem('lorewayRoute',JSON.stringify({a:r.A.needHere?'here':tok(r.A,false),b:tok(r.B,false),w:r.w,v:r.v}))}catch{}
 return off?null:r}
// Every trip link (#route=) is written by setRouteHash and nowhere else (#51 review). If either end is private (a street address),
// no link is written and any #route= already in the address bar is removed. A device position is never written exactly (see tok()).
function clearRouteHash(){if(/^#route=/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)}
function setRouteHash(A,B,w,v){if(!A||!B||A.priv||B.priv){clearRouteHash();return}history.replaceState(null,'','#route='+[A.needHere?'here':tok(A,true),tok(B,true),w,v||''].join('~'))}
function linkHash(){if(!trip||trip.custom||!trip.A)return;setRouteHash(trip.A,trip.B,trip.width,trip.via)}
function clearResult(){stopAll();if(trip&&!trip.custom)trip=null;navReset();$('rtResult').hidden=true;privNote(false);$('rtPlayer').hidden=true;const sh=$('rtShareWrap');if(sh){sh.hidden=true;$('rtShare').checked=false}}
// The route the person asked for is changing (#52 follow-up): a box is edited, the through city changes or Use my location is tapped.
// The planned trip, its armed Open link and its trip link go at once, and nothing can be armed again until a new trip is planned
// (with no trip, mapsLinks() does nothing). The saved trip stays as it was, for Resume.
function withdrawTrip(){handReset();if(!$('rtResult').hidden||(trip&&!trip.custom)){clearResult();$('rtSummary').textContent='';clearRouteHash()}}
// Puts the planner back to a clean state in one step: no player, no result, no tour header, nothing playing or watching GPS.
function privNote(on){const el=$('rtPrivNote');if(el)el.hidden=!on}
function resetView(){cancelHere();stopAll();trip=null;navReset();cur=0;heard.clear();privNote(false);$('rtPlayer').hidden=true;$('rtResult').hidden=true;$('rtCustomHead').hidden=true;$('rtResultWrap').hidden=false;const sh=$('rtShareWrap');if(sh){sh.hidden=true;$('rtShare').checked=false}}
function resetPlanner(){resetView();pendingGo=null;for(const w of ['from','to']){ends[w]=null;sugs[w]=[];qGen[w]++;srch[w]=null;clearTimeout(geoT[w]);const el=$(w==='from'?'rtFromQ':'rtToQ');el.value='';el.classList.remove('chosen')}fullLine()}
function linkMsg(t,retry){const el=$('rtLinkMsg');if(!el)return;el.textContent=t||'';el.hidden=!t;const b=$('rtRetry');if(b)b.hidden=!(t&&retry)}
function plan(){stopAll();uncustom();pendingGo=null;handReset();if(trip)clearResult(); // a plan that stops below (too close, no route…) never leaves the last trip armed
 for(const w of ['from','to'])if(!ends[w])startSearch(w); // both boxes search at once
 for(const w of ['from','to'])if(!ends[w]){const r=pickTyped(w);if(r==='choose')return;if(r==='wait'){waitFor(plan);return}}const A=ends.from,B=ends.to,w=+$('rtWidth').value,v=$('rtVia').value;
 if(!A){toastR('Type a starting point, or tap Use my location.');$('rtFromQ').focus();return}if(!B){toastR('Type where you\'re headed.');$('rtToQ').focus();return}
 if(B.here){ends.to=null;$('rtToQ').value='';$('rtToQ').classList.remove('chosen');clearResult();linkMsg('“My location” can only be the starting point. Type where you’re headed.');$('rtToQ').focus();return}
 const apart=mi(A.lat,A.lon,B.lat,B.lon);if(apart<5){const two=A.priv||B.priv||apart>=.1;if(two)handOffer('near');toastR(two?'Your start and destination are less than 5 miles apart. Road trips need a longer drive.':'Your start and destination are the same place.');return}
 const r=stops(A,B,w,v);if(!r||r.far){toastR(r&&r.far?'Road trips cover the lower 48 states. Pick a start and destination there.':'No route found between those places.');return}trip=r;navReset();
 saveTrip(A,B,w,v);linkHash();linkMsg('');privNote(!!(A.priv||B.priv));const sh=$('rtShareWrap');if(sh){sh.hidden=!(A.here||A.shared)||!!(A.priv||B.priv); // a private trip has no link, so nothing to add to or remove from it
 $('rtShare').checked=A.here?!!A.share:true;$('rtShareText').textContent=A.here?SHARE_OWN:SHARE_GOT}
 $('rtResult').hidden=false;$('rtResultWrap').hidden=false;$('rtPlayer').hidden=true;
 $('rtSummary').textContent=A.name+' to '+B.name+(v&&C[v]?' through '+C[v][0]:'')+' · about '+Math.round(trip.miles/10)*10+' miles · '+trip.list.length+(trip.list.length===1?' story':' stories')+' along the way'+(trip.list.length?'':'. Try a wider detour.');
 const ol=$('rtList');ol.replaceChildren();trip.list.forEach((s,i)=>{const li=document.createElement('li');const b=document.createElement('button');b.innerHTML='<b>'+(i+1)+'</b><span><strong></strong><small></small></span>';b.querySelector('strong').textContent=s.row[1];b.querySelector('small').textContent=s.row[2]+' · place #'+s.row[8]+' · '+(s.d<3?'on the route':Math.round(s.d)+' mi off the route');b.onclick=()=>{if(!role){chooseRole('Passenger')}begin(i,false)};li.append(b);ol.append(li)});
 $('rtRoad').hidden=!trip.road;if(trip.road){const la=trip.pts.map(p=>p[0]);$('rtRoadOld').hidden=!(Math.min(...la)<36.32&&Math.max(...la)>36.22)}drawMap();mapsLinks();$('rtStart').disabled=!role||!trip.list.length}
function drawMap(){const el=$('rtMap');if(!window.L){el.hidden=true;return}if(!map){map=L.map(el,lwMapFeel());lwBaseTiles(map)}
 map.eachLayer(l=>{if(!(l instanceof L.TileLayer))map.removeLayer(l)});if(ovl){map.removeLayer(ovl);ovl=null}const mode=trip.custom&&trip.custom.mode;if(mode&&window.lwOverlay){ovl=window.lwOverlay(mode);if(ovl)ovl.addTo(map)}
 const col=(trip.custom&&trip.custom.color)||'#126d80';let line=L.polyline(trip.pts,{color:col,weight:5,opacity:trip.custom&&trip.custom.lines?0:.9}).addTo(map);if(trip.custom&&trip.custom.lines){L.polyline(trip.custom.lines,{color:'#d9a21b',weight:4}).addTo(map)}
 trip.list.forEach((s,i)=>L.marker([s.row[3],s.row[4]],{icon:L.divIcon({className:'numPin',html:'<b>'+(i+1)+'</b>',iconSize:[26,26]}),title:(i+1)+'. '+s.row[1]}).addTo(map).on('click',()=>{if(!role)chooseRole('Passenger');begin(i,false)}));
 setTimeout(()=>{if(!trip||$('rtResult').hidden)return;map.invalidateSize();map.fitBounds(line.getBounds(),{padding:[20,20]})},50)}
function chooseRole(r){role=r;try{prefs.role=r;save()}catch{}document.querySelectorAll('[data-rtrole]').forEach(b=>{const on=b.dataset.rtrole===r;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});$('rtStart').disabled=!trip||!trip.list.length;$('rtRoleHint').textContent=r==='Driver'?(trip&&trip.custom&&trip.custom.mode!=='drive'?'Big buttons only. Photos and text stay hidden; stories play out loud.':'Set up before you drive. Photos and text stay hidden; stories play out loud.'):'Stories, photos and trivia on screen, read out loud.'}
function ll(k){return C[k][1]+','+C[k][2]}
// Single privacy rule for every link Loreway builds (trip links via tok(), map links via mq()):
// a device position is never written exactly. It becomes "here" (no position), or ~1 km only with the share box ticked.
function mq(e){if(!e)return null;if(e.here)return e.share?(+e.lat).toFixed(2)+','+(+e.lon).toFixed(2):null;
 return isCity(e.key)?encodeURIComponent(C[e.key][0]):e.shared?(+e.lat).toFixed(2)+','+(+e.lon).toFixed(2):(+e.lat).toFixed(5)+','+(+e.lon).toFixed(5)}
function mapsLinks(){if(!trip||trip.follow)return;const md=trip.custom?trip.custom.mode:'drive';document.querySelector('#rtResult .rtMapsBtns').hidden=!(md==='drive'||md==='bike');$('rtApple').hidden=md==='bike';if(trip.custom){const st=trip.custom.stops,o=st[0],d=st[st.length-1],wp=st.slice(1,-1).filter((_,i,a)=>a.length<=8||i%Math.ceil(a.length/8)===0).slice(0,8).map(x=>x[1]+','+x[2]).join('|');$('rtGoogle').href='https://www.google.com/maps/dir/?api=1&travelmode='+(md==='bike'?'bicycling':'driving')+'&origin='+o[1]+','+o[2]+'&destination='+d[1]+','+d[2]+(wp?'&waypoints='+encodeURIComponent(wp):'');$('rtApple').href='https://maps.apple.com/?dirflg=d&saddr='+o[1]+','+o[2]+'&daddr='+d[1]+','+d[2];$('rtAppleNote').hidden=true;$('rtNav').hidden=true;return} // custom trips keep the two plain buttons
 // Planner trips use the Start navigation panel instead of the two plain buttons (navShow below).
 const v=isCity(trip.via)?trip.via:'',A=trip.A,B=trip.B,o=navEnd(A),d=navEnd(B);document.querySelector('#rtResult .rtMapsBtns').hidden=true;$('rtAppleNote').hidden=true;
 if(!d){$('rtNav').hidden=true;return}$('rtNav').hidden=false;
 if(nav.mode==='preview'&&(!o||nav.app==='waze'))nav.mode=null; // nothing to preview from (the start is the device's own location, which is never sent), or Waze, whose links take no start
 const mode=nav.mode||(o?'preview':'drive'),pre=mode==='preview';
 $('rtGoogle').href='https://www.google.com/maps/dir/?api=1&travelmode=driving'+(pre?'&origin='+o.q:'')+'&destination='+d.q+(v?'&waypoints='+encodeURIComponent(C[v][0]):'')+(pre?'':'&dir_action=navigate');
 $('rtApple').href='https://maps.apple.com/?dirflg=d'+(pre?'&saddr='+o.q:'')+'&daddr='+(v?encodeURIComponent(C[v][0]):d.q);
 navShow(o,d,v,mode)}
// Waze (documented deep links, developers.google.com/waze/deeplinks): a destination only, no start and no stops. An address or city goes
// as text (q), anything else as its map point (ll). Loreway adds no tracking tag (utm_source).
function wazeHref(d,point){return 'https://waze.com/ul?'+(point?'ll=':'q=')+d.q+'&navigate=yes'}
// ---- Start navigation (#52): choose Apple Maps or Google Maps, then preview the route between the two places, or drive from
// the maps app's own current location with spoken directions. Before anything opens, the panel lists exactly what will be
// sent and to whom. Loreway never sends the device position. A street address goes as its full text, so the maps app shows
// the same house number and ZIP (sent as bare coordinates, Apple Maps named 1 Centre St "15 Centre St").
const nav={app:null,mode:null};
function navEnd(e){if(!e||e.here)return null;if(e.addr)return{q:encodeURIComponent(e.name),show:e.name+(e.approx?' (Loreway’s own position for it is estimated; the maps app looks the address up itself)':''),name:e.name};
 // A map point the person chose or typed goes as its coordinates, exactly as chosen.
 if(e.pin){const q=(+e.lat).toFixed(5)+','+(+e.lon).toFixed(5);return{q,show:e.name,name:e.name,point:true}}
 // An address from an older Loreway link goes as written: it wasn't looked up again, so it may lack a ZIP. Say so, and invent nothing.
 if(e.oldAddr)return{q:encodeURIComponent(e.name),show:e.name+' (from an older Loreway link, sent as written)',name:e.name,old:true};
 const q=mq(e);if(!q)return null;
 return{q,show:e.shared?'shared approximate start point, within about 1 km ('+q+')':isCity(e.key)?C[e.key][0]:e.name+' (map point '+q+')',name:isCity(e.key)?C[e.key][0]:e.name,shared:!!e.shared,point:!isCity(e.key)}}
// Per-trip consent (#52 review): nothing chosen, nothing armed and no old route left in the page, not even in hidden links.
function navReset(){handReset();nav.app=null;nav.mode=null;const go=$('rtNavGo');if(!go)return;for(const id of ['rtNavGo','rtGoogle','rtApple'])$(id).removeAttribute('href');
 go.hidden=true;go.textContent='';$('rtNavSend').hidden=true;$('rtNavList').textContent='';$('rtNavSendH').textContent='';$('rtNavFine').textContent='';
 $('rtAppleNote').textContent='';$('rtAppleNote').hidden=true;document.querySelectorAll('#rtNav [aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'))}
function navShow(o,d,v,mode){const pb=document.querySelector('#rtNav [data-navmode=preview]');const waze=nav.app==='waze';pb.disabled=!o||waze;
 $('rtNavPrevSub').textContent=waze?'Not available with Waze: its links take only a destination. Use Drive from current location, or choose another maps app.':o?'See the whole route between your start and destination.':'Not available: your start is your current location, which Loreway never sends. Use Drive from current location.';
 document.querySelectorAll('#rtNav [data-navapp]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.navapp===nav.app)));
 document.querySelectorAll('#rtNav [data-navmode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.navmode===nav.mode)));
 const ready=!!(nav.app&&nav.mode);$('rtNavSend').hidden=!ready;$('rtNavGo').hidden=!ready;if(!ready)return;
 const apple=nav.app==='apple',name=waze?'Waze':apple?'Apple Maps':'Google Maps',ul=$('rtNavList');
 $('rtNavSendH').textContent='Before it opens: this is what will be sent to '+name+' ('+(waze?'waze.com':apple?'maps.apple.com':'google.com/maps')+').';
 ul.textContent='';const add=(k,t)=>{const li=document.createElement('li'),b=document.createElement('strong');b.textContent=k+': ';li.append(b,t);ul.append(li)};
 add('Start',mode==='preview'?o.show:'not sent. '+name+' uses its own current location.');
 if(v&&apple)add('Destination',C[v][0]+'. This Apple Maps link opens the first leg only; your final destination ('+d.name+') isn’t sent.');
 else{if(v)add('Through',waze?'not sent. Waze links take no stops, so Waze goes straight to your destination, not through '+C[v][0]+'.':C[v][0]);add('Destination',d.show)}
 const fine=['Loreway puts only the route details listed above into the navigation link. It does not pass your phone’s live GPS location.'];
 if(mode==='drive')fine.push(waze?'Waze finds your location itself. '+(d.point?'It starts guidance when it can; you may need to tap Go.':'It searches for the destination text and may show results first, so check that it found the right place before you go.')+' If Waze isn’t installed, its website opens instead.':apple?'Apple Maps finds your location itself; tap Go there to start guidance.':'Google Maps finds your location itself. It starts navigation when it can; otherwise it shows the route first.');
 if(mode==='preview'&&o.shared)fine.push('The start is the approximate point (about 1 km) from the Loreway link you received, not your own location.');
 if(mode==='preview'&&o.old||!(v&&apple)&&d.old)fine.push('An address from an older Loreway link is sent as written, without a new lookup. Check the house number and ZIP in the maps app.');
 fine.push(name+' handles its own location permissions, connection data, privacy and history'+(apple||waze?'.':'; if you’re signed in, Google may keep this trip in your Maps history.'));
 $('rtNavFine').textContent=fine.join(' ');
 const go=$('rtNavGo');go.textContent='Open '+name;go.href=waze?wazeHref(d,d.point):(apple?$('rtApple'):$('rtGoogle')).getAttribute('href')}
// ---- Direct address hand-off: when Loreway can't look an address up (no match, no answer, Online mode off) or the trip is under
// 5 miles, the person can still open the destination in a maps app. Only the destination goes, and only after they choose an app, see
// the exact text and tap Open. Text Loreway hasn't checked says so. Guidance is never asked to start by itself, so the person can check
// the place first. No trip is planned, saved or linked. Any change to the boxes or the trip clears it (handReset).
const hand={app:null,d:null};
function handReset(){hand.app=null;hand.d=null;const go=$('rtRawGo');if(!go)return;$('rtRaw').hidden=true;$('rtRawSend').hidden=true;go.hidden=true;go.removeAttribute('href');go.textContent='';
 for(const id of ['rtRawWhy','rtRawH2','rtRawDest','rtRawFine'])$(id).textContent='';document.querySelectorAll('#rtRaw [aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'))}
function typedText(x){return Array.from(String(x).replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g,'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim())}
function handOffer(why){handReset();const e=ends.to,t=typedText($('rtToQ').value);let d=null;
 if(e)d=navEnd(e);else if(addrLike(t.join(''))&&t.length<=200)d={q:encodeURIComponent(t.join('')),show:t.join(''),typed:true}; // a place name that isn't an address is chosen from the list instead
 if(!d||!$('rtRaw'))return;hand.d=d;$('rtRaw').hidden=false;
 $('rtRawWhy').textContent=(why==='near'?'This trip is under 5 miles, too short for Loreway to line up stories.':why==='offline'?'Online mode is off, so Loreway can’t look up street addresses.':why==='failed'?'The online map search didn’t answer, so Loreway couldn’t look up the address.':'Loreway couldn’t find an exact match for the address.')
  +' You can still open your destination in a maps app. Loreway won’t plan stories for it.'}
function handShow(){const d=hand.d,a=hand.app;if(!d||!a)return;const name=a==='waze'?'Waze':a==='apple'?'Apple Maps':'Google Maps';
 document.querySelectorAll('#rtRaw [data-rawapp]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rawapp===a)));
 $('rtRawH2').textContent='Before it opens: this is what will be sent to '+name+' ('+(a==='waze'?'waze.com':a==='apple'?'maps.apple.com':'google.com/maps')+').';
 $('rtRawDest').textContent=d.show;
 $('rtRawFine').textContent=(d.typed?'This is your text as typed. Loreway has not checked it, so make sure '+name+' shows the right house number, city and ZIP before you go. ':'Make sure '+name+' shows the right place before you go. ')
  +'Your starting point is not sent; '+name+' uses its own current location. Loreway puts only this destination into the link and does not pass your phone’s live GPS location. Nothing is saved in Loreway. '
  +name+' handles its own location permissions, connection data, privacy and history.';
 const go=$('rtRawGo');go.href=a==='waze'?'https://waze.com/ul?'+(d.point?'ll=':'q=')+d.q:a==='apple'?'https://maps.apple.com/?dirflg=d&daddr='+d.q:'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+d.q;
 go.textContent='Open '+name;$('rtRawSend').hidden=false;go.hidden=false}
// GPS mode (#52 review): a web page can't reliably start stories by location while another app is in front.
function runNote(){const n=$('rtRunNote');if(n)n.hidden=$('rtRun').value!=='gps'}
// The full chosen address under each box: on a narrow screen the box cuts off the end, so the house number and ZIP stay visible here.
function fullLine(){saveBtns();for(const w of ['from','to']){const el=$(w==='from'?'rtFromFull':'rtToFull'),e=ends[w];if(!el)continue;const on=!!(e&&(e.addr||e.oldAddr));el.hidden=!on;
 el.textContent=!on?'':e.addr?(e.approx?'Chosen address (position estimated from U.S. Census address ranges): ':'Chosen address: ')+e.name:'Address from an older Loreway link: '+e.name+'. It wasn’t looked up again; check the house number and ZIP in the maps app.'}}
// ---- Map points, saved places and recent searches (address-search branch) ----
// A typed or chosen map point is exactly where the person put it: private like an address (no link, no saving for Resume).
const coordEnd=pt=>({name:'Map point '+(+pt.lat).toFixed(5)+', '+(+pt.lon).toFixed(5),lat:+pt.lat,lon:+pt.lon,kind:'Map point · the exact position you gave',pin:true,priv:true});
// Saved places and recent searches live on this device only (localStorage, versioned). Recents keep only public places (cities,
// Loreway places, map-search places): never an address, a map point or a near-address result. A place is saved only when the
// person taps Save. Private addresses and points require an explicit local-only test flag, pending Edward’s decision. Both lists can be cleared in Settings.
const PL_KEY='lorewayPlaces';
function plLoad(){try{const v=JSON.parse(localStorage.getItem(PL_KEY)||'null');if(v&&v.v===1&&Array.isArray(v.saved)&&Array.isArray(v.recent))return v}catch(e){}return {v:1,saved:[],recent:[]}}
function plStore(v){try{localStorage.setItem(PL_KEY,JSON.stringify(v))}catch(e){}plCounts()}
const plSlim=e=>{const o={name:String(e.name).slice(0,140),lat:+(+e.lat).toFixed(6),lon:+(+e.lon).toFixed(6),kind:String(e.kind||'').split(' · ')[0].slice(0,40)};
 if(e.key)o.key=e.key;if(e.st)o.st=e.st;if(e.type)o.type=e.type;if(e.priv)o.priv=true;if(e.oldAddr)o.oldAddr=true;if(e.pin)o.pin=true;if(e.approx)o.approx=true;
 if(e.addr)Object.assign(o,{addr:true,hn:e.hn,street:e.street,city:e.city||'',locality:e.locality||'',district:e.district||'',postcode:e.postcode||'',akey:e.akey||''});return o};
const plOk=e=>e&&e.name&&validPoint(+e.lat,+e.lon);
const privatePlace=e=>!!(e&&(e.priv||e.addr||e.oldAddr||e.pin||looksAddr(String(e.name||''))||/^Map point\s/i.test(e.name||'')));
const maySavePlace=e=>lwFlag('places')&&plOk(e)&&!e.here&&!e.shared&&(!privatePlace(e)||lwFlag('privatePlaces'));
function rememberRecent(e){if(!lwFlag('places')||!plOk(e)||e.here||e.shared||privatePlace(e))return;const v=plLoad();v.recent=[plSlim(e),...v.recent.filter(x=>norm(x.name)!==norm(e.name))].slice(0,8);plStore(v)}
function savePlace(e){if(!maySavePlace(e))return false;const v=plLoad();v.saved=[plSlim(e),...v.saved.filter(x=>norm(x.name)!==norm(e.name))].slice(0,30);plStore(v);return true}
function isSaved(e){return !!e&&plLoad().saved.some(x=>norm(x.name)===norm(e.name))}
// shown when an empty box gets focus: saved places first, then recent ones
function myPlaces(w){if(!lwFlag('places'))return [];const v=plLoad(),seen=new Set(),out=[];
 for(const [list,kind] of [[v.saved,'Saved place'],[v.recent,'Recent']])for(const x of list){if(!maySavePlace(x)||(kind==='Recent'&&privatePlace(x))||seen.has(norm(x.name)))continue;seen.add(norm(x.name));out.push({...x,kind:kind+(x.kind?' · '+x.kind:'')})}
 return out.slice(0,10)}
function saveBtns(){for(const w of ['from','to']){const b=$(w==='from'?'rtFromSave':'rtToSave'),e=ends[w];if(!b)continue;const can=maySavePlace(e);b.hidden=!can;if(!can)continue;
  const on=isSaved(e);b.textContent=on?'★ Saved on this device':'☆ Save this place';b.disabled=on;b.setAttribute('aria-pressed',String(on))}}
function plCounts(){const v=plLoad(),a=$('plSavedCount'),b=$('plRecentCount');if(a)a.textContent=String(v.saved.length);if(b)b.textContent=String(v.recent.length);const note=$('plNote');if(note)note.textContent=lwFlag('privatePlaces')?'On-device saved places and public recents. Private saving is enabled for local testing only.':'On-device public saved places and public recents. Private addresses and map points cannot be saved.';}
function plClear(which){const v=plLoad();v[which]=[];plStore(v);saveBtns()}
// Choose a point on the map: move the map until the pin in the middle is on the place, then Use this point. Nothing is sent
// anywhere except the map pictures (Online mode); the point is used exactly as chosen.
let pinMap=null,pinFor=null;
function openPin(w){if(!lwFlag('pins')||!window.L)return;pinFor=w;const o=$('pinPick');o.hidden=false;document.body.classList.add('pinOpen');
 const e=ends[w]||ends[w==='from'?'to':'from'];
 if(!pinMap){pinMap=L.map('pinMap',lwMapFeel());lwBaseTiles(pinMap);pinMap.on('move',pinShow)}
 setTimeout(()=>{pinMap.invalidateSize();if(e&&validPoint(+e.lat,+e.lon))pinMap.setView([+e.lat,+e.lon],e.pin||e.addr?16:11);else pinMap.setView([39.5,-98.35],4);pinShow()},30);
 $('pinOffline').hidden=lwOnline();$('pinMap').focus()}
function pinShow(){if(!pinMap)return;const c=pinMap.getCenter(),z=pinMap.getZoom();$('pinCoords').textContent=c.lat.toFixed(5)+', '+c.lng.toFixed(5);$('pinUse').disabled=z<12;
 $('pinHint').textContent=z<12?'Zoom in closer to place the pin precisely.':'The pin marks the center of the map.'}
function closePin(){$('pinPick').hidden=true;document.body.classList.remove('pinOpen');const w=pinFor;pinFor=null;if(w)$(w==='from'?'rtFromQ':'rtToQ').focus()}
function usePin(){if(!pinMap||!pinFor)return;const c=pinMap.getCenter(),w=pinFor;closePin();choose(w,coordEnd({lat:c.lat,lon:c.lng}))}
window.routePin={open:openPin,use:usePin,close:closePin,set:(lat,lon,z)=>{if(pinMap)pinMap.setView([lat,lon],z||16,{animate:false});pinShow()}}; // for tests
// Who receives what is typed, said before anything is typed; test features turned on with ?ff= are named too.
function geoNoteText(){const r=LWSearch.recipients(),cen=lwFlag('census');let t='Online mode is on: place or address text in these boxes (three characters or more) is looked up with an online map search (Photon, run by Komoot), so it is sent there.';
 if(cen)t+=' If that search can’t find a street address, the address is also sent to the U.S. Census Bureau’s geocoder, which estimates its position.';
 if(r.includes('Loreway search server'))t+=' Street addresses are also looked up through Loreway’s search server.';
 t+=' Your device location is never sent to search providers. Recognizable coordinate input stays out of online search. Online map images may reveal the area you view. Address search covers the lower 48 states.';
 const o=(window.LW_CONFIG||{}).overrides||[];if(o.length)t+=' Test features on for this page: '+o.join(', ')+'.';return t}
// ---- Search boxes: cities, Loreway places, and (online) any U.S. address or town ----
const ends={from:null,to:null},sugs={from:[],to:[]};let geoT={},blurT={};
function norm(x){return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function localMatches(q){q=norm(q.trim());if(!q)return[];const out=[];
 for(const k in C){const n=norm(C[k][0]);if(n.startsWith(q)||n.includes(' '+q)||(q.length>2&&n.includes(q)))out.push({...cityEnd(k),kind:'City',score:n.startsWith(q)?0:1})}
 for(const row of (window.PLACES||[])){if(skip.has(row[2].split(',')[0]))continue;const n=norm(row[1]);if(q.length>1&&(n.startsWith(q)||n.includes(q)))out.push({name:row[1]+', '+row[2],lat:row[3],lon:row[4],kind:'Loreway place #'+row[8],score:n.startsWith(q)?2:3})}
 return out.sort((a,b)=>a.score-b.score||a.name.localeCompare(b.name)).slice(0,8)}
function showSugs(w){const ul=$(w==='from'?'rtFromList':'rtToList');ul.replaceChildren();const list=sugs[w];const q=$(w==='from'?'rtFromQ':'rtToQ').value.trim();ul.hidden=!list.length;
 if(crossLike(q)){const li=document.createElement('li');li.className='rtSugNote rtCross';li.append('Corners can’t be looked up yet: the map search finds a street, not the spot where two meet. '+(lwFlag('pins')?'Use Choose on map to put the pin on the corner, or type a street address.':'Type a street address near the corner instead.'));
  if(lwFlag('pins')){const b=document.createElement('button');b.type='button';b.className='rtSugPin';b.textContent='🗺 Choose on map';b.onclick=()=>openPin(w);li.append(' ',b)}ul.append(li);ul.hidden=false}
 if(!list.length&&q.length>=3&&!lwOnline()&&document.activeElement===$(w==='from'?'rtFromQ':'rtToQ')){const li=document.createElement('li');li.className='rtSugNote';li.textContent='No city or Loreway place matches. Street addresses and small towns need Online mode.';ul.append(li);ul.hidden=false}
 const count={};for(const e of list)count[norm(e.name)]=(count[norm(e.name)]||0)+1;
 list.forEach((e,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.innerHTML='<strong></strong><small></small>';b.querySelector('strong').textContent=e.name;
  // two different places with the same label are told apart by where they are (built-in city list; nothing is sent anywhere)
  let k=(e.kind||'')+(e.detail?' · '+e.detail:'')+(e.diff?' · Different: '+e.diff:'');if(count[norm(e.name)]>1){const n=nearest(e.lat,e.lon,1)[0];if(n)k+=' · '+(n[1]<3?'in ':'about '+Math.round(n[1])+' mi from ')+C[n[0]][0]}
  b.querySelector('small').textContent=k;b.onmousedown=ev=>ev.preventDefault();b.onclick=()=>choose(w,e);li.append(b);ul.append(li)});
 if(list.length&&!lwOnline()){const li=document.createElement('li');li.className='rtSugNote';li.textContent='Online mode is off: only built-in cities and Loreway places are searched.';ul.append(li)}
 // while this exact entry is being looked up, or when the lookup failed, the list says so (#50)
 const s=srch[w];if(lwOnline()&&q.length>=3&&s&&s.g===qGen[w]&&s.state!=='done'&&document.activeElement===$(w==='from'?'rtFromQ':'rtToQ')){const li=document.createElement('li');li.className='rtSugNote';li.textContent=s.state==='pending'?'Searching the online map…':'The online map search didn’t answer.';ul.append(li);ul.hidden=false}}
const ASKING=/^(Choose which|No place called|Checking the online map search|The online map search didn|Looking up the address|More than one address|Several places share|Add the city or ZIP|No exact match|No address matching|Street addresses need Online mode|The map search has no exact entry|Enter valid coordinates|Typed coordinates are disabled)/;
function choose(w,e,quiet){handReset();if(w==='from')cancelHere();rememberRecent(e);if(ASKING.test(($('rtLinkMsg')||{}).textContent||''))linkMsg('');qGen[w]++;srch[w]=null;clearTimeout(geoT[w]);ends[w]=e;$(w==='from'?'rtFromQ':'rtToQ').value=e.here?'📍 '+e.name:e.name;sugs[w]=[];showSugs(w);$(w==='from'?'rtFromQ':'rtToQ').classList.toggle('chosen',true);fullLine();
 const other=w==='from'?'to':'from',ready=ends[other]||$(other==='from'?'rtFromQ':'rtToQ').value.trim(); // the other box may still need resolving: plan() resolves it, waits or asks
 if(!quiet&&ready){plan();if(trip&&!$('rtResult').hidden)setTimeout(()=>$('rtSummary').scrollIntoView({behavior:'smooth',block:'start'}),120)}}
// Editing a box makes its place unresolved: an active preview or Start button for the old places is withdrawn (the saved
// trip stays as it was, for Resume). Every edit starts a new query generation for that box.
function onType(w){if(w==='from')cancelHere();const q=$(w==='from'?'rtFromQ':'rtToQ').value;ends[w]=null;$(w==='from'?'rtFromQ':'rtToQ').classList.remove('chosen');fullLine();
 const g=++qGen[w];srch[w]=null;pendingGo=null;if(sctl[w]){sctl[w].abort();sctl[w]=null}if(ASKING.test(($('rtLinkMsg')||{}).textContent||''))linkMsg('');
 withdrawTrip();
 const pt=lwFlag('coords')&&LWSearch.parseCoords(q);if(pt||LWSearch.coordinateInput(q)){sugs[w]=pt?[coordEnd(pt)]:[];showSugs(w);clearTimeout(geoT[w]);return}
 sugs[w]=baseList(q);showSugs(w);clearTimeout(geoT[w]);
 if(q.trim().length>=3&&navigator.onLine!==false)geoT[w]=setTimeout(()=>online(w,q,g),550)}
// ---- Name resolution (1A review, round 2) ----
// A map-search reply counts only for the query generation it was asked for, so a reply to an older edit or entry can't
// bring choices back. Bare names wait for the current search in Online mode (6 s at most); with no answer, the person confirms.
const qGen={from:0,to:0},srch={from:null,to:null};let pendingGo=null;
const SN=Object.create(null);for(const x of 'AK Alaska|AL Alabama|AR Arkansas|AS American Samoa|AZ Arizona|CA California|CO Colorado|CT Connecticut|DC District of Columbia|DE Delaware|FL Florida|GA Georgia|GU Guam|HI Hawaii|IA Iowa|ID Idaho|IL Illinois|IN Indiana|KS Kansas|KY Kentucky|LA Louisiana|MA Massachusetts|MD Maryland|ME Maine|MI Michigan|MN Minnesota|MO Missouri|MP Northern Mariana Islands|MS Mississippi|MT Montana|NC North Carolina|ND North Dakota|NE Nebraska|NH New Hampshire|NJ New Jersey|NM New Mexico|NV Nevada|NY New York|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|PR Puerto Rico|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VA Virginia|VI U.S. Virgin Islands|VT Vermont|WA Washington|WI Wisconsin|WV West Virginia|WY Wyoming'.split('|')){const c=x.slice(0,2);SN[c.toLowerCase()]=c;SN[norm(x.slice(3))]=c} // same list as home.js
function stCode(x){return SN[norm(String(x||'').trim().replace(/\.$/,''))]||''}
const isWeb=e=>e.kind==='Map search'||e.kind==='Address';
function base(e){return norm(e.name.split(',')[0].trim())}
// What kind of place an entry is, and its state(s): built-in cities and Loreway places from their own data, map results from
// the reply. Anything not known stays empty, and an empty identity never counts as the same place.
function ident(e){if(e.kind==='City')return {type:'city',sts:[stCode(e.name.split(',').pop())].filter(Boolean)};
 if(/^Loreway place/.test(e.kind||''))return {type:'place',sts:e.sts||[]};if(isWeb(e))return {type:e.type||'',sts:e.st?[e.st]:[]};return {type:'',sts:[]}}
// The same place: both are towns or cities, in the same single state, with the same name, within 25 miles. "Kansas City, Kansas"
// is not "Kansas City, MO", an address is not a city, and a historic site is not a town.
function samePlace(a,b){const A=ident(a),B=ident(b);return A.type==='city'&&B.type==='city'&&A.sts.length===1&&B.sts.length===1&&A.sts[0]===B.sts[0]&&base(a)===base(b)&&miles(a.lat,a.lon,b.lat,b.lon)<25}
function localExact(b){const out=[];for(const k in C)if(norm(C[k][0].split(',')[0])===b)out.push({...cityEnd(k),kind:'City'});
 for(const row of (window.PLACES||[])){if(skip.has(row[2].split(',')[0]))continue;if(norm(row[1])===b)out.push({name:row[1]+', '+row[2],lat:row[3],lon:row[4],kind:'Loreway place #'+row[8],sts:row[2].split(',')})}return out}
// The map search for one entry, through the providers in search.js (address-search branch). A newer entry in the same box
// cancels the older request outright; a reply still counts only for the query generation it was asked for. A typed street
// address that the primary search can't match exactly is then asked of the fallbacks that are switched on, one at a time
// (Census: estimated positions). A fallback's results are never chosen for the person: see resolveAddr().
const sctl={from:null,to:null};
function online(w,q,g){if(!lwOnline()||LWSearch.coordinateInput(q)||qGen[w]!==g||(srch[w]&&srch[w].g===g))return;
 if(sctl[w])sctl[w].abort();const c=sctl[w]=new AbortController();
 const s=srch[w]={g,state:'pending',res:[]},box=$(w==='from'?'rtFromQ':'rtToQ'),list=$(w==='from'?'rtFromList':'rtToList');
 const mine=()=>qGen[w]===g&&srch[w]===s&&s.state==='pending'; // still the current, unfinished search for this box
 const end=state=>{if(!mine())return;clearTimeout(t);s.state=state;if(!list.hidden||document.activeElement===box)refill(w);settle()};
 if(document.activeElement===box)refill(w);
 let t=setTimeout(()=>{if(mine()){c.abort();end(s.res.length?'done':'failed')}},6000);
 const aq=addrLike(q);let primaryOk=false;
 const ask=(p,then)=>p.search(q,{signal:c.signal}).then(recs=>{if(!mine()||!lwOnline())return;addRecs(s,q,recs,aq);then(true)},
  err=>{if(!mine())return;if(!(err&&err.name==='AbortError'))lwLog.warn('search','no answer',{provider:p.id});(s.missed||(s.missed=[])).push(p.id);then(false)});
 const fbs=aq?LWSearch.fallbacks():[];let i=0;
 const more=()=>{if(!fbs.length||i>=fbs.length||s.res.some(e=>!e.approx&&addrFit(q,e)==='exact'))return end(primaryOk||s.res.length?'done':'failed');
  if(i===0){clearTimeout(t);t=setTimeout(()=>{if(mine()){c.abort();end(primaryOk||s.res.length?'done':'failed')}},6000)} // the fallbacks get their own time limit
  s.fb=fbs[i].id;ask(fbs[i++],()=>more())};
 ask(LWSearch.primary(),ok=>{primaryOk=ok;more()})}
// Provider records (search.js) into the planner's entries. A street address is "number street, city, ST ZIP"; two results are
// one choice only when they are the same address. Addresses are private (no link, no saving). An address placed from address
// ranges (Census) says so, and stays a separate choice from the same address found as a point.
function addRecs(s,q,recs,aq){for(const r of recs||[]){if(r.cc&&r.cc!=='US')continue;const lat=+r.lat,lon=+r.lon;if(!validPoint(lat,lon))continue;
  if(r.hn&&r.street){const st=stCode(r.state),zip=String(r.zip||'').trim(),town=r.city||r.locality||r.district||r.county||'',line=r.hn+' '+r.street,est=r.precision==='estimated';
   const akey=[norm(String(r.hn)).replace(/\s+/g,''),toks(r.street).join(' '),toks(town).join(' '),zip.slice(0,5),st].join('|');
   if(s.res.some(x=>x.akey===akey&&(miles(x.lat,x.lon,lat,lon)<0.2||est||x.approx)))continue;
   s.res.push({name:[line,town,[st||r.state||'',zip].filter(Boolean).join(' ')].filter(Boolean).join(', '),lat,lon,kind:est?'Address · estimated position':'Address',
    detail:est?'Placed along the street from U.S. Census address ranges; the building isn’t confirmed':(r.name&&norm(r.name)!==norm(line)?String(r.name).slice(0,60):''),
    type:'address',addr:true,priv:true,st,akey,hn:r.hn,street:r.street,city:r.city||'',locality:r.locality||'',district:r.district||'',postcode:zip,...(est?{approx:true}:{}),src:r.source});continue}
  const head=r.name||r.street||r.city;if(!head)continue;
  const zipArea=r.cls==='postcode',name=zipArea?['ZIP code '+(r.zip||head),r.city,r.state].filter(Boolean).join(', '):[head,r.city&&r.city!==head?r.city:'',r.state].filter(Boolean).join(', '),
   type=r.cls==='city'?'city':(r.osmKey||r.type?'other':''),
   // for an address entry, anything without a house number is only near it: shown as such, chosen only by the person, kept private
   e={name,lat,lon,kind:aq?'Map search · not an exact address':zipArea?'ZIP code area · approximate':'Map search',type,st:stCode(r.state),...(aq?{priv:true}:{}),...(zipArea?{area:true}:{})};
  // a repeat of a listed entry only when it is also in the same place; same-named places elsewhere stay separate choices
  if(localMatches(q).concat(s.res).some(x=>!x.addr&&norm(x.name)===norm(name)&&ident(x).sts.join()===ident(e).sts.join()&&miles(x.lat,x.lon,e.lat,e.lon)<2))continue;s.res.push(e)}}
// The list for a box: built-in matches, then the map results for this exact entry (if any). For a typed street address, what
// matches it word for word comes first (a sure position before an estimated one, a full match before one with no town or ZIP),
// then a near miss that differs in one named way; everything else keeps its order. Only the order changes: nothing is chosen,
// hidden or relabelled here.
function addrRank(q,e){const f=addrFit(q,e);return f==='exact'?(e.approx?1:0):f==='loose'?(e.approx?3:2):e.diff?4:5}
// Airline airports by their three-letter code ("LAX", "bih"), from Loreway's own FAA list (dist/airports.js): nothing is sent, and it
// works offline. The free map search misses almost every code (#60's named-places sweep found 1 of 25).
function airportFor(q){const c=String(q||'').trim();if(!/^[A-Za-z]{3}$/.test(c)||!Array.isArray(window.LW_AIRPORTS))return null;const C3=c.toUpperCase(),a=window.LW_AIRPORTS.find(r=>r[0]===C3);
 return a&&validPoint(+a[4],+a[5])?{name:a[1]+' ('+a[0]+')',lat:+a[4],lon:+a[5],kind:'Airport · code '+a[0],detail:[a[2],a[3]].filter(Boolean).join(', '),type:'airport',code:a[0]}:null}
// Loreway's own matches for a box, before any map result: built-in places, and an airport for a typed code — first when typed in
// capitals ("SAN"), else after Loreway's places ("San" may be the start of San Francisco). Enter chooses the airport only for a
// code typed in capitals ("BIH"): "Ord", "Ida" or "Sun" are also towns (Ord, Nebraska), so there the airport is only offered.
// Amtrak stations by town (#71), from Loreway's own list (dist/stations.js), offline too: "Amtrak Reno", "Reno Amtrak Station",
// "Truckee train station", "train station in Sacramento, CA". The text must say Amtrak or train, and what's left must be a station's
// town exactly, with its state if one is typed. Amtrak's three-letter codes are never matched: a typed code means the airport.
const RAILW=new Set(['amtrak','train','trains','rail','railroad','railway','depot','station','stations','stn','sta','in','at','near','the','of','to','for']);
const townKey=x=>norm(String(x||'')).replace(/[.'’]/g,'').replace(/\b(?:saint|st)\b/g,'st').replace(/\b(?:mount|mt)\b/g,'mt').replace(/\b(?:fort|ft)\b/g,'ft').replace(/[^a-z0-9]+/g,' ').trim();
// Amtrak also serves nine Canadian stations (Vancouver, Toronto, Montreal…), so a province is read like a state here
const PROV={bc:'BC','british columbia':'BC',on:'ON',ontario:'ON',qc:'QC',quebec:'QC'},stOrProv=x=>stCode(x)||PROV[townKey(x)]||'';
function stationsFor(q){const L=window.LW_STATIONS;if(!Array.isArray(L)||!/\b(?:amtrak|train)\b/.test(norm(String(q||''))))return [];
 const parts=String(q).split(',').map(x=>x.trim()).filter(Boolean);let st='';if(parts.length>1&&stOrProv(parts[parts.length-1])){st=stOrProv(parts.pop())}
 const w=townKey(parts.join(' ')).split(' ').filter(x=>x&&!RAILW.has(x));if(!w.length)return [];
 const hit=(town,s)=>L.filter(r=>townKey(r[1])===town&&(!s||r[2]===s)&&validPoint(+r[3],+r[4]));
 let out=hit(w.join(' '),st);
 // "Amtrak Reno NV" or "Portland Oregon train station": a state at the end, without a comma
 for(const k of [2,1])if(!out.length&&!st&&w.length>k&&stOrProv(w.slice(-k).join(' ')))out=hit(w.slice(0,-k).join(' '),stOrProv(w.slice(-k).join(' ')));
 return out.map(r=>({name:r[0],lat:+r[3],lon:+r[4],kind:'Amtrak station',detail:r[1]+', '+r[2],type:'station',st:r[2]}))}
function baseList(q){const ap=airportFor(q),lm=localMatches(q),out=ap?(q.trim()===q.trim().toUpperCase()?[ap,...lm]:[...lm,ap]):lm;return [...stationsFor(q),...out]}
function typedState(q){const parts=String(q).split(',').map(x=>x.trim()).filter(Boolean);if(parts.length<2)return '';const last=parts[parts.length-1].replace(/\s+\d{5}(?:-\d{4})?$/,'');return stCode(last)}
function entryState(e){return e.st||stCode(String(e.name||'').split(',').pop().trim().replace(/\s+\d{5}(?:-\d{4})?$/,''))}
function refill(w){const q=$(w==='from'?'rtFromQ':'rtToQ').value,s=srch[w],mine=s&&s.g===qGen[w],al=addrLike(q);
 if(LWSearch.coordinateInput(q)){const pt=lwFlag('coords')&&LWSearch.parseCoords(q);sugs[w]=pt?[coordEnd(pt)]:[];showSugs(w);return} // Mike's #61 gate: coordinates stay local
 if(mine&&al)for(const e of s.res)e.diff=addrWhy(q,e);
 let res=mine?s.res:[];const ts=!al&&typedState(q);if(ts)res=res.map((e,i)=>[entryState(e)===ts?0:1,i,e]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
 let list=baseList(q).concat(res);if(al)list=list.map((e,i)=>[addrRank(q,e),i,e]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
 sugs[w]=list;showSugs(w)}
function scopeNote(){const el=$('rtScope');if(el)el.hidden=lwOnline();const g=$('rtGeoNote');if(g){g.hidden=!lwOnline();g.textContent=geoNoteText()}} // what is sent, said before anything is typed (#50)
function startSearch(w){const q=$(w==='from'?'rtFromQ':'rtToQ').value;if(!lwOnline()||LWSearch.coordinateInput(q)||q.trim().length<3||(srch[w]&&srch[w].g===qGen[w]))return;clearTimeout(geoT[w]);online(w,q,qGen[w])}
// When a search answers, an action that was waiting for it (Plan, Enter, the home hand-off) carries on, but only if neither
// box has changed since and the planner is still showing.
function settle(){const p=pendingGo;if(!p)return;if(p.g.from!==qGen.from||p.g.to!==qGen.to||$('route').hidden){pendingGo=null;return}pendingGo=null;p.run()}
function waitFor(run){pendingGo={g:{from:qGen.from,to:qGen.to},run}}
// Who the typed name can be. {e}: exactly one place. {wait}: the map search for this exact entry hasn't answered yet.
// Otherwise the person chooses ({unverified} when the search didn't answer). A state-qualified name with exactly one built-in
// match needs no search; two different built-in matches always ask.
// ---- Street addresses (#50) ----
// An entry that starts with a house number is matched as an address. It is used without asking only when the house number
// and the whole street match a map-search result (common abbreviations count: N/North, St/Street, Dr/Drive/Doctor…), the city
// or the ZIP code matches too, the state matches if one is typed, and exactly one address fits. A state alone, a street
// without the house number, a different house number or a near match is never chosen for the person: they choose or revise.
const ABBR=Object.assign(Object.create(null),{north:'n',south:'s',east:'e',west:'w',northeast:'ne',northwest:'nw',southeast:'se',southwest:'sw',
 street:'st',avenue:'ave',av:'ave',boulevard:'blvd',road:'rd',drive:'dr',doctor:'dr',lane:'ln',court:'ct',place:'pl',terrace:'ter',circle:'cir',
 highway:'hwy',parkway:'pkwy',square:'sq',trail:'trl',expressway:'expy',freeway:'fwy',plaza:'plz',point:'pt',mount:'mt',saint:'st',fort:'ft',
 center:'ctr',centre:'ctr',alley:'aly',crossing:'xing',route:'rte',heights:'hts',junction:'jct',turnpike:'tpke',causeway:'cswy',
 bend:'bnd',bluff:'blf',branch:'br',bridge:'brg',brook:'brk',bypass:'byp',canyon:'cyn',cliff:'clf',corner:'cor',cove:'cv',creek:'crk',crescent:'cres',estates:'ests',extension:'ext',
 falls:'fls',ferry:'fry',forest:'frst',garden:'gdn',gardens:'gdns',glen:'gln',green:'grn',grove:'grv',harbor:'hbr',haven:'hvn',hill:'hl',hills:'hls',hollow:'holw',island:'is',knoll:'knl',lake:'lk',
 landing:'lndg',manor:'mnr',meadow:'mdw',meadows:'mdws',mountain:'mtn',orchard:'orch',ranch:'rnch',ridge:'rdg',river:'riv',shore:'shr',shores:'shrs',spring:'spg',springs:'spgs',station:'sta',summit:'smt',
 trace:'trce',valley:'vly',view:'vw',village:'vlg',vista:'vis', // the rest of the usual USPS street words
 suite:'ste',apartment:'apt',building:'bldg',floor:'fl',room:'rm',
 first:'1',second:'2',third:'3',fourth:'4',fifth:'5',sixth:'6',seventh:'7',eighth:'8',ninth:'9',tenth:'10'}); // numbered streets: 7, 7th and Seventh are one token (#51 review)
// A unit is dropped only with its marker (Ste 100, Apt 4B, # 4); any other number after the street must match, or nothing is chosen.
const UNIT=new Set(['ste','apt','unit','bldg','fl','rm','#']),HN=/^\d+[a-z]?(?:[-\/]\d+[a-z]?)?$/;
function rawToks(x){return norm(String(x||'')).replace(/[.'’‘ʻ`´]/g,'').replace(/#/g,' # ').replace(/,/g,' ').split(/\s+/).filter(Boolean)}
function canon(t){const a=ABBR[t];if(a)return a;const m=/^(\d+)(?:st|nd|rd|th)$/.exec(t);return m?m[1]:t}
function toks(x){return rawToks(x).map(canon)}
// Inside South Dakota, "SD Highway 244" and "State Highway 244" are the same road. "US", "County" and a bare "Highway 244" are not the same claim.
// Only the two letters as written count as the state: "Northeast Highway 2" is a direction in Nebraska, "Mount Highway 2" a name in Montana (#59 review).
// "NE Highway 2" in Nebraska can be the state or the direction, and "CO Highway 9" in Colorado the state or the county: those match only themselves.
const DIRS=new Set(['n','s','e','w','ne','nw','se','sw']);
function road(raw,st){const t=raw.map(canon),c=String(st||'').toLowerCase(),two=c==='ne'||c==='co',num=i=>/^(?:hwy|rte)$/.test(t[i]||'')&&/^\d/.test(t[i+1]||''),state=i=>raw[i]==='state'||(!!c&&!two&&raw[i]===c);
 return t.map((x,i)=>num(i+1)&&state(i)?'state':num(i+1)&&two&&raw[i]===c?c+'?':num(i)&&i&&(state(i-1)||raw[i-1]==='us')?'hwy':x)}
// Two streets that meet: "Main St & Elm Ave", "US 395 and Line St", "N 1st St at W Elm St". No service Loreway uses looks up corners
// (the map search answers with one of the streets), so the list says so and offers Choose on map instead of a guess. Each side must
// end in a street word or be a numbered highway, so "Lewis and Clark Trail" or "Bed and Breakfast" are left alone.
const XSUF=new Set(['st','ave','rd','blvd','dr','ln','way','ct','pl','hwy','pkwy','cir','ter','trl','loop','fwy','expy','tpke','xing','sq','plz','aly','pike','byp']);
function streetish(p){const r=rawToks(p),t=r.map(canon),last=t[t.length-1]||'';if(!t.length||HN.test(t[0]))return false;
 if(t.length>=2&&XSUF.has(last))return true;
 if(t.length>=2&&/^\d+[a-z]?$/.test(last)&&(/^(?:i|us|sr|hwy|rte|route|highway|interstate|state|county|cr|fm)$/.test(r[0])||(r[0].length===2&&!!stCode(r[0]))))return true;
 return t.length===1&&/^(?:i|us|sr|[a-z]{2})-\d+[a-z]?$/.test(r[0])}
function crossLike(q){const m=/^(.+?)\s*(?:&|@|\band\b|\bat\b)\s*(.+)$/i.exec(String(q).split(',')[0].trim());return !!m&&streetish(m[1])&&streetish(m[2])}
// A house number, then a street that has a word in it: "200 N Spring St", "1 Broadway", "100 The Embarcadero", "200 7 Avenue".
function addrLike(q){const t=toks(String(q).split(',')[0]);return t.length>=2&&HN.test(t[0])&&t.slice(1).some(x=>/[a-z]/.test(x))}
// Older links and saved trips carry only a name. Any name that reads like an address is treated as one, with or without a street
// word ("1 Broadway, New York, NY", "100 The Embarcadero…"): wrongly treating a place as private only means it isn't linked or saved.
function looksAddr(name){return addrLike(name)}
// How a typed address fits one map result: 'exact' (house number, street, and the city or ZIP, plus the state if typed),
// 'loose' (house number and street, nothing contradicts, but no city or ZIP to confirm it) or '' (it doesn't fit).
function addrFit(q,e){if(!e||!e.addr)return '';const raw=rawToks(q),T=[canon(raw[0]||''),...road(raw.slice(1),e.st)],S=road(rawToks(e.street),e.st);
 if(T[0]!==norm(String(e.hn)).replace(/\s+/g,''))return '';for(let i=0;i<S.length;i++)if(T[1+i]!==S[i])return '';
 let r=raw.slice(1+S.length),zip='';
 if(r.length>=2&&r[r.length-2]==='united'&&r[r.length-1]==='states')r=r.slice(0,-2);else if(r.length&&/^(usa|us)$/.test(r[r.length-1]))r=r.slice(0,-1);
 if(r.length&&/^\d{5}(?:-\d{4})?$/.test(r[r.length-1]))zip=r.pop().slice(0,5);
 if(zip&&String(e.postcode||'').slice(0,5)!==zip)return '';
 // What is left is the town, then maybe the state. Words like "New York" or "Washington" can be either, so both readings are
 // tried: the last words as the state, and all of them as the town. Every word must be accounted for.
 const judge=(rest,st)=>{let M=rest.map(canon);while(M.length>2&&UNIT.has(M[0]))M=M.slice(2); // "Ste 100", "# 4"; a bare number stays, so it must match
  // a town's leading "The" ("Bronx" for The Bronx) is set aside only when a typed ZIP code matches the map's; without one the town
  // must match word for word, article included (Mike's answer to question 2, Dec 26: treat the article conservatively)
  if(st&&e.st!==st)return '';const nt=x=>zip?x.replace(/^the /,''):x,city=M.join(' ');if(city&&![e.city,e.locality,e.district].some(c=>c&&nt(toks(c).join(' '))===nt(city)))return '';return zip||city?'exact':'loose'};
 let best=judge(r,'');
 for(let k=Math.min(3,r.length);k>=1&&best!=='exact';k--){const c=stCode(r.slice(r.length-k).join(' '));if(c){const v=judge(r.slice(0,r.length-k),c);if(v==='exact'||!best)best=v;break}}
 return best}
// One slip of the keyboard between two words of five letters or more: one letter changed, added or dropped, or two neighbours swapped.
function near1(a,b){if(a===b||Math.min(a.length,b.length)<5||Math.abs(a.length-b.length)>1||!/^[a-z]+$/.test(a+b))return false;let i=0;while(a[i]===b[i])i++;
 if(a.length===b.length)return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
 const s=a.length<b.length?a:b,l=a.length<b.length?b:a;return s.slice(i)===l.slice(i+1)}
// A word as it was written ("Huntsville"), from its normalized token ("huntsville").
const asWritten=(x,t)=>String(x||'').split(/[\s,]+/).find(w=>norm(w).replace(/[.'’‘ʻ`´]/g,'')===t)||t;
// The one thing that keeps an otherwise matching result from being the typed address, in words for the person; '' if there is
// none or more than one. Such a result is never chosen for them: a changed ZIP code, direction or highway type is always their call.
// So is one word spelled differently ("Hutnsville" for Huntsville): the map's spelling is named, and the person decides (#70).
function addrWhy(q,e){if(!e||!e.addr||addrFit(q,e))return '';const raw=rawToks(q),z=/^\d{5}(?:-\d{4})?$/.test(raw[raw.length-1]||'')?raw[raw.length-1].slice(0,5):'',ez=String(e.postcode||'').slice(0,5);
 if(z&&z!==ez&&addrFit(raw.slice(0,-1).join(' '),e)==='exact')return ez?'ZIP code '+ez+', not '+z:'no ZIP code listed';
 const S=rawToks(e.street),C=S.slice(),dir=x=>DIRS.has(canon(x||''))?canon(x):'';let pre='',post='';if(C.length>1&&dir(C[0]))pre=dir(C.shift());if(C.length>1&&dir(C[C.length-1]))post=dir(C.pop());const n=C.length;
 for(let i=1;i<=2;i++){const a=raw.slice(1),lead=i===2&&DIRS.has(canon(a[0]||''))?a.slice(1):i===1?a:null;if(!lead||lead.slice(0,n).map(canon).join(' ')!==C.map(canon).join(' '))continue;
  const p1=i===2?dir(a[0]):'';
  for(const [rest,p2] of [[lead.slice(n),''],[lead.slice(n+1),dir(lead[n])]])if((p2||rest.length===lead.length-n)&&(p1!==pre)+(p2!==post)===1&&addrFit([raw[0],...C,...rest].join(' '),{...e,street:C.join(' ')})==='exact')return 'listed as '+e.street}
 const bare=t=>{const i=t.findIndex((x,k)=>k&&/^(?:hwy|rte)$/.test(canon(x))&&/^\d/.test(t[k+1]||'')&&(/^(?:us|state|county)$/.test(t[k-1])||t[k-1]===String(e.st||'').toLowerCase()));return i<0?t:t.filter((_,k)=>k!==i-1)},bs=bare([raw[0],...S]).slice(1).join(' ');
 if(/^(?:hwy|rte) \d/.test(toks(bs).join(' '))&&addrFit(bare(raw).join(' '),{...e,street:bs})==='exact')return 'listed as '+e.street;
 // exactly one typed word is one slip away from exactly one of the map's street or town words, and with it everything else fits
 const W=[...rawToks(e.street),...[e.city,e.locality,e.district].flatMap(c=>c?rawToks(c):[])],have=new Set(W.map(canon)),slips=[];
 raw.forEach((t,i)=>{if(i&&!have.has(canon(t))){const m=[...new Set(W.filter(w=>near1(t,w)))];if(m.length)slips.push([i,m])}});
 if(slips.length===1&&slips[0][1].length===1){const [i,[w]]=slips[0],fix=raw.slice();fix[i]=w;
  if(addrFit(fix.join(' '),e)==='exact')return 'spelled '+asWritten([e.street,e.city,e.locality,e.district].join(' '),w)+', not '+asWritten(q,raw[i])}
 return ''}
function resolveAddr(w,q){if(!lwOnline())return {offline:true};const s=srch[w],cur=s&&s.g===qGen[w]&&s.state!=='pending';
 if(!cur)return {wait:true};if(s.state==='failed')return {failed:true};
 const fit=s.res.map(e=>[e,addrFit(q,e)]),all=fit.filter(x=>x[1]==='exact').map(x=>x[0]),ex=all.filter(e=>!e.approx);
 return ex.length===1?{e:ex[0]}:{many:ex.length>1,same:ex.length>1&&ex.every(e=>e.akey===ex[0].akey),approx:ex.length?[]:all.filter(e=>e.approx),near:[...new Set(s.res.map(e=>addrWhy(q,e)).filter(Boolean))],loose:fit.some(x=>x[1]==='loose')}}
function pickAddr(w,q,id){const r=resolveAddr(w,q),box=w==='from'?'starting point':'destination';
 if(r.e){choose(w,r.e,true);return 'chosen'}
 if(r.wait){startSearch(w);linkMsg('Looking up the address “'+q+'” with the online map search…');return 'wait'}
 refill(w);const n=sugs[w].length;
 if(r.offline)linkMsg('Street addresses need Online mode, because Loreway looks them up with an online map search. Turn on Online mode in Settings, or type a city or Loreway place instead of “'+q+'”.');
 else if(r.failed)linkMsg('The online map search didn’t answer, so the address “'+q+'” couldn’t be looked up. Check your connection, then try again.',true);
 else if(r.same)linkMsg('Several places share the address “'+q+'”. Choose the right one from the list under the '+box+'.');
 else if(r.many)linkMsg('More than one address matches “'+q+'”. Choose the right one from the list under the '+box+'.');
 else if(r.loose)linkMsg('Add the city or ZIP code to “'+q+'”, or choose the right address from the list under the '+box+'.');
 else if(r.approx&&r.approx.length)linkMsg('The map search has no exact entry for “'+q+'”. U.S. Census address ranges have it, but only as an estimated position along the street, and they can’t confirm the building exists. Choose it from the list under the '+box+' if it’s right; a maps app still gets the full address.');
 else if(r.near.length)linkMsg('No exact match for the address “'+q+'”. The map search has a similar one, but it’s different: '+r.near.slice(0,2).join('; ')+'. Choose it from the list under the '+box+' only if it’s the right place.');
 else linkMsg(n?'No exact match for the address “'+q+'”. Choose from the list under the '+box+' if one is right, or check the house number, street, city and ZIP code.'
  :'No address matching “'+q+'” was found. Check the house number, street, city and ZIP code. Address search covers the lower 48 states.');
 if(!r.many&&!r.loose)handOffer(r.offline?'offline':r.failed?'failed':'none'); // several matches or a missing city: the person picks or completes it instead
 $(id).focus();return 'choose'}
window.routeAddr={addrLike,addrFit,addrWhy,looksAddr,addrRank,crossLike,typedState,near1,stationsFor}; // for tests
window.routeEnds=()=>trip&&!trip.custom&&trip.A&&trip.B&&!trip.A.here?[[+(+trip.A.lat).toFixed(5),+(+trip.A.lon).toFixed(5)],[+(+trip.B.lat).toFixed(5),+(+trip.B.lon).toFixed(5)]]:null; // for tests; never the device position
function resolveName(w,q){const parts=q.split(','),b=norm(parts[0].trim()),qual=parts.length>1,qst=qual?stCode(parts[parts.length-1]):'',full=norm(q.replace(/\s*,\s*/g,', '));
 const fit=e=>base(e)===b&&(!qual||norm(e.name)===full||(!!qst&&ident(e).sts.includes(qst)));
 const local=localExact(b).filter(fit);if(qual&&local.length===1)return {e:local[0]};if(local.length>1)return {};
 const s=srch[w],cur=s&&s.g===qGen[w]&&s.state!=='pending',needNet=lwOnline()&&q.length>=3;
 if(needNet&&!cur)return {wait:true};
 const web=cur?s.res.filter(fit):[],groups=local.map(e=>[e]);
 for(const e of web){const hit=groups.find(x=>samePlace(x[0],e));if(hit)hit.push(e);else groups.push([e])}
 if(needNet&&s.state==='failed')return {unverified:true};
 return groups.length===1?{e:groups[0][0]}:{}}
// Resolves a typed box only when exactly one place has that name; otherwise shows the choices, says so and keeps focus there.
// Never takes the first suggestion of an ambiguous or partial name. Returns 'chosen', 'empty', 'choose' or 'wait'.
function pickTyped(w){const id=w==='from'?'rtFromQ':'rtToQ',q=$(id).value.trim();if(!q)return 'empty';const pt=lwFlag('coords')&&LWSearch.parseCoords(q);if(pt){choose(w,coordEnd(pt),true);return 'chosen'}if(LWSearch.coordinateInput(q)){linkMsg(lwFlag('coords')?'Enter valid coordinates (latitude, longitude with at least three decimal places). Coordinates are not searched online.':'Typed coordinates are disabled. Coordinates are not searched online.');$(id).focus();return 'choose'}if(addrLike(q))return pickAddr(w,q,id);const ap=q===q.toUpperCase()&&airportFor(q);if(ap&&!localExact(norm(q)).length){choose(w,ap,true);return 'chosen'}
 // the one Amtrak station in the typed town is what was asked for; with two or more, the person chooses from the list
 const sts=stationsFor(q);if(sts.length===1){choose(w,sts[0],true);return 'chosen'}if(sts.length>1){refill(w);const one=sts.every(e=>e.detail===sts[0].detail);
  linkMsg('There are '+sts.length+' Amtrak stations '+(one?'in '+sts[0].detail:'in towns called '+sts[0].detail.replace(/, [A-Z]{2}$/,''))+'. Choose one from the list under the '+(w==='from'?'starting point':'destination')+'.');$(id).focus();return 'choose'}const r=resolveName(w,q);
 if(r.e){choose(w,r.e,true);return 'chosen'}
 if(r.wait){startSearch(w);linkMsg('Checking the online map search for places called “'+q+'”…');return 'wait'}
 refill(w);const list=sugs[w];
 const box=w==='from'?'starting point':'destination';
 linkMsg(r.unverified?(list.length?'The online map search didn’t answer, so there may be other places called “'+q+'”. Choose from the list under the '+box+' to confirm.':'The online map search didn’t answer and no built-in place is called “'+q+'”. Check the spelling, or try again.')
  :list.length?'Choose which “'+q+'” you mean from the list under the '+box+'.':'No place called “'+q+'” was found. Check the spelling, or pick a suggestion.',!!r.unverified);$(id).focus();return 'choose'}
// A "Use my location" request belongs to the start the person asked for. It is invalidated when the start is replaced
// (typed, chosen, swapped), the planner is reset or left, a link opens, or a trip starts. Choosing a destination keeps it.
let hereTok=0;function cancelHere(){hereTok++;const btn=$('rtHere');if(btn){btn.disabled=false;btn.textContent='📍 Use my location'}}
function useHere(silent){if(!navigator.geolocation){if(!silent)toastR('Location isn\'t available in this browser. Type your starting point instead.');return}
 const btn=$('rtHere');cancelHere();withdrawTrip();const my=hereTok;btn.disabled=true;btn.textContent='Finding you…';
 navigator.geolocation.getCurrentPosition(p=>{if(my!==hereTok)return;btn.disabled=false;btn.textContent='📍 Use my location';const lat=p.coords.latitude,lon=p.coords.longitude,n=nearest(lat,lon,1)[0];
  if(n[1]>350){if(!silent)toastR('You look to be outside the lower 48, so type a starting point there.');return}
  const e={name:'My location'+(n[1]<25?' (near '+C[n[0]][0]+')':''),lat,lon,here:true};choose('from',e);linkMsg('')}, // the place name comes from the built-in city list; the position is not sent anywhere
  err=>{if(my!==hereTok)return;btn.disabled=false;btn.textContent='📍 Use my location';if(!silent)toastR(err.code===1?'Location is turned off for Loreway. Allow it in your browser, or type your starting point.':'Couldn\'t find your location. Type your starting point instead.')},{enableHighAccuracy:false,maximumAge:120000,timeout:15000})}
function stopLinks(row){const q=row[3]+','+row[4];$('rtGoogleStop').href='https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+q;$('rtAppleStop').href='https://maps.apple.com/?dirflg=d&daddr='+q+'&q='+encodeURIComponent(row[1])}
function startFollow(){cancelHere();stopAll();navReset();chooseRole('Driver');trip={list:[],pts:[],miles:0,follow:true};heard.clear();followSeen.clear();fired.clear();cur=0;setRun(navigator.geolocation?'follow':'nogps'); // the button promises Driver mode, whatever was chosen before
 $('rtResult').hidden=true;$('rtResultWrap').hidden=true;$('rtPlayer').hidden=false;document.body.classList.toggle('rtDriver',role==='Driver');
 $('rtNo').textContent='FOLLOWING YOUR DRIVE';$('rtTitle').textContent='Drive any route';$('rtPlace').textContent='Stories play as you get close to them.';$('rtText').textContent='Navigate with Apple Maps or Google Maps as usual. Keep Loreway open on screen, and the nearest story plays when you get within about 15 miles of it, on whatever road you take.';
 $('rtImg').hidden=true;$('rtCap').textContent='';$('rtQuiz').replaceChildren();$('rtRefs').replaceChildren();$('rtStopNav').hidden=true;
 if(!navigator.geolocation){$('rtStatus').textContent='Location isn\'t available in this browser, so Follow my drive can\'t work here. Plan a trip and choose “In order” instead.';return}
 $('rtStatus').textContent='Waiting for your location…';
 const my=rtEpoch;
 gw=lwWatch({accuracy:2000,
  fix:c=>{if(my!==rtEpoch||!trip||!trip.follow)return;const a=c.latitude,b=c.longitude;let best=null;for(const row of (window.PLACES||[])){if(skip.has(row[2].split(',')[0])||followSeen.has(row[0]))continue;const d=mi(a,b,row[3],row[4]);if(!best||d<best.d)best={row,d}}
   if(!best)return;$('rtStatus').textContent=(held?'Paused · tap ▶ to continue · ':'Following your drive · ')+'nearest story, '+best.row[1]+', is about '+Math.round(best.d)+' miles away';
   if(best.d<=15&&!playingNow&&!held){followSeen.add(best.row[0]);trip.list.push({row:best.row,d:best.d,along:0});cur=trip.list.length-1;render();play(false)}},
  wait:m=>{if(my===rtEpoch)$('rtStatus').textContent=m},lost:m=>{if(my===rtEpoch)$('rtStatus').textContent=m},
  denied:()=>{if(my!==rtEpoch)return;gw=null;rtDenied('. Following your drive needs location.')}})}
const DEF_ROLES=[['Driver','Audio only · no screens'],['Passenger','Stories, photos and trivia']];
function setRoles(roles){document.querySelectorAll('[data-rtrole]').forEach((b,i)=>{b.querySelector('strong').textContent=roles[i][0];b.querySelector('small').textContent=roles[i][1]})}
function uncustom(){if(trip&&trip.custom)trip=null;$('rtCustomHead').hidden=true;$('rtResultWrap').hidden=false;setRoles(DEF_ROLES);$('rtRolesH').textContent='Who\'s riding?';$('rtStart').textContent='▶ Start road trip';$('rtEnd').textContent='End road trip'}
window.routeCustom=o=>{cancelHere();stopAll();navReset();$('rtRoad').hidden=true;window.__rtSkipOpen=true;if(typeof go==='function')go('route');
 const pts=o.stops.map(s=>[s[1],s[2]]);let miles=o.miles||0;
 const list=[];for(const row of (window.PLACES||[])){const [d,along]=locate(row[3],row[4],pts);if(d<=o.width)list.push({row,d,along})}list.sort((a,b)=>a.along-b.along);
 const f=o.stops[0],t=o.stops[o.stops.length-1];trip={pts,list,miles,A:{name:f[0],lat:f[1],lon:f[2]},B:{name:t[0],lat:t[1],lon:t[2]},width:o.width,via:'',custom:o};heard.clear();
 $('rtResultWrap').hidden=true;$('rtPlayer').hidden=true;$('rtResult').hidden=false;$('rtCustomHead').hidden=false;$('rtShareWrap').hidden=true;$('rtCustomHead').style.setProperty('--c',o.color);
 $('rtBack').textContent='‹ '+o.backLabel;$('rtBack').onclick=()=>{stopAll();window.lwOpenMode&&window.lwOpenMode(o.mode)};$('rtCEyebrow').textContent=o.backLabel.toUpperCase();$('rtCTitle').textContent=o.name;$('rtCInfo').textContent=o.sub+' · '+o.info;
 $('rtGuide').hidden=!o.guide;$('rtGuide').onclick=()=>{stopAll();$('trailEntry')&&$('trailEntry').click()};
 setRoles(o.roles);$('rtRolesH').textContent=o.mode==='train'?'How are you riding?':o.mode==='hike'?'How are you hiking?':o.mode==='bike'?'How are you riding?':'Who\'s riding?';$('rtStart').textContent='▶ Start '+o.verb;$('rtEnd').textContent='End '+o.verb;
 $('rtSummary').textContent='About '+(Math.round(miles/10)*10).toLocaleString('en-US')+' miles · '+list.length+(list.length===1?' story':' stories')+' along the way'+(o.lines?' · gold line is the real trail':' · line follows the main stops');
 const ol=$('rtList');ol.replaceChildren();list.forEach((s,i)=>{const li=document.createElement('li');const b=document.createElement('button');b.innerHTML='<b>'+(i+1)+'</b><span><strong></strong><small></small></span>';b.querySelector('strong').textContent=s.row[1];b.querySelector('small').textContent=s.row[2]+' · place #'+s.row[8]+' · '+(s.d<3?'on the route':Math.round(s.d)+' mi away');b.onclick=()=>{if(!role)chooseRole('Passenger');begin(i,false)};li.append(b);ol.append(li)});
 if(o.mode!=='drive'&&role==='Driver')chooseRole('Driver');drawMap();mapsLinks();$('rtStart').disabled=!role||!list.length;window.scrollTo({top:0})};
window.routePlacesFor=(stops,w)=>{const pts=stops.map(s=>[s[1],s[2]]);return (window.PLACES||[]).filter(row=>locate(row[3],row[4],pts)[0]<=w)};
window.routeCountFor=(stops,w)=>{const pts=stops.map(s=>[s[1],s[2]]);let n=0;for(const row of (window.PLACES||[]))if(locate(row[3],row[4],pts)[0]<=w)n++;return n};
addEventListener('lw-online-change',()=>{if(map&&ovl&&!lwOnline()){map.removeLayer(ovl);ovl=null}if(map&&trip&&!trip.follow&&!$('rtResult').hidden)drawMap();if(!$('rtPlayer').hidden&&trip&&trip.list[cur]&&showPic)showPic()});
function toastR(s){if(typeof toast==='function')toast(s);else alert(s)}
function begin(i,auto){cancelHere();stopAll();cur=i;$('rtResult').hidden=true;$('rtResultWrap').hidden=true;$('rtPlayer').hidden=false;document.body.classList.toggle('rtDriver',role==='Driver');
 fired.clear();const mode=$('rtRun').value;render(); // render first, so starting playback isn't undone
 if(auto&&mode==='gps'){setRun('gps');startGPS()}else{setRun(auto?'sim':'preview');$('rtStatus').textContent=auto?'Simulated drive · stories play in order':'Story preview';if(auto)play(true)}window.scrollTo({top:0})}
function render(){resumeAt=null;const s=trip.list[cur],row=s.row,lo=(window.LORE||{})[row[0]];
 $('rtNo').textContent='STOP '+(cur+1)+' OF '+trip.list.length+' · PLACE #'+row[8];$('rtTitle').textContent=row[1];$('rtPlace').textContent=row[2]+(trip.follow?' · about '+Math.round(s.d)+' miles from you':s.d<3?' · on the route':' · about '+Math.round(s.d)+' miles off the route');$('rtStopNav').hidden=false;stopLinks(row);
 $('rtText').textContent=storyOf(row);
 const pics=picsOf(row),img=$('rtImg'),cap=$('rtCap');let k=0;const show=showPic=()=>{if(!pics.length){img.hidden=true;cap.textContent='';return}const [u,t,c]=pics[k];if(lwRemote(u)&&!lwOnline()){img.hidden=true;img.removeAttribute('src');cap.textContent=(k+1)+' / '+pics.length+' · Photo shows in Online mode · '+t;return}img.hidden=false;img.src=u;img.alt=t;cap.textContent=(k+1)+' / '+pics.length+' · '+t+' · '+c};img.onerror=()=>{img.hidden=true;cap.textContent='Photo unavailable offline'};img.onclick=()=>{if(pics.length){k=(k+1)%pics.length;show()}};lwTapKeys(img,pics.length);show();
 const q=$('rtQuiz');q.replaceChildren();if(lo&&lo.trivia)lo.trivia.forEach(([qq,opts,ans,why])=>{const box=document.createElement('div'),p=document.createElement('p'),fb=document.createElement('small');p.textContent=qq;p.className='qq';box.append(p);fb.hidden=true;opts.forEach((o,j)=>{const b=document.createElement('button');b.textContent=o;b.onclick=()=>{box.querySelectorAll('button').forEach((x,m)=>{x.disabled=true;if(m===ans)x.classList.add('right')});if(j!==ans)b.classList.add('wrong');fb.textContent=(j===ans?'Correct! ':'Not quite. ')+why;fb.hidden=false};box.append(b)});box.append(fb);q.append(box)});
 const refs=$('rtRefs');refs.replaceChildren();((lo&&lo.refs)||[['National Park Service',row[6]]]).forEach(([t,u])=>{const a=document.createElement('a');a.textContent=t;a.href=u;a.target='_blank';a.rel='noopener';refs.append(a)});
 $('rtProgress').style.width='0%';$('rtPlay').textContent='▶'}
function play(chain){stopVoice();if(!('speechSynthesis' in window)||typeof speakSeq!=='function'){toastR('This browser can\'t read stories aloud. Try Safari or Chrome.');return}
 const s=trip.list[cur],row=s.row,intro=trip.follow?row[1]+', about '+Math.round(s.d)+' miles from you.\n\n':(cur===0?'Your road trip begins. ':'')+'Stop '+(cur+1)+'. '+row[1]+', '+(s.d<3?'right along your route.':'about '+Math.round(s.d)+' miles off the route.')+'\n\n';
 let v=null;try{v=selectVoice()}catch{}if(!v&&!lwOnline()){toastR('No offline voice on this device. Turn on Online mode, or download a voice in your device settings.');return}lwClaim('route');held=false;playingNow=true;$('rtPlay').textContent='❚❚';
 const from=resumeAt&&resumeAt.cur===cur?resumeAt.at:0;resumeAt=null;
 ctl=speakSeq(intro+storyOf(row),{from,voice:v,rate:(Number(prefs&&prefs.speed)||1)*.95,onprogress:f=>{$('rtProgress').style.width=Math.min(100,f*100)+'%'},onend:()=>{playingNow=false;$('rtPlay').textContent='▶';heard.add(cur);
  if(chain&&cur<trip.list.length-1){$('rtStatus').textContent='Next stop shortly';simT=setTimeout(()=>{cur++;render();play(true)},2500)}else if(chain&&cur>=trip.list.length-1){$('rtStatus').textContent='Road trip complete';toastR('You made it! Road trip complete.')}},onerror:()=>{playingNow=false;$('rtPlay').textContent='▶';toastR('The voice couldn\'t start. Try another voice in Guide settings.')}})}
function stopVoice(){clearTimeout(simT);if(ctl){ctl.cancel();ctl=null}try{speechSynthesis.cancel()}catch{}playingNow=false;if($('rtPlay'))$('rtPlay').textContent='▶'}
function startGPS(){if(!navigator.geolocation){toastR('Location isn\'t available here. Playing in order instead.');$('rtRun').value='sim';runNote();setRun('sim');$('rtStatus').textContent='Location isn\'t available in this browser · simulated drive, stories play in order';play(true);return}
 $('rtStatus').textContent='Waiting for your location…';const my=rtEpoch;
 gw=lwWatch({accuracy:2000,
  fix:c=>{if(my!==rtEpoch||!trip||!trip.list||$('rtPlayer').hidden)return;const a=c.latitude,b=c.longitude;let best=null;trip.list.forEach((s,i)=>{if(heard.has(i)||fired.has(i))return;const d=mi(a,b,s.row[3],s.row[4]);if(!best||d<best.d)best={i,d}});
   if(!best){$('rtStatus').textContent=held?'Paused · tap ▶ to continue':'All stories on this trip have played';return}
   $('rtStatus').textContent=(held?'Paused · tap ▶ to continue · ':'GPS on · ')+'next story in about '+Math.round(best.d)+' miles';
   if(best.d<=Math.max(15,trip.list[best.i].d+5)&&!playingNow&&!held){fired.add(best.i);cur=best.i;render();play(false)}}, // each stop starts by GPS once; ▶ replays it
  wait:m=>{if(my===rtEpoch)$('rtStatus').textContent=m},lost:m=>{if(my===rtEpoch)$('rtStatus').textContent=m},
  denied:()=>{if(my!==rtEpoch)return;gw=null;rtDenied(', or tap ▶ to hear the stops in order.')}})}
function stopAll(){rtEpoch++;stopVoice();if(gw){gw.stop();gw=null}held=false;resumeAt=null;document.body.classList.remove('rtDriver')}
if(window.lwStops)lwStops.route=()=>{if(playingNow)stopVoice()};
window.stopRoute=()=>{cancelHere();stopAll()}; // leaving the planner
window.stopRouteVoice=()=>stopVoice(); // used when Online mode switches off during narration that needs the internet
window.openRoute=()=>{scopeNote();if(window.__rtSkipOpen){window.__rtSkipOpen=false;return}resetView();uncustom();cityOptions();linkMsg('');let saved=null;
 if(/^#route=/.test(location.hash)){const r=parseRoute(location.hash.slice(7));if(r.error){resetPlanner();linkMsg('This trip link isn’t valid, so it wasn’t opened. Choose a start and destination below.');clearRouteHash()}
  else{saved=r;setRouteHash(r.A,r.B,r.w,r.v)}} // rewritten at once, so an old exact position never stays in the address bar
 else saved=loadSaved();
 if(!saved)return; // no automatic location request: "Use my location" is only used when tapped
 resetPlanner();choose('to',saved.B,true);$('rtWidth').value=saved.w;$('rtVia').value=isCity(saved.v)?saved.v:'';
 if(saved.A.needHere){ends.from=null;$('rtFromQ').value='';$('rtFromQ').classList.remove('chosen');linkMsg('This trip starts from your current location. Tap “Use my location” to plan it from where you are, or type a starting point.');return}
 choose('from',saved.A,true);plan()};
window.routePlan=(f,t,w,v)=>{choose('from',typeof f==='string'?cityEnd(f):f,true);choose('to',typeof t==='string'?cityEnd(t):t,true);$('rtVia').value=v||'';$('rtWidth').value=String(w||50);plan();return trip};
window.routeSearch=q=>localMatches(q);
// Home page entry (1A): the From/To boxes on Explore hand over to this planner. A typed place is chosen only when it's
// unambiguous (one match, or an exact name); otherwise the planner shows its suggestions so the person picks. Location is
// used only when they tapped "Use my location" on the home page.
// Home page entry (1A): a new trip, never a continuation of the last one. It doesn't restore the old link or saved trip,
// resets the optional stopover and detour to their defaults, cancels pending searches and location requests, and takes an
// old #route= link out of the address bar. The saved trip stays as it was (for Resume) until a new route is planned.
// A typed place is chosen only when its name is exact and unique; otherwise the planner shows the choices.
window.routeFromHome=(f,t,here)=>{stopAll();cancelHere();for(const w of ['from','to'])clearTimeout(geoT[w]);resetView();uncustom();resetPlanner();clearResult();linkMsg('');$('rtSummary').textContent='';
 $('rtVia').value='';$('rtWidth').value='50';
 clearRouteHash();
 // The typed names go through the same resolution as Plan and Enter: exact and unique only, and in Online mode only after
 // the map search for exactly these entries has answered (a unique state-qualified built-in name needs no search).
 const put=(w,q)=>{$(w==='from'?'rtFromQ':'rtToQ').value=q;if(q.trim()){onType(w);sugs[w]=[];showSugs(w)}}; // lists open only if the person has to choose
 if(!here)put('from',f);put('to',t);
 if(here)useHere(false);
 if(!here&&f.trim()&&t.trim()){plan();return trip?'planned':'choose'}
 const typed=!here&&f.trim()?'from':t.trim()?'to':null,empty=here?(t.trim()?null:'to'):f.trim()?'to':'from';
 const then=()=>{if(empty)$(empty==='from'?'rtFromQ':'rtToQ').focus()};
 const one=()=>{pendingGo=null;const r=pickTyped(typed);if(r==='wait')waitFor(one);else if(r==='chosen')then()};
 if(typed){startSearch(typed);one()}else setTimeout(then,0);
 return 'choose'};
// Resume (1A): opens exactly the saved trip its label names, not whatever link is in the address bar.
window.routeResume=()=>{clearRouteHash();go('route')};
window.routeSavedLabel=()=>{const s=loadSaved();return s&&s.A&&s.B&&!s.A.needHere?s.A.name+' → '+s.B.name:null};
function init(){if(!$('route'))return;cityOptions();$('rtPlan').onclick=plan;$('rtSwap').onclick=()=>{cancelHere();pendingGo=null;handReset();for(const w of ['from','to']){qGen[w]++;srch[w]=null;clearTimeout(geoT[w]);sugs[w]=[];showSugs(w)}const a=ends.from,b=ends.to,qa=$('rtFromQ').value,qb=$('rtToQ').value;
  if(a&&a.here){ends.from=b;$('rtFromQ').value=qb;$('rtFromQ').classList.toggle('chosen',!!b);ends.to=null;$('rtToQ').value='';$('rtToQ').classList.remove('chosen');clearResult();clearRouteHash();fullLine();linkMsg('“My location” can only be the starting point, so the destination was cleared. Type where you’re headed.');$('rtToQ').focus();return}
  ends.from=b;ends.to=a;$('rtFromQ').value=qb;$('rtToQ').value=qa;fullLine();if(a&&b)plan()};
 for(const w of ['from','to']){const inp=$(w==='from'?'rtFromQ':'rtToQ');inp.oninput=()=>onType(w);inp.onfocus=()=>{clearTimeout(blurT[w]);if(!ends[w]&&inp.value.trim()&&!sugs[w].length)refill(w);else if(!inp.value.trim()&&!sugs[w].length){sugs[w]=myPlaces(w);showSugs(w)}};inp.onblur=()=>{blurT[w]=setTimeout(()=>{sugs[w]=[];showSugs(w)},150)}; // focus coming back ("choose which…") keeps the choices open
  const next=()=>{pendingGo=null;if(!ends[w]){const r=pickTyped(w);if(r==='choose')return;if(r==='wait'){waitFor(next);return}}if(w==='from')$('rtToQ').focus();else plan()};
  inp.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();next()}else if(ev.key==='Escape'){sugs[w]=[];showSugs(w)}}}
 $('rtHere').onclick=()=>useHere(false);
 for(const w of ['from','to']){const pb=$(w==='from'?'rtFromPin':'rtToPin');if(pb){pb.hidden=!lwFlag('pins');pb.onclick=()=>openPin(w)}const sb=$(w==='from'?'rtFromSave':'rtToSave');if(sb)sb.onclick=()=>{if(savePlace(ends[w]))saveBtns()}}
 if($('pinUse')){$('pinUse').onclick=usePin;$('pinCancel').onclick=closePin;$('pinPick').addEventListener('keydown',ev=>{if(ev.key==='Escape'){closePin();return}if(ev.key!=='Tab')return;
  const f=[...$('pinPick').querySelectorAll('a[href],button,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;
  const first=f[0],last=f[f.length-1];if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}})}
 if($('plClearRecent')){$('plClearRecent').onclick=()=>plClear('recent');$('plClearSaved').onclick=()=>plClear('saved');$('plRow').hidden=!lwFlag('places');plCounts()}
 $('rtVia').addEventListener('change',()=>{pendingGo=null;withdrawTrip()}); // a different through city is a different route
 $('rtRun').addEventListener('change',runNote);runNote();
 document.querySelectorAll('#rtRaw [data-rawapp]').forEach(b=>b.onclick=()=>{hand.app=b.dataset.rawapp;handShow()});
 document.querySelectorAll('#rtNav [data-navapp]').forEach(b=>b.onclick=()=>{nav.app=b.dataset.navapp;mapsLinks()});
 document.querySelectorAll('#rtNav [data-navmode]').forEach(b=>b.onclick=()=>{if(b.disabled)return;nav.mode=b.dataset.navmode;mapsLinks()});
 // Try again (#50): only the boxes whose search failed are looked up again, then Plan carries on as usual
 $('rtRetry').onclick=()=>{for(const w of ['from','to'])if(!ends[w]&&srch[w]&&srch[w].state==='failed'){qGen[w]++;srch[w]=null}linkMsg('');plan()};
 addEventListener('lw-online-change',()=>{handReset();scopeNote();for(const w of ['from','to'])if(!ends[w]&&sugs[w].length)showSugs(w)});
 addEventListener('hashchange',()=>{if(/^#route=/.test(location.hash)&&!$('route').hidden)window.openRoute()}); // a pasted trip link opens even if the planner is already showing
 $('rtShare').onchange=()=>{if(!trip||!trip.A)return;if(trip.A.here){trip.A.share=$('rtShare').checked;linkHash();return}
  if(trip.A.shared&&!$('rtShare').checked){const B=trip.B,w=trip.width,v=trip.via||'';resetView();ends.from=null;$('rtFromQ').value='';$('rtFromQ').classList.remove('chosen');
   setRouteHash({needHere:true},B,w,v);saveTrip({here:true},B,w,v); // through the one guard: a private destination keeps the address bar clear
   linkMsg(B.priv?'The shared starting point was removed. This trip has a street address, so it has no link. Tap “Use my location” or type a starting point.':'The shared starting point was removed from this link. Tap “Use my location” or type a starting point.')}};
 document.querySelectorAll('[data-rtrole]').forEach(b=>b.onclick=()=>chooseRole(b.dataset.rtrole));
 $('rtFollow').onclick=startFollow;$('rtStart').onclick=()=>{if(!role||!trip)return;heard.clear();begin(0,true)};
 $('rtPlay').onclick=()=>{if(!trip||!trip.list.length){toastR('No story yet. Keep driving!');return}if(playingNow){resumeAt={cur,at:ctl&&ctl.at?ctl.at():0};stopVoice();held=true;$('rtStatus').textContent='Paused · tap ▶ to continue'}else play(run==='sim'||run==='off')};
 $('rtPrev').onclick=()=>{if(trip&&trip.list&&trip.list.length&&cur>0){stopVoice();cur--;render()}};$('rtNext').onclick=()=>{if(trip&&trip.list&&trip.list.length&&cur<trip.list.length-1){stopVoice();cur++;render()}};
 $('rtEnd').onclick=()=>{if(!trip){resetView();return}const wasFollow=trip&&trip.follow;stopAll();$('rtPlayer').hidden=true;$('rtResultWrap').hidden=!!(trip&&trip.custom);if(wasFollow){trip=null;$('rtResult').hidden=true}else{$('rtResult').hidden=false;drawMap()}};
 if(/^#route=/.test(location.hash))setTimeout(()=>{typeof go==='function'&&go('route')},0)}
init();
})();
