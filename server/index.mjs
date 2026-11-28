import {createApp} from './app.mjs';
const {server}=createApp({trustProxy:process.env.TRUST_PROXY==='1'});
const host=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||3001);
server.listen(port,host,()=>console.log(`网站与留言服务：http://${host}:${port}`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>process.exit(0)));
