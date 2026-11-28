import './fonts.css';
import './theme.css';
import './style.css';
import './motion.css';
import './homepage.css';
import './guestbook.js';

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const motionEnabled=!reduced.matches;
if(motionEnabled){
 document.documentElement.classList.add('js-motion');
 const tracks={'452:2617':{start:.12,step:.186667,duration:.533333,words:true},'452:2628':{start:.34,step:.070673,duration:.201923},'452:2639':{start:.62,step:.096711,duration:.276316},'452:2650':{start:1.18,step:0,duration:.85,words:true}};
 document.querySelectorAll('[data-intro]').forEach(el=>{const t=tracks[el.dataset.intro];const text=el.textContent;el.setAttribute('aria-label',text);el.textContent='';let index=0;for(const part of (t.words?text.split(/(\s+)/):Array.from(text))){const span=document.createElement('span');span.textContent=part;span.setAttribute('aria-hidden','true');span.className='intro-char';span.style.setProperty('--delay',`${1.4+t.start+index*t.step}s`);span.style.setProperty('--char-duration',`${t.duration}s`);if(part.trim())index++;el.append(span);}});
 // Keep each name word together on narrow screens while retaining per-letter timing.
 const name=document.querySelector('.name');const letters=[...name.children];name.replaceChildren();let word=document.createElement('span');word.className='name-word';
 for(const letter of letters){if(!letter.textContent.trim()){name.append(word,document.createTextNode(' '));word=document.createElement('span');word.className='name-word';}else word.append(letter);}name.append(word);
}
const root=document.documentElement;
const entry=document.querySelector('.entry');
let entryTimer,exitTimer,entryFinished=false;
function finishEntry(){
 if(entryFinished)return;entryFinished=true;clearTimeout(entryTimer);
 entry.classList.add('leaving');
 const dismiss=()=>{entry.hidden=true;root.classList.add('hero-running');root.classList.remove('intro-lock');document.querySelector('main').inert=false;document.querySelector('header').inert=false;};
 if(entry.hidden||reduced.matches)dismiss();else exitTimer=setTimeout(dismiss,1100);
}
if(motionEnabled&&(!location.hash||location.hash==='#top')){
 entry.hidden=false;root.classList.add('intro-lock');document.querySelector('main').inert=true;document.querySelector('header').inert=true;
 let loaded=0,displayed=0,complete=false,frame;const beginning=performance.now();
 const sources=['assets/entry-flower.svg','assets/imgHero.svg','assets/imgHero1.svg','assets/imgCoverVisual.png','assets/imgCoverFilm.png','assets/imgCoverSocial.png'];
 const total=sources.length+1;
 const tasks=sources.map(src=>new Promise(resolve=>{const img=new Image();img.onload=img.onerror=()=>{loaded++;resolve();};img.src=src;}));
 tasks.push(document.fonts.ready.then(()=>loaded++));
 Promise.race([Promise.allSettled(tasks),new Promise(resolve=>entryTimer=setTimeout(resolve,8000))]).then(()=>{complete=true;});
 function draw(now){if(entryFinished)return;const target=complete?100:Math.min(94,loaded/total*94);displayed=Math.min(target,displayed+Math.max(.35,(target-displayed)*.06));
  const shown=Math.floor(displayed);document.querySelector('#entry-percent').textContent=shown;entry.style.setProperty('--load-progress',displayed/100);
  if(complete&&displayed>=99.5&&now-beginning>1800){document.querySelector('#entry-percent').textContent='100';entry.style.setProperty('--load-progress','1');entryTimer=setTimeout(finishEntry,300);return;}frame=requestAnimationFrame(draw);
 }
 frame=requestAnimationFrame(draw);document.querySelector('.entry-skip').addEventListener('click',finishEntry);entry.addEventListener('keydown',e=>{if(e.key==='Escape')finishEntry();});
}else finishEntry();

