'use client'
import {useState,useEffect} from 'react'
import {cats} from './catalog'
import albums from './albums.json'
import areas from './areas.json'
const food:any={'Toshkent shahri':'To‘y oshi','Toshkent viloyati':'Hasip','Samarqand':'Samarqand palovi','Buxoro':'Oshi sofi','Xorazm':'Shivit oshi','Qoraqalpog‘iston':'Baliq kabob','Andijon':'Andijon palovi','Farg‘ona':'Marg‘ilon patiri','Namangan':'Chust osh','Qashqadaryo':'Tandir go‘sht','Surxondaryo':'Gilmindi','Jizzax':'Jizzax somsa','Sirdaryo':'Qovurilgan baliq','Navoiy':'Nurota kabobi'}
const coords:any={'Toshkent shahri':[41.31,69.28],'Toshkent viloyati':[41.55,70.01],Samarqand:[39.65,66.97],Buxoro:[39.77,64.43],Xorazm:[41.38,60.36],'Qoraqalpog‘iston':[42.46,59.6],Andijon:[40.78,72.34],'Farg‘ona':[40.39,71.79],Namangan:[41,71.67],Qashqadaryo:[38.86,65.8],Surxondaryo:[37.23,67.28],Jizzax:[40.12,67.84],Sirdaryo:[40.49,68.79],Navoiy:[40.1,65.37]}
export const maps=(q:string)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', Uzbekistan')
export function Weather({region,t}:any){
const [s,S]=useState('')
useEffect(()=>{const [a,b]=coords[region]||[]
if(a)fetch('https://api.open-meteo.com/v1/forecast?latitude='+a+'&longitude='+b+'&current=temperature_2m,wind_speed_10m').then(r=>r.json()).then(({current:c}:any)=>S(c.temperature_2m+' °C · '+c.wind_speed_10m+' km/h')).catch(()=>S(''))},[region])
return <a target="_blank" href={'https://open-meteo.com/en/docs?latitude='+coords[region]?.[0]+'&longitude='+coords[region]?.[1]}>{region} · {s||t('Ob-havo','Weather','Погода')} · Open-Meteo</a>}
export function Atlas({r,select,visited}:any){return <div className="atlas"><svg viewBox="-12 -10 940 600" role="group" aria-label="O‘zbekiston">{areas.map(([n,d,x,y]:any)=><g key={n} role="button" aria-label={n} tabIndex={0} onClick={()=>select(n)} onKeyDown={e=>e.key==='Enter'&&select(n)}><path d={d} fill={n===r?'#ff814d':visited.includes(n)?'#37ad98':'#bfdfd8'} stroke="white" strokeWidth="1.5"/></g>)}{areas.map(([n,d,x,y]:any)=><g key={"label"+n} onClick={()=>select(n)}><circle cx={x} cy={y} r={n==='Toshkent shahri'?7:4} fill="#143a39"/><text x={n==='Toshkent viloyati'?770:n==='Andijon'?854:x} y={y-(n==='Toshkent shahri'?55:n==='Toshkent viloyati'?31:n==='Namangan'?12:10)} textAnchor="middle" fontSize="13" fontWeight="bold">{n}</text></g>)}</svg><a target="_blank" className="credit" href="https://www.geoboundaries.org/api/current/gbOpen/UZB/ADM1/">© OpenStreetMap · geoBoundaries · ODbL 1.0</a></div>}
export function Trip({places,t,save,plan}:any){
 const [cfg,set]=useState<any>(()=>plan?JSON.parse(plan):{towns:['Toshkent shahri','Samarqand','Buxoro','Xorazm'],days:7,budget:4000000,stay:220000,meal:100000,ride:160000,fee:50000,cat:''})
 const update=(k:string,v:any)=>set({...cfg,[k]:v})
 const {towns,days,budget,stay,meal,ride,fee,cat}=cfg
 const n=Math.max(1,Math.min(30,Math.floor(days))),total=(n-1)*stay+n*(meal+fee)+ride*Math.max(0,towns.length-1)
 const cash=(v:number)=>v.toLocaleString('ru-RU')+' UZS'
 return <div className="trip"><div className="box"><h3>{t('Yo‘nalish','Route','Маршрут')}</h3>
 <p>{towns.join(' → ')}</p><div className="line wrap">{Object.keys(food).map(r=><button key={r} className={towns.includes(r)?'orange':'plain'} onClick={()=>update('towns',towns.includes(r)?towns.filter((a:string)=>a!==r):[...towns,r])}>{r}</button>)}</div>
 <div className="costs">{Object.entries({days:t('Kunlar','Days','Дни'),budget:t('Budjet','Budget','Бюджет'),stay:t('Bir kecha','Per night','Ночь'),meal:t('Ovqat / kun','Meals / day','Еда в день'),ride:t('Bir qatnov','Per transfer','Переезд'),fee:t('Chiptalar / kun','Tickets / day','Билеты в день')}).map(([k,v]:any)=><div key={k}>{v}<input aria-label={v} type="number" value={cfg[k]} min={0} max={k==='days'?30:1e9} onChange={e=>update(k,Math.max(0,Math.min(k==='days'?30:1e9,+e.target.value)))}/></div>)}</div>
 <select value={cat} onChange={e=>update('cat',e.target.value)}>{['',...cats].map(c=><option key={c} value={c}>{c||t('Barcha mavzular','All interests','Все темы')}</option>)}</select>
 <p>{t('Bir kishiga taxminiy hisob. Namunaviy narxlarni o‘zgartiring.','Estimate per person. Adjust sample rates.','Расчёт на человека. Измените примерные цены.')}</p>
 <h3>{cash(total)}</h3><p>{budget>=total?t('Qoldiq','Remaining','Остаток'):t('Yetishmaydi','Over budget','Не хватает')} · {cash(Math.abs(budget-total))}</p>
 <div className="line wrap"><button className="orange" onClick={()=>save(JSON.stringify(cfg))}>{t('Saqlash','Save','Сохранить')}</button><button className="plain" onClick={()=>window.print()}>PDF</button></div></div>
 <div>{towns.length>n||!towns.length||days<1?<p>{t('Har bir hududga kamida bir kun ajrating.','Choose a route and allow one day per region.','Выделите день на каждый регион.')}</p>:Array.from({length:n},(_,i)=>{
 const index=Math.floor(i*towns.length/n),r=towns[index],skip=2*(i-Math.ceil(index*n/towns.length)),list=places.filter((p:any)=>p.region===r).sort((a:any,b:any)=>Number(b.cat===cat)-Number(a.cat===cat)).slice(skip,skip+2)
 return <section className="box" key={i}><small>{t('Kun','Day','День')} {i+1}</small><h3>{r}</h3>
 {index>0&&skip===0&&<a className="link" href={'https://www.google.com/maps/dir/'+encodeURIComponent(towns[index-1]+', Uzbekistan')+'/'+encodeURIComponent(r+', Uzbekistan')} target="_blank">{towns[index-1]} → {r}</a>}
 {list.map((p:any)=><a key={p.id} href={'/joy/'+p.id}>{p.name}</a>)}{!list.length&&<p>{t('Erkin sayr','Free day','Свободный день')}</p>}
 <a className="link" target="_blank" href={maps(food[r]+' '+r)}>{food[r]}</a>
 <a className="link" target="_blank" href={maps('hotels '+r)}>{t('Tunash','Accommodation','Отели')}</a></section>})}</div></div>
}
export function Culture({t}:any){
const events=[['03 · 21','Navro‘z','Samarqand'],['05 – 06','Gullar festivali','Namangan'],['05 – 06','Ipak va ziravorlar','Buxoro'],['08','Qovun sayli','Xiva']]
const [n,N]=useState(12)
return <><p>{t('Mavsumiy taqvim. Festival sanalari yilga qarab o‘zgaradi.','Seasonal calendar. Festival dates vary by year.','Сезонный календарь. Даты фестивалей меняются ежегодно.')}</p><div className="grid">{events.map(([d,n,r])=><a target="_blank" href={'https://www.google.com/search?q='+encodeURIComponent(n+' '+r+' site:uzbekistan.travel')} key={n} className="box"><small>{d} · {r}</small><h3>{n}</h3></a>)}</div>
 <h2>{t('Mahalliy taomlar','Regional dishes','Местная кухня')}</h2><div className="grid">{Object.keys(food).map(r=><a className="box" key={r} target="_blank" href={maps(food[r]+' '+r)}><small>{r}</small><h3>{food[r]}</h3></a>)}</div><h2>{t('Fotoalbomlar','Photo albums','Фотоальбомы')}</h2><p>Uzbekistan Travel</p><div className="grid">{albums.slice(0,n).map((a,i)=><div className="box" key={i}><div className="strip">{a.images.map(src=><a href={src} target="_blank" key={src}><img src={src} alt={a.name} loading="lazy"/></a>)}</div><a target="_blank" href={a.source}>{a.name}</a><small>{a.images.length} · Uzbekistan Travel</small></div>)}</div>{n<albums.length&&<button className="plain" onClick={()=>N(n+20)}>{t('Ko‘proq','More','Ещё')}</button>}</>}
