(()=>{
const tours=[["Tule Lake", "A second confinement", "ca", 0], ["Lava Beds", "A fortress made of lava", "ca", 1], ["Redwood Creek", "The village at the river mouth", "ca", 2], ["Whiskeytown", "Where three creeks meet", "ca", 3], ["Lassen Peak", "The afternoon the mountain changed", "ca", 4], ["Donner Summit", "The mountain beneath the tracks", "ca", 5], ["Coloma", "A glint in the millrace", "ca", 6], ["Old Sacramento", "The last handoff", "ca", 7], ["Fort Ross", "A Russian outpost in California", "ca", 8], ["Port Chicago", "A refusal on the waterfront", "ca", 9], ["Richmond", "The shipyard shift", "ca", 10], ["San Francisco Bay", "After the prison closed", "ca", 11], ["Yosemite Valley", "Rangers before the Park Service", "ca", 12], ["Monterey", "A constitution in two languages", "ca", 13], ["Giant Forest", "The road to the big trees", "ca", 14], ["Death Valley", "Twenty animals and a water tank", "ca", 15], ["Pinnacles", "Two birds take flight", "ca", 16], ["Delano", "The vote before the grape strike", "ca", 17], ["Mojave Preserve", "A road drawn by water", "ca", 18], ["Santa Barbara \u00b7 US 101", "The bells of El Camino Real", "ca", 19], ["Ventura \u00b7 Channel Islands", "A canoe crosses the channel", "ca", 20], ["Los Angeles", "The families behind the plaza", "ca", 21], ["Joshua Tree", "A workshop in the rocks", "ca", 22], ["San Juan Capistrano", "The mission and the earthquake", "ca", 23], ["San Diego \u00b7 Point Loma", "A harbor already known", "ca", 24], ["Channel Islands \u00b7 Santa Catalina Island \u00b7 Avalon", "Spring training across the sea", "ca", 25], ["Coronado", "When the road ended at a ferry", "ca", 26], ["San Diego Harbor \u00b7 San Diego Bay", "Five cities on one waterfront", "ca", 27], ["Channel Islands \u00b7 Santa Cruz Island", "The ranch beside the anchorage", "ca", 28], ["Channel Islands \u00b7 Anacapa Island", "A light above the wreck", "ca", 29], ["Channel Islands \u00b7 Santa Rosa Island", "Time in the canyon wall", "ca", 30], ["Channel Islands \u00b7 San Miguel Island", "A ranch at the edge of the Pacific", "ca", 31], ["Channel Islands \u00b7 Santa Barbara Island", "A cabin remembered on the chart", "ca", 32], ["Channel Islands \u00b7 San Nicolas Island", "A woman remembered through other voices", "ca", 33], ["Channel Islands \u00b7 San Clemente Island", "A runway in the Pacific", "ca", 34], ["Los Angeles", "Water that built a city", "395", 0], ["Agua Dulce", "Rocks with a story", "395", 1], ["Mojave Desert", "The road of three flags", "395", 2], ["Red Rock Canyon State Park", "A canyon written in stone", "395", 3], ["Indian Wells", "The old stage and freight road", "395", 4], ["Fossil Falls", "When lava met a river", "395", 5], ["Owens Lake", "A lake transformed", "395", 6], ["Cerro Gordo \u00b7 Inyo Mountains", "Silver from the mountains", "395", 7], ["Lone Pine \u00b7 Alabama Hills", "A landscape made for the movies", "395", 8], ["Manzanar National Historic Site", "Remembering Manzanar", "395", 9], ["Manzanar", "Orchards that survived", "395", 10], ["Big Pine \u00b7 Owens Valley", "Listening to the universe", "395", 11], ["Bishop \u00b7 Owens Valley", "The valley before the highway", "395", 12], ["Bishop \u00b7 Optional museum stop", "The last train to Laws", "395", 13]];const names='AK Alaska|AL Alabama|AR Arkansas|AS American Samoa|AZ Arizona|CA California|CO Colorado|CT Connecticut|DC District of Columbia|DE Delaware|FL Florida|GA Georgia|GU Guam|HI Hawaii|IA Iowa|ID Idaho|IL Illinois|IN Indiana|KS Kansas|KY Kentucky|LA Louisiana|MA Massachusetts|MD Maryland|ME Maine|MI Michigan|MN Minnesota|MO Missouri|MP Northern Mariana Islands|MS Mississippi|MT Montana|NC North Carolina|ND North Dakota|NE Nebraska|NH New Hampshire|NJ New Jersey|NM New Mexico|NV Nevada|NY New York|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|PR Puerto Rico|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VA Virginia|VI U.S. Virgin Islands|VT Vermont|WA Washington|WI Wisconsin|WV West Virginia|WY Wyoming'.split('|').sort((a,b)=>a.slice(3).localeCompare(b.slice(3)))
for(let n of names)$('usState').add(new Option(n.slice(3),n.slice(0,2)))
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
$('chapSearch').oninput=e=>document.querySelectorAll('.chapter-row').forEach((b,i)=>b.hidden=!norm(b.textContent+' '+stories[i].text).includes(norm(e.target.value)))
let lore={},all,map,layer,list,n,speaking
window.stopUS=()=>{if(speaking){window.stopSeq&&stopSeq();speechSynthesis.cancel();speaking.textContent='▶ Listen';speaking=null}}
let near=null
if(window.lwStops)lwStops.us=()=>window.stopUS()
const R=Math.PI/180,dist=(a,b,c,d)=>{let x=(c-a)*R,y=(d-b)*R,t=Math.sin(x/2)**2+Math.cos(a*R)*Math.cos(c*R)*Math.sin(y/2)**2;return 3959*2*Math.atan2(Math.sqrt(t),Math.sqrt(1-t))}
function more(){
 for(let row of list.slice(n,n+15)){
 let [id,title,st,x,y,desc,url,pics,num]=row,d=document.createElement('details');d.id='park-'+id
 function add(tag,t,cls,parent){let el=document.createElement(tag);if(t)el.textContent=t;if(cls)el.className=cls;(parent||d).append(el);return el}
 const sum=add('summary','','usSum');add('b','#'+num,'usNum',sum);const nm=add('span','','usName',sum);add('strong',title,'',nm);add('small',stateNames(st)+(near?' · about '+Math.round(dist(near[0],near[1],x,y))+' miles away':''),'',nm)
 d.ontoggle=()=>{
 if(!d.open){if(speaking&&d.contains(speaking))stopUS();return}
 if(d.children.length>1)return
 let lo=lore[id],say=lo?lo.story:desc
 pics=pics.concat(lo&&lo.pics||[])
 if(pics.length){let fig=add('figure','','usPic'),img=add('img','','',fig),credit=add('figcaption','','',fig),i=0;function drawPic(){let [u,t,c]=pics[i];if(lwRemote(u)&&!lwOnline()){img.hidden=true;img.removeAttribute('src');credit.textContent=(pics.length>1?(i+1)+' of '+pics.length+' · ':'')+'Photo shows in Online mode · '+t;return}img.hidden=false;img.alt=t;img.src=u;credit.textContent=(pics.length>1?(i+1)+' of '+pics.length+' · tap photo for next · ':'')+t+' · '+c}img.onerror=()=>{img.hidden=true;credit.textContent='Photo needs internet · '+pics[i][1]};fig.onclick=()=>{if(pics.length>1){i=(i+1)%pics.length;drawPic()}};lwTapKeys(fig,pics.length);d.lwPic=drawPic;drawPic()}
 const acts=add('div','','usActs')
 if(window.speechSynthesis){let b=add('button','▶ Listen','usListen',acts);b.onclick=()=>{let prev=speaking;stopUS();if(prev===b)return;const v=selectVoice();if(!v&&!lwOnline()){toast('No offline voice on this device. Turn on Online mode, or download a voice in your device settings.');return}lwClaim('us');speaking=b;b.textContent='■ Stop';const reset=()=>{if(speaking===b){speaking=null;b.textContent='▶ Listen'}};speakSeq(title+'.\n\n'+say,{voice:v,rate:Number(prefs.speed||1)*.95,onend:reset,onerror:reset})}}
 let dir=add('a','Directions','usDir',acts);dir.href=(/iPhone|iPad|Macintosh/.test(navigator.userAgent)?'https://maps.apple.com/?dirflg=d&daddr='+x+','+y+'&q=':'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+x+','+y+'&q=')+encodeURIComponent(title);dir.target='_blank';dir.rel='noopener'
 let share=add('button','Share','usShare',acts);share.onclick=()=>{let u=location.origin+location.pathname+'?place='+num;if(navigator.share&&location.protocol!=='file:')navigator.share({title:'Loreway · '+title,url:u}).catch(()=>{});else navigator.clipboard?.writeText(u).then(()=>{share.textContent='Link copied'},()=>prompt('Copy this link',u))}
 for(let para of say.split('\n\n'))add('p',para)
 if(lo){let q=add('div','','parkQuiz');add('h3','Trivia · test yourself','',q)
 for(let [qq,opts,ans,why] of lo.trivia){let box=document.createElement('div'),p=document.createElement('p'),fb=document.createElement('small');p.textContent=qq;p.className='qq';box.append(p);fb.hidden=true
 opts.forEach((o,k)=>{let b=document.createElement('button');b.textContent=o;b.onclick=()=>{box.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===ans)x.classList.add('right')});if(k!==ans)b.classList.add('wrong');fb.textContent=(k===ans?'Correct! ':'Not quite. ')+why;fb.hidden=false};box.append(b)})
 box.append(fb);q.append(box)}}
 let src=add('details','','usSrc');add('summary','Sources & learn more','',src);for(let [t,u] of (lo?lo.refs:[]).concat([['National Park Service page',url]])){let a=add('a',t,'',src);a.href=u;a.target='_blank';a.rel='noopener'}
 }
 $('usList').append(d)
 }
 n+=15;$('usMore').hidden=n>=list.length
}
function stateNames(st){return st.split(',').map(c=>{let m=names.find(a=>a.slice(0,2)===c);return m?m.slice(3):c}).join(', ')}
function filter(){
 stopUS();let raw=$('usQ').value.trim(),q=norm(raw),state=$('usState').value
 if(/^#?\d{1,3}$/.test(raw)){let num=+raw.replace('#','');let r=all.find(r=>r[8]===num);if(r){list=[r];$('usCount').textContent='Place #'+num;draw(true);let d=$('park-'+r[0]);if(d)d.open=true;return}}
 list=all.filter(r=>(!state||r[2].split(',').includes(state))&&norm(r[1]+' '+r[5]+' '+names.filter(a=>r[2].split(',').includes(a.slice(0,2)))).includes(q))
 if(near)list=list.slice().sort((a,b)=>dist(near[0],near[1],a[3],a[4])-dist(near[0],near[1],b[3],b[4]))
 $('usCount').textContent=(state&&!q?stateNames(state)+' · ':'')+(list.length===1?'1 place':list.length+' places')+(near?' · closest to you first':'')+(list.length?'':' · try a different word')
 let matches=state&&state!=='CA'||near?[]:tours.filter(([p,t,k])=>norm(p+' '+t+' California '+(k==='395'?'Highway 395':'')).includes(q))
 $('usTours').replaceChildren()
 if(state==='CA'&&!q&&!near){const box=document.createElement('div');box.className='usCaTours';box.innerHTML='<h2>California guided journeys</h2>';
  for(const [href,title,sub] of [['?tour=ca#journey','California','Tule Lake to San Diego · 35 stories'],['?tour=395#journey','Highway 395','Los Angeles to Bishop · 14 stories'],['#trails','High Sierra','John Muir Trail & El Capitan · 12 stories']]){
   const a=document.createElement('a');a.href=href;a.className='usCaTour';const b=document.createElement('strong');b.textContent=title;const m=document.createElement('small');m.textContent=sub;a.append(b,m);
   if(href==='#trails')a.onclick=e=>{e.preventDefault();$('trailEntry').click()};box.append(a)}
  $('usTours').append(box)}
 if(matches.length&&q){
 let group=document.createElement('details'),head=document.createElement('summary');head.textContent='Also in the California tours: '+matches.length;group.append(head);group.open=matches.length<8
 for(let [p,t,k,i] of matches){let a=document.createElement('a');a.textContent=p+' · '+t;a.href='?tour='+k+'#listen-'+i;a.style.cssText='display:block;padding:10px 0';group.append(a)}
 $('usTours').append(group)}
 draw(!!(state||q))
}
function draw(fit){
 $('usList').replaceChildren();n=0;more();layer.clearLayers()
 for(let [idx,r] of list.entries()){
 let pt=L.marker([r[3],r[4]],{icon:L.divIcon({className:'numPin',html:'<b>'+r[8]+'</b>',iconSize:[30,30]}),title:'#'+r[8]+' '+r[1]}).addTo(layer)
 pt.bindTooltip('#'+r[8]+' · '+r[1]);pt.on('click',()=>{while(n<=idx)more();let d=$('park-'+r[0]);d.open=true;d.scrollIntoView({block:'center'})})
 }
 if(near){map.setView(near,7)}else if(list.length&&fit)map.fitBounds(layer.getBounds(),{maxZoom:10,padding:[16,16]});else map.setView([39,-98],innerWidth<600?2:3)
}
function goTo(num){
 let r=all.find(r=>r[8]===num);if(!r){$('usCount').textContent='No place numbered '+num+'. Numbers run 1 to '+all.length+'.';return}
 $('usQ').value=String(num);$('usState').value='';near=null;nearBtn(false);filter();map.setView([r[3],r[4]],9);let d=$('park-'+r[0]);if(d){d.open=true;d.scrollIntoView({block:'center'})}
}
function nearBtn(on){$('usNear').classList.toggle('on',on);$('usNear').textContent=on?'✕ Near me (on)':'📍 Near me'}
// Each Near me request has a token. Choosing a state, searching or leaving the guide cancels it, so a late reply or error
// is ignored instead of replacing what the person chose. (1A review)
let nearTok=0,nearAsk=false;
function cancelNear(all){nearTok++;if(all)window.__nearNext=false;if(nearAsk){nearAsk=false;$('usNear').disabled=false;nearBtn(!!near&&!all)}if(all&&near){near=null;nearBtn(false)}}
window.cancelNear=cancelNear;
function findNear(){if(near){near=null;nearBtn(false);filter();return}
 if(!navigator.geolocation){$('usCount').textContent='Location isn\'t available in this browser.';return}
 $('usNear').disabled=true;$('usNear').textContent='Finding you…';const my=++nearTok;nearAsk=true
 navigator.geolocation.getCurrentPosition(p=>{if(my!==nearTok)return;nearAsk=false;$('usNear').disabled=false;near=[p.coords.latitude,p.coords.longitude];nearBtn(true);$('usQ').value='';$('usState').value='';filter();let first=list[0];if(first){let d=$('park-'+first[0]);if(d)d.open=true}},
  e=>{if(my!==nearTok)return;nearAsk=false;$('usNear').disabled=false;nearBtn(false);$('usCount').textContent=e.code===1?'Location is turned off for Loreway. Allow it in your browser settings, or search by city or state.':'Couldn\'t find your location. Try again, or search by city or state.'},{maximumAge:120000,timeout:15000})}
window.usNearMe=()=>{if(!near)findNear()}
$('homeNear').onclick=()=>{window.__nearNext=true;go('america');setTimeout(()=>{if(window.__nearNext&&map){window.__nearNext=false;findNear()}},400)}
addEventListener('lw-online-change',()=>document.querySelectorAll('#usList details').forEach(d=>d.lwPic&&d.lwPic()));
window.openState=code=>{cancelNear(true);$('usQ').value='';$('usState').value=code;if(map)filter()}; // call right after go('america')
window.openUS=async()=>{
 if(map){map.invalidateSize();return}
 try{if(window.PLACES){all=window.PLACES;lore=window.LORE||{}}else{all=await (await fetch('places.json')).json();try{lore=await (await fetch('lore.json')).json()}catch{}}}catch{$('usCount').textContent='Place list unavailable. Reconnect and reopen Explore.';return}
 map=L.map('usMap',lwMapFeel({scrollWheelZoom:true,tap:true}));lwBaseTiles(map);layer=L.featureGroup().addTo(map)
 addRegister(map);const zc=()=>$('usMap').classList.toggle('far',map.getZoom()<5);map.on('zoomend',zc);zc();$("usMore").onclick=more;$('usState').onchange=()=>{cancelNear(true);filter()};$('usQ').oninput=()=>{cancelNear(false);filter()};filter()
 $('usNear').onclick=findNear
 $('usFull').onclick=()=>{let on=$('usMap').classList.toggle('big');$('usFull').textContent=on?'⤡ Smaller map':'⤢ Bigger map';map.invalidateSize()}
 let p=+new URLSearchParams(location.search).get('place');if(p)goTo(p);if(window.__nearNext){window.__nearNext=false;findNear()}
}
})()

if(/^#listen-\d+$/.test(location.hash)){let i=Number(location.hash.slice(8));if(stories[i])setupTour(i)}
if(new URLSearchParams(location.search).get('place'))setTimeout(()=>go('america'),0)
