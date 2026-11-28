import './fonts.css';
import './theme.css';
import './about.css';

const chapters=[
 {label:'01 / 个人介绍',en:'ABOUT<br>ME',title:'你好，我是张罗莎。',footer:'数字媒体艺术 / 本科在读',left:'<img class="portrait" src="assets/about-portrait.png" alt="张罗莎的个人照片"><p class="left-caption">ZHANG LUOSHA</p>',paragraphs:[
 '我是张罗莎，目前在汉江师范学院就读数字媒体艺术本科，预计于 2028 年毕业。',
 '我关注个人账号、AI 短片与漫剧方向及视觉设计，尝试把内容策划、画面表达和剪辑制作连接起来。现有作品涉及视频、平面与三维，也参与了 AI 短片的制作与剪辑。',
 '在制作中，我会先理解脚本、梳理素材，再处理镜头衔接、节奏、配乐、调色与字幕包装。我也会结合电商短视频的开场留人、产品信息和转化表达，调整画面与文案的组织方式。',
 '我愿意学习新工具，重视团队协作，并根据反馈和成片复盘继续修改，希望把每一次练习积累为更稳定的制作能力。']},
 {label:'02 / 教育与实习',en:'EDUCATION',title:'教育、实习与实践经历',footer:'Education & Experience',left:'<p class="year">2028</p><p class="left-description">汉江师范学院<br>数字媒体艺术 · 本科在读<br><br>从课堂练习到影像实践，<br>持续积累制作经验。</p>',paragraphs:[
 '<strong>教育背景</strong><br>汉江师范学院 · 数字媒体艺术本科在读<br>预计 2028 年毕业。',
 '<strong>视频剪辑实习｜2025.03—2025.08</strong><br>根据编导脚本参与场景布置与模特口播拍摄，整理拍摄素材并完成剪辑。工作包括文案整理、画面衔接、节奏调整、BGM、调色与字幕；通过成片复盘改进拍摄和剪辑方式。',
 '<strong>实践学习</strong><br>2024.03 参加 xR／虚拟拍摄研修，学习设备操作与拍摄流程，并与团队协作完成结课任务。<br>2024.03—06 协助数媒实训室的日常教学、设备维护与物资管理。<br>2024.12 与同学合作参加全国包装设计职业技能大赛，积累设计表达与协作经验。']},
 {label:'03 / 制作基础与实习意向',en:'NEXT<br>CHAPTER',title:'制作基础与实习意向',footer:'<a href="mailto:zhanluosha81@gmail.com">zhanluosha81@gmail.com</a>',left:'<p class="left-description">01　视频制作<br><br>02　视觉设计与三维<br><br>03　AI 辅助创作</p>',paragraphs:[
 '<strong>视频制作</strong><br>使用剪映专业版、Premiere 进行素材整理、剪辑、调色、字幕包装与片头片尾制作；接触过口播、产品展示、种草内容及直播切片等短视频形式。',
 '<strong>平面与三维</strong><br>使用 Photoshop 制作封面、修图与版式；通过室内场景建模练习空间和画面表达。',
 '<strong>AI 辅助创作</strong><br>参与 AI 短片制作与剪辑，并接触脚本和文案辅助、配音、素材生成及画面优化，希望继续向 AI 漫剧方向发展。',
 '<strong>实习意向</strong><br>AI 漫剧制作相关实习、视频剪辑。<br>2027 年可实习，具体时间面议；首选深圳，可接受异地机会。']}
];
const flower='<img class="paper-flower" src="assets/about-flower.svg" alt="">';
function left(i){const c=chapters[i];return `<div class="paper left-paper"><small>${c.label}</small><h2 class="editorial ${i===1?'education':''}">${c.en}</h2>${c.left}${flower}<footer><span>${String(i*2+1).padStart(2,'0')}</span></footer></div>`;}
function right(i){const c=chapters[i];return `<article class="paper right-paper" data-chapter="${i}"><small>ZHANG LUOSHA · PERSONAL NOTES</small><p class="section-label">${c.label}</p><h1>${c.title}</h1><div class="paper-copy" tabindex="0" aria-label="${c.label}正文">${c.paragraphs.map(p=>`<p>${p}</p>`).join('')}</div>${flower}<footer><span>${c.footer}</span><span>${String(i*2+2).padStart(2,'0')}</span></footer></article>`;}
const cover=`<div class="cover-front"><span>ZHANG LUOSHA</span><img src="assets/about-foil.svg" alt=""><h1>ABOUT<br>ME</h1><div><p>THE PERSON BEHIND THE WORK</p><p>个人介绍 · 教育经历 · 制作基础</p></div></div>`;
const book=document.querySelector('#book');
book.innerHTML=`<div class="book-board"></div><div class="base-left">${left(2)}</div><div class="base-right">${right(2)}</div><div class="leaf" id="leaf-two"><div class="face front">${right(1)}</div><div class="face back">${left(2)}</div></div><div class="leaf" id="leaf-one"><div class="face front">${right(0)}</div><div class="face back">${left(1)}</div></div><div class="leaf cover" id="cover"><div class="face front">${cover}</div><div class="face back">${left(0)}</div></div><div class="binding" aria-hidden="true"></div>`;
const coverEl=document.querySelector('#cover'),one=document.querySelector('#leaf-one'),two=document.querySelector('#leaf-two');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),phone=matchMedia('(max-width: 700px)');
const checkpoints=[0,.31,.56,.81,1];let progress=0,queued=false,lastState=-1;
const clamp=n=>Math.max(0,Math.min(1,n));
function render(){queued=false;const distance=document.querySelector('#reading').offsetHeight-innerHeight;progress=clamp(scrollY/Math.max(1,distance));
 const opening=clamp((progress-.12)/.12),closing=clamp((progress-.88)/.12),turn1=clamp((progress-.38)/.12),turn2=clamp((progress-.62)/.12);
 const state=progress<.24?0:progress<.5?1:progress<.74?2:progress<.99?3:4;
 const snap=n=>reduced.matches?Math.round(n):n;
 book.style.setProperty('--closed',snap(1-opening+closing));
 coverEl.style.transform=`rotateY(${-180*snap(opening)*(1-snap(closing))}deg)`;
 one.style.transform=`rotateY(${-180*snap(turn1)}deg)`;two.style.transform=`rotateY(${-180*snap(turn2)}deg)`;
 coverEl.style.zIndex=closing>0||opening<.5?'10':'1';one.style.zIndex=turn1>.5?'6':'4';two.style.zIndex=turn2>.5?'7':'3';
 one.style.opacity=two.style.opacity=String(1-snap(closing));
 document.querySelector('.base-left').style.opacity=String(1-snap(closing));
 document.querySelector('.base-left').style.visibility=closing>0?'visible':'hidden';
 coverEl.querySelector('.back').style.visibility=closing>0?'hidden':'';
 document.querySelector('#progress').textContent=String(Math.round(progress*100)).padStart(2,'0');
 if(lastState!==state){lastState=state;const labels=['THE PERSON BEHIND THE WORK','01 / ABOUT ME','02 / EDUCATION','03 / NEXT CHAPTER','THANK YOU FOR READING'];document.querySelector('#chapter-label').textContent=labels[state];document.querySelector('#announcement').textContent=state>0&&state<4?chapters[state-1].label:labels[state];document.querySelector('#previous').disabled=state===0;document.querySelector('#next').textContent=state===4?'重新阅读 ↻':state===0?'打开书 →':state===3?'合上书 →':'下一页 →';}
 document.querySelectorAll('[data-chapter]').forEach(el=>{const active=state===Number(el.dataset.chapter)+1;el.inert=!active;el.setAttribute('aria-hidden',String(!active));});
}
function navigate(direction){const epsilon=.025;let target;if(direction>0&&progress>.98)target=0;else target=direction>0?checkpoints.find(p=>p>progress+epsilon):[...checkpoints].reverse().find(p=>p<progress-epsilon);if(target===undefined)return;scrollTo({top:target*(document.querySelector('#reading').offsetHeight-innerHeight),behavior:reduced.matches?'instant':'smooth'});}
document.querySelector('#next').addEventListener('click',()=>navigate(1));document.querySelector('#previous').addEventListener('click',()=>navigate(-1));
addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)&&!e.target.closest('.paper-copy,a')){e.preventDefault();navigate(e.key==='ArrowRight'?1:-1);}});
let start=null;book.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;start={x:e.clientX,y:e.clientY};});book.addEventListener('pointerup',e=>{if(!start)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)navigate(dx<0?1:-1);start=null;});book.addEventListener('pointercancel',()=>start=null);
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(render);}},{passive:true});addEventListener('resize',render);reduced.addEventListener('change',render);phone.addEventListener('change',render);render();
