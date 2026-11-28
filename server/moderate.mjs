import {openStore} from './database.mjs';
const [action='list',id]=process.argv.slice(2),store=openStore();
try{
 if(action==='list')console.log(JSON.stringify(store.db.prepare("SELECT id,nickname,message,status,created_at FROM comments WHERE status='pending' ORDER BY id").all(),null,2));
 else if(['approve','reject'].includes(action)&&/^[1-9]\d*$/.test(id||'')){const result=store.db.prepare('UPDATE comments SET status=? WHERE id=?').run(action==='approve'?'approved':'rejected',Number(id));if(!result.changes)throw new Error('找不到该留言。');console.log(`留言 ${id} 已${action==='approve'?'通过审核':'隐藏'}。`);}
 else throw new Error('用法：npm run comments -- list | approve 编号 | reject 编号');
}finally{store.close();}
