'use client'
import {useEffect,useState,useRef} from 'react'
import {MapPin,Bookmark,Search,ChevronLeft,ChevronRight,ChevronDown,X,Camera,MapPinned,Mountain,Landmark,Building2,LayoutGrid,Palette,UserRound,Pause,Play,Trash2,Plus} from 'lucide-react'
import {api,catalog,regions,form,cats} from './catalog'
import {Trip,Atlas,Weather,Culture,maps} from './Trip'
import introText from './intro.json'
import authors from './authors.json'
import {Heart,Flag,Bell,Menu,Check,Star} from 'lucide-react'
const movies:any={'Toshkent shahri':'klbNT870dHQ','Toshkent viloyati':'7SCu594KE-8',Samarqand:'9rArLIzKLNs',Buxoro:'uDBjszvdI9Y',Andijon:'y2DZVrR6WCo',Xorazm:'SKr4te4tbzU',Qashqadaryo:'8V4H2ujVGc4',Surxondaryo:'tpSQn6ZkwhQ',Jizzax:'To3FoM_TgQE',Navoiy:'_m2DoVUWtL0',Sirdaryo:'6Mr7cM4us_U','Farg‘ona':'k5Fx9WfEGe8',Namangan:'bSivTtWAoK4','Qoraqalpog‘iston':'n1o9aoZciU8'}
const slides=[0,1,2,12],icons=[LayoutGrid,Mountain,Landmark,Palette,Building2],norm=(s:string)=>s.toLowerCase().replace(/[^a-z0-9а-я]/g,'')
const intro=[2,1,5,14,3,12,0,13]
const photo=(s:string)=>'/api?photo='+s
export default function Sayr({place=-1}:{place?:number}){
const [slide,S]=useState(0),[paused,pause]=useState(false),[tab,T]=useState(0),[region,R]=useState(''),[cat,C]=useState(0),[q,Q]=useState(''),[count,N]=useState(16),[saved,B]=useState<number[]>([]),[modal,M]=useState(''),[idx,I]=useState(Math.max(place,0)),[data,A]=useState<any>({posts:[],actions:[],profiles:[]}),[err,E]=useState(''),[busy,W]=useState(false),[lang,L]=useState(0),[user,U]=useState(0),[album,H]=useState(''),[parent,D]=useState(''),[deep,showTop]=useState(false),[image,G]=useState(0),[film,F]=useState(false),[pending,Y]=useState(''),[msg,J]=useState('')
const t=(...s:string[])=>s[lang]||s[0],nav=[t('Kashf eting','Explore','Открытия'),t('Xarita','Map','Карта'),t('Sayohatchilar','Travelers','Путешественники'),t('Safar rejasi','Plan a trip','Маршрут'),t('Taom va tadbirlar','Food & events','Еда и события'),t('Saqlanganlar','Saved','Избранное'),t('Kundalik','Journal','Дневник'),t('Bildirishnomalar','Alerts','Уведомления')]
const [cols,setCols]=useState(4)
useEffect(()=>{const resize=()=>setCols(window.innerWidth<=900?2:4);resize();window.addEventListener('resize',resize);return()=>window.removeEventListener('resize',resize)},[])
const end=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null),touch=useRef(0)
const {me,actions,posts,profiles}=data,all=catalog(data.edits),lookup=(id:number)=>all.find(p=>p.id===id),p=lookup(place),h=lookup(slides[slide])
const mine=(k:string,id:any)=>actions.find((a:any)=>a.kind===k&&a.pid===me?.pid&&a.target===String(id))?.value
const tally=(k:string,id:any)=>actions.filter((a:any)=>a.kind===k&&a.target===String(id))
const visited=all.filter(x=>mine('visit',x.id)),current=profiles.find((a:any)=>a.pid===user)||me
const alerts=[...actions.filter((a:any)=>a.pid!==me?.pid&&(a.kind==='follow'&&+a.target===me?.pid||a.kind==='like'&&posts.some((b:any)=>b.id===a.target&&b.mine))),...posts.filter((a:any)=>!a.mine&&a.parent&&posts.some((b:any)=>b.id===a.parent&&b.mine)).map((a:any)=>({...a,stamp:a.created,kind:'reply'}))].sort((a,b)=>b.stamp-a.stamp)
function open(m:string){M(m);E('')}
function compose(m:string,i=idx,reply=''){I(i);D(reply);Y(m);open(me?m:'profile')}
function go(i:number,id=0){if(i===2)update();if(place!==-1){location.href='/?tab='+i+'&user='+id+'#explore';return}
 T(i);Q('');R('');C(0);U(id);H('');M('');N(16);if(i===7&&me)act('read','all',String(Date.now()));requestAnimationFrame(()=>document.querySelector('#explore')?.scrollIntoView({behavior:'smooth'}))}
