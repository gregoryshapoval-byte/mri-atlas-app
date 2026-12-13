import {keywords,words,searchPriority} from './bones-work.js';
// Reuse the published topics and their deep links. No duplicate clinical data.
import {catalog} from './search252-catalog.js';

const shaft = '<path d="M17 16a6 6 0 1 1 7-9 6 6 0 1 1 7 9v16a6 6 0 1 1-7 9 6 6 0 1 1-7-9Z"/>';
const marrow = '<path d="M22 16v16m5-16v16"/>';
const lesion = '<circle cx="24" cy="27" r="4"/>';
export const boneIcons = {
  'bones-header':['#88dccc',shaft+marrow],
  guideMarrow:['#87ead6','<circle cx="24" cy="24" r="18"/><path d="M32 13l-4 14-12 8 4-14zM20 21l8 6"/>'],
  protocolMarrow:['#9ed0ff','<rect x="10" y="6" width="28" height="36" rx="5"/><path d="M15 16l3 3 5-6m3 3h7M15 26l3 3 5-6m3 3h7M16 35h16"/>'],
  normal:['#a4d8ff',shaft+'<path d="M20 24l3 3 6-7"/>'],
  redMarrow:['#ff939d',shaft+'<circle cx="24" cy="21" r="3"/><circle cx="24" cy="30" r="2"/>'],
  diffuseMarrow:['#d4b8ff',shaft+'<path d="M21 17h3m0 4h3m-6 4h3m0 4h3m-6 4h3"/>'],
  edemaMarrow:['#81d8ff',shaft+'<path d="M24 17q-5 7-5 10a5 5 0 0 0 10 0q0-3-5-10Z"/>'],
  fracturesMarrow:['#ffd290',shaft+'<path d="M17 25l6-5-1 7 9-5"/>'],
  subchondralMarrow:['#c9b0ff',shaft+'<path d="M15 12Q24 6 33 12M18 15Q24 12 30 15"/>'],
  patternsMarrow:['#9fe4ba',shaft+'<circle cx="23" cy="17" r="2"/><circle cx="26" cy="24" r="2"/><circle cx="22" cy="30" r="2"/>'],
  infectionMarrow:['#ffad82',shaft+'<circle cx="24" cy="27" r="5"/><path d="M24 22v-5l4-3h9"/>'],
  descriptionMarrow:['#81dacf',shaft+'<path d="M21 19h6m-6 5h6m-6 5h4M36 15v18m-2-18h4m-4 18h4"/>'],
  mimicsMarrow:['#ffcf89',shaft+'<circle cx="24" cy="21" r="4"/><path d="M21 32l5-4m-3 6 4-3"/>'],
  cystsMarrow:['#9fd8fa',shaft+'<ellipse cx="24" cy="24" rx="5" ry="8"/><path d="M19 23h10m-5 0v9"/>'],
  cartilageMarrow:['#9fe7c5',shaft+'<path d="M22 18a3 3 0 1 1 4 4m-4 3a3 3 0 1 0 4 4"/><circle cx="23" cy="23" r="1"/>'],
  primaryMarrow:['#ffb986',shaft+'<circle cx="23" cy="22" r="4"/><path d="M23 15v3m0 8v3m-7-7h3m8 0h3"/>'],
  multipleMarrow:['#d9b8ff',shaft+'<circle cx="21" cy="17" r="2"/><circle cx="25" cy="23" r="3"/><circle cx="20" cy="28" r="1.5"/>'],
  spreadMarrow:['#ffc782',shaft+'<path d="M27 21l8-5m-7 8h10m-11 3 8 5"/>'],
  ssrMarrow:['#8edfff',shaft+'<path d="M20 24l3 3 6-7M33 18h6m-6 6h6m-6 6h6"/>'],
  marrow:['#ffab98',shaft+marrow],
  lesion:['#ffce87',shaft+lesion],
  gallery:['#8bcaff','<rect x="6" y="6" width="36" height="36" rx="5"/><path d="M6 24h36M24 6v36"/><circle cx="15" cy="15" r="4"/><circle cx="33" cy="33" r="4"/>'],
  ssr:['#b8b2ff','<rect x="10" y="6" width="28" height="36" rx="4"/><path d="M17 16h14M17 23h14M17 31l4 4 9-9"/>'],
  features:['#81cbef','<circle cx="20" cy="20" r="13"/><path d="M30 30l11 11M14 20h12M20 14v12"/>'],
  danger:['#ff9b82','<path d="M24 6 44 41H4Z M24 18v10m0 5v1"/>'],
};

