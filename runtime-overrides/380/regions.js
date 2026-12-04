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
const brainGroups = [
  { title: 'Анатомия · МРТ и КТ', description: '3D T1, КТ головы, артерии и вены', urls: [
    'brain.html?set=multiplanar', 'head-ct.html', 'brain.html?set=contrast', 'cerebral-arteries.html',
    'brain.html?set=vascular&series=arteries3d', 'brain.html?set=vascular&series=veins3d', 'brain-3d.html?set=vascular'
  ] },
  { title: 'МР-навигатор', description: 'Поиск по МР-признакам и сравнение похожих случаев', urls: [
    'brain-oncology247.html', 'brain-mimics331.html'
  ] },
  { title: 'Опухоли', description: 'Первичные опухоли, метастазы и контроль после лечения', urls: [
    'brain-tumors.html', 'brain-metastases-module.html', 'after-treatment.html', 'brain-tumor-cases.html',
    'brain-clinical299.html#tumor-adult', 'brain-clinical299.html#tumor-other'
  ] },
  { title: 'Сосудистые заболевания', description: 'Инсульты, кровоизлияния, артериопатии и сосудистые шунты', urls: [
    'stroke.html', 'small-vessel.html', 'venous-aneurysm-sah.html', 'brain-clinical299.html#sah',
    'vascular-malformations.html', 'dural-av-fistula.html', 'brain-clinical299.html#genetic',
    'brain-clinical299.html#arterial', 'rcvs306.html', 'pacns306.html', 'moyamoya306.html', 'vascular-mimics306.html'
  ] },
  { title: 'Когнитивные и ликворные нарушения', description: 'Атрофия, гидроцефалия, кисты и эктопия миндалин', urls: [
    'atrophy.html', 'csf-disorders.html', 'brain-cysts.html', 'chiari.html',
    'brain-clinical299.html#cjd', 'brain-clinical299.html#parkinson'
  ] },
  { title: 'Воспаление и инфекции', description: 'Демиелинизация, нейроинфекции и энцефалиты', urls: [
    'demyelination.html', 'brain-infections.html', 'brain-clinical299.html#encephalitis'
  ] },
  { direct: true, urls: ['epilepsy.html'] },
  { direct: true, urls: ['brain-trauma.html'] },
  { direct: true, urls: ['nvc310.html'] },
  { title: 'Токсические, метаболические и гипоксические поражения', description: 'Токсические поражения и варианты гипоксии', urls: [
    'toxic-hypoxic.html', 'brain-clinical299.html#hypoxia'
  ] }
];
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
const openGroups = new Set();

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
  const results = groupedItems.filter(item => matches(item, term));
  const byUrl = new Map(results.map(item => [item.url, item]));
  if (area === 'brain') document.querySelector('#regionDescription').textContent = 'МР-анатомия, диагностический навигатор и клинические модули';
  document.querySelector('#crumb').hidden = true;
  search.placeholder = 'Найти тему в разделе';
  count.textContent = term ? String(results.length) : '';
  empty.hidden = results.length > 0;

  for (const { title, description, urls, direct } of groupedMenu) {
    const items = urls.map(url => byUrl.get(url)).filter(Boolean);
    if (!items.length) continue;
    if (direct || (term && items.length === 1)) {
      host.append(brainRow('a', items[0]));
      continue;
    }
    const details = document.createElement('details');
    details.open = Boolean(term) || openGroups.has(title);
    details.addEventListener('toggle', () => {
      if (term || !details.isConnected) return;
      if (details.open) openGroups.add(title);
      else openGroups.delete(title);
    });
    const summary = brainRow('summary', { title, thumb: items[0].thumb, description });
    const children = document.createElement('div');
    children.className = 'brainChildren';
    children.append(...items.map(item => brainRow('a', item)));
    details.append(summary, children);
    host.append(details);
  }
  host.append(...results.filter(item => !groupedUrls.has(item.url)).map(item => brainRow('a', item)));
}
function render(){host.replaceChildren();if(groupedMenu){renderGroupedMenu();return}const items=r.items.filter(i=>matches(i,search.value));count.textContent=items.length+' / '+r.items.length;empty.hidden=!!items.length;for(const g of groupItems(items)){const section=document.createElement('section');section.className='moduleGroup';section.dataset.group=g.id;const h=document.createElement('h2');h.className='moduleGroupTitle';h.textContent=g.title;const n=document.createElement('span');n.textContent=g.items.length;h.append(n);const d=document.createElement('p');d.className='moduleGroupDescription';d.textContent=g.description;const grid=document.createElement('div');grid.className='sectionCards';grid.append(...g.items.map(card));section.append(h,d,grid);host.append(section)}}
if(r){document.title=r.name+' · MRIAtlas';document.querySelector('#regionImage').src=r.image;search.addEventListener('input',render);render()}else{document.querySelector('#regionImage').hidden=true;search.parentElement.hidden=true;count.textContent='0';empty.hidden=true}

if(r?.id==='shoulder'){const entry=photoEntry268();search.closest('label').before(entry);}

if(r?.id==='knee')document.body.classList.add('knee272-menu');
