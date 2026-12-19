function addRegister(map){
 const box=document.createElement('details')
 box.id='register'
 box.innerHTML='<summary>More historic places nearby</summary><p>Search the National Register of Historic Places, which lists thousands of historic buildings and sites. Zoom the map in, or type a city and pick its state above. Needs internet.</p><input type="search" id="nrCity" aria-label="City for historic places" placeholder="City (optional)" maxlength="60"><button id="nrGo">Search this area</button><p id="nrMsg" role="status"></p><input type="search" id="nrFind" hidden placeholder="Filter these landmarks" aria-label="Filter these landmarks"><div id="nrRows"></div><small>Approximate locations only. Listings can include private property and former sites. <a href="https://www.nps.gov/orgs/1094/nrhp_spatialdata.htm" target="_blank" rel="noopener">NPS spatial records ↗</a></small>'
 $('usMore').after(box)
 const layer=L.featureGroup().addTo(map),city=$('nrCity'),btn=$('nrGo'),msg=$('nrMsg'),find=$('nrFind'),rows=$('nrRows')
 let items=[],seq=0,note='';const pending=new Set()
 function cancelAll(){for(const f of [...pending])f()}
 function clear(){seq++;cancelAll();layer.clearLayers();items=[];rows.replaceChildren();find.hidden=true;find.value='';msg.textContent='';btn.disabled=false}
 city.oninput=()=>{clear();btn.textContent=city.value.trim()?'Search city':'Search this area'}
 $('usState').addEventListener('change',clear)
 $('usQ').addEventListener('input',clear)
 // Only the fixed NPS endpoint can supply the callback. Its frame has an opaque origin and no parent access.
 function get(id,args){
  return new Promise((resolve,reject)=>{
   const f=document.createElement('iframe')
   f.hidden=true;f.setAttribute('sandbox','allow-scripts');f.referrerPolicy='no-referrer'
   const url='https://mapservices.nps.gov/arcgis/rest/services/cultural_resources/nrhp_locations/MapServer/'+id+'/query?'+new URLSearchParams({...args,f:'json',callback:'receive',outSR:4326,outFields:'RESNAME,NRIS_Refnum,City,State,ResType,CertDate,NARA_URL',resultRecordCount:100,orderByFields:'RESNAME,OBJECTID',maxAllowableOffset:0.0002,geometryPrecision:6})
   const timer=setTimeout(()=>finish(),16000),gen=lwGeneration()
   function finish(d){clearTimeout(timer);window.removeEventListener('message',got);f.remove();pending.delete(finish);Array.isArray(d?.features)&&gen===lwGeneration()&&lwOnline()?resolve(d):reject(Error('unavailable'))}
   pending.add(finish)
   function got(e){if(e.source===f.contentWindow&&e.origin==='null')finish(e.data)}
   window.addEventListener('message',got)
   f.srcdoc='<script>function receive(d){parent.postMessage(d,"*")}<\/script><script referrerpolicy="no-referrer" src="'+url.replaceAll('&','&amp;')+'" onerror="receive(null)"><\/script>'
   document.body.append(f)
  })
 }
 function render(){
  layer.clearLayers();rows.replaceChildren()
  let shown=0
  for(let [key,{a,g}] of items){
   const ref=a.NRIS_Refnum
   if(![a.RESNAME,a.City,a.ResType,ref].join(' ').toLowerCase().includes(find.value.toLowerCase().trim()))continue
   shown++
   const row=document.createElement('div'),title=document.createElement('button'),sub=document.createElement('small')
   title.textContent=a.RESNAME;row.dataset.ref=ref;sub.textContent=[a.City,a.State,a.ResType,/^\d{4}/.test(a.CertDate)?'Listed '+a.CertDate.slice(0,4):'',ref].filter(Boolean).join(' · ')
   row.append(title,sub);rows.append(row)
   if(/^https:\/\/catalog\.archives\.gov\/id\/\d+$/.test(a.NARA_URL)){
    const link=document.createElement('a');link.target='_blank';link.rel='noopener';link.href=a.NARA_URL;link.textContent='National Archives ↗';row.append(link)
   }
   if(/^[a-zA-Z0-9_-]{1,40}$/.test(ref)){
    const src=document.createElement('a');src.target='_blank';src.rel='noopener'
    src.href='https://mapservices.nps.gov/arcgis/rest/services/cultural_resources/nrhp_locations/MapServer/'+(g?.rings?1:0)+'/query?'+new URLSearchParams({where:"NRIS_Refnum = '"+ref.replaceAll("'","''")+"'",outFields:'RESNAME,City,State,ResType,CertDate,NRIS_Refnum',returnGeometry:false,f:'html'})
    src.textContent='Park Service record ↗';row.append(src)
   }
   const opts={color:'#953f16',fillColor:'#ffac56',fillOpacity:.8,weight:2,radius:7}
   const shape=g?.rings?L.polygon(g.rings.map(r=>r.map(([x,y])=>[y,x])),opts):Number.isFinite(g?.y)&&Number.isFinite(g?.x)?L.circleMarker([g.y,g.x],opts):null
   if(!shape){title.disabled=true;continue}
   const label=document.createElement('strong');label.textContent=a.RESNAME
   shape.addTo(layer).bindPopup(label).on('click',()=>{row.scrollIntoView({block:'nearest'});title.focus({preventScroll:true})})
   title.onclick=()=>{map.closePopup();if(g.rings)map.fitBounds(shape.getBounds(),{maxZoom:16,animate:false});else map.setView(shape.getLatLng(),16,{animate:false});shape.openPopup();$('usMap').scrollIntoView({block:'center'})}
  }
  msg.textContent=shown+' of '+items.length+' places shown · '+new Set(items.map(x=>x[1].a.NRIS_Refnum)).size+' register IDs. '+note
 }
 find.oninput=render
 city.onkeydown=e=>{if(e.key==='Enter')btn.click()}
 // Switching Online mode off cancels searches in progress and removes their frames, timers and listeners.
 addEventListener('lw-online-change',()=>{if(!lwOnline()&&(pending.size||btn.disabled||items.length)){clear();msg.textContent=navigator.onLine===false?'Offline. Reconnect for live listings. Saved guides remain available.':'Historic places search needs Online mode (Settings). Saved guides remain available.'}})
 btn.onclick=async()=>{
  clear();const token=seq,place=city.value.trim(),state=$('usState'),args={}
  if(place){
   if(!state.value){msg.textContent='Choose a state or territory above first.';return}
   if(!/^[\p{L} .’‘'-]+$/u.test(place)){msg.textContent='Enter a city name.';return}
   const quote=v=>v.toUpperCase().replaceAll("'","''")
   args.where="State = '"+quote(state.selectedOptions[0].text)+"' AND UPPER(City) = '"+quote(place)+"'"
  }else{
   if(map.getZoom()<10){msg.textContent='Zoom closer to a town or enter a city and choose a state.';return}
   args.geometry=map.getBounds().toBBoxString();args.inSR=4326;args.geometryType='esriGeometryEnvelope'
  }
  if(!lwOnline()){msg.textContent=navigator.onLine===false?'Offline. Reconnect for live listings. Saved guides remain available.':'Historic places search needs Online mode (Settings). Saved guides remain available.';return}
  btn.disabled=true;msg.textContent='Searching National Register records…'
  let results=await Promise.allSettled([get(0,args),get(1,args)])
  if(seq!==token||!lwOnline())return
  btn.disabled=false
  const data=results.filter(r=>r.status==='fulfilled').map(r=>r.value)
  if(!data.length){msg.textContent='Live search unavailable. Retry or browse the saved park guides below.';return}
  const unique=new Map()
  for(let d of data)for(let f of d.features){let a=f.attributes;
   if(!a?.RESNAME||!a.NRIS_Refnum)continue
   const g=f.geometry,ref=String(a.NRIS_Refnum).trim()
   // NPGallery 70000143 is Estudillo House in Old Town. Exclude the conflicting Riverside County point.
   if(ref==='70000143'&&g?.y>33.7&&g?.y<33.9&&g.x> -117.05&&g.x< -116.9)continue
   if(ref==='05000072')a.RESNAME=a.RESNAME.replace('Walker Scoot','Walker Scott')
   const valid=([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x)<=180&&Math.abs(y)<=90
   const shape=g?.rings?.length&&g.rings.every(r=>r.length>=3&&r.every(valid))||valid([g?.x,g?.y])?g:null
   const key=ref+'|'+a.RESNAME.trim().toLowerCase(),old=unique.get(key)
   if(!old||!old.g)unique.set(key,{a:{...a,NRIS_Refnum:ref},g:shape})
   else if(shape?.rings&&old.g.rings)old.g.rings.push(...shape.rings)
   else if(shape?.rings)old.g=shape
  }
  items=[...unique].sort((a,b)=>a[1].a.RESNAME.localeCompare(b[1].a.RESNAME))
  note=(place||'Last searched map area')+'. '+(data.length<2?'Partial results. One layer unavailable. ':'')+(data.some(d=>d.exceededTransferLimit)?'First 100 per layer. Zoom closer and clear the city to narrow the area.':'')
  find.hidden=!items.length;render()
  if(place&&layer.getBounds().isValid())map.fitBounds(layer.getBounds(),{maxZoom:15,animate:false,padding:[15,15]})
 }
}
