// ---- Nationwide home (M02 · 1A) ----
// Explore is now US-wide: a From/To entry that hands over to the road-trip planner, every state and territory with its
// real catalog count (California is one of them, with its three guided tours), and a resume entry that appears only
// when a road trip is actually saved. Nothing here asks for location or makes a network request; "Use my location"
// passes the person's tap to the planner, which asks the browser only then.
(function(){
const $h=id=>document.getElementById(id);
if(!$h('homePlan'))return;
const P=window.PLACES||[];
const NAMES='AK Alaska|AL Alabama|AR Arkansas|AS American Samoa|AZ Arizona|CA California|CO Colorado|CT Connecticut|DC District of Columbia|DE Delaware|FL Florida|GA Georgia|GU Guam|HI Hawaii|IA Iowa|ID Idaho|IL Illinois|IN Indiana|KS Kansas|KY Kentucky|LA Louisiana|MA Massachusetts|MD Maryland|ME Maine|MI Michigan|MN Minnesota|MO Missouri|MP Northern Mariana Islands|MS Mississippi|MT Montana|NC North Carolina|ND North Dakota|NE Nebraska|NH New Hampshire|NJ New Jersey|NM New Mexico|NV Nevada|NY New York|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|PR Puerto Rico|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VA Virginia|VI U.S. Virgin Islands|VT Vermont|WA Washington|WI Wisconsin|WV West Virginia|WY Wyoming'.split('|');
const TERR=new Set(['AS','GU','MP','PR','VI']),TOURS={CA:3};
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// Counts come from the catalog itself. A place that spans states counts in each of them (and once in the national total).
const counts={};for(const r of P)for(const c of String(r[2]).split(','))counts[c]=(counts[c]||0)+1;
const rows=NAMES.map(n=>({code:n.slice(0,2),name:n.slice(3),n:counts[n.slice(0,2)]||0,terr:TERR.has(n.slice(0,2))})).sort((a,b)=>a.name.localeCompare(b.name));
const plural=n=>n===1?'1 place':n+' places';
// Hero numbers: what the catalog really has.
const states=rows.filter(r=>!r.terr&&r.code!=='DC'&&r.n).length,dc=(counts.DC||0)>0;
if(P.length){$h('hsPlaces').firstChild.nodeValue=String(P.length);$h('hsStates').firstChild.nodeValue=String(states);$h('hsStates').lastChild.textContent=dc?'states + DC':'states';
 const p=document.querySelector('#home .hero2 p');if(p)p.textContent=P.length+' places'+(states===50?' in all 50 states':' in '+states+' states')+', told out loud while you drive, ride the rails, hike or bike.'}
// ---- Explore by state ----
function open(code){go('america');window.openState&&window.openState(code)}
function rowButton(r){const li=document.createElement('li'),b=document.createElement('button'),nm=document.createElement('span'),ct=document.createElement('span');
 b.type='button';b.className='hsRow';b.dataset.code=r.code;nm.className='hsName';nm.textContent=r.name+(r.terr?' (territory)':'');
 ct.className='hsNum';ct.textContent=(r.n?plural(r.n):'No places yet')+(TOURS[r.code]?' · '+TOURS[r.code]+' guided tours':'');
 b.setAttribute('aria-label',r.name+', '+ct.textContent);b.onclick=()=>open(r.code);b.append(nm,ct);li.append(b);return li}
const FEATURED=rows.filter(r=>r.n).sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name)).slice(0,6).map(r=>r.code);
if(!FEATURED.includes('CA'))FEATURED.splice(1,0,'CA');
let showAll=false;
function renderList(){const raw=$h('hsQ').value.trim(),q=norm(raw);let list;
 if(q)list=rows.filter(r=>norm(r.name).includes(q)||norm(r.code)===q);else list=showAll?rows:FEATURED.map(c=>rows.find(r=>r.code===c));
 $h('hsList').replaceChildren(...list.map(rowButton));
 const more=$h('hsAll');more.hidden=!!q;more.textContent=showAll?'Show fewer':'Show all '+rows.length+': '+rows.filter(r=>!r.terr&&r.code!=='DC').length+' states, DC and '+rows.filter(r=>r.terr).length+' territories';more.setAttribute('aria-expanded',String(showAll));
 $h('hsCount').textContent=q?(list.length?list.length+(list.length===1?' match':' matches'):'No state or territory matches “'+raw+'”. Check the spelling, or search places in the United States guide.'):showAll?'All '+rows.length+' (50 states, DC and territories), A to Z':'States with the most places'}