const number=document.querySelector('#progress-number'),bar=document.querySelector('#progress-bar'),heroCopy=document.querySelector('.hero-copy');let pending=false;
const clamp=value=>Math.min(1,Math.max(0,value));
const workTracks=[...document.querySelectorAll('.work')].map(el=>{
 const slot=document.createElement('div');slot.className='work-scroll-slot';el.before(slot);slot.append(el);
 return {el,slot,top:0,height:0};
});
const photoSection=document.querySelector('.photos');
const ivyTexture=document.createElement('div');ivyTexture.className='ivy-texture';ivyTexture.setAttribute('aria-hidden','true');photoSection.prepend(ivyTexture);
const ivyRight=document.createElement('div');ivyRight.className='ivy-texture ivy-right';ivyRight.setAttribute('aria-hidden','true');photoSection.prepend(ivyRight);
const photoArc=document.createElement('div');photoArc.className='photo-arc';photoArc.setAttribute('aria-hidden','true');photoSection.prepend(photoArc);
let photoTop=0;
// Rebuild natural text lines at the current width so Chinese and English both reveal by line.
const lineTracks=[...document.querySelectorAll('#about-title,.about .body-copy,.works-heading h2,.photo-heading h2')].map(el=>{
 const text=[...el.childNodes].map(n=>n.nodeName==='BR'?'\n':n.textContent).join('');
 el.classList.add('line-reveal');el.setAttribute('aria-label',text.replace(/\n/g,' '));
 return {el,text,lines:[],top:0};
});
function splitLines(track){
 const {el,text}=track;el.replaceChildren();const chars=[];
 for(const char of Array.from(text)){if(char==='\n'){el.append(document.createElement('br'));continue;}const span=document.createElement('span');span.textContent=char;el.append(span);chars.push(span);}
 const rows=[];let y=-Infinity;
 for(const char of chars){const top=char.getBoundingClientRect().top;if(Math.abs(top-y)>2){rows.push('');y=top;}rows[rows.length-1]+=char.textContent;}
 el.replaceChildren();track.lines=rows.map(text=>{const line=document.createElement('span');line.className='text-line';line.setAttribute('aria-hidden','true');const inner=document.createElement('span');inner.className='line-inner';inner.textContent=text;line.append(inner);el.append(line);return line;});
}
const revealElements=new Set();
document.querySelectorAll('.reveal').forEach(el=>{
 el.classList.remove('reveal');el.style.removeProperty('transition-delay');
 if(el.matches('.work'))return;
 if(el.matches('.works-heading')||el.querySelector('#about-title'))[...el.children].forEach(child=>revealElements.add(child));else revealElements.add(el);
});
document.querySelectorAll('.stem,.arc-label,.about-flower,.photo-flower').forEach(el=>revealElements.add(el));
// Each item reveals over a scroll distance. Stopping the wheel stops the reveal.
const revealTracks=[...revealElements].map(el=>{el.classList.add('scroll-reveal');return {el,top:0};});
function measure(){
 revealTracks.forEach(t=>t.el.style.setProperty('--reveal-progress','1'));
 lineTracks.forEach(splitLines);
 revealTracks.forEach(t=>t.top=t.el.getBoundingClientRect().top+scrollY);
 lineTracks.forEach(t=>{t.top=t.el.getBoundingClientRect().top+scrollY;t.lineHeight=parseFloat(getComputedStyle(t.el).lineHeight)||32;});
 workTracks.forEach(t=>{t.top=t.slot.getBoundingClientRect().top+scrollY;t.height=t.slot.offsetHeight;});
 photoTop=photoSection.getBoundingClientRect().top+scrollY;update();
}
function update(){
 pending=false;const max=document.documentElement.scrollHeight-innerHeight;const progress=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
 number.textContent=String(Math.round(progress*100)).padStart(2,'0');bar.style.transform=`scaleY(${progress})`;
 if(motionEnabled&&!reduced.matches){
  heroCopy.style.transform=`translateY(${-Math.min(scrollY*.2,190)}px)`;
  revealTracks.forEach(({el,top})=>{const start=innerHeight*.97;const distance=Math.max(100,Math.min(240,innerHeight*.24));const p=Math.min(1,Math.max(0,(scrollY+start-top)/distance));el.style.setProperty('--reveal-progress',p.toFixed(4));});
  lineTracks.forEach(({el,top,lines,lineHeight})=>{
   const distance=Math.max(110,innerHeight*.2);
   lines.forEach((line,index)=>{const p=clamp((scrollY+innerHeight*.88-top-index*Math.max(lineHeight,38))/distance);line.style.setProperty('--line-progress',p.toFixed(4));});
  });
  workTracks.forEach(({el,top,height})=>{
   const p=clamp((scrollY+innerHeight*.8-top)/Math.max(1,height-innerHeight*.35));
   el.style.setProperty('--work-text',clamp(p/.4).toFixed(4));
   el.style.setProperty('--work-image',clamp((p-.46)/.32).toFixed(4));
  });
  photoSection.style.setProperty('--photo-arc',clamp((scrollY+innerHeight-photoTop)/(innerHeight*.75)).toFixed(4));
  const ivyProgress=clamp((scrollY+innerHeight*.78-photoTop-80)/Math.max(1,photoSection.offsetHeight-120));
  photoSection.style.setProperty('--ivy-progress',ivyProgress.toFixed(4));
 }
}
function requestUpdate(){if(!pending){pending=true;requestAnimationFrame(update);}}
addEventListener('scroll',requestUpdate,{passive:true});addEventListener('resize',measure);
addEventListener('load',measure);document.fonts.ready.then(measure);
document.querySelectorAll('.photo img').forEach(img=>img.addEventListener('load',measure));
reduced.addEventListener('change',()=>{if(reduced.matches){clearTimeout(exitTimer);finishEntry();entry.hidden=true;root.classList.remove('intro-lock','js-motion');document.querySelector('main').inert=false;document.querySelector('header').inert=false;heroCopy.style.transform='';}measure();});
measure();
const dialog=document.querySelector('#preview'),content=document.querySelector('#preview-content'),controls=document.querySelector('.photo-controls');let activePhoto=0;
const photos=['img03.png','img02.png','img04.png','img07.png','img05.png','img06.png'];
function showPhoto(index){activePhoto=(index+photos.length)%photos.length;content.replaceChildren();const img=new Image();img.className='preview-image';img.src=`assets/${photos[activePhoto]}`;img.alt=`个人照片 ${activePhoto+1}`;content.append(img);controls.hidden=false;document.querySelector('#photo-count').textContent=`${activePhoto+1} / ${photos.length}`;if(!dialog.open)dialog.showModal();}
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>showPhoto(Number(b.dataset.photo))));
document.querySelector('#prev-photo').addEventListener('click',()=>showPhoto(activePhoto-1));document.querySelector('#next-photo').addEventListener('click',()=>showPhoto(activePhoto+1));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('keydown',e=>{if(!controls.hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();showPhoto(activePhoto+(e.key==='ArrowLeft'?-1:1));}});
document.querySelectorAll('[data-project]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.setItem('works-scroll',String(scrollY));}catch{}}));
if(location.hash==='#works'){try{const saved=Number(sessionStorage.getItem('works-scroll'));if(saved>0){document.fonts.ready.then(()=>requestAnimationFrame(()=>{scrollTo({top:saved,behavior:'instant'});measure();}));sessionStorage.removeItem('works-scroll');}}catch{}}
document.querySelector('#about-more').addEventListener('click',()=>{location.href='./about.html';});

