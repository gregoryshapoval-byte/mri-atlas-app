import './frame-compare.js';
import {catalog} from './search252-catalog.js';
import {searchAreas} from './search-areas421.js';
const byId=new Map(catalog.map(e=>[e.id,e])),keys={favorites:'atlas-favorites-v1',recent:'atlas-recent-v1'},memory={favorites:[],recent:[]};let persistent=true;
function read(kind){if(!persistent)return memory[kind];try{const v=JSON.parse(localStorage.getItem(keys[kind])||'[]');memory[kind]=Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&byId.has(x)))]:[];}catch{persistent=false;}return memory[kind];}
function write(kind,list){memory[kind]=list;try{localStorage.setItem(keys[kind],JSON.stringify(list));}catch{persistent=false;}window.dispatchEvent(new CustomEvent('atlas-personal-change'));}
export function getItems(kind){return read(kind).map(id=>byId.get(id));}export function isFavorite(id){return read('favorites').includes(id);}export function storageAvailable(){return persistent;}
export function toggleFavorite(id){if(!byId.has(id))return;const list=read('favorites');write('favorites',list.includes(id)?list.filter(x=>x!==id):[id,...list]);}export function clearRecent(){try{sessionStorage.removeItem('atlas-work-five-v1')}catch{}write('recent',[]);}
// A viewer changes the frame and presentation parameters without changing the case.
const positions='atlas-frame-v1:';
const caseKeys=['meniscus266','case323','case324','case325','case326','case274','case306','case338','urinaryCase','caseMyoma','caseAdeno','ovcase','labrum267','cuffCase','case','topic','postCase','case252','case270','testisCase','presacralCase','vagcase','floorCase'];
const local=catalog.filter(e=>e.url.split(/[?#]/)[0]===location.pathname.split('/').pop())
 .map(entry=>({entry,target:new URL(entry.url,location.href)}));
function current() {
  const url = new URL(location.href);
  const filename = url.pathname.split('/').pop();
  const number={'cruciate-ligaments.html':323,'collateral-ligaments.html':324,'knee-sif.html':325,'cartilage.html':326}[filename];
  if(number&&url.searchParams.has('guide')){
   const id=url.searchParams.get('guide');
   const match=local.find(({target})=>target.searchParams.get('case'+number)===id);
   if(match)return match.entry;
  }
  const normalizedQuery = candidate => {
    const params = new URLSearchParams(candidate.searchParams);
    params.delete('pelvisOrigin');
    params.sort();
    return params.toString();
  };
  const query = normalizedQuery(url);
  const samePage = local;
  const exact = samePage.find(({target}) => target.hash === url.hash && normalizedQuery(target) === query);
  if (exact) return exact.entry;
  for(const key of caseKeys){
    const id=url.searchParams.get(key);
    if(!id)continue;
    const matches=samePage.filter(({target})=>target.searchParams.get(key)===id &&
      [...target.searchParams].every(([k,v])=>[key,'condition306','panel306','frame','tab252'].includes(k)||url.searchParams.get(k)===v));
    if(matches.length===1)return matches[0].entry;
  }
  const recognized = [...url.searchParams].filter(([key]) => /252$|^(topic|set|series|area|case271)$/.test(key));
  const match = samePage.find(({target}) => {
    const params = [...target.searchParams];
    return params.length > 0 && params.length === recognized.length
      && params.every(([key, value]) => url.searchParams.get(key) === value);
  });
  return match?.entry ?? byId.get(filename);
}
read('favorites');read('recent');
export function rememberCase(id){
 const entry=byId.get(id);
 if(!entry||entry.kind==='Область')return;
 const list=read('recent');
 if(list[0]!==id)write('recent',[id,...list.filter(x=>x!==id)].slice(0,20));
 return entry;
}
export function resumeURL(entry){
 const u=new URL(entry.url,location.href);
 try{
  const saved=JSON.parse(sessionStorage.getItem(positions+entry.id));
  if(!saved)return entry.url;
  for(const key of ['frame','panel306','cuffFrame']){
   if(Number.isInteger(saved[key])&&saved[key]>=0&&saved[key]<10000)u.searchParams.set(key,saved[key]);
  }
  if(['male','female'].includes(saved.pelvisOrigin))u.searchParams.set('pelvisOrigin',saved.pelvisOrigin);
  return u.pathname.split('/').pop()+u.search+u.hash;
 }catch{return entry.url}
}
export let currentEntry=current();
rememberCase(currentEntry?.id);
let lastURL;
export function syncCase(){
 if(lastURL===location.href)return;
 lastURL=location.href;
 const entry=current();
 if(!entry)return;
 if(entry.id!==currentEntry?.id){
  currentEntry=rememberCase(entry.id)||entry;
  for(const b of document.querySelectorAll('[data-current-case]'))b.replaceWith(caseButton(entry));
 }
 const params=new URLSearchParams(location.search);
 if(!params.has('guide')&&!caseKeys.some(k=>params.has(k)&&new URL(entry.url,location.href).searchParams.get(k)===params.get(k)))return;
 const saved={};
 for(const k of ['frame','panel306','cuffFrame']){
  if(/^\d{1,4}$/.test(params.get(k)))saved[k]=Number(params.get(k));
 }
 if(['male','female'].includes(params.get('pelvisOrigin')))saved.pelvisOrigin=params.get('pelvisOrigin');
 try{sessionStorage.setItem(positions+entry.id,JSON.stringify(saved))}catch{}
}
function caseButton(entry){
 const b=favoriteButton(entry);b.dataset.currentCase='';return b;
}
if(local.length&&!/\/(index|region|knee-navigator)\.html$/.test(location.pathname)){
 window.addEventListener('pagehide',syncCase);
 window.addEventListener('hashchange',syncCase);
 window.addEventListener('pageshow',syncCase);
 for(const type of ['change','click','touchend','keyup'])document.addEventListener(type,()=>queueMicrotask(syncCase));
}
export function caseTools(host){
 if(!host||document.querySelector('[data-current-case]'))return;
 syncCase();
 if(currentEntry)host.append(caseButton(currentEntry));
}
export function favoriteButton(entry){const b=document.createElement('button');b.type='button';b.className='atlasFavorite252';b.dataset.favoriteId=entry.id;const update=()=>{const selected=isFavorite(entry.id);b.textContent=selected?'★ В избранном':'☆ В избранное';b.setAttribute('aria-label',(selected?'Убрать из избранного: ':'В избранное: ')+entry.title);b.setAttribute('aria-pressed',String(selected));};b.onclick=()=>toggleFavorite(entry.id);b._updateFavorite252=update;update();return b;}
function updateButtons(){document.querySelectorAll('[data-favorite-id]').forEach(b=>b._updateFavorite252?.());}
window.addEventListener('atlas-personal-change',updateButtons);window.addEventListener('storage',e=>{if(Object.values(keys).includes(e.key)){read('favorites');read('recent');window.dispatchEvent(new CustomEvent('atlas-personal-change'));}});
export function installPersonal252(bar){const a=document.createElement('a');const url=new URL('index.html#globalSearch252',location.href);const scopes=searchAreas(currentEntry?.area);if(scopes.length===1)url.searchParams.set('searchArea',scopes[0]);a.href=url.href;a.textContent=scopes.length===1?'Поиск · '+scopes[0]:'Поиск по приложению';a.className='atlasSearchLink252';bar.append(a);if(currentEntry)bar.append(caseButton(currentEntry));}

if (new URLSearchParams(location.search).get('pelvisOrigin') === 'male') {
  import('./male-pelvis-navigation.js').then(({setMalePelvisBreadcrumbs}) => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setMalePelvisBreadcrumbs, {once:true});
    } else {
      setMalePelvisBreadcrumbs();
    }
  });
}