const normalize = value => value.toLocaleLowerCase('ru').replace(/ё/g,'е').trim();
export function boneMenu(items) {
  const modules = new Map(items.map(item=>[item.icon,item]));
  const icons = new Map(items.map(item=>[item.url,item.icon]));
  const group = (title,description,...keys) => ({
    title,description,icon:keys[0],direct:keys.length===1,urls:keys.map(key=>modules.get(key).url)
  });
  const groups = [
    group('Диагностический навигатор','','guideMarrow'),
    group('Норма и варианты нормы','','normal'),
    group('Костный мозг','Отёк, реконверсия, диффузные изменения','edemaMarrow','redMarrow','diffuseMarrow','patternsMarrow'),
    group('Переломы и остеонекроз','Ушиб, стрессовый перелом, SIFK','fracturesMarrow','subchondralMarrow'),
    group('Очаговые образования','Описание очага, псевдоочаги, кисты, хрящ','descriptionMarrow','mimicsMarrow','cystsMarrow','cartilageMarrow'),
    group('Опухоли и распространение','Первичные опухоли, метастазы, миелома','primaryMarrow','multipleMarrow','spreadMarrow'),
    group('Инфекции и воспаление','Остеомиелит и его имитаторы','infectionMarrow'),
    group('SSR Bone-RADS','Сценарии для случайной находки','ssrMarrow')
  ];
  const shortcuts = [ ['protocolMarrow','Протокол 1,5 Т'], ['gallery','Галерея МРТ и КТ'] ]
    .map(([icon,title])=>({...modules.get(icon),title}));
  const archive = items.filter(item=>['marrow','lesion','ssr'].includes(item.icon));
  const routes = new Map(items.map(item=>[item.url,item]));
  for (const entry of catalog) {
    const [page,params] = entry.url.split('?');
    if (['bone-marrow.html','bone-lesions.html'].includes(page) && new URLSearchParams(params).has('focus252')) {
      const url = entry.url+'&from=bones';
      icons.set(url,page==='bone-marrow.html'?'marrow':'lesion');
      archive.push({...entry,url,description:''});
    } else if (entry.url.includes('#') && routes.has(entry.url.split('#')[0])) {
      const parent = routes.get(entry.url.split('#')[0]);
      icons.set(entry.url,parent.icon);
      routes.set(entry.url,{...entry,description:parent.title});
    } else if (routes.has(entry.url)) {
      routes.set(entry.url,{...routes.get(entry.url),aliases:entry.aliases});
    }
  }
  const index = [...routes.values(),...archive].map(item=>{
    const section = groups.find(g=>g.urls.includes(item.url));
    const title = normalize(item.title);
    const haystack = normalize([keywords(item.url),item.title,item.description,section?.title,section?.description,...(item.aliases||[])].join(' '));
    return {item,title,keywords:haystack};
  });
  function find(term) {
    const q = normalize(term);
    if(q==='архив') return archive;
    const terms = words(q);
    const hits = index.filter(row=>terms.every(w=>row.keywords.includes(w)));
    const score = row=>row.title===q?0:row.title.startsWith(q)?1:row.title.includes(q)?2:3;
    return hits.sort((a,b)=>score(a)-score(b)||searchPriority(a.item.url,terms)-searchPriority(b.item.url,terms)).map(row=>row.item);
  }
  return {groups,shortcuts,icons,find};
}
