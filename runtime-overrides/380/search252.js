import {findingDestination,findingComparison,addFindingCue,matchFindings,installFindingPicker,noCombination} from './finding-search.js';
import {catalog as publishedCatalog} from './search252-catalog.js';
import {catalogCT} from './ct6-modules.js';
const catalog=publishedCatalog.concat(catalogCT);
import {regions} from "./anatomy-regions.js";
import {searchAreas,scopesFor,prepare, search, normalize, queryPrompt, routesForQuery, directCases, isBonePage} from './search252-core.js';
import {getItems, resumeURL, favoriteButton, clearRecent, storageAvailable} from './personal252.js';

const byDestination=new Map(catalog.map(e=>[e.url,e]));
const regionNames = new Map(regions.map(r=>[r.id,r.name]));
const regionScopes = id => searchAreas(regionNames.get(id));
// Apply the filter before ranking. One atlas filter covers all three pelvic sections.
const scopeId = name => name==='Малый таз'?'pelvis':regions.find(r=>name&&regionScopes(r.id).includes(name))?.id||'';
// Titles, aliases, recent items and exact console routes work without loading the texts.
let entries = [];
let byId = new Map(catalog.map(entry => [entry.id, entry]));
// Build the title index between paints, without completing a large batch on
// the input event. Curated routes and combinations work from the first tap.
function prepareTitles(){
  if(full||entries.length===catalog.length)return;
  const start=performance.now();
  do{
    entries.push(...prepare(catalog.slice(entries.length,entries.length+48)));
    if(entries.length===catalog.length){
      byId=new Map(entries.map(entry=>[entry.id,entry]));
      if(input.value.trim())render();
      return;
    }
  }while(performance.now()-start<7);
  setTimeout(prepareTitles,0);
}
const byElementId = id => document.getElementById(id);
const input = byElementId('areaSearch');
const root = byElementId('searchResults252');
const list = byElementId('searchList252');
const status = byElementId('searchStatus252');
const kind = byElementId('searchKind252');
const filters = byElementId('searchFilters252');
const areaGrid = byElementId('areas');
const areaLine = byElementId('areaLine252');
const clear = byElementId('clearSearch252');
const more = byElementId('searchMore252');
const clearHistory = byElementId('clearRecent252');
const viewButtons = [...document.querySelectorAll('[data-search-view]')];
const views = new Set(viewButtons.map(button => button.dataset.searchView));
const areas = [...new Set(catalog.flatMap(scopesFor))].sort((a, b) => a.localeCompare(b, 'ru'));
const area = document.createElement('select');
area.id = 'searchArea252';
area.append(new Option('Весь атлас', ''), ...areas.map(name => new Option(name==='Малый таз'?'Женский и мужской таз':name, name)));
const areaLabel = document.createElement('label');
areaLabel.htmlFor = area.id;
areaLabel.textContent = 'Область';
filters.append(areaLabel, area);

const initialArea = new URLSearchParams(location.search).get('searchArea');
let view = 'all';
let limit = 40;
const picker=installFindingPicker(input,root,'',()=>{
  kind.value='all';area.value='';view='all';
});

// Preserve canonical search and favorite IDs. Only the outgoing link needs context.
const boneOrigins = new Map([
  ['Позвоночник','spine'], ['Плечо','shoulder'], ['Локтевой сустав','elbow'],
  ['Кисть и запястье','wrist'], ['Коленный сустав','knee'], ['Тазобедренный сустав','hip'],
  ['Малый таз','pelvis'], ['Голеностоп и стопа','foot'],
  ['Верхняя конечность','upper-limb'], ['Нижняя конечность','lower-limb'],
]);
function destination(url) {
  if (!isBonePage(url)) return url;
  const target = new URL(url, location.href);
  if (!target.searchParams.has('from')) target.searchParams.set('from', boneOrigins.get(area.value) || 'bones');
  return target.pathname.split('/').pop() + target.search + target.hash;
}

