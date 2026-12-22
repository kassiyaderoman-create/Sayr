import {query,digest,userToken,problem,unavailable} from '../../storage'
import {randomBytes,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
async function account(r:Request){
const bad=(error:string)=>Response.json({error},{status:400})
if(r.headers.get('x-sayr')!=='1')return bad('So‘rov noto‘g‘ri')
const f=await r.formData(),email=String(f.get('email')).trim().toLowerCase(),pass=String(f.get('pass')),op=f.get('mode')
const done=(token:string)=>Response.json({ok:true},{headers:{'Set-Cookie':'sayruser='+token+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+(token?2592000:0)+(process.env.VERCEL?'; Secure':'')}})
if(op==='out'){await query('DELETE FROM sessions WHERE token=?',userToken(r));return done('')}
if(!/^\S+@\S+\.\S+$/.test(email)||email.length>200||pass.length<10||pass.length>128)return bad('Email va parolni tekshiring. Kamida 10 belgi.')
const now=Date.now(),key=digest(email)
const rate=(await query('INSERT INTO throttle VALUES(?,1,?) ON CONFLICT(id) DO UPDATE SET n=CASE WHEN until<? THEN 1 ELSE n+1 END,until=CASE WHEN until<? THEN excluded.until ELSE until END RETURNING n',key,now+600000,now,now)).rows[0]
if(Number(rate.n)>10)return bad('10 daqiqadan so‘ng qayta urinib ko‘ring.')
const a=(await query('SELECT * FROM accounts WHERE email=?',email)).rows[0],salt=String(a?.salt||randomBytes(16).toString('hex')),pw=await promisify(scrypt)(pass,salt,64) as Buffer
let uid=String(a?.uid||crypto.randomUUID())
if(op==='new'&&!a){await query('INSERT INTO accounts VALUES(?,?,?,?)',uid,email,salt,pw.toString('hex'))}
else if(op!=='login'||!a||!timingSafeEqual(pw,Buffer.from(String(a.pw),'hex')))return bad('Email yoki parolni tekshiring. Hisob mavjud bo‘lsa, Kirish tugmasini bosing.')
const token=randomBytes(32).toString('hex')
await query('INSERT INTO sessions VALUES(?,?,?)',digest(token),uid,now+2592000000)
return done(token)
}

export async function POST(r:Request){try{return problem()?unavailable(r):await account(r)}catch(e:any){console.error('Sayr account',e?.code||e?.name);return unavailable(r)}}