const more=document.createElement('button');more.type='button';more.id='hsAll';more.className='outline hsAll';more.onclick=()=>{showAll=!showAll;renderList();if(showAll)$h('hsList').querySelector('button')?.focus()};
$h('hsList').after(more);
$h('hsQ').oninput=renderList;$h('hsQ').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const b=$h('hsList').querySelector('button');if(b&&$h('hsQ').value.trim())b.click()}};
renderList();
// Map overview (wider screens only; the list above is the accessible way to choose). Each square is one state, not to scale.
const POS={AK:[0,0],ME:[11,0],WI:[6,1],VT:[10,1],NH:[11,1],WA:[1,2],ID:[2,2],MT:[3,2],ND:[4,2],MN:[5,2],IL:[6,2],MI:[7,2],NY:[9,2],MA:[10,2],OR:[1,3],NV:[2,3],WY:[3,3],SD:[4,3],IA:[5,3],IN:[6,3],OH:[7,3],PA:[8,3],NJ:[9,3],CT:[10,3],RI:[11,3],CA:[1,4],UT:[2,4],CO:[3,4],NE:[4,4],MO:[5,4],KY:[6,4],WV:[7,4],VA:[8,4],MD:[9,4],DE:[10,4],AZ:[2,5],NM:[3,5],KS:[4,5],AR:[5,5],TN:[6,5],NC:[7,5],SC:[8,5],DC:[9,5],OK:[4,6],LA:[5,6],MS:[6,6],AL:[7,6],GA:[8,6],HI:[1,7],TX:[4,7],FL:[9,7]};
for(const r of rows){const p=POS[r.code];if(!p)continue;const t=document.createElement('button');t.type='button';t.tabIndex=-1;t.className='hsTile t'+(r.n>=20?4:r.n>=10?3:r.n>=5?2:1);
 t.style.gridColumn=p[0]+1;t.style.gridRow=p[1]+1;t.textContent=r.code;t.title=r.name+' · '+plural(r.n);t.onclick=()=>open(r.code);$h('hsTiles').append(t)}
// ---- Plan a journey: hands over to the planner, which resolves places and shows suggestions when a name is ambiguous ----
const msg=t=>{$h('hpMsg').textContent=t};
function toPlanner(here){const f=$h('hpFrom').value.trim(),t=$h('hpTo').value.trim();
 if(!here&&!f&&!t){msg('Type where you’re starting and where you’re headed.');$h('hpFrom').focus();return}
 msg('');window.__rtSkipOpen=true;go('route'); // a new trip: the planner doesn't restore the last link or saved trip first
 setTimeout(()=>window.routeFromHome&&window.routeFromHome(here?'':f,t,here),0)}
$h('hpGo').onclick=()=>toPlanner(false);$h('hpHere').onclick=()=>toPlanner(true);
$h('hpSwap').onclick=()=>{const a=$h('hpFrom').value;$h('hpFrom').value=$h('hpTo').value;$h('hpTo').value=a;msg('')};
$h('hpFrom').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$h('hpTo').focus()}};
$h('hpTo').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();toPlanner(false)}};
// ---- Resume: only when a road trip is really saved on this device ----
function resume(){const b=$h('homeResume'),label=window.routeSavedLabel&&window.routeSavedLabel();b.hidden=!label;if(label)b.textContent='Continue your saved road trip · '+label+' ›'}
$h('homeResume').onclick=()=>window.routeResume?window.routeResume():go('route'); // opens the saved trip its label names
new MutationObserver(()=>{if(!$h('home').hidden)resume()}).observe($h('home'),{attributes:true,attributeFilter:['hidden']});
resume();
window.lwHome={rows,counts,renderList};
})();