function searchCard(entry, query) {
  const card = document.createElement('article');
  card.className = 'searchCard252';
  const link = document.createElement('a');
  link.href = destination(view==='all'?(entry.findingURL||entry.url):resumeURL(entry));
  if(entry.id)link.dataset.searchEntry = entry.id;
  const title = document.createElement('h3');
  title.textContent = entry.title;
  const type = document.createElement('p');
  type.className = 'searchMeta252';
  const section=entry.area==='Малый таз'?(/^(female-|orads-|fibroids|adenomyosis|endometri|cervical-|mullerian-)/.test(entry.url)?'Женский таз':
   /^(male-|prostate-|testis-)/.test(entry.url)?'Мужской таз':'Женский и мужской таз'):entry.area;
  type.textContent=entry.kind+(section?' · '+section:'');
  link.append(title, type);
  addFindingCue(link,entry.cue);
  if (query && entry.text) {
    const snippet = document.createElement('p');
    snippet.className = 'searchSnippet252';
    const text = entry.text || '';
    const normalized = normalize(text);
    const term = normalize(query).split(' ').find(part => part.length > 2 && normalized.includes(part));
    const offset = term ? Math.max(0, normalized.indexOf(term) - 80) : 0;
    snippet.textContent = (offset ? '… ' : '') + text.slice(offset, offset + 190)
      + (text.length > offset + 190 ? ' …' : '');
    link.append(snippet);
  }
  card.append(link);
  if(entry.id)card.append(favoriteButton(entry));
  return card;
}

let full=false, loading=null, failed=false;
export function loadFullSearch(){
  if(loading)return loading;
  failed=false;
  loading=import('./search252-data.js').then(async ({searchEntries})=>{
    const next=[];
    let start=performance.now();
    for(let i=0;i<searchEntries.length;i+=48){
      next.push(...prepare(searchEntries.slice(i,i+48)));
      if(performance.now()-start>10){
        await new Promise(resolve=>setTimeout(resolve,0));
        start=performance.now();
      }
    }
    entries=next.concat(prepare(catalogCT));
    byId=new Map(next.map(row=>[row.id,row]));
    full=true;
    // Reread live filters. A user can clear the field or switch region during indexing.
    if(input.value.trim())render();
  }).catch(error=>{
    console.error('Full search unavailable',error);
    failed=true;
    loading=null;
    if(input.value.trim())render();
  });
  return loading;
}
input.addEventListener('focus',loadFullSearch);
function render() {
  const query = input.value.trim();
  const combination=view==='all'&&kind.value==='all'?matchFindings(query,scopeId(area.value)):null;
  picker.hidden=view!=='all';
  const combined=combination?.rows.filter(h=>!area.value||regionScopes(h.area).includes(area.value))||[];
  const bySigns=combined.length>0||combination?.explicit;
  const titlesReady=entries.length===catalog.length;
  if(query&&!bySigns&&!full&&!failed)loadFullSearch();
  const personal = view === 'all' ? null : getItems(view).map(entry => byId.get(entry.id)).filter(Boolean);
  let found = personal || [];
  if(query&&!bySigns)found=titlesReady?search(personal || entries,query,kind.value,area.value):[];
  if(query&&!bySigns&&!personal&&kind.value==='all'){
    const hits=directCases(query).filter(h=>!area.value||regionScopes(h.area).includes(area.value));
    if(hits.length){
      const byUrl=new Map(found.map(e=>[e.url,e]));
      const seen=new Set(hits.map(e=>e.url));
      const scopes=new Set(hits.flatMap(h=>regionScopes(h.area)));
      // Keep canonical IDs and favorites. Avoid unrelated full-text hits for a localised finding.
      const direct=hits.map(h=>({...(byUrl.get(h.url)||byDestination.get(h.url)),...h,area:regionNames.get(h.area),text:''}));
      const local=found.filter(e=>!seen.has(e.url)&&(isBonePage(e.url)?scopes.has(e.area):!e.scopes.length||e.scopes.some(a=>scopes.has(a))));
      found=[...direct,...local];
    }
  }
  let prompt='';
  if(query&&!bySigns&&!personal&&kind.value==='all'){
    const routes=routesForQuery(query,area.value);
    if(routes.length){
      prompt=queryPrompt(query);
      const linked=routes.map(r=>({...(found.find(e=>e.url===r.url)||byDestination.get(r.url)),...r,text:''}));
      found=routes[0].normalOnly?linked:[...linked,...found.filter(e=>!routes.some(r=>r.url===e.url))];
    }
  }
  if(bySigns){
    found=combined.map(h=>({...byDestination.get(h.url),...h,findingURL:findingDestination(h,h.signs||combination.signs),area:regionNames.get(h.area),text:''}));
    prompt=findingComparison(combined)||(found.length?'Темы для сопоставления':'');
  }
  const showResults = Boolean(query) || view !== 'all';
  root.hidden = !showResults;
  const guide=byElementId('openGuide419');if(guide)guide.hidden=showResults;
  const technical = byElementId('technical253');
  if (technical) technical.hidden = showResults;
  areaGrid.hidden = areaLine.hidden = showResults;
  if (!showResults) {
    for (const card of areaGrid.children) card.hidden = false;
    byElementId('areaCount').textContent = areaGrid.children.length + ' / ' + areaGrid.children.length;
  }
  byElementId('noAreas').hidden = true;
  clear.hidden = !query;
  clearHistory.hidden = view !== 'recent';
  filters.hidden = !query;
  status.textContent = (query ? 'Найдено: ' : view === 'favorites' ? 'Избранное: ' : 'Недавно открытые: ') + found.length;
  if(query&&!full&&!bySigns)status.textContent+=failed?' · доступны только названия и синонимы':' · ищу в текстах…';
  if(query&&!bySigns&&!titlesReady&&!found.length)status.textContent='Ищу в атласе…';
  root.setAttribute('aria-busy',String(!!query&&!bySigns&&(!titlesReady||!full&&!failed)));
  list.replaceChildren(...found.slice(0, limit).map(entry => searchCard(entry, query)));
  list.classList.toggle('tearChoices',Boolean(bySigns&&findingComparison(combined)));
  if(prompt){
    const label=document.createElement('h3');
    label.textContent=prompt;
    label.style.cssText='font-size:15px;color:#94e6d8;margin:6px 0';
    list.prepend(label);
  }
  if (showResults && !found.length && (!query||full||failed&&titlesReady||bySigns)) {
    const empty = document.createElement('p');
    empty.className = 'searchEmpty252';
    empty.textContent = combination?.explicit ? (combination.prompt||noCombination) : query ? 'Совпадений нет. Попробуйте другое название, сокращение или снимите фильтр.'
      : view === 'favorites' ? 'Сохраняйте материалы кнопкой ☆ рядом с результатом или внутри модуля.'
        : 'Здесь появятся недавно открытые материалы.';
    list.append(empty);
  }
  more.hidden = found.length <= limit;
  more.textContent = 'Показать ещё (' + Math.min(40, Math.max(0, found.length - limit)) + ')';
  byElementId('searchStorage252').hidden = storageAvailable();
  for (const button of viewButtons) button.setAttribute('aria-pressed', String(button.dataset.searchView === view));
}