if (new URLSearchParams(location.search).get('pelvisOrigin') === 'female' ||
    /\/(female-pelvis-mri|orads-mri|endometriosis|adenomyosis|fibroids(?:-model)?|mullerian-anomalies|cervical-cancer|endometrial-cancer|pelvic-prolapse)\.html$/.test(location.pathname)) {
  import('./female-pelvis-navigation.js').then(({setFemalePelvisBreadcrumbs}) => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setFemalePelvisBreadcrumbs, {once:true});
    } else {
      setFemalePelvisBreadcrumbs();
    }
  });
}

if (/\/(adenomyosis|fibroids|mullerian-anomalies|pelvic-prolapse|cervical-cancer|endometriosis|bladder-urethra)\.html$/.test(location.pathname)) {
  void import('./female-pelvis-clinical-links.js');
}

if(/\/(?:orbit-(?:apex|globe|inflammation|lacrimal|muscles|tumors|vascular)|optic-pathway|shoulder-labrum|rectal-post-treatment)\.html$/.test(location.pathname)){
 void import('./case-console.js');
}

if(/\/(?:cuff|shoulder-(?:ac-joint|arthritis|postop|instability)|prostate-cancer|tethered-cord|nvc310|epilepsy|neurofibromatosis|elbow-clinical|male-urethra|stress-fractures|testis-benign|presacral-masses|foot-stress|patella-atlas)\.html$/.test(location.pathname)){
 const main=document.querySelector('main');
 if(main)void import('./clinical-frames.js').then(m=>m.installPanels(main));
}
