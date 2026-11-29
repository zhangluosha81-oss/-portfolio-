// Keep playback inside the visitor's click/selection gesture on mobile browsers.
export function setupFilmVideo(video){
 const container=video.closest('.film-player'),source=video.querySelector('source'),fallback=container.querySelector('.video-error');
 const toolbar=document.createElement('div');toolbar.className='video-toolbar';
 const label=document.createElement('label');label.htmlFor='video-quality';label.textContent='播放画质';
 const select=document.createElement('select');select.id='video-quality';select.innerHTML='<option value="mobile">720p · 标准</option><option value="low">480p · 省流畅播</option>';
 const status=document.createElement('p');status.className='video-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 toolbar.append(label,select);video.after(toolbar,status);
 const sources={mobile:'assets/projects/caught-it-mobile-v2.mp4',low:'assets/projects/caught-it-low-v2.mp4'};
 let waiting;
 const stopWaiting=()=>{clearTimeout(waiting);waiting=undefined;};
 function showWaiting(){stopWaiting();waiting=setTimeout(()=>{if(!video.paused&&video.readyState<3)status.textContent=select.value==='mobile'?'加载较慢，可切换到“480p · 省流畅播”。':'正在缓冲，请稍候；也可用 Safari 浏览器打开观看。';},7000);}
 select.addEventListener('change',()=>{
  stopWaiting();video.pause();source.src=sources[select.value];fallback.hidden=true;video.load();status.textContent='正在加载所选画质…';
  const started=video.play();if(started)started.catch(()=>{status.textContent='已切换画质，请点击视频上的播放按钮。';});
 });
 video.addEventListener('play',()=>{container.classList.add('is-playing');status.textContent='正在加载视频…';showWaiting();});
 video.addEventListener('playing',()=>{stopWaiting();status.textContent='';fallback.hidden=true;});
 video.addEventListener('waiting',showWaiting);video.addEventListener('stalled',showWaiting);
 video.addEventListener('pause',()=>{stopWaiting();status.textContent='';});video.addEventListener('ended',()=>{stopWaiting();status.textContent='播放结束';});
 const showError=()=>{stopWaiting();fallback.hidden=false;status.textContent='暂时无法播放，请尝试切换画质或直接打开视频。';};
 video.addEventListener('error',showError);source.addEventListener('error',showError);
}
