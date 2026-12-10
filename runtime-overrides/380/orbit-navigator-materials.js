import * as nerve from './optic-pathway-data.js';
import * as muscles from './orbit-muscles-data.js';
import * as inflammation from './orbit-inflammation-data.js';
import * as tumors from './orbit-tumors-data.js';
import * as vascular from './orbit-vascular-data.js';
import * as lacrimal from './orbit-lacrimal-data.js';
import * as globe from './orbit-globe-data.js';
import * as apex from './orbit-apex-data.js';
export const modules={'optic-pathway.html':nerve,'orbit-muscles.html':muscles,'orbit-inflammation.html':inflammation,'orbit-tumors.html':tumors,'orbit-vascular.html':vascular,'orbit-lacrimal.html':lacrimal,'orbit-globe.html':globe,'orbit-apex.html':apex};
const rect=(f,box)=>{const [w,h]=f.size;return [w,h,...box.map((v,i)=>v*(i%2?h:w))];};
export function material(route,title){
 const u=new URL(route,'https://atlas.invalid/'),mod=modules[u.pathname.slice(1)],topic=mod?.topics.find(t=>t.id===u.searchParams.get('topic'));if(!topic)return null;
 const frames=topic.frames.map((f,i)=>{const c=mod.credits[f.credit]||{},url=new URL(route,'https://atlas.invalid/');url.searchParams.set('frame',String(i+1));return {file:f.src,label:(f.comparator?'Сравнительный кадр · ':'')+f.caption,method:f.method||'МРТ',plane:f.plane,crop:rect(f,f.focus||f.panel||[0,0,1,1]),fullCrop:rect(f,f.panel||[0,0,1,1]),source:[c.title,c.detail,c.license].filter(Boolean).join(' · '),sourceUrl:c.url,licenseUrl:c.licenseUrl,route:url.pathname.slice(1)+url.search,comparator:!!f.comparator};});
 return {id:route,title:topic.title||title,frames,leading:Math.max(0,frames.findIndex(f=>!f.comparator&&f.method==='МРТ')),check:topic.signs,trap:topic.diff,scope:topic.limit};
}
