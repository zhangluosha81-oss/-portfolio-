const form=document.querySelector('.guest-form');
const nameInput=form.querySelector('#guest-name'),messageInput=form.querySelector('#guest-message'),button=form.querySelector('.guest-submit');
for(const input of [nameInput,messageInput]){input.classList.remove('reveal');const panel=document.createElement('div');panel.className='guest-panel reveal';input.before(panel);panel.append(input);}
const feedback=document.createElement('p');feedback.className='guest-feedback';feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');form.append(feedback);
const list=document.querySelector('.guest-empty');list.classList.add('guest-list');list.setAttribute('aria-label','公开留言');
const loadMore=document.createElement('button');loadMore.type='button';loadMore.className='guest-load-more';loadMore.hidden=true;loadMore.textContent='查看更多留言 ↓';list.after(loadMore);
let nextCursor=null,busy=false,requestId=null,snapshot='';
form.addEventListener('input',()=>{requestId=null;feedback.textContent='';});
form.addEventListener('submit',async event=>{
 event.preventDefault();if(busy||!form.reportValidity())return;
 const nickname=nameInput.value.trim(),message=messageInput.value.trim();
 if(!nickname||Array.from(nickname).length>20||!message||Array.from(message).length>500){feedback.textContent='请填写1—20字昵称和1—500字留言。';return;}
 const current=JSON.stringify([nickname,message]);if(current!==snapshot||!requestId){snapshot=current;requestId=crypto.randomUUID();}
 busy=true;button.disabled=true;button.textContent='正在提交…';feedback.textContent='';
 try{const response=await fetch('/api/comments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({nickname,message,requestId}),signal:AbortSignal.timeout(15000)});const data=await response.json();if(!response.ok)throw new Error(data.error||'留言暂时未能提交，请稍后重试。');
  if(JSON.stringify([nameInput.value.trim(),messageInput.value.trim()])===snapshot)form.reset();requestId=null;feedback.textContent='留言已收到，审核通过后将展示。谢谢你的分享！';
 }catch(error){feedback.textContent=error.name==='TimeoutError'?'提交超时，请重试；已保留你的输入。':error.message==='Failed to fetch'?'暂时无法连接留言服务，请稍后重试；已保留你的输入。':error.message;}
 finally{busy=false;button.disabled=false;button.textContent='提交留言 →';}
});
async function load(append=false){loadMore.disabled=true;try{const response=await fetch('/api/comments'+(append&&nextCursor?'?before='+nextCursor:''),{signal:AbortSignal.timeout(10000)});if(!response.ok)throw new Error();const data=await response.json();if(!append)list.replaceChildren();if(!append&&!data.comments.length)list.textContent='还没有公开留言，欢迎留下第一条建议。';
 for(const comment of data.comments){const article=document.createElement('article'),head=document.createElement('div'),name=document.createElement('strong'),date=document.createElement('time'),text=document.createElement('p');name.textContent=comment.nickname;date.dateTime=comment.created_at;date.textContent=new Date(comment.created_at).toLocaleDateString('zh-CN');text.textContent=comment.message;head.append(name,date);article.append(head,text);list.append(article);}
 nextCursor=data.nextCursor;loadMore.hidden=!nextCursor;loadMore.textContent='查看更多留言 ↓';
 }catch{if(!append)list.textContent='留言暂时加载失败，可点击下方重试。';loadMore.hidden=false;loadMore.textContent='重新加载留言 ↻';}finally{loadMore.disabled=false;}}
loadMore.addEventListener('click',()=>load(Boolean(nextCursor)));load();