// The query belongs to the current history entry. It stays out of URLs and the recent-items list.
function saveSearch() {
  history.replaceState({
    ...history.state,
    atlasSearch: {query: input.value, category: kind.value, area: area.value, view, limit, scroll: window.scrollY},
  }, '');
}

let restoreId=0;
function restoreSearch() {
  const id=++restoreId;
  const saved = history.state?.atlasSearch;
  input.value = typeof saved?.query === 'string' ? saved.query : '';
  kind.value = [...kind.options].some(option => option.value === saved?.category) ? saved.category : 'all';
  area.value = saved ? areas.includes(saved.area) ? saved.area : '' : areas.includes(initialArea) ? initialArea : '';
  view = views.has(saved?.view) ? saved.view : 'all';
  limit = Number.isSafeInteger(saved?.limit) && saved.limit >= 40 ? saved.limit : 40;
  render();
  // A short loading placeholder can clamp the scroll offset before cards appear.
  if (Number.isFinite(saved?.scroll)) {
    const restore=()=>requestAnimationFrame(()=>{
      if(id===restoreId)window.scrollTo(0,saved.scroll);
    });
    if(root.getAttribute('aria-busy')==='true'&&loading)loading.then(restore);
    else restore();
  }
}

function resetLimit() {
  restoreId++;
  limit = 40;
  render();
}

input.addEventListener('input', resetLimit);
kind.addEventListener('change', resetLimit);
area.addEventListener('change', resetLimit);
clear.onclick = () => {
  input.value = '';
  kind.value = 'all';
  area.value = '';
  resetLimit();
  input.focus();
};
clearHistory.onclick = clearRecent;
more.onclick = () => {
  limit += 40;
  render();
};
for (const button of viewButtons) button.onclick = () => {
  view = button.dataset.searchView;
  resetLimit();
};
list.addEventListener('click', event => {
  if (event.target.closest('a')) saveSearch();
});
window.addEventListener('pagehide', saveSearch);
window.addEventListener('pageshow', event => {
  if (event.persisted) restoreSearch();
});
window.addEventListener('popstate', restoreSearch);
window.addEventListener('atlas-personal-change', render);
// The regional search hands the query to this tab once. Keep it out of URLs.
if(location.hash==='#atlasSearch'){
  let saved;
  try{
    const transfer=sessionStorage.getItem('atlas.expandSearch');
    sessionStorage.removeItem('atlas.expandSearch');
    if(transfer)saved=JSON.parse(transfer);
  }catch{}
  const query=typeof saved?.query==='string'&&Math.abs(Date.now()-saved.time)<30000?saved.query:'';
  history.replaceState({...history.state,atlasSearch:{query,view:'all',area:'',category:'all',scroll:0}},'',location.pathname+location.search);
}
restoreSearch();
requestAnimationFrame(()=>setTimeout(prepareTitles,0));
