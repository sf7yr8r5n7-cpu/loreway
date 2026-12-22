const B='https://services.arcgis.com/xOi1kZaI0eWDREZv/arcgis/rest/services/Address_Points_from_National_Address_Database/FeatureServer';
const g=async u=>{const t=Date.now();try{const r=await fetch(u,{signal:AbortSignal.timeout(60000)});return [await r.json(),Date.now()-t]}catch(e){return [{error:e.name},Date.now()-t]}};
const [s]=await g(B+'?f=json');console.log('PROBE layers',JSON.stringify(s.layers?.map(l=>[l.id,l.name])||s.error));const id=s.layers?.[0]?.id??0;
const [l]=await g(B+'/'+id+'?f=json');console.log('PROBE fields',JSON.stringify(l.fields?.map(f=>f.name)),l.maxRecordCount,JSON.stringify(l.indexes?.map(i=>i.fields)));
const q=(w,x)=>B+'/'+id+'/query?f=json&outFields=*&resultRecordCount=200&returnGeometry=true&outSR=4326&where='+encodeURIComponent(w)+(x||'');
const [r,ms]=await g(q('1=1','&geometryType=esriGeometryEnvelope&inSR=4326&geometry=-104.99,39.72,-104.97,39.735'));
const c={};for(const f of r.features||[])for(const k in f.attributes)if(f.attributes[k]!==null&&f.attributes[k]!=='')c[k]=(c[k]||0)+1;
console.log('PROBE box',ms,r.features?.length,JSON.stringify(r.error),JSON.stringify(c));
const ty={};for(const f of r.features||[]){const a=f.attributes,k=a.Addr_Type??a.addr_type;ty[k]=(ty[k]||0)+1}console.log('PROBE types',JSON.stringify(ty));
// shape of a public building's duplicate results
const [p]=await g('https://photon.komoot.io/api/?limit=5&lang=en&bbox=-125,24.3,-66.9,49.5&q='+encodeURIComponent('600 E Grand Ave, Chicago, IL 60611'));
for(const f of p.features||[])console.log('PROBE navy',JSON.stringify([f.properties,f.geometry.coordinates]));
