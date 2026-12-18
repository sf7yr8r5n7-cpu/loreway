// Reviewed against the story text and sources in stories.js, indexed by chapter.
// No scored trivia for chapters dealing directly with forced removal or incarceration.
const quizzes={
 0:{q:"What primarily carried the aqueduct water toward Los Angeles?",a:["Gravity","Steam pumps","Wind power"],correct:0},
 2:{q:"Which three countries inspired the nickname Three Flags Highway?",a:["United States, Mexico and Canada","United States, Spain and France","Canada, Brazil and Mexico"],correct:0},
 3:{q:"What helped expose the layers in Red Rock Canyon?",a:["Coral reefs","Uplift and erosion","Glacial ice alone"],correct:1},
 4:{q:"What made Indian Wells a useful stop for freight travelers?",a:["A seaport","A nearby gold refinery","A waterhole and stage station"],correct:2},
 5:{q:"What shaped the volcanic rock at Fossil Falls?",a:["Ancient flowing water","A modern waterfall built by people","Ocean waves"],correct:0},
 6:{q:"What environmental problem followed the drying of Owens Lake?",a:["Tropical storms","Airborne dust from exposed sediment","Melting glaciers"],correct:1},
 7:{q:"Which precious metal is Cerro Gordo particularly associated with?",a:["Platinum","Gold","Silver"],correct:2},
 8:{q:"What made the Alabama Hills especially recognizable?",a:["Film locations and rounded rock formations","A forest of redwoods","A coastal lighthouse"],correct:0},
 11:{q:"What do radio telescopes detect?",a:["Sound from distant planets","Radio-frequency signals","Visible light only"],correct:1},
 13:{q:"In which century did the railway first arrive at Laws?",a:["Seventeenth","Twentieth","Nineteenth"],correct:2}
};
let wins=new Set(),pins=[];
try{wins=new Set(JSON.parse(localStorage.getItem((statewide?'caWins8':'roadWins'))||'[]'))}catch{}
function awards(n){$("scoreHome").textContent=wins.size*10+" pts";
 try{localStorage.setItem((statewide?'caWins8':'roadWins'),JSON.stringify([...wins]))}catch{}
 $('homeProgress').textContent=n+' of '+N+' chapters · '+wins.size*10+' pts';
 $('journalPoints').textContent=wins.size*10;
 for(let [id,on] of [['firstBadge',n>0],['triviaBadge',wins.size>=5],['badgeMedallion',n===N]]){
 let el=$(id);el.classList.toggle('unlocked',on);el.title=on?'Earned':'Locked';el.setAttribute('aria-label',el.title)
 }
}
function extra(i,key,str,finish){
 const stamp=token;
 function end(){if(stamp!==token)return;audio=speech=null;playing=false;state('Chapter complete');finish()}
 playing=true;state(key==='fact'?'More history':'Trivia');
 const voice=selectVoice();
 if(voice){
 speech=new SpeechSynthesisUtterance(str);speech.voice=voice;speech.rate=+prefs.speed*.94;speech.onend=speech.onerror=end;speechSynthesis.speak(speech)
 }else{audio=new Audio('audio/'+(statewide?'ca-':'')+key+i+'.mp3');audio.playbackRate=+prefs.speed;audio.onended=end;audio.play().catch(end)}
}
function interlude(i,next,practice=false){
 const q=quizzes[i];
 if(!practice)return extra(i,'fact',stories[i].bonus||stories[i].qa[0].join(' '),()=>afterFact(i,next,false));return afterFact(i,next,true)
}
function afterFact(i,next,practice){const q=quizzes[i]||stories[i].reflection;
 if((!practice&&prefs.mode!=='interactive')||!q)return next();
 if(!practice&&prefs.role==="Driver"&&voiceReady&&selectVoice())return driverQuiz(i,q,next);
 if(!practice&&safe())return extra(i,'prompt',q.q+' '+q.a.map((a,k)=>'Option '+'ABC'[k]+'. '+a).join('. '),()=>{timer=setTimeout(()=>extra(i,'solution',q.a[q.correct],next),10000)});
 const card=$('trivia');if(practice)$('deck').append(card);else $('visuals').prepend(card);card.hidden=false;$('quizQuestion').textContent=q.q;$('quizFeedback').textContent='';
 $('quizPoints').textContent=wins.size*10+' pts';$('quizContinue').textContent='Skip & continue';
 $('quizContinue').onclick=()=>{card.hidden=true;next()};
 $('quizPoints').hidden=!!q.quiet;const list=$('quizOptions');list.replaceChildren();
 q.a.forEach((label,k)=>{let b=document.createElement('button');b.textContent=label;list.append(b);
 b.onclick=()=>{for(let opt of list.children)opt.disabled=true;
 list.children[q.correct].classList.add('correct');
 let msg='Correct!';if(k!==q.correct){b.classList.add('wrong');msg='The answer is '+q.a[q.correct]+'.'}
 else if(!q.quiet&&!wins.has(i)){wins.add(i);renderProgress();msg='Correct! +10 points'}
 $('quizPoints').textContent=wins.size*10+' pts';$('quizFeedback').textContent=msg;$('quizContinue').textContent='Continue'
 }});
 card.scrollIntoView({block:"center"})
}

