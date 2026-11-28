import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm,writeFile,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {once} from 'node:events';
import {randomUUID} from 'node:crypto';
import {createApp} from '../server/app.mjs';

test('留言持久化、审核、重复提交、校验、限频与公开字段',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'portfolio-comments-'));let app;
 async function start(){app=createApp({databasePath:join(dir,'comments.sqlite'),staticDir:join(dir,'public')});app.server.listen(0,'127.0.0.1');await once(app.server,'listening');return `http://127.0.0.1:${app.server.address().port}`;}
 async function stop(){const done=once(app.server,'close');app.server.close();app.server.closeAllConnections();await done;app=null;}
 try{
  await mkdir(join(dir,'public'));await writeFile(join(dir,'public','sample.mp4'),'0123456789');
  let base=await start();const payload={nickname:'测试访客',message:'这是一条测试留言。<script>alert(1)</script>',requestId:randomUUID()};
  const post=(data,headers={})=>fetch(base+'/api/comments',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(data)});
  let response=await post({...payload,nickname:' '});assert.equal(response.status,400);
  response=await post({...payload,message:'字'.repeat(501)});assert.equal(response.status,400);
  response=await post(payload,{Origin:'https://unrelated.example'});assert.equal(response.status,403);
  response=await post(payload);assert.equal(response.status,201);const result=await response.json();assert.equal(result.status,'received');
  response=await post(payload);assert.equal(response.status,200);assert.equal((await response.json()).id,result.id);assert.equal(app.store.db.prepare('SELECT COUNT(*) n FROM comments').get().n,1);
  response=await post({...payload,requestId:randomUUID()});assert.equal(response.status,200);assert.equal(app.store.db.prepare('SELECT COUNT(*) n FROM comments').get().n,1);
  response=await post({...payload,message:'另一条留言',requestId:randomUUID()});assert.equal(response.status,429);assert.ok(response.headers.get('retry-after'));
  assert.deepEqual((await(await fetch(base+'/api/comments')).json()).comments,[]);
  await stop();base=await start();assert.equal(app.store.db.prepare('SELECT COUNT(*) n FROM comments').get().n,1);
  app.store.db.prepare("UPDATE comments SET status='approved' WHERE id=?").run(result.id);
  const visible=(await(await fetch(base+'/api/comments')).json()).comments;assert.equal(visible.length,1);assert.equal(visible[0].message,payload.message);assert.deepEqual(Object.keys(visible[0]).sort(),['created_at','id','message','nickname']);
  assert.equal((await fetch(base+'/api/comments?before=no')).status,400);
  response=await fetch(base+'/sample.mp4',{headers:{Range:'bytes=2-5'}});assert.equal(response.status,206);assert.equal(response.headers.get('content-range'),'bytes 2-5/10');assert.equal(await response.text(),'2345');
  response=await fetch(base+'/sample.mp4',{headers:{Range:'bytes=100-'}});assert.equal(response.status,416);
  assert.equal((await fetch(base+'/comments.sqlite')).status,404);
  app.store.db.prepare("UPDATE comments SET status='rejected' WHERE id=?").run(result.id);assert.deepEqual((await(await fetch(base+'/api/comments')).json()).comments,[]);
 }finally{if(app)await stop();await rm(dir,{recursive:true,force:true});}
});
