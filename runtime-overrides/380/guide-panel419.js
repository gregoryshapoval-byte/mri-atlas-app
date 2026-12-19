import {guideRows} from './guide-data419.js';
import {regions} from './anatomy-regions.js';
import {normalize} from './search252-core.js';

const names=new Map(regions.map(r=>[r.id,r.name]));
names.set('pelvis','Прямая кишка, свищи и мочевой пузырь');
const related={
 'female-pelvis':['pelvis'],'male-pelvis':['pelvis'],pelvis:['female-pelvis','male-pelvis'],
 'upper-limb':['shoulder','elbow','wrist','bones'],'lower-limb':['hip','knee','foot','bones'],
 'face-neck':['orbits','temporal-bone'],spine:['hip'],hip:['spine'],brain:['temporal-bone'],orbits:['face-neck'],foot:['lower-limb']
};
export function mountGuide(before,area=''){
 if(!before||document.getElementById('openGuide419'))return;
 const style=document.createElement('style');
 style.textContent=`
 #openGuide419,#guide419{box-sizing:border-box;font:600 15px/1.35 system-ui;color:#eef8ff}
 #openGuide419{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 8px;min-height:46px;padding:9px 13px;background:#13383e;color:#a8f4e3;border:1px solid #34706e;border-radius:12px;text-align:left}
 #guide419 input::placeholder{color:#aac0cf}
 @media(max-width:699px) and (min-height:720px){
  [data-page=home] .areaGrid{gap:5px;grid-auto-rows:minmax(56px,auto)}
  [data-page=home] .areaCard{padding:4px 6px;min-height:clamp(56px,calc((100dvh - 186px - env(safe-area-inset-bottom))/9),76px)}
  [data-page=home] .areaCard>img{width:38px;height:38px}
 }
 #openGuide419[hidden]{display:none}
 #openGuide419 span{margin-left:auto;font-size:19px}
 #guide419{background:#101b25;border:1px solid #374f5c;border-radius:18px;padding:0;width:min(620px,96vw);max-width:96vw;max-height:92dvh;overflow:auto;overscroll-behavior:contain}
 #guide419::backdrop{background:#040b13c9}
 #guide419 *{box-sizing:border-box;font-family:inherit}
 #guide419 header{position:sticky;top:0;background:#101b25;padding:8px 13px;z-index:1;border-bottom:1px solid #345160}
 #guide419 header>div{display:flex;align-items:center;gap:8px}
 #guide419 button,#guide419 select,#guide419 input{font-size:15px;color:#eff8ff;background:#182e3d;border:1px solid #355160;border-radius:10px;padding:8px;min-height:44px;min-width:0}
 #guide419 input{width:100%;margin-top:7px;font-size:16px}
 #guide419 select{width:100%;margin-top:6px}
 #guide419 button{margin-left:auto;min-width:44px}
 #guide419 h3{margin:0;padding:13px 15px 7px;font-size:14px;color:#87d8c8;background:#132634}
 #guide419 a{display:flex;align-items:center;gap:8px;padding:10px 15px;min-height:46px;border-bottom:1px solid #243642;color:#eef5ff;text-decoration:none;overflow-wrap:anywhere}
 #guide419 a:after{content:'›';margin-left:auto;color:#83b8c5}
 #guide419 a:focus-visible,#guide419 a:active{background:#23565b}
 #guide419 p{padding:10px 15px}
 body:has(#guide419[open]){overflow:hidden}
 `;
 document.head.append(style);
 const button=document.createElement('button');button.id='openGuide419';button.type='button';
 button.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7" rx="2"/><circle cx="17.5" cy="6.5" r="3.5"/><path d="M3 15h18M3 20h13"/></svg>Схемы и классификации<span>›</span>';
 button.setAttribute('aria-haspopup','dialog');before.before(button);
 const dialog=document.createElement('dialog');dialog.id='guide419';dialog.setAttribute('aria-label','Схемы и классификации');
 dialog.innerHTML='<header><div>Схемы и классификации<button type="button" aria-label="Закрыть">✕</button></div><input type="search" aria-label="Поиск схемы" placeholder="FIGO, Паркс, Шизас, S3…"><select aria-label="Анатомическая область"></select></header><section></section>';
 document.body.append(dialog);
 const field=dialog.querySelector('input'),scope=dialog.querySelector('select'),list=dialog.querySelector('section');
 if(area)scope.add(new Option('В разделе · '+names.get(area),'here'));
 scope.add(new Option('Все области',''));
 for(const [id,name] of names)if(guideRows.some(r=>r[0]===id))scope.add(new Option(name,id));
 function render(showRecent=true){
  const words=normalize(field.value).split(/\s+/).filter(Boolean);
  const keys=scope.value==='here'?[area,...related[area]||[]]:scope.value?[scope.value]:[...new Set(guideRows.map(r=>r[0]))];
  list.replaceChildren();
  let recent=[];
  try{recent=JSON.parse(localStorage.getItem('recentGuide419')||'[]')}catch{}
  if(showRecent&&!words.length&&Array.isArray(recent)&&!scope.value){
   const links=recent.map(url=>guideRows.find(x=>x[1]===url)).filter(Boolean).slice(0,3);
   if(links.length){
    const h=document.createElement('h3');h.textContent='Недавно открывали';list.append(h);
    for(const [,url,title] of links){const a=document.createElement('a');a.href=url;a.textContent=title;list.append(a)}
   }
  }
  for(const key of keys){
   let head=false;
   for(const [id,url,title,...aliases] of guideRows){
    if(id!==key)continue;
    const text=normalize([title,...aliases,names.get(id)].join(' '));
    if(!words.every(w=>text.includes(w)))continue;
    if(!head){const h=document.createElement('h3');h.textContent=names.get(id);list.append(h);head=true}
    const link=document.createElement('a');link.href=url;link.textContent=title;list.append(link);
   }
  }
  if(!list.children.length){
   const p=document.createElement('p');p.textContent='Совпадений нет. ';list.append(p);
   if(scope.value){const all=document.createElement('button');all.textContent='Искать во всех областях';all.onclick=()=>{scope.value='';render()};p.append(all)}
  }
  dialog.scrollTop=0;
 }
 function save(value){history.replaceState({...history.state,guide419:value},'',location.href)}
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.onclose=()=>{save(null);button.focus({preventScroll:true})};
 field.oninput=scope.onchange=render;
 button.onclick=()=>{render();dialog.showModal();dialog.querySelector('button').focus({preventScroll:true})};
 list.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
  save([field.value,scope.value,dialog.scrollTop,list.querySelector("h3")?.textContent==="Недавно открывали"]);
  try{
   const url=a.getAttribute('href'),old=JSON.parse(localStorage.getItem('recentGuide419')||'[]');
   localStorage.setItem('recentGuide419',JSON.stringify([url,...old.filter(x=>x!==url)].slice(0,3)));
  }catch{}});
 window.addEventListener('pageshow',()=>{
  const state=history.state?.guide419;
  if(!Array.isArray(state)||dialog.open)return;
  [field.value,scope.value]=state;render(state[3]);dialog.showModal();dialog.scrollTop=state[2];
 });
}
