const $=id=>document.getElementById(id), N=stories.length;
let prefs={role:"Passenger",voice:"auto",speed:"1",depth:"full"};
let visited=new Set(), current=0, active=false, sim=false, GPS=false, watch=null, speech=null, audio=null, playing=false, pulse=null, token=0, timer=null, voices=[], triggered=new Set(), view="home";
try{prefs={...prefs,...JSON.parse(localStorage.getItem("lorewayV2Prefs")||"{}")};let old=JSON.parse(localStorage.getItem((statewide?"caVisited":"lorewayV2Visited"))||"null");if(statewide&&!old)visited=new Set();else if(old)visited=new Set(old);else{let titles=["Water that built a city","The road of three flags","A landscape made for the movies","Remembering Manzanar","The valley before the highway"];visited=new Set(JSON.parse(localStorage.getItem("lorewayVisited")||"[]").map(i=>titles[i]).filter(Boolean))}}catch(e){}
prefs.mode=prefs.trivia===true?"interactive":"story";
function save(){try{localStorage.setItem("lorewayV2Prefs",JSON.stringify(prefs));localStorage.setItem((statewide?"caVisited":"lorewayV2Visited"),JSON.stringify([...visited]))}catch(e){}}
// ---- Online mode (M01b): one accessor for every network feature. prefs.online===false means the user switched it off. ----
function lwOnlinePref(){return prefs.online!==false}
function lwOnline(){return lwOnlinePref()&&navigator.onLine!==false}
// Every change (off, on, connection lost/back) starts a new generation: replies to older requests are discarded, and requests still running are aborted when going offline.
let lwGen=0;const lwPending=new Set();
function lwNotify(){lwGen++;if(!lwOnline()){for(const c of lwPending)c.abort();lwPending.clear()}window.dispatchEvent(new CustomEvent('lw-online-change',{detail:{online:lwOnline()}}))}
function lwGeneration(){return lwGen}
// fetch JSON from a third-party service, only in Online mode; rejects if aborted, failed or stale.
function lwFetchJSON(url){if(!lwOnline())return Promise.reject(Error('offline'));const gen=lwGen,c=new AbortController();lwPending.add(c);
 return fetch(url,{signal:c.signal}).then(r=>r.json()).then(j=>{if(gen!==lwGen||!lwOnline())throw Error('stale');return j}).finally(()=>lwPending.delete(c))}
