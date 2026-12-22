const g=async u=>{const t=Date.now();try{const r=await fetch(u,{signal:AbortSignal.timeout(60000)});return [await r.json(),Date.now()-t]}catch(e){return [{error:e.name},Date.now()-t]}};
const [d]=await g('https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services?f=json');console.log('PROBE dot',JSON.stringify((d.services||[]).filter(s=>/addr|NAD/i.test(s.name))));
const L=[...(d.services||[]).filter(s=>/address/i.test(s.name)&&s.type==='FeatureServer').map(s=>'https://services.arcgis.com/xOi1kZaI0eWDREZv/ArcGIS/rest/services/'+s.name+'/FeatureServer'),'https://services6.arcgis.com/Do88DoK2xjTUCXd1/arcgis/rest/services/USA_NAD_Addresses/FeatureServer'];
for(const B of L){const [s]=await g(B+'?f=json');const id=s.layers?.[0]?.id??0;console.log('PROBE ==',B.split('/').slice(-2)[0],JSON.stringify(s.layers?.map(l=>[l.id,l.name])||s.error));
 const [l]=await g(B+'/'+id+'?f=json');console.log('PROBE fields',JSON.stringify(l.fields?.map(f=>f.name)));
 for(const box of ['-104.99,39.72,-104.97,39.735','-93.63,41.58,-93.61,41.595','-71.42,41.82,-71.40,41.835']){
 const [r,ms]=await g(B+'/'+id+'/query?f=json&outFields=*&resultRecordCount=300&outSR=4326&where=1%3D1&geometryType=esriGeometryEnvelope&inSR=4326&geometry='+box);
 const c={},ty={};for(const f of r.features||[]){for(const k in f.attributes)if(f.attributes[k]!==null&&f.attributes[k]!==''&&f.attributes[k]!==' ')c[k]=(c[k]||0)+1;const a=f.attributes,k=a.Addr_Type??a.building;ty[k]=(ty[k]||0)+1}
 console.log('PROBE box',ms,r.features?.length,JSON.stringify(r.error),JSON.stringify(c),JSON.stringify(ty));}}
