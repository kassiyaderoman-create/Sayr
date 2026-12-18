import {places} from './data'
import extra from './items.json'
import gallery from './gallery.json'
export const cats=['Tabiat','Tarix','Madaniyat','Shahar']
export const regions=[...new Set(places.map(p=>p[1]))].sort()
export const base:any[]=[...places.map(([name,region,cat,description,source],id)=>({name,region,cat,description,source,images:['/'+id+'.jpg',...((gallery as any)[id]?.images||[])],credit:(gallery as any)[id]?.source})),...extra].map((p:any,id)=>({...p,id}))
export const catalog=(edits:any[]=[])=>{
const map=new Map(base.map(p=>[p.id,p]))
for(const {id,payload} of edits){
 const d=JSON.parse(payload),old=map.get(id)
 map.set(id,{...old,...d,id,edited:true,images:[...(d.image?[{url:'/api?photo='+d.image}.url]:[]),...(old?.images||[])]})}
return Array.from(map.values())}
export async function api(f?:FormData|string,query=''){
if(f instanceof FormData){
 const file=f.get('file')
 if(file instanceof File){
 if(!file.size)f.delete('file')
 else if(file.size>4000000)throw Error('4 MB dan kichikroq fayl tanlang.')
 else if(!file.type.startsWith('video/')){
 const img=await createImageBitmap(file),s=Math.min(1,1800/Math.max(img.width,img.height)),c=document.createElement('canvas')
 c.width=img.width*s;c.height=img.height*s;c.getContext('2d')!.drawImage(img,0,0,c.width,c.height)
 const blob=await new Promise<Blob|null>(resolve=>c.toBlob(resolve,'image/jpeg',.84))
 if(!blob)throw Error('Suratni o‘qib bo‘lmadi.')
 f.set('file',blob,'photo.jpg')
 }}}
 const r=await fetch('/api'+query,{cache:'no-store',...f!==undefined?{method:'POST',headers:{'x-sayr':'1'},body:f}:{}})
 if(!r.headers.get('content-type')?.includes('json'))throw Error('Server javob bermadi.')
 const d:any=await r.json()
 if(!r.ok)throw Error(d.error||'Kirish talab qilinadi.')
 return d
}
export function form(data:any){const f=new FormData();for(const k in data)f.set(k,data[k]);return f}