function lwSetOnline(v){prefs.online=!!v;save();lwNotify()}
function lwRemote(u){return /^https?:\/\//i.test(u||'')&&!(location.origin!=='null'&&String(u).startsWith(location.origin+'/'))}
// Keeps a Leaflet map's background tiles in step with Online mode. make() builds the tile layer; default is OpenStreetMap.
function lwBaseTiles(map,make){let layer=null,mk=make||(()=>L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors'}));
 const sync=()=>{const on=lwOnline();if(on&&!layer){layer=mk();layer.addTo(map);layer.bringToBack&&layer.bringToBack()}else if(!on&&layer){map.removeLayer(layer);layer=null}map.getContainer().classList.toggle('lwNoTiles',!on)};
 addEventListener('lw-online-change',sync);sync();return{sync,setMake(f){mk=f;if(layer){map.removeLayer(layer);layer=null}sync()}}}
// Calmer, smoother map handling for every map (owner request, #11; tuned in #17): animated zoom in three-quarter steps, scroll/trackpad
// about three-quarters of a level per notch, pinch that settles on quarter levels, and drag "flings" that slow down instead of crossing the country.
function lwReduced(){return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}
// Every map registers itself (tests use window.lwMaps). With reduced motion, programmatic moves (fit to a route, jump to a place,
// keyboard and popup pans) happen instantly too: setView/panBy are forced to animate:false and flyTo becomes a plain jump.
if(window.L&&L.Map&&!L.Map.__lw){L.Map.addInitHook(function(){(window.lwMaps=window.lwMaps||[]).push(this);if(!lwReduced())return;const m=this,still=o=>Object.assign({},o,{animate:false});
 const sv=m.setView,pb=m.panBy;m.setView=function(c,z,o){return sv.call(this,c,z,still(o))};m.panBy=function(off,o){return pb.call(this,off,still(o))};
 m.flyTo=function(c,z,o){return this.setView(c,z,o)};m.flyToBounds=function(b,o){return this.fitBounds(b,o)}});L.Map.__lw=true}
function lwMapFeel(extra){const move=!lwReduced(); // no animation if the device asks for reduced motion
 return Object.assign({zoomAnimation:move,fadeAnimation:move,markerZoomAnimation:move,zoomSnap:0.25,zoomDelta:0.75,
 wheelPxPerZoomLevel:110,wheelDebounceTime:60,inertia:move,inertiaDeceleration:3400,inertiaMaxSpeed:1200,easeLinearity:0.2,
 bounceAtZoomLimits:false,worldCopyJump:false,maxBounds:[[-85,-210],[85,210]],maxBoundsViscosity:0.9,minZoom:2},extra||{})}
// ---- GPS and playback sessions (M01d) ----
// One narration at a time: a player claims the speaker before it starts, and every other player's stop function runs.
const lwStops={};function lwClaim(owner){for(const k in lwStops)if(k!==owner)try{lwStops[k]()}catch(e){}}
// One location helper for every GPS player. It ignores inaccurate and out-of-date fixes, keeps watching through a timeout or
// a lost signal, stops for good when permission is denied, and drops any callback that arrives after stop().
// Positions are only compared on the device; nothing here stores or sends them. Malformed fixes (non-finite or out-of-range
// coordinates, missing or negative accuracy) are never passed on. fix(coords, measuredAt) gets the time the fix was measured.
// o.strict (Highway 395 journey map): a fix also needs a real measurement time that isn't in the future.
const LW_DENIED='Location permission is off for Loreway, so stories can’t follow where you are. Allow location for this site in your browser settings';
const LW_SEARCHING='Searching for GPS signal… stories continue when your location is found.';
const LW_INVALID='Waiting for a valid location…';
let lwGeoLive=0;
function lwWatch(o){const g=navigator.geolocation;if(!g){o.unavailable&&o.unavailable();return null}
 let id=null,alive=true;lwGeoLive++;
 const h={stop(){if(!alive)return;alive=false;lwGeoLive--;if(id!==null)g.clearWatch(id);id=null}};
 id=g.watchPosition(p=>{if(!alive)return;const c=p&&p.coords||{},ts=Number(p&&p.timestamp),at=Number.isFinite(ts)&&ts>0?ts:Date.now(),age=Date.now()-at;
  if(!(Number.isFinite(c.latitude)&&Number.isFinite(c.longitude)&&Math.abs(c.latitude)<=90&&Math.abs(c.longitude)<=180&&Number.isFinite(c.accuracy)&&c.accuracy>=0))return o.wait&&o.wait(LW_INVALID);
  if(o.strict&&!(ts>0&&ts<=Date.now()+5000))return o.wait&&o.wait(LW_INVALID);
  if(!(c.accuracy<=(o.accuracy||1000)))return o.wait&&o.wait('Waiting for a more accurate location…');
  if(age>(o.maxAge||120000))return o.wait&&o.wait('Waiting for a fresh location…');
  o.fix(c,at)},
  e=>{if(!alive)return;if(e&&e.code===1){h.stop();o.denied&&o.denied()}else o.lost&&o.lost(LW_SEARCHING)},
  {enableHighAccuracy:!!o.high,maximumAge:30000,timeout:o.timeout||20000});
 if(!alive&&id!==null)g.clearWatch(id); // denied synchronously
 return h}
// A web page can't track location in the background: phones pause it when the screen locks or another app is in front.
// If that happened during a GPS session, say so when the person comes back.
let lwAway=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){lwAway=lwGeoLive?Date.now():0;return}
 if(lwAway&&lwGeoLive&&Date.now()-lwAway>3000)toast('Loreway was in the background, so GPS was paused and stories you passed may have been missed. Keep Loreway open on screen while you travel.');lwAway=0});
