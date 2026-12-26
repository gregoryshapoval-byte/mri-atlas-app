import {findingDestination,findingComparison,addFindingCue,matchFindings,noCombination} from './finding-search.js';
import {prepare,search,normalize,clinicalQueries,routesForQuery,directCases} from './search252-core.js';

const page=url=>url.split(/[?#]/)[0];
const text=(tag,label)=>{const n=document.createElement(tag);n.textContent=label;return n};
export const canonical=s=>normalize(s).replace(/[тt]([12])/gu,'т$1').replace(/тфхк/g,'tfcc');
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
.areaMatches a[data-tear-choice]{flex:1 1 140px;min-width:0;padding:10px;font-weight:650}
.areaMatches strong{width:100%;color:#9fe0d6;overflow-wrap:anywhere;font-size:15px}
.areaShortcuts,.areaMatches{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.areaShortcuts button,.areaMatches button,.areaMatches a{font:inherit;font-size:14px;min-height:44px;background:#172a38;color:#99e5d7;border:1px solid #335262;border-radius:12px;padding:8px 11px;text-align:left;cursor:pointer;text-decoration:none}
.areaShortcuts button[aria-pressed=true]{color:#10232d;background:#8ce4d6}
.areaMatches a{display:block;width:100%;box-sizing:border-box;overflow-wrap:anywhere;color:#e3edf6}
.areaMatches small{color:#acbdcd;font-size:12px;margin-left:6px}
.areaMatches button{width:100%;text-align:center}
`;
export function regionalSearch(region,items,input,host,{lookup,origin:href}){
 const names=new Set(items.map(i=>page(i.url)).filter(p=>p!=='region.html'&&!/^bone-(marrow|lesions)/.test(p)));
 const pelvis=/^(male|female)-pelvis$/.test(region.id);
 const scope=e=>e.kind!=='Область'&&page(e.url)!=='region.html'&&
   (e.area===region.name||names.has(page(e.url))&&(!pelvis||!e.area||['pelvis','Малый таз'].includes(e.area)||e.area==='Брюшная полость · Малый таз'));
 // Reading and comparing the tiles needs neither the alias catalogue nor personal data.
 let personal,pendingPersonal,pendingCatalog;
 function load(kind){
  const done=()=>{if(host.isConnected)render()};
  const failed=()=>{
   if(kind==='personal')pendingPersonal=null;else pendingCatalog=null;
   if(!mode&&!input.value)return;
   const retry=text('button','Повторить загрузку списка');
   retry.type='button';retry.onclick=render;list.replaceChildren(retry);
  };
  if(kind==='personal'){
   pendingPersonal??=import('./personal252.js').then(m=>{personal=m;done()},failed);
  }else{
   pendingCatalog??=import('./search252-catalog.js').then(({catalog})=>{
    index=prepare(catalog.filter(scope).map(e=>({...e,text:canonical([e.title,...(e.aliases||[])].join(' '))})));
    done();
   },failed);
  }
 }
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
     if(!personal)return load('personal');
     results=personal.getItems(mode).filter(scope).map(e=>({...e,url:personal.resumeURL(e)}));
     if(mode==='recent')results=results.slice(0,5);
   }else{
     const combination=matchFindings(input.value,region.id);
     if(combination.explicit||combination.rows.length){
       document.getElementById('noModules').hidden=true;
       const compare=findingComparison(combination.rows);
       list.append(text(compare?'strong':'small',compare||(combination.rows.length?'Темы для сопоставления':(combination.prompt||noCombination))));
       for(const item of combination.rows){
         const a=text('a',item.title);a.href=href(findingDestination(item,item.signs||combination.signs));
         if(!compare)a.append(text('small',item.kind));
         else a.dataset.tearChoice='';
         addFindingCue(a,item.cue);list.append(a);
       }
       return;
     }
     if(!index)return load('catalog');
     results=search(index,query);
     if(region.id==='orbits')results=results.filter(e=>!e.url.startsWith('orbits-optic.html'));
     const exact=directCases(input.value,region.id);
     const related=lookup?clinicalQueries(input.value).flatMap(q=>lookup(q,region.id)):[];
     const routes=routesForQuery(input.value,region.id);
     const primary=region.id==='male-pelvis'&&/^свищи?$/.test(query)?exact.filter(r=>r.area==='male-pelvis'):[];
     results=routes[0]?.normalOnly?routes:[...primary,...routes,...exact,...related,...results];
     if(region.id==='elbow'){
       // Numeric aliases in the legacy search catalogue point to the same clinical examples.
       const aliases={'elbow-clinical.html?pattern252=12':'olecranon','elbow-clinical.html?pattern252=13':'biceps-bursa'};
       results=results.map(r=>aliases[r.url]?{...r,url:'elbow-clinical.html?pattern240='+aliases[r.url]}:r);
     }
   }
   const seen=new Set([...host.querySelectorAll('a[href]')].filter(a=>!a.closest('details:not([open])')).map(a=>a.getAttribute('href')));
   const direct=results.filter(e=>{
     // Filter before applying the return breadcrumb, which rewrites pelvisOrigin.
     if(region.id==='male-pelvis'&&/(?:[?&]pelvisOrigin=female(?:&|#|$)|#vaginal$)/.test(e.url))return false;
     const dest=href(e.url);if(!mode&&seen.has(dest))return false;seen.add(dest);return true});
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