async function update(view=false){try{const d=await api(undefined,view?'?view':'');A(d);if(d.me)B(Array.from(new Set<number>([...JSON.parse(localStorage.sayr||'[]'),...d.actions.filter((a:any)=>a.kind==='save').map((a:any)=>+a.target)])))}catch(e:any){J(e.message)}}
useEffect(()=>{const z=new URLSearchParams(location.search);L(Number(localStorage.sayrLang)||0);B(JSON.parse(localStorage.sayr||'[]'));update(true);if(z.has('profile'))open('profile');if(z.has('tab'))go(+z.get('tab')!,Number(z.get('user')))
 const onScroll=()=>showTop(window.scrollY>850);window.addEventListener('scroll',onScroll);return()=>window.removeEventListener('scroll',onScroll)},[])
useEffect(()=>{if(!msg)return;let timeout=setTimeout(()=>J(''),3800);return()=>clearTimeout(timeout)},[msg])
useEffect(()=>{if(paused||modal||place>=0||film||matchMedia('(prefers-reduced-motion: reduce)').matches)return
let timer=setTimeout(()=>S((slide+1)%4),10000);return()=>clearTimeout(timer)},[slide,paused,modal,film])
useEffect(()=>{if(modal){dialog.current?.showModal();dialog.current?.scrollTo(0,0)}else dialog.current?.close();document.body.style.overflow=modal?'hidden':''},[modal])
useEffect(()=>{N(16)},[cat,q,region,tab])
useEffect(()=>{if(!end.current||tab||cat||region||q)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting)N(n=>n+16)},{rootMargin:'350px'});o.observe(end.current);return()=>o.disconnect()},[count,cat,q,region,tab])
async function send(f:FormData,close=false){
 W(true);E('')
 try{await api(f);await update()
 if(close){open(f.get('op')==='profile'?pending:'');Y('');J(t('Saqlandi','Saved','Сохранено'))}
 if(f.get('op')==='plan'||f.get('op')==='report')J(t('Saqlandi','Saved','Сохранено'))
 }catch(e:any){E(e.message);J(e.message)}finally{W(false)}
}
function act(op:string,target:any,value?:string){if(!me){Y('');open('profile');return}return send(form({op,target,value:value??(mine(op,target)?'':'1')}))}
function mark(i:number){return <button className="mark" aria-label={nav[5]} aria-pressed={saved.includes(i)} onClick={()=>{const s=saved.includes(i)?saved.filter(x=>x!==i):[...saved,i];B(s);localStorage.sayr=JSON.stringify(s);if(me)act('save',i)}}><Bookmark fill={saved.includes(i)?'currentColor':'none'}/></button>}
function avatar(a:any){return a?.avatar?<img className="avatar" alt="" src={photo(a.avatar)}/>:<UserRound/>}
function post(a:any){return <article key={a.id} className="box"><div className="row"><button onClick={()=>go(6,a.pid)}>{avatar(profiles.find((x:any)=>x.pid===a.pid))}{a.name}</button><small>{new Date(a.created).toLocaleDateString('uz-UZ')}</small></div>
{a.photo===1?<img src={photo(a.id)} loading="lazy" alt={a.body}/>:a.photo===2?<video src={photo(a.id)} controls playsInline/>:null}
<p>{a.body}</p><a className="link" href={'/joy/'+a.place}><MapPin/>{lookup(a.place)?.name} {a.album&&'· '+a.album}</a>
<div className="row"><button aria-label="Like" onClick={()=>act('like',a.id)}><Heart fill={mine('like',a.id)?'#f35124':'none'}/>{tally('like',a.id).length}</button>
{!a.parent&&<button onClick={()=>compose('comment',a.place,a.id)}>{t('Javob','Reply','Ответить')}</button>}
{a.mine?<button aria-label="O‘chirish" onClick={()=>confirm(t('O‘chirilsinmi?','Delete?','Удалить?'))&&send(form({op:'remove',target:a.id}))}><Trash2/></button>:<button aria-label="Shikoyat" onClick={()=>{const s=prompt(t('Shikoyat sababi','Report reason','Причина жалобы'));if(s)act('report',a.id,s)}}><Flag/></button>}</div>
{!a.parent&&posts.filter((x:any)=>x.parent===a.id).map(post)}</article>}
const list=[...intro.map(lookup),...all.filter(x=>!intro.includes(x.id))].filter(x=>(tab!==5||saved.includes(x.id))&&(!region||x.region===region)&&(!cat||x.cat===cats[cat-1])&&norm(x.name+x.region+x.cat).includes(norm(q)))
const cards=Array.from({length:!tab&&!q&&!region&&!cat?count:list.length},(_,n)=>list[(n+Math.floor(n/list.length)*5)%list.length])
const categories=[t('Barchasi','All','Все'),t('Tabiat','Nature','Природа'),t('Tarix','History','История'),t('Madaniyat','Culture','Культура'),t('Shahar','City','Город')]
function card(x:any,n:number){return <div className="card" key={x.id+'-'+n}><a href={'/joy/'+x.id}><div className="crop"><img loading="lazy" src={x.images[0]} alt={x.name}/></div><h3>{x.name}</h3><span><MapPin/>{x.region} · {categories[cats.indexOf(x.cat)+1]}</span></a>{mark(x.id)}</div>}
const langPick=<select aria-label="Til" className="lang" value={lang} onChange={e=>{L(+e.target.value);localStorage.sayrLang=e.target.value}}><option value="0">UZ</option><option value="1">EN</option><option value="2">RU</option></select>
const video=(id:string)=> <iframe title="Uzbekistan Travel" loading="lazy" allow="autoplay; fullscreen" src={'https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&rel=0&mute=1&autoplay=1&loop=1&playlist='+id}/>
const profile=<button aria-label={me?.name||nav[6]} className="white" onClick={()=>{Y('');open('profile')}}>{avatar(me)}{me?.name||t('Ro‘yxatdan o‘tish','Sign up','Регистрация')}</button>
const swipe=(fn:(i:number)=>void)=>({onTouchStart:(e:any)=>touch.current=e.touches[0].clientX,onTouchEnd:(e:any)=>{const a=touch.current-e.changedTouches[0].clientX;if(Math.abs(a)>45)fn(a>0?1:-1)}})
const scores=tally('rating',place),personPosts=posts.filter((a:any)=>a.pid===current?.pid&&!a.parent)
return <main>
{place===-1?<><section className="hero" {...swipe(i=>S((slide+i+4)%4))}>
<img className="pan" key={h.id} src={h.images[0]} alt={h.name}/>
{film&&<div className="cinema">{video(movies[h.region])}</div>}
<header><button className="logo" onClick={()=>{S(0);T(0);scrollTo(0,0)}}><svg viewBox="0 0 48 48" width="46" height="46">{Array.from({length:12},(_,i)=><rect key={i} x="21" y="1" width="6" height="17" rx="3" transform={'rotate('+i*30+' 24 24)'} fill="#ff642e"/>)}</svg>sayr</button>
<nav>{nav.slice(0,4).map((x,i)=><button key={x} onClick={()=>go(i)}>{x}</button>)}</nav>
<div className="line">{langPick}{profile}<button aria-label="Menu" onClick={()=>open('menu')}><Menu/></button></div></header>
<div className="caption" key={slide}><div className="loc"><MapPin/>{h.region}, {t('O‘zbekiston','Uzbekistan','Узбекистан')}</div><h1>{['Registon','Chorvoq','Ichan qal’a','Mo‘ynoq'][slide]}</h1>
<div className="line"><a className="orange" href={'/joy/'+h.id}>{t('Batafsil','Explore','Подробнее')}</a>{mark(h.id)}<button className="mark" aria-label="Video" onClick={()=>{F(!film);pause(!film)}}>{film?<X/>:<Play/>}</button></div></div>
<div className="controls"><button aria-label="Oldingi" onClick={()=>S((slide+3)%4)}><ChevronLeft/></button><div className="bars">{slides.map((x,i)=><button key={x} aria-label={lookup(x).name} onClick={()=>S(i)} className={i===slide?'current':''}/>)}</div><button aria-label="Keyingi" onClick={()=>S((slide+1)%4)}><ChevronRight/></button><button aria-label="Slaydlarni boshqarish" onClick={()=>pause(!paused)}>{paused?<Play/>:<Pause/>}</button></div>
</section><section id="explore">
<div className="row"><h2>{nav[tab]}</h2>
{[0,1,5].includes(tab)?<div className="filters"><label><Search/><input type="search" placeholder={t('Joy qidirish','Search','Поиск')} value={q} onChange={e=>Q(e.target.value)}/></label><label><MapPin/><select aria-label="Hudud" value={region} onChange={e=>R(e.target.value)}><option value="">{t('Barcha hududlar','All regions','Все регионы')}</option>{regions.map(r=><option key={r}>{r}</option>)}</select><ChevronDown/></label></div>:<button className="orange" onClick={()=>compose('post',0)}><Camera/>{t('Post qo‘shish','New post','Новая запись')}</button>}</div>
{[0,1,5].includes(tab)?<>{tab===1&&<><Atlas r={region} select={(r:string)=>R(r===region?'':r)} visited={visited.map(x=>x.region)}/><p>{region||t('Hududni tanlang','Select a region','Выберите регион')} · {list.length}</p></>}
<div className="chips">{categories.map((c,i)=>{const Icon=icons[i];return <button key={c} className={cat===i?'active':''} onClick={()=>C(i)}><Icon/>{c}</button>})}<button onClick={()=>go(5)}><Bookmark/>{nav[5]}</button><button onClick={()=>go(4)}>{nav[4]}</button></div>
<div className="masonry">{Array.from({length:cols},(_,i)=><div key={i}>{cards.filter((_,n)=>n%cols===i).map(card)}</div>)}</div>{!cards.length&&<div className="empty"><p>{t('Hozircha manzil yo‘q','No places found','Нет мест')}</p><button className="orange" onClick={()=>go(0)}>{nav[0]}</button></div>}</>:tab===3?<Trip key={me?.pid} places={all} t={t} save={(v:string)=>act('plan','main',v)} plan={mine('plan','main')}/>:tab===4?<Culture t={t}/>:tab===7?<>{!alerts.length&&<p>{t('Yangi xabar yo‘q','No notifications','Нет уведомлений')}</p>}{alerts.map((a:any,i:number)=><button key={i} className="box" onClick={()=>go(6,a.pid)}>{profiles.find((x:any)=>x.pid===a.pid)?.name} · {a.kind==='follow'?t('Sizni kuzatdi','Followed you','Подписка'):a.kind==='reply'?a.body:t('Postingizni yoqtirdi','Liked your post','Оценил запись')}</button>)}</>:tab===6?(current?<><div className="box"><div className="line">{avatar(current)}<h3>{current.name}</h3>{current.pid!==me?.pid?<button className="plain" onClick={()=>act('follow',current.pid)}>{mine('follow',current.pid)?t('Kuzatilmoqda','Following','Подписка'):t('Kuzatish','Follow','Подписаться')}</button>:profile}</div><p>{current.bio}</p><small>{t('Kuzatuvchilar','Followers','Подписчики')} · {tally('follow',current.pid).length}</small></div>
{current.pid===me?.pid&&<><h3>{t('Borgan joylarim','Visited','Посещено')} · {visited.length}</h3><Atlas r="" select={(r:string)=>{go(1);R(r)}} visited={visited.map(x=>x.region)}/><div className="chips">{visited.map(x=><a key={x.id} href={'/joy/'+x.id}>{x.name}</a>)}</div></>}
<div className="chips">{Array.from(new Set<string>(['',...personPosts.map((a:any)=>a.album)])).map(b=><button key={b} className={b===album?'active':''} onClick={()=>H(b)}>{b||categories[0]}</button>)}</div><div className="grid">{personPosts.filter((a:any)=>!album||album===a.album).map(post)}</div></>:profile):<>
<div className="chips"><button className={user===0?'active':''} onClick={()=>U(0)}>{categories[0]}</button><button className={user===-1?'active':''} onClick={()=>U(-1)}>{t('Kuzatilmoqda','Following','Подписки')}</button>{[...profiles].sort((a,b)=>tally('follow',b.pid).length-tally('follow',a.pid).length).map(a=><button key={a.pid} onClick={()=>go(6,a.pid)}>{avatar(a)}{a.name} · {tally('follow',a.pid).length}</button>)}</div>
<div className="grid">{posts.filter((a:any)=>!a.parent&&(!user||mine('follow',a.pid))).map(post)}</div>{!posts.some((a:any)=>!a.parent&&(!user||mine('follow',a.pid)))&&<div className="empty"><Camera/><p>{t('Birinchi sayohat hikoyangizni ulashing.','Share your first trip.','Поделитесь путешествием.')}</p></div>}</>}
<div ref={end}/></section></>:<>
<div className="row mini"><a className="brand" href="/">✺ sayr</a>{langPick}<button aria-label="Menu" onClick={()=>open('menu')}><Menu/></button></div>
{p?<section className="details"><div className="trip"><div><div className="gallery" {...swipe(i=>G((image+i+p.images.length)%p.images.length))}><img src={p.images[image]} alt={p.name}/>{p.images.length>1&&<div className="row"><button aria-label="Oldingi" onClick={()=>G((image+p.images.length-1)%p.images.length)}><ChevronLeft/></button><button aria-label="Keyingi" onClick={()=>G((image+1)%p.images.length)}><ChevronRight/></button></div>}</div><div className="thumbs">{p.images.map((s:string,i:number)=><button key={i} onClick={()=>G(i)}><img src={s} alt={p.name}/></button>)}</div>
{p.source&&<a target="_blank" className="credit" href={p.source}>{authors[place]||t('Manba','Source','Источник')} · {p.source.split("/")[2]}</a>}{p.credit&&<a href={p.credit} className="credit" target="_blank">Uzbekistan Travel</a>}
</div><div><span><MapPin/>{p.region} · {categories[cats.indexOf(p.cat)+1]}</span><h2>{p.name}</h2><p>{lang&&!p.edited&&introText[place]?introText[place][lang-1]:p.description}</p>{lang>0&&p[lang===1?'en':'ru']&&<a target="_blank" className="link" href={p[lang===1?'en':'ru']}>{t('Maqola','Read in English','Читать по-русски')}</a>}
<div className="line wrap"><a className="orange" target="_blank" href={maps(p.name+' '+p.region)}><MapPinned/>{nav[1]}</a>{mark(place)}<button className="plain" onClick={()=>act('visit',place)}>{mine('visit',place)&&<Check/>}{t('Borganman','Visited','Был здесь')}</button></div>
<div className="line rating">{[1,2,3,4,5].map(i=><button key={i} aria-label={String(i)} onClick={()=>act('rating',place,String(i))}><Star fill={i<=Number(mine('rating',place))?'#ff8b23':'none'}/></button>)}{scores.length?(scores.reduce((s:number,a:any)=>s+Number(a.value),0)/scores.length).toFixed(1)+' · '+scores.length:t('Baholang','Rate','Оцените')}</div>
<div className="box practical"><Weather region={p.region} t={t}/><p>{t('Mavsum','Season','Сезон')} · {p.season||t('Bahor va kuz','Spring and autumn','Весна и осень')}</p><p>{t('Ish vaqti','Hours','Часы')} · {p.hours||'—'}<br/>{t('Kirish','Admission','Вход')} · {p.price||'—'}</p>
{(!p.hours||!p.price)&&<a className="link" href={'https://www.google.com/search?q='+encodeURIComponent(p.name+' '+p.region+' tickets opening hours')} target="_blank">{t('Vaqt va narxni tekshirish','Check hours and prices','Уточнить часы и цены')}</a>}
<p>{p.transport}</p><div className="line wrap">{[['hotels',t('Mehmonxonalar','Hotels','Отели')],['restaurant',t('Taomlar','Dining','Еда')],['bus stop',t('Transport','Transport','Транспорт')]].map(([k,v])=><a target="_blank" key={k} className="link" href={maps(k+' near '+p.name+' '+p.region)}>{v}</a>)}</div></div></div></div>
<div className="trip"><div><h3>{p.region} · Uzbekistan Travel</h3>{video(movies[p.region])}<a className="link" target="_blank" href={'https://www.youtube.com/watch?v='+movies[p.region]}>YouTube</a></div>
<div><div className="row"><h3>{t('Taassurotlar','Reviews','Отзывы')}</h3><button className="plain" onClick={()=>compose('post',place)}><Camera/>Post</button><button className="link" onClick={()=>compose('comment',place)}><Plus/>{t('Sharh','Review','Отзыв')}</button></div>{posts.filter((a:any)=>a.place===place&&!a.parent).map(post)}</div></div>
<h3>{t('Shu hududda','In this region','В регионе')}</h3><div className="grid">{all.filter(x=>x.region===p.region&&x.id!==place).slice(0,4).map(card)}</div></section>:<p>{data.edits?'Manzil topilmadi':'…'}</p>}</>}
{deep&&<button className="top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>{t('Yuqoriga','Top','Наверх')}</button>}
{msg&&!modal&&<div className="toast">{msg}</div>}
<dialog ref={dialog} onCancel={()=>M('')} onClick={e=>{if(e.target===dialog.current)M('')}}><div className="inner pad"><button aria-label="Yopish" className="close" onClick={()=>M('')}><X/></button>
{modal==='menu'?<div className="menulist"><a href="/" className="brand">✺ sayr</a>{nav.map((x,i)=><button key={i} onClick={()=>go(i)}>{x}{i===7&&<><Bell/>{alerts.filter((a:any)=>a.stamp>Number(mine('read','all')||0)).length}</>}</button>)}{profile}</div>:<>
<h3>{modal==='profile'?(me?t('Profil','Profile','Профиль'):t('Ro‘yxatdan o‘tish','Sign up','Регистрация')):modal==='post'?t('Sayohat hikoyasi','Trip story','Рассказ'):t('Sharh yozish','Write a review','Написать отзыв')}</h3>
{modal==='profile'&&!data.signed?<form onSubmit={async e=>{e.preventDefault();const f=new FormData(e.currentTarget);f.set('mode',(e.nativeEvent as SubmitEvent).submitter?.getAttribute('value')||'login');try{await api(f,'/account');await update();E('')}catch(e:any){E(e.message)}}}><input name="email" placeholder="Email" type="email" required/><input name="pass" type="password" placeholder="Parol · kamida 10 belgi" minLength={10} maxLength={128} required/><button className="orange" value="login">{t('Kirish','Sign in','Войти')}</button><button className="plain" value="new">{t('Hisob yaratish','Create account','Регистрация')}</button></form>:<form key={modal} onSubmit={e=>{e.preventDefault();send(new FormData(e.currentTarget),true)}}><input type="hidden" name="op" value={modal==='profile'?'profile':'post'}/>
{modal==='profile'?<><input name="name" required minLength={2} maxLength={36} defaultValue={me?.name||''} placeholder={t('Ismingiz','Name','Имя')}/><textarea name="bio" maxLength={350} defaultValue={me?.bio||''} placeholder={t('O‘zim haqimda','About me','О себе')}/>Avatar<input type="file" accept="image/*" name="file"/></>:<><input type="hidden" name="parent" value={parent}/>{parent?<input type="hidden" name="place" value={idx}/>:<select name="place" defaultValue={idx} aria-label="Manzil">{all.map(x=><option value={x.id} key={x.id}>{x.name}</option>)}</select>}{modal==='post'&&<><small>JPG · PNG · MP4 · WebM · 4 MB</small><input type="file" accept="image/*,video/mp4,video/webm" name="file"/><input name="album" placeholder={t('Albom nomi','Album','Альбом')} maxLength={55}/></>}<textarea required maxLength={1200} name="body" placeholder={t('Taassurotlaringiz…','Share your experience…','Ваши впечатления…')}/></>}
<button className="orange" disabled={busy}>{busy?'…':modal==='profile'?t('Saqlash','Save','Сохранить'):t('Ulashish','Post','Отправить')}</button></form>}
{modal==='profile'&&me&&<div className="line wrap"><button className="plain" onClick={()=>go(6)}>{nav[6]}</button><button type="button" className="link" onClick={async()=>{await api(form({mode:'out'}),'/account');localStorage.removeItem('sayr');location.href='/'}}>{t('Chiqish','Sign out','Выход')}</button></div>}</>}{err&&<p role="alert">{err}</p>}</div></dialog>
</main>}
