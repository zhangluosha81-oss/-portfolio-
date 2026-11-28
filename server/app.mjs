import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {resolve, sep, extname} from 'node:path';
import {openStore} from './database.mjs';

const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.ttf':'font/ttf','.mp4':'video/mp4'};
function json(res,status,data,headers={}){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers});res.end(JSON.stringify(data));}
async function body(req){let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>8192)throw Object.assign(new Error('留言内容过大。'),{status:413});chunks.push(chunk);}try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw Object.assign(new Error('请求格式不正确。'),{status:400});}}
function clean(value,max,label){if(typeof value!=='string')throw Object.assign(new Error(`请填写${label}。`),{status:400});const text=value.trim().normalize('NFC');if(!text||Array.from(text).length>max||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text))throw Object.assign(new Error(`${label}须为1—${max}字。`),{status:400});return text;}
export function createApp({databasePath,staticDir='dist',trustProxy=false}={}){
 const store=openStore(databasePath),{db}=store,root=resolve(staticDir);
 const server=createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
  try{
   const url=new URL(req.url,'http://localhost');
   if(url.pathname.startsWith('/api/')){
    if(url.pathname==='/api/health'&&req.method==='GET')return json(res,200,{ok:true});
    if(url.pathname!=='/api/comments')return json(res,404,{error:'接口不存在。'});
    if(req.method==='GET'){
     const cursor=url.searchParams.get('before');if(cursor!==null&&!/^[1-9]\d{0,14}$/.test(cursor))return json(res,400,{error:'分页参数不正确。'});
     const rows=db.prepare("SELECT id,nickname,message,created_at FROM comments WHERE status='approved' AND id < ? ORDER BY id DESC LIMIT 21").all(cursor?Number(cursor):Number.MAX_SAFE_INTEGER);
     const comments=rows.slice(0,20);return json(res,200,{comments,nextCursor:rows.length>20?comments.at(-1).id:null});
    }
    if(req.method!=='POST')return json(res,405,{error:'不支持此操作。'},{Allow:'GET, POST'});
    const origin=req.headers.origin;if(origin){let host;try{host=new URL(origin).host;}catch{return json(res,403,{error:'请求来源不正确。'});}if(host!==req.headers.host)return json(res,403,{error:'请求来源不正确。'});}
    if(!(req.headers['content-type']||'').startsWith('application/json'))return json(res,415,{error:'请使用 JSON 提交。'});
    const data=await body(req);if(!data||typeof data!=='object'||Array.isArray(data))return json(res,400,{error:'请求格式不正确。'});
    const nickname=clean(data.nickname,20,'昵称'),message=clean(data.message,500,'留言');
    if(typeof data.requestId!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.requestId))return json(res,400,{error:'提交标识不正确，请刷新后重试。'});
    const ip=trustProxy?(req.headers['x-real-ip']||req.socket.remoteAddress):req.socket.remoteAddress;
    const hash=store.hash(String(ip));
    const existing=db.prepare('SELECT id,nickname,message,client_hash FROM comments WHERE request_id=?').get(data.requestId);
    if(existing){if(existing.client_hash!==hash||existing.nickname!==nickname||existing.message!==message)return json(res,409,{error:'提交内容已变化，请重新提交。'});return json(res,200,{id:existing.id,status:'received'});}
    const now=Date.now(),minute=new Date(now-60000).toISOString(),day=new Date(now-86400000).toISOString();
    const duplicate=db.prepare('SELECT id FROM comments WHERE client_hash=? AND nickname=? AND message=? AND created_at>?').get(hash,nickname,message,new Date(now-600000).toISOString());
    if(duplicate)return json(res,200,{id:duplicate.id,status:'received'});
    const recent=db.prepare('SELECT COUNT(*) AS count FROM comments WHERE client_hash=? AND created_at>?').get(hash,minute).count;
    const daily=db.prepare('SELECT COUNT(*) AS count FROM comments WHERE client_hash=? AND created_at>?').get(hash,day).count;
    if(recent||daily>=10)return json(res,429,{error:'提交太频繁，请稍后再试。'},{'Retry-After':recent?'60':'3600'});
    const result=db.prepare('INSERT INTO comments(nickname,message,created_at,client_hash,request_id) VALUES(?,?,?,?,?)').run(nickname,message,new Date(now).toISOString(),hash,data.requestId);
    return json(res,201,{id:Number(result.lastInsertRowid),status:'received'});
   }
   if(!['GET','HEAD'].includes(req.method))return json(res,405,{error:'不支持此操作。'});
   let pathname;try{pathname=decodeURIComponent(url.pathname);}catch{return json(res,400,{error:'地址不正确。'});}
   const file=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
   if(!file.startsWith(root+sep)||pathname.split('/').some(p=>p.startsWith('.')))return json(res,404,{error:'页面不存在。'});
   let info;try{info=await stat(file);}catch{return json(res,404,{error:'页面不存在。'});}if(!info.isFile())return json(res,404,{error:'页面不存在。'});
   const headers={'Content-Type':types[extname(file)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':extname(file)==='.html'?'no-cache':'public, max-age=3600'};
   let start=0,end=info.size-1,status=200;
   if(req.headers.range){const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);if(!m||(!m[1]&&!m[2])){res.writeHead(416,{'Content-Range':`bytes */${info.size}`});return res.end();}if(m[1]){start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}else start=Math.max(0,info.size-Number(m[2]));if(start>end||start>=info.size){res.writeHead(416,{'Content-Range':`bytes */${info.size}`});return res.end();}status=206;headers['Content-Range']=`bytes ${start}-${end}/${info.size}`;}
   headers['Content-Length']=end-start+1;res.writeHead(status,headers);if(req.method==='HEAD')return res.end();const stream=createReadStream(file,{start,end});stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
  }catch(error){if(!res.headersSent)json(res,error.status||500,{error:error.status?error.message:'服务暂时不可用，请稍后再试。'});else res.destroy();if(!error.status)console.error(error);}
 });
 server.on('close',()=>store.close());server.requestTimeout=15000;server.headersTimeout=10000;
 return {server,store};
}
