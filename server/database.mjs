import {DatabaseSync} from 'node:sqlite';
import {mkdirSync, existsSync, readFileSync, writeFileSync} from 'node:fs';
import {resolve, dirname} from 'node:path';
import {randomBytes, createHmac} from 'node:crypto';

export function openStore(path=process.env.DATABASE_PATH||'data/guestbook.sqlite'){
 const file=resolve(path);mkdirSync(dirname(file),{recursive:true});
 const db=new DatabaseSync(file);db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS comments(id INTEGER PRIMARY KEY AUTOINCREMENT, nickname TEXT NOT NULL, message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')), created_at TEXT NOT NULL, client_hash TEXT NOT NULL, request_id TEXT NOT NULL UNIQUE);
 CREATE INDEX IF NOT EXISTS comments_public ON comments(status,id DESC);
 CREATE INDEX IF NOT EXISTS comments_client ON comments(client_hash,created_at);`);
 const saltPath=file+'.salt';if(!existsSync(saltPath))writeFileSync(saltPath,randomBytes(32),{mode:0o600});const salt=readFileSync(saltPath);
 return {db,hash:ip=>createHmac('sha256',salt).update(ip).digest('hex'),close:()=>db.close()};
}
