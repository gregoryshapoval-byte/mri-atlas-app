import {catalog} from './search252-catalog.js';
import {searchAreas} from './search252-core.js';
const byId=new Map(catalog.map(e=>[e.id,e])),keys={favorites:'atlas-favorites-v1',recent:'atlas-recent-v1'},memory={favorites:[],recent:[]};let persistent=true;
function read(kind){if(!persistent)return memory[kind];try{const v=JSON.parse(localStorage.getItem(keys[kind])||'[]');memory[kind]=Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&byId.has(x)))]:[];}catch{persistent=false;}return memory[kind];}
function write(kind,list){memory[kind]=list;try{localStorage.setItem(keys[kind],JSON.stringify(list));}catch{persistent=false;}window.dispatchEvent(new CustomEvent('atlas-personal-change'));}
export function getItems(kind){return read(kind).map(id=>byId.get(id));}export function isFavorite(id){return read('favorites').includes(id);}export function storageAvailable(){return persistent;}
export function toggleFavorite(id){if(!byId.has(id))return;const list=read('favorites');write('favorites',list.includes(id)?list.filter(x=>x!==id):[id,...list]);}export function clearRecent(){write('recent',[]);}
function current() {
  const url = new URL(location.href);
  const filename = url.pathname.split('/').pop();
  const normalizedQuery = candidate => {
    const params = new URLSearchParams(candidate.searchParams);
    params.delete('pelvisOrigin');
    params.sort();
    return params.toString();
  };
  const query = normalizedQuery(url);
  const samePage = catalog.flatMap(entry => {
    const target = new URL(entry.url, url);
    return target.pathname === url.pathname ? [{entry, target}] : [];
  });
  const exact = samePage.find(({target}) => target.hash === url.hash && normalizedQuery(target) === query);
  if (exact) return exact.entry;
  const recognized = [...url.searchParams].filter(([key]) => /252$|^(topic|set|series|area|case271)$/.test(key));
  const match = samePage.find(({target}) => {
    const params = [...target.searchParams];
    return params.length > 0 && params.length === recognized.length
      && params.every(([key, value]) => url.searchParams.get(key) === value);
  });
  return match?.entry ?? byId.get(filename);
}
read('favorites');read('recent');
export const currentEntry=current();if(currentEntry&&currentEntry.kind!=='Область'){const list=read('recent').filter(id=>id!==currentEntry.id);write('recent',[currentEntry.id,...list].slice(0,20));}
export function favoriteButton(entry){const b=document.createElement('button');b.type='button';b.className='atlasFavorite252';b.dataset.favoriteId=entry.id;const update=()=>{const selected=isFavorite(entry.id);b.textContent=selected?'★ В избранном':'☆ В избранное';b.setAttribute('aria-label',(selected?'Убрать из избранного: ':'В избранное: ')+entry.title);b.setAttribute('aria-pressed',String(selected));};b.onclick=()=>toggleFavorite(entry.id);b._updateFavorite252=update;update();return b;}
function updateButtons(){document.querySelectorAll('[data-favorite-id]').forEach(b=>b._updateFavorite252?.());}
window.addEventListener('atlas-personal-change',updateButtons);window.addEventListener('storage',e=>{if(Object.values(keys).includes(e.key)){read('favorites');read('recent');window.dispatchEvent(new CustomEvent('atlas-personal-change'));}});
export function installPersonal252(bar){const a=document.createElement('a');const url=new URL('index.html#globalSearch252',location.href);const scopes=searchAreas(currentEntry?.area);if(scopes.length===1)url.searchParams.set('searchArea',scopes[0]);a.href=url.href;a.textContent=scopes.length===1?'Поиск · '+scopes[0]:'Поиск по приложению';a.className='atlasSearchLink252';bar.append(a);if(currentEntry)bar.append(favoriteButton(currentEntry));}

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
