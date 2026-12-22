'use client'
import {useEffect,useState} from 'react'
import {api,catalog,regions,cats,form} from '../catalog'
export default function Admin(){
 const [data,A]=useState<any>(null),[tab,T]=useState(0),[q,Q]=useState(''),[edit,I]=useState<any>(null),[err,E]=useState(''),[busy,B]=useState(false)
 const tabs=['Umumiy','Manzillar','Foydalanuvchilar','Postlar','Shikoyatlar']
 async function load(){try{A(await api(undefined,'?admin'))}catch(e:any){A(null);if(!e.message.includes('talab'))E(e.message)}}
 useEffect(()=>{load()},[])
 async function send(f:FormData|string){
 B(true);E('')
 try{await api(f,typeof f==='string'?'?admin&auth':'?admin');I(null);await load();if(typeof f!=='string')E('Saqlandi.')}catch(e:any){E(e.message);if(e.message.includes('talab'))A(null)}finally{B(false)}}
 const act=(op:string,target:any)=>{if(confirm('Amalni tasdiqlaysizmi?'))send(form({op,target}))}
 if(!data)return <main className="gate"><form className="box" onSubmit={e=>{e.preventDefault();send(String(new FormData(e.currentTarget).get('pass')));e.currentTarget.reset()}}><a href="/" className="brand">✺ sayr</a><h2>Boshqaruv</h2><input name="pass" type="password" placeholder="Admin paroli" autoComplete="current-password" required/><button className="orange" disabled={busy}>Kirish</button><small>{err}</small></form></main>
 const list=catalog(data.edits),reports=data.actions.filter((x:any)=>x.kind==='report'),rows=[[],list,data.profiles,data.posts,reports][tab]
 return <main className="admin"><div className="row"><a href="/" className="brand">✺ sayr</a><b>Admin paneli</b><button className="plain" onClick={()=>send('')}>Chiqish</button></div>
 <div className="chips">{tabs.map((x,i)=><button key={x} className={tab===i?'active':''} onClick={()=>{T(i);Q('');I(null);E('')}}>{x}</button>)}</div>
 {err&&<p role="status">{err}</p>}
 {!tab?<><div className="grid">{[list.length,data.profiles.length,data.posts.length,reports.length].map((n,i)=><button key={i} className="box" onClick={()=>T(i+1)}><h2>{n}</h2>{tabs[i+1]}</button>)}</div><section className="box"><h3>Sahifa ko‘rishlari · 90 kun</h3>{data.traffic.map((x:any)=><p key={x.day}>{x.day} <meter value={x.count} max={Math.max(...data.traffic.map((t:any)=>t.count))}/> {x.count}</p>)}</section></>:edit?<form key={edit.id??'new'} className="box" onSubmit={e=>{e.preventDefault();send(new FormData(e.currentTarget))}}>
 <h3>{edit.name||'Yangi manzil'}</h3><input type="hidden" name="op" value="edit"/><input type="hidden" name="target" value={edit.id??''}/><input type="hidden" name="image" value={edit.image||''}/>
 {Object.entries({name:'Nomi',region:'Hudud',cat:'Toifa',description:'Tavsif',hours:'Ish vaqti',price:'Kirish narxi',transport:'Transport',season:'Mavsum',source:'Manba (https://)'}).map(([k,v])=><div key={k}>{v}{['region','cat'].includes(k)?<select name={k} defaultValue={edit[k]}>{(k==='region'?regions:cats).map(x=><option key={x}>{x}</option>)}</select>:k==='description'?<textarea name={k} defaultValue={edit[k]} required/>:<input name={k} defaultValue={edit[k]} required={k==='name'}/>}</div>)}
 Muqova<input name="file" type="file" accept="image/*" required={!edit.name}/><button className="orange" disabled={busy}>Saqlash</button><button type="button" onClick={()=>I(null)}>Bekor qilish</button></form>:<>
 <div className="row"><label><input placeholder="Qidirish" value={q} onChange={e=>Q(e.target.value)}/></label>{tab===1&&<button className="orange" onClick={()=>I({})}>Manzil qo‘shish</button>}</div>
 {!rows.length&&<p>Hozircha yozuv yo‘q.</p>}
 {rows.filter((x:any)=>JSON.stringify(x).toLowerCase().includes(q.toLowerCase())).map((x:any,i:number)=>{
 const a=tab===4?data.posts.find((p:any)=>p.id===x.target):x
 return <div key={i} className="box row"><div><strong>{a?.name||'Post o‘chirilgan'}</strong> {a?.region}{a?.bio}<p>{a?.body}</p>{tab===4&&<b>Shikoyat #{x.pid} · {x.value}</b>}{!!a?.photo&&(a.photo===2?<video controls src={'/api?admin&photo='+a.id}/>:<img width="140" src={'/api?admin&photo='+a.id}/>)}</div><div className="line wrap">
 {tab===1?<><button onClick={()=>I(x)}>Tahrirlash</button>{x.edited&&<button className="link" onClick={()=>act('reset',x.id)}>{x.id>=10000?'O‘chirish':'Asliga qaytarish'}</button>}</>:tab===2?x.pid===data.me?.pid?'Siz':<button onClick={()=>act('block',x.pid)}>{x.blocked?'Tiklash':'Cheklash'}</button>:a&&<button onClick={()=>act('hide',a.id)}>{a.hidden?'Ko‘rsatish':'Yashirish'}</button>}
 {tab===4&&<button className="link" onClick={()=>act('resolve',x.target)}>Yopish</button>}</div></div>})}</>}
 </main>}
