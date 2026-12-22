import {createClient as remote} from '@libsql/client/web'
import {createHash} from 'node:crypto'
const schema=[
'CREATE TABLE IF NOT EXISTS profiles(uid TEXT PRIMARY KEY,name TEXT NOT NULL,bio TEXT DEFAULT "",avatar TEXT DEFAULT "",blocked INTEGER DEFAULT 0)',
'CREATE TABLE IF NOT EXISTS posts(id TEXT PRIMARY KEY,uid TEXT,place INTEGER,body TEXT,photo INTEGER,created INTEGER,album TEXT DEFAULT "",parent TEXT DEFAULT "",hidden INTEGER DEFAULT 0)',
'CREATE TABLE IF NOT EXISTS actions(uid TEXT,kind TEXT,target TEXT,value TEXT,stamp INTEGER,PRIMARY KEY(uid,kind,target))',
'CREATE TABLE IF NOT EXISTS edits(id INTEGER PRIMARY KEY AUTOINCREMENT,payload TEXT)',
'CREATE TABLE IF NOT EXISTS logins(uid TEXT PRIMARY KEY,attempts INTEGER,expiry INTEGER,token TEXT)',
'CREATE TABLE IF NOT EXISTS traffic(day TEXT PRIMARY KEY,count INTEGER)',
'CREATE TABLE IF NOT EXISTS files(id TEXT PRIMARY KEY,mime TEXT,bytes BLOB)',
'CREATE TABLE IF NOT EXISTS accounts(uid TEXT PRIMARY KEY,email TEXT UNIQUE,salt TEXT,pw TEXT)',
'CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,uid TEXT,expiry INTEGER)',
'CREATE TABLE IF NOT EXISTS throttle(id TEXT PRIMARY KEY,n INTEGER,until INTEGER)'
]
async function setup(){
 const url=process.env.TURSO_DATABASE_URL?.trim(),authToken=process.env.TURSO_AUTH_TOKEN?.trim()
 if(!url&&process.env.VERCEL)throw Error('Missing URL')
 const db=url?remote({url:url.replace(/^libsql:/,'https:'),authToken}):(await import('@libsql/client')).createClient({url:'file:sayr.db'})
 await db.batch(schema.map(sql=>sql.replaceAll('""',"''")),'write')
 return db
}
let cached:ReturnType<typeof setup>|undefined
export async function query(sql:string,...args:any[]){const db=await(cached??=setup().catch(e=>{cached=undefined;throw e}));return db.execute({sql,args})}
export const DB={prepare:(s:string)=>({bind:(...v:any[])=>({first:async()=> (await query(s,...v)).rows[0],all:async()=>({results:(await query(s,...v)).rows}),run:async()=>({meta:{changes:(await query(s,...v)).rowsAffected}})})})}
export const BUCKET={put:(id:string,b:Uint8Array,h:any)=>query('INSERT INTO files VALUES(?,?,?)',id,h.httpMetadata.contentType,b),delete:(id:string)=>query('DELETE FROM files WHERE id=?',id),get:async(id:string)=>{let a=(await query('SELECT * FROM files WHERE id=?',id)).rows[0];return a?{body:a.bytes as ArrayBuffer,httpMetadata:{contentType:String(a.mime)}}:null}}
export const digest=(x:string)=>createHash('sha256').update(x).digest('hex')
export const userToken=(r:Request)=>digest(r.headers.get('cookie')?.match(/(?:^|; *)sayruser=([a-f0-9]+)/)?.[1]||'')
export async function user(r:Request){return String((await query('SELECT uid FROM sessions WHERE token=? AND expiry>?',userToken(r),Date.now())).rows[0]?.uid||'')}

export function problem(){
 const url=process.env.TURSO_DATABASE_URL?.trim()
 if(!url&&!process.env.VERCEL)return ''
 if(!url)return 'TURSO_DATABASE_URL kiritilmagan.'
 if(!/^(libsql|https):\/\/[^/\s]+/.test(url))return 'TURSO_DATABASE_URL formati noto‘g‘ri.'
 if(!process.env.TURSO_AUTH_TOKEN?.trim())return 'TURSO_AUTH_TOKEN kiritilmagan.'
 return ''
}
export function unavailable(r:Request){
 const q=new URL(r.url).searchParams
 const headers={'Cache-Control':'private, no-store'}
 if(r.method==='GET'&&!q.has('admin')&&!q.has('photo'))return Response.json({offline:true,signed:false,me:null,profiles:[],actions:[],posts:[],edits:[]},{headers})
 return Response.json({error:q.has('admin')?(problem()||'Turso bilan ulanishni va token huquqlarini tekshiring.')+' Vercel → Settings → Environment Variables → Production → Redeploy.':'Hisob xizmati vaqtincha ishlamayapti.'},{status:503,headers})
}
