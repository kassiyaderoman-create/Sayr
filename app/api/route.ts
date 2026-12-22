import {DB,BUCKET,user,problem,unavailable} from '../storage'
import items from '../items.json'
export const dynamic='force-dynamic'
const hash=async(s:string)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))).join('-')
async function handle(r:Request){
if(problem())return unavailable(r)
const secret=process.env.SAYR_ADMIN,u=new URL(r.url).searchParams,admin=u.has('admin'),now=Date.now(),uid=admin?"admin":await user(r)
const sql=(s:string,...v:any[])=>DB.prepare(s).bind(...v),run=(s:string,...v:any[])=>sql(s,...v).run(),all=async(s:string,...v:any[])=>(await sql(s,...v).all()).results
const out=(d:any,c=200,cookie='')=>Response.json(d,{status:c,headers:{'Cache-Control':'private,no-store',...(cookie?{'Set-Cookie':'sayradmin='+cookie+'; HttpOnly; '+(process.env.VERCEL?'Secure; ':'')+'SameSite=Strict; Path=/api; Max-Age='+(cookie==='out'?0:3600)}:{})}}),bad=(error='So‘rov noto‘g‘ri.',status=400)=>out({error},status)
if(r.method==='POST'&&(!uid||r.headers.get('x-sayr')!=='1'))return bad('Avval hisobingizga kiring.',401)
if(admin){
 if(!uid)return bad('Avval hisobingizga kiring.',401)
 const login=await sql('SELECT * FROM logins WHERE uid=?',uid).first(),token=r.headers.get('cookie')?.match(/(?:^|; *)sayradmin=([a-f0-9-]+)/)?.[1]
 if(!secret)return bad('Vercel’da SAYR_ADMIN qiymatini kiriting va Redeploy qiling.',503)
 if(r.method==='POST'&&u.has('auth')){
 const pass=await r.text()
 if(!pass){await run("DELETE FROM logins WHERE uid=? AND token<>''",uid);return out({},200,'out')}
 const n=Number(login?.expiry)>now?Number(login.attempts):0
 if(n>=5)return bad('15 daqiqadan so‘ng qayta urinib ko‘ring.',429)
 if(await hash(pass)!==await hash(secret)){await run("INSERT OR REPLACE INTO logins VALUES(?,?,?,'')",uid,n+1,now+900000);return bad('Parol noto‘g‘ri.',403)}
 const id=crypto.randomUUID()
 await run('INSERT OR REPLACE INTO logins VALUES(?,0,?,?)',uid,now+3600000,await hash(id+secret));return out({},200,id)
 }
 if(!token||!login||Number(login.expiry)<now||login.token!==await hash(token+secret))return bad('Parol talab qilinadi.',403)
}
const key=u.get('photo')
if(key){
 if(!admin&&!await sql("SELECT id FROM posts JOIN profiles USING(uid) WHERE id=? AND hidden=0 AND blocked=0 UNION SELECT avatar FROM profiles WHERE avatar=? AND blocked=0 UNION SELECT id FROM edits WHERE json_extract(payload,'$.image')=?",key,key,key).first())return bad('Topilmadi',404)
 const file=await BUCKET.get(key)
 return file?new Response(file.body,{headers:{'Content-Type':file.httpMetadata?.contentType||'image/jpeg','X-Content-Type-Options':'nosniff'}}):new Response(null,{status:404})
}
let me=uid?await sql('SELECT rowid pid,name,bio,avatar,blocked FROM profiles WHERE uid=?',uid).first():null
if(me?.blocked&&!admin)return bad('Profil cheklangan.',403)
if(r.method==='POST'){
 if(Number(r.headers.get('content-length'))>26000000)return bad('Fayl juda katta.')
 const f=await r.formData(),v=(s:string)=>String(f.get(s)||'').trim(),op=v('op'),target=v('target'),file=f.get('file'),id=crypto.randomUUID(),body=v('body'),place=Number(v('place'))
 let media=0
 if(file instanceof File&&file.size){
 const b=new Uint8Array(await file.arrayBuffer())
 const type=b[0]===255&&b[1]===216&&b[2]===255?'image/jpeg':new TextDecoder().decode(b.slice(4,8))==='ftyp'?'video/mp4':b[0]===26&&b[1]===69&&b[2]===223&&b[3]===163?'video/webm':''
 if(!type||b.length>4000000||(type!=='image/jpeg'&&op!=='post'))return bad('JPG, MP4 yoki WebM tanlang (4 MB gacha).')
 media=type==='image/jpeg'?1:2
 if(admin&&op==='edit'||op==='profile'||me&&op==='post'&&body&&body.length<=1200)await BUCKET.put(id,b,{httpMetadata:{contentType:type}})
 }
 if(admin){
 if(op==='block')await run('UPDATE profiles SET blocked=1-blocked WHERE rowid=? AND uid<>?',target,uid)
 else if(op==='hide')await run('UPDATE posts SET hidden=1-hidden WHERE id=?',target)
 else if(op==='resolve')await run("DELETE FROM actions WHERE kind='report' AND target=?",target)
 else if(op==='edit'){
 const data=Object.fromEntries(['name','region','cat','description','price','hours','transport','season','image','source'].map(k=>[k,v(k).slice(0,2000)]))
 if(data.source){try{if(new URL(data.source).protocol!=='https:')return bad()}catch{return bad()}};if(!data.name||!data.region||!data.description)return bad()
 if(media)data.image=id
 if(data.image&&!/^[a-f0-9-]{36}$/.test(data.image)||data.source&&!/^https:\/\//.test(data.source))return bad()
 if(target)await run('INSERT OR REPLACE INTO edits VALUES(?,?)',Number(target),JSON.stringify(data))
 else await run('INSERT INTO edits SELECT max(10000,coalesce(max(id),0)+1),? FROM edits',JSON.stringify(data))
 }else if(op==='reset')await run('DELETE FROM edits WHERE id=?',target)
 else return bad()
 }else if(op==='profile'){
 if(v('name').length<2||v('name').length>36)return bad('Ism 2–36 belgidan iborat bo‘lsin.')
 await run('INSERT INTO profiles(uid,name,bio,avatar) VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET name=excluded.name,bio=excluded.bio,avatar=excluded.avatar',uid,v('name'),v('bio').slice(0,350),media?id:me?.avatar||'')
 if(media&&me?.avatar)await BUCKET.delete(String(me.avatar))
 }else if(!me)return bad('Profil yarating.',403)
 else if(op==='remove'){
 const res=await run('DELETE FROM posts WHERE uid=? AND id=?',uid,target)
 if(res.meta.changes)await BUCKET.delete(target)
 }else if(op==='post'){
 if(!body||body.length>1200||!Number.isInteger(place)||place<0||place>=27+items.length&&!await sql('SELECT id FROM edits WHERE id=?',place).first())return bad('Matn va manzilni tekshiring.')
 await run('INSERT INTO posts VALUES(?,?,?,?,?,?,?,?,0)',id,uid,place,body,media,now,v('album').slice(0,55),v('parent').slice(0,36))
 }else if(['like','report','follow','rating','visit','save','plan','read'].includes(op)&&target&&target.length<=80){
 const value=v('value')
 if(op==='rating'&&!/^[1-5]$/.test(value))return bad()
 if(!value)await run('DELETE FROM actions WHERE uid=? AND kind=? AND target=?',uid,op,target)
 else await run('INSERT OR REPLACE INTO actions VALUES(?,?,?,?,?)',uid,op,target,value.slice(0,op==='plan'?4000:250),now)
 }else return bad()
 return out({ok:true})
}
if(u.has('view')&&!admin)await run('INSERT INTO traffic VALUES(?,1) ON CONFLICT(day) DO UPDATE SET count=count+1',new Date(now+18000000).toISOString().slice(0,10))
const [profiles,posts,actions,edits]=await Promise.all([
 all('SELECT rowid pid,name,bio,avatar,blocked FROM profiles '+(admin?'':'WHERE blocked=0')),
 all('SELECT id,name,profiles.rowid pid,body,place,photo,created,album,parent,hidden,posts.uid=? AS mine FROM posts JOIN profiles USING(uid) '+(admin?'':'WHERE hidden=0 AND blocked=0 ')+'ORDER BY created DESC LIMIT 1000',uid),
 all("SELECT profiles.rowid pid,kind,target,value,stamp FROM actions JOIN profiles USING(uid) WHERE (blocked=0 AND (kind IN ('like','follow','rating') OR uid=?)) OR (kind='report' AND ?=1)",uid,admin?1:0),
 all('SELECT * FROM edits')])
return out({signed:!!uid,me,profiles,posts,actions,edits,...admin?{traffic:await all('SELECT * FROM traffic ORDER BY day DESC LIMIT 90')}:{}})
}
async function safe(r:Request){try{return await handle(r)}catch(e:any){console.error('Sayr API',e?.code||e?.name);return unavailable(r)}}
export {safe as GET,safe as POST}
