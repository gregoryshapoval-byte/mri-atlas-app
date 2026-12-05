import {femalePelvisGroups,withFemalePelvisOrigin} from './female-pelvis-navigation.js';
import {malePelvisGroups,withMalePelvisOrigin} from './male-pelvis-navigation.js';
import {photoEntry268} from './labrum-entry268.js';
import {regions} from './anatomy-regions.js';
import {groupItems,matches,cardBadge} from './navigation238.js';
const area=new URLSearchParams(location.search).get('area'),r=regions.find(r=>r.id===(area==='brachial-plexus'?'shoulder':area));
const host=document.querySelector('#cards'),search=document.querySelector('#moduleSearch'),count=document.querySelector('#sectionCount'),empty=document.querySelector('#noModules');
document.querySelector('#heading').textContent=r?r.name:'Область не найдена';
document.querySelector('#regionDescription').textContent=r?.description||'Вернитесь к списку анатомических областей.';
function card(item){const a=document.createElement('a');a.className='sectionCard';a.href=item.url;a.dataset.kind=item.contentKind;const im=document.createElement('img');im.src=item.thumb;im.alt='';im.width=112;im.height=112;im.loading='lazy';im.decoding='async';const text=document.createElement('div');text.className='sectionCardText';const type=document.createElement('span');type.className='typeBadge';type.textContent=cardBadge(item);const title=document.createElement('h3');title.textContent=item.title;const desc=document.createElement('p');desc.textContent=item.description;const arrow=document.createElement('span');arrow.className='cardArrow';arrow.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';text.append(type,title,desc);a.append(im,text,arrow);return a}
// High-frequency work starts directly; general reference remains grouped.
const brainGroups = [
  {direct:true, icon:'navigator', urls:['brain-oncology247.html']},
  {direct:true, icon:'anatomy', title:'3D T1 · нормальная анатомия', description:'353 МР-кадра, точки и цветовые поля в трёх плоскостях', urls:['brain.html?set=multiplanar']},
  {title:'Опухоли', icon:'tumor', description:'Первичные, метастазы, имитаторы и после лечения', urls:[
    'brain-tumors.html','brain-metastases-module.html','after-treatment.html','brain-mimics331.html',
    'brain-tumor-cases.html','brain-clinical299.html#tumor-adult','brain-clinical299.html#tumor-other'
  ]},
  {title:'Сосудистые заболевания', icon:'vessel', description:'Инсульт, мальформации, тромбозы и артериопатии', urls:[
    'stroke.html','small-vessel.html','venous-aneurysm-sah.html','brain-clinical299.html#sah',
    'vascular-malformations.html','dural-av-fistula.html','brain-clinical299.html#genetic',
    'brain-clinical299.html#arterial','rcvs306.html','pacns306.html','moyamoya306.html','vascular-mimics306.html'
  ]},
  {title:'Демиелинизация и инфекции', icon:'inflammation', description:'Рассеянный склероз, инфекции, энцефалиты', urls:[
    'demyelination.html','brain-infections.html','brain-clinical299.html#encephalitis'
  ]},
  {title:'Атрофия и ликворные нарушения', icon:'csf', description:'Гидроцефалия, кисты, Киари, когнитивные нарушения', urls:[
    'atrophy.html','csf-disorders.html','brain-cysts.html','chiari.html','brain-clinical299.html#cjd','brain-clinical299.html#parkinson'
  ]},
  {direct:true, icon:'epilepsy', urls:['epilepsy.html']},
  {direct:true, icon:'trauma', urls:['brain-trauma.html']},
  {title:'Нервы и наследственные синдромы', icon:'nerve', description:'Вазоневральные конфликты, нейрофиброматоз', urls:['nvc310.html','neurofibromatosis.html']},
  {title:'Токсические и гипоксические поражения', icon:'hypoxia', description:'Токсические, метаболические и гипоксические паттерны', urls:['toxic-hypoxic.html','brain-clinical299.html#hypoxia']},
  {title:'Другие серии анатомии · МРТ / КТ / 3D', icon:'reference', description:'КТ, различные контрасты, реконструкции сосудов', urls:[
    'head-ct.html','brain.html?set=contrast','cerebral-arteries.html',
    'brain.html?set=vascular&series=arteries3d','brain.html?set=vascular&series=veins3d','brain-3d.html?set=vascular'
  ]}
];
const brainIcons = {
 navigator:['#64d9c4','<circle cx="22" cy="22" r="13"/><path d="m18 29 3-9 9-3-3 9z"/><path d="m32 32 8 8"/>'],
 anatomy:['#7db7ff','<path d="M24 10c-8-7-17 1-15 9-6 5-4 13 2 15 0 7 9 10 13 4 4 6 13 3 13-4 6-2 8-10 2-15 2-8-7-16-15-9zM24 10v28M14 17l5 4-4 6m19-10-5 4 4 6"/>'],
 tumor:['#f2a6bd','<path d="M12 36C3 24 11 9 24 9s21 15 12 27"/><circle cx="28" cy="25" r="8"/><circle cx="28" cy="25" r="3" fill="currentColor"/>'],
 vessel:['#ff9990','<path d="M24 41V20L12 8m12 12L36 8M24 29l13-8M24 32l-13-7"/><circle cx="37" cy="21" r="4"/>'],
 inflammation:['#f5cb75','<path d="m24 8 4 10 10-4-4 10 10 4-10 4 4 10-10-4-4 10-4-10-10 4 4-10-10-4 10-4-4-10 10 4z"/><circle cx="24" cy="28" r="4"/>'],
 csf:['#90c8ff','<path d="M24 7C18 16 12 23 12 30a12 12 0 0 0 24 0c0-7-6-14-12-23z"/><path d="M18 31c0 4 2 6 6 6"/>'],
 epilepsy:['#e5c0ff','<path d="M5 25h9l5-13 8 25 5-12h11"/>'],
 trauma:['#ffad81','<path d="M9 37V22a15 15 0 1 1 30 0v15M9 37h30M27 8l-5 11 7 3-8 13"/>'],
 nerve:['#f5df80','<path d="M24 40V20m0 4L9 12m15 12 15-12M24 32l-10 7m10-7 10 7"/><circle cx="24" cy="17" r="5"/>'],
 hypoxia:['#b6b2ff','<circle cx="24" cy="24" r="16"/><path d="M15 24h18M24 15v18"/>'],
 reference:['#a5bbc9','<rect x="9" y="9" width="22" height="27" rx="3"/><path d="M16 15h9m-9 6h9m-9 6h9m12-10h3v23H16v-2"/>']
};
function brainIcon(key) {
  const [color,drawing] = brainIcons[key];
  return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="12" fill="#101d2b"/><g color="'+color+'" fill="none" stroke="'+color+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+drawing+'</g></svg>');
}
const temporalBoneGroups = [
  {
    "title": "Нормальная анатомия",
    "description": "КТ с метками, МРТ нервов ВСП, водопровод преддверия",
    "urls": [
      "temporal-bone-ct.html",
      "temporal-bone-t1.html",
      "temporal-bone-fiesta.html",
      "temporal-bone-ciss.html",
      "facial-nerve-temporal.html#iac-mri-anatomy",
      "endolymphatic-sac-tumor.html#vestibular-aqueduct"
    ]
  },
  {
    "title": "Среднее ухо и инфекции",
    "description": "Холестеатома, послеоперационные изменения, мастоидит и петрозит",
    "urls": [
      "middle-ear-cholesteatoma.html#residual",
      "temporal-bone-infection.html"
    ]
  },
  {
    "title": "Лабиринт и верхушка пирамиды",
    "description": "Очаги, кровоизлияние, послеоперационные изменения",
    "urls": [
      "temporal-bone.html#labyrinth-lesion",
      "temporal-bone.html#labyrinth-high-t1",
      "temporal-bone.html#labyrinth-postop",
      "temporal-bone.html#petrous-apex",
      "endolymphatic-sac-tumor.html#sac-case"
    ]
  },
  {
    "title": "Внутренний слуховой проход и ММУ",
    "description": "Лицевой нерв, вестибулярная шваннома, сосудистые петли",
    "urls": [
      "temporal-bone-conflicts.html",
      "facial-nerve-temporal.html#geniculate-differential",
      "vestibular.html"
    ]
  },
  {
    "title": "Протоколы",
    "description": "МРТ ВСП и лабиринта · non-EPI DWI при холестеатоме",
    "urls": [
      "temporal-bone.html#protocol",
      "middle-ear-cholesteatoma.html#middle-ear-protocol"
    ]
  }
];
const menuExtras = [
  ['МР-навигатор головного мозга', 'Локализация, усиление, диффузия и сосудистые признаки', 'brain-oncology247.html', 'neuro302/navigator-icon.svg'],
  ['Имитаторы опухолей', 'Абсцесс, демиелинизация, ишемия, кровь и сосуды', 'brain-mimics331.html', 'menu-art/brain.webp'],
  ['Галерея опухолей', 'Опубликованные изображения по типам опухолей', 'brain-tumor-cases.html', 'neuro302/gallery-icon.svg']
].map(([title, description, url, thumb]) => ({ title, description, url, thumb, type: 'Клинический модуль' }));
const footGroups = [
  ...['foot-mri.html', 'ankle-ligaments.html', 'ankle-tendons.html', 'talar-olt.html',
    'ankle-impingement.html', 'heel-pain.html'].map(url => ({direct: true, urls: [url]})),
  {title: 'Стопа и смежные задачи', description: 'Нервы, костные изменения и воспаление', urls: [
    'morton-neuroma.html', 'foot-nerves.html', 'foot-stress.html', 'foot-arthritis.html',
    'bone-marrow.html?from=foot', 'bone-lesions.html?from=foot',
  ]},
];
const kneeGroups = [
  ...['knee-mri.html', 'knee.html', 'knee.html#rampClassification335', 'knee.html#zipKnee'].map(url => ({direct: true, urls: [url]})),
  {title: 'Связки колена', description: 'Крестообразные и коллатеральные связки, норма и после пластики', urls: [
    'cruciate-ligaments.html', 'collateral-ligaments.html', 'ligaments.html', 'acl-postop.html',
  ]},
  {direct: true, urls: ['patella-atlas.html']},
  {title: 'Хрящ и субхондральная кость', description: 'Хрящевые дефекты и субхондральные переломы', urls: [
    'cartilage.html', 'knee-sif.html',
  ]},
  {title: 'Другие задачи', description: 'Сумки, нервы, кости и воспаление', urls: [
    'knee-bursae.html', 'knee-3d.html?set=vascular', 'bone-marrow.html?from=knee',
    'bone-lesions.html?from=knee', 'knee-nerves.html', 'knee-arthritis.html',
  ]},
];
const groupedMenu = area === 'brain' ? brainGroups : area === 'temporal-bone' ? temporalBoneGroups : area === 'male-pelvis' ? malePelvisGroups : area === 'female-pelvis' ? femalePelvisGroups : area === 'foot' ? footGroups : area === 'knee' ? kneeGroups : null;
const groupedItems = r ? [...new Map([...r.items, ...(area === 'brain' ? menuExtras : [])].map(item => [item.url, item])).values()] : [];
const menuStateKey = 'mriatlas-brain-menu-v1';
const openGroups = new Set();
if(area==='brain') try {
  const saved=JSON.parse(sessionStorage.getItem(menuStateKey)||'{}');
  if(typeof saved.term==='string') search.value=saved.term;
  for(const title of Array.isArray(saved.groups)?saved.groups:[]) openGroups.add(title);
} catch {}
function saveBrainMenu(){
  if(area==='brain') try{sessionStorage.setItem(menuStateKey,JSON.stringify({term:search.value,groups:[...openGroups]}));}catch{}
}

function brainRow(tag, {title, description, thumb, url}) {
  const row = document.createElement(tag);
  row.className = 'brainRow';
  if (url) {
    row.href = area === 'male-pelvis' ? withMalePelvisOrigin(url) :
      area === 'female-pelvis' ? withFemalePelvisOrigin(url) : url;
  }
  const icon = document.createElement('img');
  icon.src = thumb;
  icon.alt = '';
  icon.loading = 'lazy';
  const text = document.createElement('span');
  text.className = 'brainRowText';
  const label = document.createElement('span');
  label.className = 'brainRowTitle';
  label.textContent = area === 'female-pelvis' && url === 'perianal-mri.html' ? 'Перианальная анатомия · мужская серия для сравнения' : title;
  const subtitle = document.createElement('span');
  subtitle.className = 'brainRowDescription';
  subtitle.textContent = description;
  const chevron = document.createElement('span');
  chevron.className = 'brainRowChevron';
  chevron.setAttribute('aria-hidden', 'true');
  text.append(label, subtitle);
  row.append(icon, text, chevron);
  return row;
}

function renderGroupedMenu() {
  document.body.classList.add('brainAreaMenu');
  host.classList.add('brainMenu');
  const term = search.value.trim();
  const groupedUrls = new Set(groupedMenu.flatMap(group => group.urls));
  const query = term.toLocaleLowerCase('ru').replace(/ё/g,'е');
  const matchingGroups = area==='brain' && query ? groupedMenu.filter(g=>g.title?.toLocaleLowerCase('ru').replace(/ё/g,'е').includes(query)) : [];
  const groupMatches = new Set(matchingGroups.flatMap(g=>g.urls));
  const results = groupedItems.filter(item => matches(item, term) || groupMatches.has(item.url));
  const byUrl = new Map(results.map(item => [item.url, item]));
  if (area === 'brain') document.querySelector('#regionDescription').textContent = 'МР-анатомия, диагностический навигатор и клинические модули';
  document.querySelector('#crumb').hidden = true;
  search.placeholder = 'Найти тему в разделе';
  count.textContent = term ? String(results.length) : '';
  empty.hidden = results.length > 0;

  for (const { title, description, urls, direct, icon } of groupedMenu) {
    const items = urls.map(url => byUrl.get(url)).filter(Boolean);
    if (!items.length) continue;
    if (direct || (term && items.length === 1)) {
      host.append(brainRow('a', {...items[0], ...(area==='brain' && icon ? {thumb:brainIcon(icon), ...(direct && title ? {title,description} : {})} : {})}));
      continue;
    }
    const details = document.createElement('details');
    details.open = Boolean(term) || openGroups.has(title);
    details.addEventListener('toggle', () => {
      if (term || !details.isConnected) return;
      if (details.open) openGroups.add(title);
      else openGroups.delete(title);
      saveBrainMenu();
    });
    const summary = brainRow('summary', { title, thumb: area==='brain' && icon ? brainIcon(icon) : items[0].thumb, description });
    const children = document.createElement('div');
    children.className = 'brainChildren';
    children.append(...items.map(item => brainRow('a', item)));
    details.append(summary, children);
    host.append(details);
  }
  host.append(...results.filter(item => !groupedUrls.has(item.url)).map(item => brainRow('a', item)));
}
function render(){host.replaceChildren();if(groupedMenu){renderGroupedMenu();return}const items=r.items.filter(i=>matches(i,search.value));count.textContent=items.length+' / '+r.items.length;empty.hidden=!!items.length;for(const g of groupItems(items)){const section=document.createElement('section');section.className='moduleGroup';section.dataset.group=g.id;const h=document.createElement('h2');h.className='moduleGroupTitle';h.textContent=g.title;const n=document.createElement('span');n.textContent=g.items.length;h.append(n);const d=document.createElement('p');d.className='moduleGroupDescription';d.textContent=g.description;const grid=document.createElement('div');grid.className='sectionCards';grid.append(...g.items.map(card));section.append(h,d,grid);host.append(section)}}
if(r){document.title=r.name+' · MRIAtlas';document.querySelector('#regionImage').src=r.image;search.addEventListener('input',()=>{saveBrainMenu();render()});render()}else{document.querySelector('#regionImage').hidden=true;search.parentElement.hidden=true;count.textContent='0';empty.hidden=true}

if(r?.id==='shoulder'){const entry=photoEntry268();search.closest('label').before(entry);}

if(r?.id==='knee')document.body.classList.add('knee272-menu');
