import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {once} from 'node:events';
import {createApp} from '../server/app.mjs';
const folder=await mkdtemp(join(tmpdir(),'portfolio-production-'));
const {server}=createApp({databasePath:join(folder,'test.sqlite'),staticDir:'dist'});
try{
 server.listen(0,'127.0.0.1');await once(server,'listening');const base=`http://127.0.0.1:${server.address().port}`;
 const urls=new Set();for(const path of ['/','/about.html','/visual.html','/film.html','/social.html']){
  const response=await fetch(base+path);assert.equal(response.status,200,path);const html=await response.text();assert.match(html,/<html lang="zh-CN"/);
  for(const m of html.matchAll(/(?:src|href)="([^"#]+)"/g)){if(m[1].includes('assets/'))urls.add(new URL(m[1],base+path).href);}
 }
 for(const url of urls){const response=await fetch(url,{method:'HEAD'});assert.equal(response.status,200,url);assert.ok(Number(response.headers.get('content-length'))>0);}
 for(const video of ['caught-it.mp4','caught-it-mobile-v2.mp4','caught-it-low-v2.mp4']){const range=await fetch(base+'/assets/projects/'+video,{headers:{Range:'bytes=0-1023'}});assert.equal(range.status,206);assert.equal(range.headers.get('content-type'),'video/mp4');assert.equal((await range.arrayBuffer()).byteLength,1024);}
 assert.equal((await fetch(base+'/data/guestbook.sqlite')).status,404);
 assert.deepEqual((await(await fetch(base+'/api/comments')).json()).comments,[]);
 console.log(`PASS: 5 production pages, ${urls.size} linked assets, real video Range, private database isolation and API.`);
}finally{const closed=once(server,'close');server.close();server.closeAllConnections();await closed;await rm(folder,{recursive:true,force:true});}
