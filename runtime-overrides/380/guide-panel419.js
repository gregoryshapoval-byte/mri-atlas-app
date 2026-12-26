import {documents,guideReferences,showReference} from './atlas-references.js';
import {regionalGuide,addWork} from './regional-guide.js';
import {guideRows} from './guide-data419.js';
import {regions} from './anatomy-regions.js';
import {normalize,clinicalQueries,directCases} from './search252-core.js';

const names=new Map(regions.map(r=>[r.id,r.name]));
names.set('pelvis','Прямая кишка, свищи и мочевой пузырь');
const related={
 'female-pelvis':['pelvis'],'male-pelvis':['pelvis'],pelvis:['female-pelvis','male-pelvis'],
 'upper-limb':['shoulder','elbow','wrist','bones'],'lower-limb':['hip','knee','foot','bones'],
 'face-neck':['orbits','temporal-bone'],spine:['hip'],hip:['spine'],brain:['temporal-bone'],orbits:['face-neck'],foot:['lower-limb']
};
// Keep literal spelling for partial input and canonical spelling for synonyms.
const index=guideRows.map(([area,url,title,...aliases])=>({
 area,url,title,text:[title,...aliases,names.get(area)].flatMap(x=>clinicalQueries(x).map(normalize)).join(' ')
}));
const target=url=>url.replace(/[?&]guide419=[^#]+/,'');
// A separate control keeps the clinical destination a normal, single-tap link.
const citationCache=new Map();
export function appendGuideLink(list,url,title,withSources){
 const link=document.createElement('a');link.href=url;link.textContent=title;
 if(!withSources){list.append(link);return}
 const key=url+'\n'+title;
 if(!citationCache.has(key))citationCache.set(key,guideReferences(title,url));
 const ids=citationCache.get(key);
 if(!ids.length){list.append(link);return}
 const row=document.createElement('div'),cite=document.createElement('button');
 row.className='guideRef22';
 const [label,year,kind]=documents[ids[0]];
 cite.type='button';cite.textContent=(kind==='R'?'Обзор ':'')+year+' ⓘ';
 cite.title=label+' · '+year;
 cite.setAttribute('aria-haspopup','dialog');
 cite.setAttribute('aria-label','Источники и редакции · '+title+' · '+year);
 cite.onclick=()=>showReference(ids,cite);
 row.append(link,cite);list.append(row);
}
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
 .areaGuide419{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-bottom:6px}
 .areaGuide419 a,.guidePair419 button:last-child{display:grid;place-items:center;min-height:44px;background:#172e40;color:#d7eaff;border:1px solid #37576c;border-radius:10px;font:600 14px/1.2 system-ui;text-decoration:none;text-align:center;overflow-wrap:anywhere}
 .guidePair419{display:grid;grid-template-columns:minmax(0,1fr) 32%;gap:4px;margin-bottom:4px}
 .guidePair419 #openGuide419{margin:0;padding:6px 9px;gap:5px;font-size:14px}
 .guidePair419 #openGuide419 svg{display:none}
 #guide419[data-find] header :is(input,select:not(.findingJump21)),#guide419:not([data-find]) .findingJump21{display:none}
 #guide419 h3{scroll-margin-top:var(--guideTop,0px)}
 #guide419 h3:focus{outline:2px solid #87d8c8;outline-offset:-2px}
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
 #guide419 .guideRef22{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;padding-right:8px;border-bottom:1px solid #243642}
 #guide419 .guideRef22 a{border:0;align-self:stretch;padding-right:9px}
 #guide419 .guideRef22 button{color:#9ce6d8;font-size:13px;font-weight:600;background:#102e34;border-color:#39655f}
 #guide419 a:after{content:'›';margin-left:auto;color:#83b8c5}
 #guide419 a:focus-visible,#guide419 a:active{background:#23565b}
 #guide419 p{padding:10px 15px}
 body:has(#guide419[open]){overflow:hidden}
 `;
 document.head.append(style);
 const button=document.createElement('button');button.id='openGuide419';button.type='button';
 button.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7" rx="2"/><circle cx="17.5" cy="6.5" r="3.5"/><path d="M3 15h18M3 20h13"/></svg>Схемы и классификации<span>›</span>';
 button.setAttribute('aria-haspopup','dialog');before.before(button);
 const plan=regionalGuide(area);
 let findings=false,trigger=button;
 if(plan){
  const pair=document.createElement('div'),bar=document.createElement('nav');
  pair.className='guidePair419';bar.className='areaGuide419';
  bar.setAttribute('aria-label','Частые схемы и классификации');
  const find=document.createElement('button');find.type='button';find.textContent='Что вижу?';
  find.setAttribute('aria-haspopup','dialog');
  button.before(pair,bar);pair.append(button,find);
  find.onclick=()=>openGuide(true);
  for(const {title,url,detail} of plan.pins){
   const a=document.createElement('a');a.textContent=title;a.href=url;a.title=detail;
   a.setAttribute('aria-label',detail);bar.append(a);
  }
  trigger=find;
 }
 const dialog=document.createElement('dialog');dialog.id='guide419';dialog.setAttribute('aria-label','Схемы и классификации');
 dialog.innerHTML='<header><div>Схемы и классификации<button type="button" aria-label="Закрыть">✕</button></div><input type="search" aria-label="Поиск схемы" placeholder="Киста почки, FIGO, ПИРАДС 4…"><select aria-label="Анатомическая область"></select></header><section></section>';
 document.body.append(dialog);
 const field=dialog.querySelector('header input'),scope=dialog.querySelector('select'),list=dialog.querySelector('section');
 // Start with the current limb. A separate scope keeps adjacent joints available.
 if(area==='upper-limb'||area==='lower-limb')scope.add(new Option('Только '+names.get(area).toLowerCase(),area));
 const jump=document.createElement('select');
 if(plan?.groups.length>1){
  jump.className='findingJump21';jump.setAttribute('aria-label','Перейти к находке');
  jump.add(new Option('К находке · '+plan.groups.length,''));
  plan.groups.forEach((g,i)=>jump.add(new Option(g.title,String(i))));
  scope.after(jump);
  jump.onchange=()=>{
   if(!jump.value)return;
   const target=list.querySelectorAll('h3')[Number(jump.value)];
   jump.value='';
   if(!target)return;
   dialog.style.setProperty('--guideTop',scope.parentElement.offsetHeight+'px');
   target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
  };
 }
 if(area)scope.add(new Option(area.endsWith('-limb')?'Включая суставы и кости':'В разделе · '+names.get(area),'here'));
 scope.add(new Option('Все области',''));
 for(const [id,name] of names)if(!(id===area&&area.endsWith('-limb'))&&guideRows.some(r=>r[0]===id))scope.add(new Option(name,id));
 function render(showRecent=true){
  const query=normalize(field.value);
  const variants=clinicalQueries(query).map(x=>normalize(x).split(' '));
  const keys=scope.value==='here'?[area,...related[area]||[]]:scope.value?[scope.value]:[...new Set(guideRows.map(r=>r[0]))];
  list.replaceChildren();
  const seen=new Set();
  function group(label,rows,branch){
   let head=false;
   for(const {url,title} of rows){
    if(seen.has(target(url)))continue;
    seen.add(target(url));
    if(!head){const h=document.createElement('h3');h.textContent=label;list.append(h);if(branch)addWork(list,area,branch);head=true}
    appendGuideLink(list,url,title,!findings);
   }
  }
  if(findings){
   for(const g of plan.groups){seen.clear();group(g.title,g.links,g)}
   dialog.scrollTop=0;return;
  }
  if(showRecent&&!query&&!scope.value){
   try{
    const recent=JSON.parse(localStorage.getItem('recentGuide419')||'[]');
    if(Array.isArray(recent))group('Недавно открывали',recent.map(item=>typeof item==='string'?index.find(r=>r.url===item):
      directCases(item?.query||'').find(r=>r.url===item?.url)).filter(Boolean).slice(0,3));
   }catch{}
  }
  if(query){
   const exact=directCases(query).filter(r=>!scope.value||keys.includes(r.area));
   group('Быстрый переход',exact);
  }
  for(const key of keys){
   group(names.get(key),index.filter(r=>r.area===key&&(!query||
    variants.some(words=>words.every(w=>r.text.includes(w))))));
  }
  if(!list.children.length){
   const p=document.createElement('p');p.textContent='Совпадений нет. ';list.append(p);
   if(scope.value){const all=document.createElement('button');all.textContent='Искать во всех областях';all.onclick=()=>{scope.value='';render()};p.append(all)}
  }
  dialog.scrollTop=0;
 }
 function save(value){history.replaceState({...history.state,guide419:value},'',location.href)}
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.onclose=()=>{save(null);(findings?trigger:button).focus({preventScroll:true})};
 field.oninput=scope.onchange=render;
 function openGuide(mode,recent=true,top=0){
  findings=!!(mode&&plan);
  const title=findings?'Быстрые разборы':'Схемы и классификации';
  dialog.toggleAttribute('data-find',findings);
  dialog.setAttribute('aria-label',title);
  dialog.querySelector('header div').firstChild.nodeValue=title;
  render(recent);dialog.showModal();dialog.querySelector('button').focus({preventScroll:true});dialog.scrollTop=top;
 }
 button.onclick=()=>openGuide(false);
 list.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
  const work=a.closest('.regionalWork')||a.previousElementSibling?.closest('.regionalWork');
  let active=work;
  if(findings&&!active){
   let prev=a.previousElementSibling;
   while(prev?.tagName==='A')prev=prev.previousElementSibling;
   if(prev?.classList.contains('regionalWork'))active=prev;
  }
  const photo=active?.querySelector('[data-frame]:not([hidden])'),view=photo?.querySelector('.viewport419');
  const position=view?[...list.querySelectorAll('.regionalWork')].indexOf(active):-1;
  save([field.value,scope.value,dialog.scrollTop,list.querySelector("h3")?.textContent==="Недавно открывали",findings,
   view?[position,Number(photo.dataset.frame),photo.snapshotView?.()]:null]);
  if(a.closest('[data-frame]'))return;
  try{
   const url=a.getAttribute('href');
   const item=index.some(r=>r.url===url)?url:{url,query:normalize(field.value)};
   const old=JSON.parse(localStorage.getItem('recentGuide419')||'[]');
   localStorage.setItem('recentGuide419',JSON.stringify([item,...old.filter(x=>(x?.url||x)!==url)].slice(0,3)));
  }catch{}});
 window.addEventListener('pageshow',async()=>{
  const state=history.state?.guide419;
  if(!Array.isArray(state)||dialog.open)return;
  [field.value,scope.value]=state;openGuide(state[4],state[3],state[2]);
  if(findings&&Array.isArray(state[5])){
   const [index,frame,viewState]=state[5],wrap=list.querySelectorAll('.regionalWork')[index];
   if(!wrap)return;
   await wrap.restorePhoto();
   const photo=wrap.querySelector('[data-frame]');
   photo?.querySelectorAll('.row419:first-child button')[frame]?.click();
   photo?.restoreView?.(viewState);dialog.scrollTop=state[2];
  }
 });
}
