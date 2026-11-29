import {catalog} from './search252-catalog.js';
const byId=new Map(catalog.map(e=>[e.id,e])),keys={favorites:'atlas-favorites-v1',recent:'atlas-recent-v1'},memory={favorites:[],recent:[]};let persistent=true;
function read(kind){if(!persistent)return memory[kind];try{const v=JSON.parse(localStorage.getItem(keys[kind])||'[]');memory[kind]=Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&byId.has(x)))]:[];}catch{persistent=false;}return memory[kind];}
function write(kind,list){memory[kind]=list;try{localStorage.setItem(keys[kind],JSON.stringify(list));}catch{persistent=false;}window.dispatchEvent(new CustomEvent('atlas-personal-change'));}
export function getItems(kind){return read(kind).map(id=>byId.get(id));}export function isFavorite(id){return read('favorites').includes(id);}export function storageAvailable(){return persistent;}
export function toggleFavorite(id){if(!byId.has(id))return;const list=read('favorites');write('favorites',list.includes(id)?list.filter(x=>x!==id):[id,...list]);}export function clearRecent(){write('recent',[]);}
function current(){const params=new URLSearchParams(location.search),file=location.pathname.split('/').pop(),url=new URL(location.href);for(const e of catalog){const u=new URL(e.url,url);if(u.pathname!==url.pathname)continue;const p=[...u.searchParams];if(p.length&&p.every(([k,v])=>params.get(k)===v)&&[...params].filter(([k])=>/252$|^(topic|set|series|area|case271)$/.test(k)).length===p.length)return e;}return byId.get(file);}
read('favorites');read('recent');
export const currentEntry=current();if(currentEntry&&currentEntry.kind!=='Область'){const list=read('recent').filter(id=>id!==currentEntry.id);write('recent',[currentEntry.id,...list].slice(0,20));}
export function favoriteButton(entry){const b=document.createElement('button');b.type='button';b.className='atlasFavorite252';b.dataset.favoriteId=entry.id;const update=()=>{const selected=isFavorite(entry.id);b.textContent=selected?'★ В избранном':'☆ В избранное';b.setAttribute('aria-label',(selected?'Убрать из избранного: ':'В избранное: ')+entry.title);b.setAttribute('aria-pressed',String(selected));};b.onclick=()=>toggleFavorite(entry.id);b._updateFavorite252=update;update();return b;}
function updateButtons(){document.querySelectorAll('[data-favorite-id]').forEach(b=>b._updateFavorite252?.());}
window.addEventListener('atlas-personal-change',updateButtons);window.addEventListener('storage',e=>{if(Object.values(keys).includes(e.key)){read('favorites');read('recent');window.dispatchEvent(new CustomEvent('atlas-personal-change'));}});
export function installPersonal252(bar){const a=document.createElement('a');a.href='index.html#globalSearch252';a.textContent='Поиск по приложению';a.className='atlasSearchLink252';bar.append(a);if(currentEntry)bar.append(favoriteButton(currentEntry));}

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
