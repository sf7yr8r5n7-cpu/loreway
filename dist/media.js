let confirmed=false,solo=null,slideTimer,frame=0,paused=false,slides=[];

function setupTour(i=null){
 $("backRole").onclick=()=>go(i===null?"journey":"chapters");
 endSession(false);solo=i;confirmed=false;renderRole();loadVoices();go('setup');
 $('begin').textContent=i===null?'Begin journey':'Open chapter';
 $('runMode').disabled=i!==null;
 $('selectedStory').textContent=i===null?(statewide?'California':'Highway 395'):stories[i].title;$('runWrap').hidden=i!==null;$('runMode').onchange();$('experienceSetup').closest('label').hidden=i!==null&&!quizzes[i]&&!stories[i].reflection;$('begin').textContent=i===null?'Start tour':'Open chapter';
}
function clearMedia(){
 clearInterval(slideTimer);$('gallery').hidden=true;$('stage').replaceChildren();slides=[];
 document.body.classList.remove('showingMedia');
}
function paint(){
 if(!slides.length)return;const s=slides[frame],stage=$('stage');stage.replaceChildren();
 if(s.photo){let img=document.createElement('img');img.alt=s.label;img.src=s.photo;stage.append(img)}

 $('caption').textContent=s.label;$('credit').hidden=!s.url;$('credit').href=s.url||'';$('credit').textContent=s.by||'';
 $('counter').textContent=(frame+1)+' / '+slides.length;
 $('gallery').classList.toggle('still',paused);$('freeze').textContent=paused?'Play slides':'Pause slides';
}
function stepFrame(step){if(!slides.length)return;frame=(frame+step+slides.length)%slides.length;paint()}
function showMedia(){
 clearMedia();if(!confirmed||safe()||view!=='tour')return;
 slides=photos[mediaIndex(current)]||[];if(!slides.length)return;
 paused=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false;
 frame=0;$('gallery').hidden=false;document.body.classList.add('showingMedia');paint();
 slideTimer=setInterval(()=>{if(!paused&&!document.hidden&&view==='tour'&&!safe()&&(!speech||playing)&&(!audio||!audio.paused))stepFrame(1)},6500);
}
document.getElementById('freeze').onclick=()=>{paused=!paused;paint()};
document.getElementById('leftPic').onclick=()=>{paused=true;stepFrame(-1)};
document.getElementById('rightPic').onclick=()=>{paused=true;stepFrame(1)};
