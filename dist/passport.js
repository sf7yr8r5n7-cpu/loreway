const activities=['Drive','Hike','Train','Ski','Cycle','Walk'],icons=['↝','▲','▥','❄','◎','♧'];
let trips=readLocal('trips',[]),albumId='',urls=[],albumEpoch=0,dbOpen;
function saveStory(i){keep('heardTrails',[...new Set([...readLocal('heardTrails',[]),i])]);paintStamps()}
function localDay(){const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
function database(){
 if(!dbOpen)dbOpen=new Promise((ok,fail)=>{const r=indexedDB.open('LorewayGallery',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos',{keyPath:'id'}).createIndex('trip','trip');r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)});
 return dbOpen
}
async function albumOp(mode,run){
 const db=await database();return new Promise((ok,fail)=>{const tx=db.transaction('photos',mode),r=run(tx.objectStore('photos'));tx.oncomplete=()=>ok(r?.result);tx.onabort=tx.onerror=()=>fail(tx.error)})
}
async function compactPhoto(file){
 const pic=new Image(),url=URL.createObjectURL(file);
 try{pic.src=url;await pic.decode();const c=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(pic.naturalWidth,pic.naturalHeight));
 c.width=Math.max(1,Math.round(pic.naturalWidth*scale));c.height=Math.max(1,Math.round(pic.naturalHeight*scale));
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(pic,0,0,c.width,c.height);
 return await new Promise((ok,fail)=>c.toBlob(b=>b?ok(b):fail(Error('Encode failed')),'image/jpeg',.8))
 }finally{URL.revokeObjectURL(url)}
}
function cleanPhotos(){albumEpoch++;urls.forEach(u=>URL.revokeObjectURL(u));urls=[];$('grid').replaceChildren()}
async function viewAlbum(id){
 cleanPhotos();albumId=id;const trip=trips.find(t=>t.id===id);$('album').hidden=!trip;if(!trip)return;
 $('albumName').textContent=trip.title+' · '+trip.date;$('finishTrip').hidden=trip.done;$('albumStats').textContent='Opening album…';
 const epoch=albumEpoch;
 try{
 const items=await albumOp('readonly',s=>s.index('trip').getAll(id));if(epoch!==albumEpoch)return;
 items.sort((a,b)=>a.at-b.at);
 $('albumStats').textContent=items.length+' photos · '+(items.reduce((n,p)=>n+p.blob.size,0)/1048576).toFixed(2)+' MB';
 for(const item of items){
 const box=document.createElement('div'),link=document.createElement('a'),img=document.createElement('img'),del=document.createElement('button'),u=URL.createObjectURL(item.blob);urls.push(u);
 link.href=u;link.download='Loreway-'+item.at+'.jpg';img.src=u;img.loading='lazy';img.alt='Save a copy of '+trip.title+' photo';link.append(img);del.textContent='Remove';del.onclick=async()=>{if(!confirm('Remove this photo from Loreway?'))return;await albumOp('readwrite',s=>s.delete(item.id));if(albumId===id)viewAlbum(id)};
 box.append(link,del);$('grid').append(box)
 }
 }catch{$('albumStats').textContent='Photo storage unavailable. Open in a regular browser and check storage permissions.'}
}
async function addPhotos(input){
 let count=0;const id=albumId,files=[...input.files];input.value='';
 if(!id||!files.length)return;
 $('snap').disabled=$('pick').disabled=$('eraseTrip').disabled=true;
 for(const file of files){
 try{const blob=await compactPhoto(file);if(!trips.some(t=>t.id===id))break;await albumOp('readwrite',s=>s.put({id:crypto.randomUUID(),trip:id,blob,at:Date.now()}));count++}catch{}
 }
 $('snap').disabled=$('pick').disabled=$('eraseTrip').disabled=false;
 if(albumId===id)await viewAlbum(id);
 $('albumNotice').textContent=count+' of '+files.length+' saved.'+(count<files.length?' Check free space and try JPEG or PNG.':'')
}
function paintStamps(){
 const grid=$('stamps');grid.replaceChildren();$('tripList').replaceChildren();const finished=trips.filter(t=>t.done);
 $('trophies').textContent=finished.length+' trip stamps · '+readLocal('heardTrails',[]).length+' trail stories'+(finished.length>=3?' · 🏆 Three journeys':'')+(new Set(finished.map(t=>t.type)).size>=3?' · 🏆 Three ways to travel':'');
 for(const t of trips){
 const b=document.createElement('button');b.className='outline full';b.textContent=t.title+' · '+t.date+' ›';b.onclick=()=>{viewAlbum(t.id);$('album').scrollIntoView({block:'start'})};$('tripList').append(b);
 if(!t.done)continue;
 const tile=document.createElement('button');tile.className='stamp';for(const [tag,txt] of [['b',icons[activities.indexOf(t.type)]],['strong',t.title],['small',t.type+' · '+t.date]]){let el=document.createElement(tag);el.textContent=txt;tile.append(el)}tile.onclick=b.onclick;grid.append(tile)
 }
}
function storeTrips(){try{localStorage.setItem('trips',JSON.stringify(trips));paintStamps();return true}catch{toast('Could not save trip. Check browser storage.');return false}}
function initPassport(){
 $('passport').innerHTML=`<span class="eyebrow">Travel passport</span><h2>My trips</h2><p id="trophies"></p><div id="stamps"></div><div id="tripList"></div><details id="newTrip"><summary>＋ Start a trip album</summary><form id="tripForm"><label>Tour or trail<input required maxlength="60" id="tName"></label><label>Activity<select id="tType">${activities.map(t=>'<option>'+t+'</option>').join('')}</select></label><label>Trip date<input type="date" required id="tDate"></label><button class="primary">Create album</button></form></details><section id="album" hidden><h3 id="albumName"></h3><p id="albumStats"></p><p class="note">Only use the camera when safely stopped. Compressed copies stay in this browser. Keep your originals. Clearing site data removes this album. Tap a photo to save a copy.</p><div class="photoActions"><button id="snap" class="outline">Take photo</button><button id="pick" class="outline">Add photos</button></div><input hidden id="cameraInput" type="file" accept="image/*" capture="environment"><input hidden id="imageInput" type="file" accept="image/*" multiple><p id="albumNotice" role="status"></p><div id="grid"></div><button id="finishTrip" class="primary">Mark trip complete &amp; stamp</button><button class="back" id="eraseTrip">Delete trip</button></section><p class="note">Self-reported stamps · Saved on this device</p>`;
 $('tDate').max=$('tDate').value=localDay();$('tName').value=statewide?'California':'Highway 395';
 $('tripForm').onsubmit=e=>{e.preventDefault();let title=$('tName').value.trim();if(!title)return;const t={id:crypto.randomUUID(),title,date:$('tDate').value,type:$('tType').value,done:false};trips.unshift(t);if(!storeTrips()){trips.shift();return}$('newTrip').open=false;viewAlbum(t.id)};
 $('snap').onclick=()=>$('cameraInput').click();$('pick').onclick=()=>$('imageInput').click();
 for(let id of ['cameraInput','imageInput'])$(id).onchange=e=>addPhotos(e.target);
 $('finishTrip').onclick=()=>{const t=trips.find(t=>t.id===albumId);if(t){t.done=true;storeTrips();viewAlbum(t.id)}};
 $('eraseTrip').onclick=async()=>{if(!confirm('Delete this trip, stamp and all its Loreway photos?'))return;
 const id=albumId;try{await albumOp('readwrite',s=>{let r=s.index('trip').openCursor(id);r.onsuccess=()=>{const c=r.result;if(c){c.delete();c.continue()}}});trips=trips.filter(t=>t.id!==id);storeTrips();viewAlbum('')}catch{toast('Unable to remove album.')}}
 paintStamps()
}
