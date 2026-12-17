import {ankleHits} from './ankle-menu.js';
import {breastHits} from './breast-quick.js';
import {brainHits} from './brain-quick.js';
import {orbitHits} from './orbit-quick.js';
import {pelvicHits} from './pelvis-quick.js';
import {wristHits} from './wrist-quick.js';
import {shoulderHits} from './shoulder-quick.js';
import {kneeHits} from './knee-quick.js';
import {catalog} from './search252-catalog.js';
import {prepare,search,normalize,clinicalQueries,routesForQuery,directCases} from './search252-core.js';
import {getItems,resumeURL} from './personal252.js';
import {withMalePelvisOrigin} from './male-pelvis-navigation.js';
import {withFemalePelvisOrigin} from './female-pelvis-navigation.js';

const page=url=>url.split(/[?#]/)[0];
const text=(tag,label)=>{const n=document.createElement(tag);n.textContent=label;return n};
const canonical=s=>normalize(s).replace(/[тt]([12])/gu,'т$1').replace(/тфхк/g,'tfcc');
const css=`
body.menuPage .menuMain{padding-top:10px}
body.menuPage .regionHeading{margin-bottom:10px}
body.menuPage .regionHeading>img{width:58px;height:58px}
body.menuPage .sectionLine{margin:8px 0}
#cards .brainRow{min-height:57px;grid-template-columns:37px minmax(0,1fr) 13px;gap:8px;padding:7px 10px}
#cards .brainRow img{width:37px;height:37px}
#cards .brainRowDescription{white-space:normal;line-height:1.28}
#cards .sectionCard{min-height:76px;max-height:none;gap:9px;padding:8px 10px}
#cards .sectionCard>img{height:60px;width:60px;object-fit:contain}
#cards .sectionCard h3{display:block;font-size:15px;line-height:1.25;margin:3px 0;overflow:visible}
#cards .sectionCard p{display:block;overflow:visible;line-height:1.28}
.areaMatches:empty{display:none}
.areaShortcuts,.areaMatches{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.areaShortcuts button,.areaMatches button,.areaMatches a{font:inherit;font-size:14px;min-height:44px;background:#172a38;color:#99e5d7;border:1px solid #335262;border-radius:12px;padding:8px 11px;text-align:left;cursor:pointer;text-decoration:none}
.areaShortcuts button[aria-pressed=true]{color:#10232d;background:#8ce4d6}
.areaMatches a{display:block;width:100%;box-sizing:border-box;overflow-wrap:anywhere;color:#e3edf6}
.areaMatches small{color:#acbdcd;font-size:12px;margin-left:6px}
.areaMatches button{width:100%;text-align:center}
`;
export function regionalSearch(region,items,input,host){
 const names=new Set(items.map(i=>page(i.url)).filter(p=>p!=='region.html'&&!/^bone-(marrow|lesions)/.test(p)));
 const pelvis=/^(male|female)-pelvis$/.test(region.id);
 const scope=e=>e.kind!=='Область'&&page(e.url)!=='region.html'&&
   (e.area===region.name||names.has(page(e.url))&&(!pelvis||!e.area||['pelvis','Малый таз'].includes(e.area)||e.area==='Брюшная полость · Малый таз'));
 const entries=catalog.filter(scope);
 const href=url=>region.id==='male-pelvis'?withMalePelvisOrigin(url):region.id==='female-pelvis'?withFemalePelvisOrigin(url):url;
 const list=document.createElement('section'),bar=document.createElement('nav'),style=text('style',css);
 bar.className='areaShortcuts';bar.setAttribute('aria-label','Быстрый доступ в области');
 list.className='areaMatches';list.setAttribute('aria-label','Прямые переходы');
 document.head.append(style);
 const line=host.previousElementSibling;
 line.before(bar,list);
 const controls=new Map();
 let mode='',limit=8,index;
 const key='areaQuick:'+region.id;
 try{const state=JSON.parse(sessionStorage.getItem(key)||'{}');mode=state.mode||'';limit=state.limit||8}catch{}
 function remember(){try{sessionStorage.setItem(key,JSON.stringify({mode,limit}))}catch{}}
 function add(id,label){
   const b=text('button',label);b.type='button';controls.set(id,b);bar.append(b);
   b.onclick=()=>{mode=mode===id?'':id;limit=8;input.value='';input.dispatchEvent(new Event('input'))};
 }
 add('favorites','★ Избранное');add('recent',document.body.classList.contains('compactRegion18')?'Недавние здесь':'Последние 5');
 const clear=text('button','Очистить');clear.type='button';bar.append(clear);
 clear.onclick=()=>{input.value='';mode='';input.dispatchEvent(new Event('input'));input.focus()};
 input.addEventListener('input',e=>{if(e.isTrusted||input.value){mode='';limit=8}});
 function render(){
   const query=canonical(input.value);
   if(query)mode='';
   list.replaceChildren();clear.hidden=!query&&!mode;
   for(const [k,b] of controls)b.setAttribute('aria-pressed',String(k===mode));
   remember();
   if(!query&&!mode)return;
   let results;
   if(mode){
     results=getItems(mode).filter(scope).map(e=>({...e,url:resumeURL(e)}));
     if(mode==='recent')results=results.slice(0,5);
   }else{
     index??=prepare(entries.map(e=>({...e,text:canonical([e.title,...(e.aliases||[])].join(' '))})));
     results=search(index,query);
     const lookup={breast:breastHits,brain:brainHits,orbits:orbitHits,wrist:wristHits,
       shoulder:shoulderHits,foot:ankleHits,knee:kneeHits}[region.id]||(pelvis?pelvicHits:null);
     if(region.id==='orbits')results=results.filter(e=>!e.url.startsWith('orbits-optic.html'));
     const exact=directCases(input.value,region.id);
     const related=lookup?clinicalQueries(input.value).flatMap(q=>lookup(q,region.id)):[];
     const routes=routesForQuery(input.value,region.id);
     results=routes[0]?.normalOnly?routes:[...routes,...exact,...related,...results];
   }
   const seen=new Set([...host.querySelectorAll('a[href]')].filter(a=>!a.closest('details:not([open])')).map(a=>a.getAttribute('href')));
   const direct=results.filter(e=>{const dest=href(e.url);if(!mode&&seen.has(dest))return false;seen.add(dest);return true});
   if(!direct.length){if(mode)list.append(text('small','В этом разделе пока нет сохранённых тем.'));return}
   if(query){
     document.getElementById('noModules').hidden=true;
     list.append(text('small','Прямые переходы · '+direct.length));
   }
   for(const item of direct.slice(0,limit)){
     const a=text('a',item.title);a.href=href(item.url);
     if(item.kind)a.append(text('small',item.kind));
     list.append(a);
   }
   if(direct.length>limit){
     const more=text('button','Ещё результаты · '+(direct.length-limit));more.type='button';
     more.onclick=()=>{limit+=12;render()};list.append(more);
   }
 }
 return render;
}