const Recognizer=window.SpeechRecognition||window.webkitSpeechRecognition;
let listening=null,voiceReady=false;
function cancelMic(){
 const r=listening;listening=null;
 if(r)r.cancel();
}
function listenOnce(callback,deadline=Date.now()+10000){
 cancelMic();
 let r,timeout,closed=false;
 function finish(value,send=true){
  if(closed)return;
  closed=true;clearTimeout(timeout);listening=null;
  try{r.abort()}catch{}
  if(send)callback(value);
 }
 try{
  r=new Recognizer();r.lang='en-US';r.continuous=false;r.interimResults=false;
  listening={cancel:()=>finish('',false)};
  r.onresult=e=>finish(e.results[0][0].transcript);
  r.onerror=e=>{if(e.error!=='no-speech')finish(null)};
  r.onend=()=>{if(closed)return;if(Date.now()>=deadline)return finish('');clearTimeout(timeout);timeout=setTimeout(()=>{if(!closed){closed=true;listenOnce(callback,deadline)}},Math.min(250,deadline-Date.now()))};
  if(Date.now()>=deadline)return finish('');timeout=setTimeout(()=>finish(''),deadline-Date.now());
  r.start();
 }catch{finish(null)}
}
function normalizeAnswer(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function choice(s,q){
 const t=normalizeAnswer(s).replace(/^(?:my answer is |the answer is |i choose |option |letter |answer |choice )/,'');
 if(!t)return -1;
 const labels=[['a','ay','hey','one','1'],['b','be','bee','two','2'],['c','see','sea','three','3']];
 return q.a.findIndex((a,k)=>labels[k].includes(t)||normalizeAnswer(a)===t||'abc'[k]+' '+normalizeAnswer(a)===t)
}
function micUI(){
 const el=$('voiceQuiz');
 el.hidden=!confirmed||(solo!==null&&!quizzes[solo]&&!stories[solo].reflection)||prefs.role!=='Driver'||prefs.mode!=='interactive';
 $('testMic').disabled=!Recognizer||!selectVoice();
 $('testMic').textContent=voiceReady?'Turn off voice answers':'Test microphone & enable';
 $('micNote').textContent=!Recognizer||!selectVoice()?'Voice answers need speech recognition and a compatible device voice. Audio-only trivia will continue.':voiceReady?'Voice answers on. You have 10 seconds. Say A, B, C, the full answer, repeat or skip.':'While parked, tap below and say “B” when prompted. Your browser may send audio to its speech service. Loreway does not save recordings.';
}
document.getElementById('testMic').onclick=()=>{
 stopSound();
 if(voiceReady){voiceReady=false;micUI();return}
 $('micNote').textContent='Allow microphone access, then say “B” now.';
 listenOnce(s=>{
  voiceReady=!!s&&choice(s,{a:["A","B","C"]})===1;
  micUI();
  if(!voiceReady)$('micNote').textContent='Test unsuccessful. Check speech and microphone permissions while parked, then try again. Audio-only trivia remains available.';
 })
};
function driverQuiz(i,q,next){
 const stamp=token,voice=selectVoice();
 let repeated=false;
 function say(text,after){
  if(stamp!==token)return;
  const u=speech=new SpeechSynthesisUtterance(text);
  playing=true;state('Voice trivia');u.voice=voice;u.rate=Math.min(1.05,+prefs.speed);
  function finish(ok){
   if(stamp!==token||speech!==u)return;
   speech=null;playing=false;
   if(ok)after();else next()
  }
  u.onend=()=>finish(true);u.onerror=()=>finish(false);
  speechSynthesis.speak(u)
 }
 function ask(){
  say(q.q+' '+q.a.map((a,k)=>'Option '+'ABC'[k]+'. '+a+'.').join(' ')+' Say A, B, C, or skip now.',()=>{
   state('Listening…');
   listenOnce(s=>{
    if(stamp!==token)return;
    if(s===null)voiceReady=false;
    const t=normalizeAnswer(s||'');
    if(!t||t==='skip'||t==='pass')return say('Skipping this question.',next);
    if(t==='repeat'&&!repeated){repeated=true;return ask()}
    const k=choice(t,q);
    if(k<0)return say('I missed that. Moving on.',next);
    const earned=!q.quiet&&k===q.correct&&!wins.has(i);
    if(earned){wins.add(i);renderProgress()}
    say((k===q.correct?'Correct! ':'The correct answer is ')+q.a[q.correct]+'.'+(earned?' Ten points.':''),next)
   })
  })
 }
 ask()
}