// Photos that change on tap: also focusable and operable with Enter/Space when there is more than one (M01e).
function lwTapKeys(el,n,label){if(n>1){el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',label||'Next photo');el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}}}else{el.removeAttribute('tabindex');el.removeAttribute('role');el.removeAttribute('aria-label');el.onkeydown=null}}
Object.assign(window,{lwTapKeys,lwOnline,lwOnlinePref,lwSetOnline,lwRemote,lwBaseTiles,lwMapFeel,lwFetchJSON,lwGeneration,lwWatch,lwClaim,lwStops});addEventListener('online',lwNotify);addEventListener('offline',lwNotify);
let toastTimer;function toast(s){$("toast").textContent=s;$("toast").style.display="block";clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").style.display="none",4500)}
function safe(){return prefs.role==="Driver"||prefs.role==="Cycling"}
let tripEpoch=0;function go(target){if(view==="america"){window.stopUS?.();if(target!=="america")window.cancelNear?.(false)}if(target==="america")setTimeout(()=>window.openUS?.(),0);if(view==="route"&&target!=="route")window.stopRoute?.();if(target==="route")setTimeout(()=>window.openRoute?.(),0);if(target==="modes")setTimeout(()=>window.openModes?.(),0);if(target==="home"&&location.hash==="#journey")history.replaceState(null,"",location.pathname+location.search);if(active&&safe()&&target!=="tour"){toast("End the tour when safely stopped.");return}if(view==="passbook"&&target!=="passbook")viewAlbum("");if((view==="setup"||view==="settings")&&target!==view)stopSound();if(view==="trails"&&target!=="trails"){stopWalk();$("camp").querySelectorAll("video").forEach(v=>v.pause())}cancelMic();if(target!=="tour"&&!(active&&safe()))clearMedia();if(view==="practice"&&target!=="practice"){$("trivia").hidden=true;$("visuals").prepend($("trivia"))}if(view==="tour"&&target!=="tour"&&!safe())endSession(false);if(active&&safe()&&target!=="tour"){toast("End the tour when safely stopped before using visual features.");return}view=target;document.querySelectorAll(".view").forEach(v=>v.hidden=v.id!==target);document.querySelectorAll(".nav").forEach(v=>v.classList.toggle("active",v.dataset.view===target));document.body.classList.toggle("safety",safe()&&target==="tour");window.scrollTo({top:0,behavior:"instant"});if(target==="chapters")requestAnimationFrame(()=>{draw();roadMap()});if(target==="tour")renderStory()}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
function renderRole(){
 $('openHike').hidden=!(confirmed&&prefs.role==='Walking'&&solo===null);micUI();$('begin').disabled=!confirmed;
 document.querySelectorAll('[data-role]').forEach(b=>{const on=confirmed&&b.dataset.role===prefs.role;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on))});
 $('modeHint').textContent=!confirmed?'':safe()?'Set up before moving. Images stay hidden.':'';
 $('modeHint').hidden=!$('modeHint').textContent;
}
document.querySelectorAll("[data-role]").forEach(b=>b.onclick=()=>{cancelMic();voiceReady=false;confirmed=true;prefs.role=b.dataset.role;save();renderRole()});
function voiceRank(v){const n=v.name;
 if(/\b(premium|neural|natural)\b/i.test(n))return 6;
 if(/\b(enhanced|siri)\b/i.test(n))return 5;
 if(/online/i.test(n)&&/microsoft/i.test(n))return 5;
 if(/^google (us|uk) english/i.test(n))return 4;
 if(/\b(ava|zoe|samantha|allison|susan|evan|nathan|tom|joelle|noelle|serena|daniel|karen|moira|tessa|kate|aaron|nicky)\b/i.test(n))return 3;
 return 1}
function curated(list){
 const seen=new Set();
 return list.filter(v=>/^en(-|_|$)/i.test(v.lang)&&v.voiceURI&&
 !/bells|bad news|boing|organ|whisper|trinoids|zarvox|jester|cellos|bubbles|wobble|superstar|good news|hysterical|junior|bahh|albert|fred\b|ralph|novelty|robot|compact|eloquence|grandma|grandpa|rocko|shelley|sandy|flo\b|reed\b|eddy/i.test(v.name))
 .sort((a,b)=>voiceRank(b)-voiceRank(a)||Number(b.lang==='en-US')-Number(a.lang==='en-US')||Number(b.localService===false)-Number(a.localService===false)||a.name.localeCompare(b.name))
 .filter(v=>{const key=v.name+'|'+v.lang;if(seen.has(key))return false;seen.add(key);return true});
}
function chunkSpeech(t){const out=[];for(const para of t.split(/\n\s*\n/)){const sents=para.trim().split(/(?<=[.!?])\s+(?=[A-Z"'(])/);let cur='';for(const x of sents){if(cur&&(cur.length+x.length>220)){out.push(cur);cur=x}else cur=cur?cur+' '+x:x}if(cur)out.push(cur)}return out.filter(Boolean)}
window.chunkSpeech=chunkSpeech;
function splitSents(p){const out=[];let start=0;const re=/[.!?]["')\]]?\s+(?=[A-Z0-9"'(])/g;let m;while((m=re.exec(p))){const w=(p.slice(start,m.index+1).match(/(\S+)$/)||[''])[0];if(/^(St|Mt|Ft|Dr|Mr|Mrs|Ms|Jr|Sr|Gen|Col|Lt|Capt|Sgt|Rev|Gov|Sen|Rep|Pres|No|vs|etc|U\.S|D\.C|[A-Z])\.$/.test(w))continue;out.push(p.slice(start,m.index+m[0].trimEnd().length).trim());start=m.index+m[0].length}const rest=p.slice(start).trim();if(rest)out.push(rest);return out}
function sentenceParts(t){const out=[];const paras=String(t).split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);paras.forEach((para,pi)=>{const sents=splitSents(para);let buf='';const flush=g=>{if(buf){out.push({t:buf,gap:g});buf=''}};sents.forEach((x,si)=>{buf=buf?buf+' '+x:x;if(buf.length<40&&si<sents.length-1)return;flush(si===sents.length-1?(pi===paras.length-1?0:700):260)})});return out}
let seqCtl=null,tourSeq=null; // tourSeq: the California tour's current narration sequence
function speakSeq(text,o={}){if(seqCtl)seqCtl.cancel();const parts=sentenceParts(text),total=parts.reduce((n,p)=>n+p.t.length+1,0)||1;let i=Math.max(0,Math.min(o.from|0,parts.length)),base=parts.slice(0,i).reduce((n,p)=>n+p.t.length+1,0),stopped=false,held=false,t=null,first=true,uid=0;
 // The sequence keeps its own state: playing through the gaps between sentences, and held while paused. The engine's
 // speaking flag is false in those gaps, so it can't be used to decide between pause and restart. at(): the sentence
 // speaking now (or next). pause() cancels the current sentence and resume() says it again; callbacks from an
 // utterance that was cancelled or paused are ignored (uid).
 const ctl={cancel(){stopped=true;uid++;clearTimeout(t);if(seqCtl===ctl)seqCtl=null},at:()=>i,get held(){return held},get live(){return !stopped},
  pause(){if(stopped||held)return;held=true;uid++;clearTimeout(t);try{window.speechSynthesis.cancel()}catch(e){}},
  resume(){if(stopped||!held)return;held=false;next()}};
 seqCtl=ctl;
 const next=()=>{if(stopped||held)return;if(window.speechSynthesis.paused){t=setTimeout(next,300);return}if(i>=parts.length){stopped=true;if(seqCtl===ctl)seqCtl=null;o.onend&&o.onend();return}
  const my=++uid,p=parts[i],u=new SpeechSynthesisUtterance(p.t);if(o.voice){u.voice=o.voice;u.lang=o.voice.lang}else u.lang='en-US';u.rate=o.rate||.95;u.pitch=1;
  u.onstart=()=>{if(my!==uid)return;if(first){first=false;o.onstart&&o.onstart()}};
  u.onboundary=e=>{if(my===uid&&e.charIndex&&o.onprogress)o.onprogress((base+e.charIndex)/total)};
  u.onend=()=>{if(my!==uid||stopped)return;base+=p.t.length+1;i++;o.onprogress&&o.onprogress(base/total);t=setTimeout(next,p.gap)};
  u.onerror=e=>{if(my!==uid||stopped||e.error==='interrupted'||e.error==='canceled')return;stopped=true;o.onerror&&o.onerror(e)};
  speech=u;window.speechSynthesis.speak(u)};
 next();return ctl}
window.speakSeq=speakSeq;window.stopSeq=()=>{if(seqCtl)seqCtl.cancel()};
// Online speech (M01b): a voice is offline-safe only if the browser says localService===true. Other voices may send text to an online speech service.
function lwLocalVoice(v){return !!v&&v.localService===true}
function selectVoice(){const ok=v=>lwOnline()||lwLocalVoice(v);const pick=voices.find(v=>v.voiceURI===prefs.voice);if(pick&&ok(pick))return pick;return voices.find(ok)||null}
function loadVoices(){voices=curated(window.speechSynthesis?.getVoices()||[]);
micUI();let en=voices;for(let id of ["voiceSettings","voiceSetup"]){let s=$(id);s.replaceChildren();let opt=(val,txt)=>{let o=document.createElement("option");o.value=val;o.textContent=txt;s.append(o)};if(en.length)opt("auto","Automatic · "+en[0].name+"");en.forEach(v=>opt(v.voiceURI,v.name+" · "+v.lang+(v.localService===false?" · needs internet":"")));if(!en.length)opt("recorded",statewide?"Backup audio · synthetic":"Recorded preview · synthetic");s.value=[...s.options].some(o=>o.value===prefs.voice)?prefs.voice:s.options[0].value}$("voiceNote").textContent=en.length?"Voices marked Premium, Enhanced or Natural sound the most human. Loreway picks the best one installed automatically.":statewide?"A synthetic recording plays when device narration is unavailable.":"No matching device voices yet. Only synthetic preview audio is available."}
for(let id of ["voiceSettings","voiceSetup"])$(id).onchange=e=>{prefs.voice=e.target.value;save();loadVoices();stopSound()}
if("speechSynthesis" in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices}else loadVoices();
$("speed").value=prefs.speed;$("speedLabel").textContent=Number(prefs.speed).toFixed(1)+"×";$("speed").oninput=e=>{prefs.speed=e.target.value;$("speedLabel").textContent=Number(prefs.speed).toFixed(1)+"×";save()};$("depth").value=prefs.depth;$("depth").onchange=e=>{prefs.depth=e.target.value;save();renderStory()};
function state(status){$("play").textContent=playing?"❚❚":"▶";$("play").setAttribute("aria-label",playing?"Pause narration":"Play narration");$("wave").classList.toggle("playing",playing);if(status)$("status").textContent=status}
let waiting=[],between=false;
function playWaiting(){
 if(!GPS||between||playing||speech||audio||(tourSeq&&tourSeq.held)||!waiting.length)return;
 const i=waiting.shift();triggered.add(i);setChapter(i,true)
}
function stopSound(){bindPlay();$("localTrack").hidden=true;cancelMic();between=false;$("trivia").hidden=true;token++;playing=false;clearInterval(pulse);clearTimeout(timer);if(audio){audio.pause();audio=null}if(seqCtl)seqCtl.cancel();if("speechSynthesis" in window)speechSynthesis.cancel();speech=null;state("Ready")}
lwStops.tour=()=>{if(speech||audio||playing||between)stopSound()};
lwStops.trail=()=>{if(typeof trailSound!=='undefined'&&trailSound&&!trailSound.paused){trailSound.pause();$('walkPause').textContent='Resume'}};
function completed(i){unlock(i);let before=visited.size;visited.add(stories[i].title);save();renderProgress();renderList();if(before<N&&visited.size===N)toast("Badge earned: " + (statewide?"California Explorer":"Eastern Sierra Explorer") + "!")}
function done(i,me){if(me!==token)return;playing=false;audio=null;speech=null;clearInterval(pulse);$("audioProgress").style.width="100%";completed(i);state("Chapter complete");if(!safe())document.querySelector(".player").animate?.([{opacity:.84},{opacity:1}],350);between=true;interlude(i,()=>{between=false;if(GPS){playWaiting();return}if(active&&sim&&i<N-1){state("Next chapter shortly");timer=setTimeout(()=>setChapter(i+1,true),2400)}else if(active&&sim){sim=false;active=safe();$("sessionMode").textContent="Complete";toast("Journey complete. See your discoveries.")}})}
let readyKey='',readyURL='',pendingKey='';
function keyFor(i){return (statewide?'ca-':'v2-')+i+'-'+(prefs.depth==='short'?'short':'full')}
function supplyTrack(key,data){
 if(key!==pendingKey)return;
 if(readyURL)URL.revokeObjectURL(readyURL);
 readyURL=URL.createObjectURL(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'audio/mpeg'}));readyKey=key;pendingKey='';
}
function prepareTrack(i){
 const key=keyFor(i);if(readyKey===key){pendingKey='';return}if(pendingKey===key)return;
 pendingKey=key;const s=document.createElement('script');s.src='voice/'+key+'.js';
 s.onerror=()=>{if(pendingKey===key)pendingKey='';s.remove()};s.onload=()=>s.remove();document.head.append(s)
}
function audioPreview(i,sample=false,manual=false){
 lwClaim('tour');const me=++token,key=keyFor(i),el=$('localTrack');audio=el;
 el.hidden=sample||safe()||!manual;
 const valid=()=>me===token&&el===audio;
 function failed(){
 if(!valid())return;
 playing=false;state('Audio unavailable · Retry recording');el.hidden=safe()||sample;
 toast('Unable to start audio. Try the recording controls or reopen in Safari.');
 }
 el.onpause=()=>{if(valid()&&!sample&&!el.ended){playing=false;state('Paused')}};
 el.ontimeupdate=()=>{if(valid()&&!sample&&el.duration)$('audioProgress').style.width=100*el.currentTime/el.duration+'%'};
 el.onended=()=>{if(!valid())return;el.hidden=true;if(sample){audio=null;return}done(i,me)};
 el.onplaying=()=>{if(valid()&&!sample){playing=true;state('Playing recording')}};
 el.onerror=failed;
 el.src=sample?(statewide?'audio/ca-'+i+'-short.mp3':'audio/voice-sample.mp3'):readyKey===key?readyURL:'audio/'+key+'.mp3';
 el.muted=false;el.playbackRate=Number(prefs.speed)||1;
 if(!sample)state('Loading recording…');
 el.play().catch(()=>{if(!valid())return;if(el.currentSrc!==readyURL&&readyKey===key&&!sample){el.src=readyURL;el.play().catch(failed)}else failed()})
}
$('directListen').onclick=()=>{stopSound();audioPreview(current,false,true)};
function playStory(){stopSound();lwClaim('tour');let i=current;let st=stories[i];$("audioProgress").style.width="0%";if(!voices.length&&window.speechSynthesis)loadVoices();if(!voices.length||!selectVoice()||(prefs.voice==="auto"&&(/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1))){audioPreview(i);return}if(!("speechSynthesis" in window)){state("Voice unavailable");toast("This browser doesn't support device narration. Use a different browser or choose the basic recorded preview.");return}let me=++token;const full=prefs.depth==="short"?st.short:st.text;let v=selectVoice(),started=false;
function fallback(){
 if(me!==token)return;
 token++;clearTimeout(timer);if(seqCtl)seqCtl.cancel();speech=null;playing=false;speechSynthesis.cancel();audioPreview(i)
}
playing=true;state("Starting voice");const check=()=>{if(me!==token||started)return;if(tourSeq&&tourSeq.held){timer=setTimeout(check,3200);return}fallback()};timer=setTimeout(check,3200); // a voice that never starts falls back to the recording, but not while paused
try{tourSeq=speakSeq(full,{voice:v,rate:Number(prefs.speed)*.95,onstart:()=>{if(me===token){started=true;clearTimeout(timer);playing=true;state("Narrating")}},onprogress:f=>{if(me===token){started=true;$("audioProgress").style.width=Math.min(98,f*100)+"%"}},onend:()=>{if(me!==token)return;if(started)done(i,me);else fallback()},onerror:()=>fallback()})}catch{fallback()}}
function audition(){stopSound();lwClaim('tour');if(!voices.length||!selectVoice()){audioPreview(solo??current,true);toast(voices.length?"No offline device voice: playing the basic recorded sample.":"Playing basic recorded sample.");return}if(!("speechSynthesis" in window)){toast("Device voice is not available in this browser.");return}let u=new SpeechSynthesisUtterance(stories[solo??current].short.split(/(?<=[.!?])\s+/).slice(0,2).join(" "));u.rate=Number(prefs.speed)*.95;let v=selectVoice();if(v){u.voice=v;u.lang=v.lang}let sampleToken=token;u.onerror=()=>sampleToken===token&&toast("Device voice could not play here. Try another installed voice or browser.");speechSynthesis.speak(u)}
// Central speech gate: every utterance in the app goes through speechSynthesis.speak, so it is checked here.
// Offline, only an explicitly local voice may speak; otherwise the utterance fails with error 'lw-offline' and callers fall back.
let lwSpeechRemote=false;
if(window.speechSynthesis&&!speechSynthesis.__lw){const raw=speechSynthesis.speak.bind(speechSynthesis);
 speechSynthesis.speak=u=>{if(!lwOnline()&&!lwLocalVoice(u&&u.voice)){setTimeout(()=>{try{u.onerror&&u.onerror({error:'lw-offline',utterance:u})}catch(e){}},0);return}lwSpeechRemote=!lwLocalVoice(u&&u.voice);raw(u)};speechSynthesis.__lw=true}
addEventListener('lw-online-change',()=>{if(lwOnline()||!window.speechSynthesis)return;if(lwSpeechRemote&&(speechSynthesis.speaking||speechSynthesis.pending||seqCtl)){
 if(seqCtl)seqCtl.cancel();speechSynthesis.cancel();window.stopUS?.();window.stopRouteVoice?.();if(view==='tour'||view==='setup'||view==='settings')stopSound();lwSpeechRemote=false;
 toast("Narration stopped: that voice needs the internet. Pick a voice that isn't marked “needs internet” in Settings to listen offline.")}});
$("sampleSetup").onclick=audition;$("sampleSettings").onclick=audition;
function bindPlay(){$("play").onclick=()=>{if(audio&&audio.error){stopSound();audioPreview(current,false,true);return}if(audio){if(!audio.paused){audio.pause();playing=false;state("Paused")}else{const player=audio,stamp=token;player.play().then(()=>{if(player===audio&&stamp===token){playing=true;state("Playing recording")}}).catch(()=>{if(stamp===token){stopSound();audioPreview(current,false,true)}})}return}if(tourSeq&&tourSeq.live){if(tourSeq.held){lwClaim('tour');tourSeq.resume();playing=true;state("Narrating")}else{tourSeq.pause();playing=false;state("Paused")}return}if(speech&&"speechSynthesis" in window&&speechSynthesis.speaking){if(speechSynthesis.paused){speechSynthesis.resume();playing=true;state("Narrating")}else{speechSynthesis.pause();playing=false;state("Paused")}return}playStory()}}bindPlay();
function setChapter(i,autoplay){stopSound();current=Math.max(0,Math.min(N-1,i));renderStory();if(autoplay)playStory()}
$("prev").onclick=()=>setChapter(current-1,active&&sim);$("next").onclick=()=>setChapter(current+1,active&&sim);
function renderStory(){if(view==="tour")prepareTrack(current);$("surprise").hidden=true;showMedia();let s=stories[current];$("moreRefs").innerHTML=(s.refs||[]).map(([label,url])=>trailLink(url,label)).join("");$("chapterNo").textContent="CHAPTER "+(current+1)+" OF "+N;$("chapterTitle").textContent=s.title;$("chapterPlace").textContent=s.place;$("storyText").textContent=prefs.depth==="short"?s.short:s.text;$("source").textContent="Source: "+s.source;$("source").href=s.url;$("source2").hidden=!s.url2;$("source2").textContent=s.source2?"Additional source: "+s.source2:"";$("source2").href=s.url2||"#";$("questions").replaceChildren();$("answer").hidden=true;s.qa.forEach(([q,a])=>{let b=document.createElement("button");b.textContent=q;b.onclick=()=>{$("answer").textContent=a;$("answer").hidden=false};$("questions").append(b)});$("audioProgress").style.width="0%";if(!window.lwJourney?.owns())$("sessionMode").textContent=GPS?"● Live GPS":sim?"Simulated · no GPS":"Chapter preview";renderProgress();window.lwJourney?.chapter(current,GPS?reachedSet():null)}
function reachedSet(){return new Set([...triggered,...waiting])} // stories played or queued in this GPS session (journey map pilot)
function renderProgress(){let n=stories.filter(s=>visited.has(s.title)).length;awards(n);$("countTour").textContent=n+" / "+N+" discovered";$("journalCount").textContent=n+" of "+N+" chapters";$("journalBar").style.width=n/N*100+"%";$("journalText").textContent=n===N?"Journey complete.":"Your next story is waiting.";$("badgeTitle").textContent=n===N?"" + (statewide?"California Explorer":"Eastern Sierra Explorer") + " — earned!":"" + (statewide?"California Explorer":"Eastern Sierra Explorer") + ""}
function renderList(){let l=$("chapterList");l.replaceChildren();stories.forEach((s,i)=>{let b=document.createElement("button");b.className="chapter-row";let number=document.createElement("span");number.className="number";number.textContent=String(i+1).padStart(2,"0");let w=document.createElement("span");let t=document.createElement("strong");t.textContent=s.title;let p=document.createElement("small");p.textContent=s.place+" · "+s.tag+(s.stop?" · Optional stop":"");w.append(t,p);let end=document.createElement("span");end.className="end";end.textContent=visited.has(s.title)?"✓":"›";b.append(number,w,end);b.onclick=()=>{setupTour(i)};l.append(b)})}
function endSession(show=true){tripEpoch++;confirmed=false;voiceReady=false;clearMedia();stopSound();active=false;sim=false;GPS=false;if(watch){watch.stop();watch=null}window.lwJourney?.stop();document.body.classList.remove("safety");$("gpsStatus").textContent="";if(show)go("home")}
$("endTour").onclick=()=>endSession();$("startHome").onclick=()=>{setupTour()};$("browseFromTour").onclick=()=>{endSession(false);go("chapters")};$("resetJournal").onclick=()=>{if(!confirm("Clear story and quiz progress for this collection and all hidden finds? Trip albums will stay."))return;wins.clear();visited.clear();found=[];keep("fieldFinds",[]);shelf();save();renderProgress();renderList();toast("Local progress reset")};
function miles(a,b,c,d){let r=Math.PI/180,x=(c-a)*r,y=(d-b)*r,t=Math.sin(x/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)**2;return 3959*2*Math.atan2(Math.sqrt(t),Math.sqrt(1-t))}
$("begin").onclick=()=>{stopSound();if(!confirmed)return;if(solo!==null){current=solo;active=true;sim=GPS=false;window.lwJourney?.stop();go("tour");state("Ready · Tap play");return}current=0;active=true;sim=$("runMode").value==="sim";GPS=!sim;triggered.clear();waiting=[];go("tour");renderStory();if(safe()&&prefs.mode==="interactive")$("gpsStatus").textContent="Audio trivia active.";if(sim){$("gpsStatus").textContent="Preview simulation plays each chapter sequentially.";window.lwJourney?.start({mode:"sim",driver:safe(),current});playStory();return}if(!navigator.geolocation){toast("Location isn’t available in this browser, so stories can’t follow where you are. Choose “Play in order”.");setupTour();$("runMode").value="sim";$("runMode").onchange();return}$("gpsStatus").textContent="Waiting for location permission…";const trip=++tripEpoch;if(watch){watch.stop();watch=null}window.lwJourney?.start({mode:"gps",driver:safe()});
 const mine=()=>trip===tripEpoch&&GPS;
 watch=lwWatch({accuracy:1000,maxAge:statewide?undefined:45000,strict:!statewide, // Highway 395 pilot: a fix measured more than 45 s ago never triggers a story
  fix:(c,at)=>{if(!mine())return;let dists=stories.map(s=>miles(c.latitude,c.longitude,s.lat,s.lon)), candidates=dists.map((dist,i)=>({dist,i})).filter(v=>v.dist<(stories[v.i].radius||3)&&!triggered.has(v.i)).sort((a,b)=>a.dist-b.dist);if(!window.lwJourney?.owns())$("gpsStatus").textContent="Live GPS · "+Math.min(...dists).toFixed(1)+" miles to the nearest story checkpoint.";for(const {i} of candidates)if(!waiting.includes(i))waiting.push(i);playWaiting();window.lwJourney?.fix(c,at,reachedSet())},
  wait:m=>{if(mine()){if(!window.lwJourney?.owns())$("gpsStatus").textContent=m;window.lwJourney?.wait(m)}},lost:m=>{if(mine()){if(!window.lwJourney?.owns())$("gpsStatus").textContent=m;window.lwJourney?.lost(m)}},
  denied:()=>{if(trip!==tripEpoch)return;watch=null;GPS=false;if(!window.lwJourney?.owns()){$("sessionMode").textContent="GPS off";$("gpsStatus").textContent=LW_DENIED+", or end this tour and choose “Play in order”."}toast("Location permission is off for Loreway.");window.lwJourney?.denied()}})};
// Journey map pilot: after location was refused, a passenger can switch the same tour to playing in order (never offered in Driver or Cycling mode).
window.lwInOrderInstead=()=>{if(!active||GPS||sim||safe())return;tripEpoch++;if(watch){watch.stop();watch=null}waiting=[];sim=true;stopSound();$("gpsStatus").textContent="Playing the stories in order. Not using your location.";renderStory();window.lwJourney?.start({mode:"sim",driver:false,current});playStory()};
function draw(){let c=$("map");if(!c.clientWidth)return;if(statewide)return californiaMap(c);let w=c.clientWidth,h=c.clientHeight,r=window.devicePixelRatio||1;c.width=w*r;c.height=h*r;let ctx=c.getContext("2d");ctx.scale(r,r);ctx.fillStyle="#eef1f5";ctx.fillRect(0,0,w,h);ctx.strokeStyle="#d1d9e3";ctx.lineWidth=.75;for(let j=0;j<24;j++){ctx.beginPath();for(let x=0;x<=w;x+=5){let y=j*20+Math.sin(x/55+j*.61)*13+Math.cos(x/110+j*.8)*14;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}let project=(lon,lat)=>[w*.23+(lon+118.5)/.8*w*.45,h-24-(lat-34.0)/3.5*(h-50)];let points=stories.map(s=>project(s.lon,s.lat));pins=points;let main=points.filter((p,i)=>i!==13);for(let [width,color] of [[8,"white"],[4,"#126d80"]]){ctx.beginPath();main.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke()}ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(...points[12]);ctx.lineTo(...points[13]);ctx.strokeStyle="#8c99b9";ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([]);points.forEach(([x,y],i)=>{ctx.beginPath();ctx.arc(x,y,i===current?5:3.5,0,Math.PI*2);ctx.fillStyle=i===current?"#126d80":"white";ctx.fill();ctx.strokeStyle="#126d80";ctx.lineWidth=1.8;ctx.stroke()});ctx.font="bold 11px system-ui";ctx.fillStyle="#2e3d56";let names=[[0,"Los Angeles",8,1],[2,"Mojave",8,2],[7,"Cerro Gordo area",9,4],[10,"Manzanar",8,4],[12,"Bishop",8,-5],[13,"Laws",-30,-8]];names.forEach(([i,t,dx,dy])=>{let [x,y]=points[i];ctx.fillText(t,Math.min(w-ctx.measureText(t).width-7,x+dx),y+dy)});ctx.font="11px system-ui";ctx.fillStyle="#8692a4";ctx.fillText("US 395",w*.73,h*.4);ctx.fillText("N ↑",12,18)}
window.addEventListener("resize",draw);$("numHome").textContent=N;renderRole();renderProgress();renderList();renderStory();state("Ready");

for(const id of ['experienceSetup','experienceSettings']){
 $(id).checked=prefs.mode==='interactive';
 $(id).onchange=e=>{prefs.trivia=e.target.checked;prefs.mode=prefs.trivia?'interactive':'story';voiceReady=false;cancelMic();save();$('experienceSetup').checked=$('experienceSettings').checked=prefs.trivia;micUI()}
}
$('backRole').onclick=()=>go(solo===null?'journey':'chapters');
$('runMode').onchange=()=>$('gpsHelp').hidden=solo!==null||$('runMode').value!=='gps';
$('map').onclick=e=>{
 let nearest=pins.map(([x,y],i)=>[Math.hypot(e.offsetX-x,e.offsetY-y),i]).sort((a,b)=>a[0]-b[0])[0];
 if(nearest&&nearest[0]<20)$('chapterList').children[nearest[1]].click()
}
function challenge(){
 endSession(false);go("practice");$("again").hidden=true;
 const round=Object.keys(quizzes).map(Number).sort((a,b)=>Number(wins.has(a))-Number(wins.has(b)));
 let index=0;
 function deal(){
  if(index===round.length){
    $("position").textContent="Round complete. You've earned "+wins.size*10+" of "+round.length*10+" points across all rounds.";
    $("again").hidden=false;return
  }
  $("position").textContent="Question "+(index+1)+" of "+round.length+" · "+stories[round[index]].place;
  interlude(round[index++],deal,true);
 }
 deal()
}
$("challenge").onclick=$("again").onclick=challenge;

initField();initPassport();

document.querySelector('#journalCount').previousElementSibling.textContent=statewide?'CALIFORNIA':'EASTERN SIERRA';
const chosenCard=$(statewide?'caCard':'roadCard');
chosenCard.onclick=e=>{e.preventDefault();go('journey')};
if(location.hash==='#journey')go('journey');
