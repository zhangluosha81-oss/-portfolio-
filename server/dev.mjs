import {createServer} from 'vite';
import {createApp} from './app.mjs';
const {server}=createApp();
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(3001,'127.0.0.1',resolve);});
let vite;try{vite=await createServer();await vite.listen();vite.printUrls();}catch(e){server.close();throw e;}
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,async()=>{await vite.close();server.close(()=>process.exit(0));});
