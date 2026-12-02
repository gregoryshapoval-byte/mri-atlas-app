import {modules, figures as existingFigures} from './elbow240-data.js';
import {lateralCases, mountElbowGallery} from './elbow-lateral.js';
import {medialCases} from './elbow-medial.js';
import {anteriorCases, posteriorCases} from './elbow-tendons.js';

import {traumaCases, traumaSources} from './elbow-trauma.js';
import {traumaFigures} from './elbow-trauma-diagrams.js';
import {neuropathyCases, synovialCases, nervesSynoviumSources} from './elbow-nerves-synovium.js';
import {nervesSynoviumFigures} from './elbow-nerves-synovium-diagrams.js';

const scanHints = {
  "normal": "Коронально найдите общее сухожилие разгибателей и проследите лежащие глубже латеральные связки.",
  "lateral": "У латерального надмыщелка ищите утолщение и неоднородный сигнал общего сухожилия разгибателей.",
  "lateral-partial": "На двух плоскостях подтвердите жидкостную щель и найдите мостик сохранных волокон.",
  "lcl": "Проследите латеральную локтевую коллатеральную связку до гребня супинатора и проверьте общее сухожилие разгибателей.",
  "medial-normal": "На корональных срезах разделите сухожилие сгибателей и лежащий глубже передний пучок коллатеральной связки.",
  "medial": "Оцените толщину и сигнал общего сухожилия сгибателей-пронаторов у медиального надмыщелка.",
  "medial-partial": "Ищите жидкостный дефект в общем сухожилии сгибателей и оцените оставшиеся волокна.",
  "ucl-partial": "На корональных срезах проверьте оба прикрепления переднего пучка и его глубокую суставную поверхность.",
  "ucl-full": "Проследите передний пучок от медиального надмыщелка до венечного отростка и ищите полный перерыв волокон.",
  "valgus": "Проверьте заднемедиальный хрящ и край локтевого отростка на остеофиты, отёк и стрессовую линию.",
  "triceps-partial": "На сагиттальных и аксиальных срезах проверьте поверхностный и глубокий слои сухожилия по отдельности.",
  "triceps-full": "Найдите культю трицепса, измерьте ретракцию и проверьте место прикрепления на костный отрыв.",
  "olecranon": "Ищите жидкость в подкожной сумке над локтевым отростком и проверьте прилежащие ткани.",
  "biceps-tend": "Проследите оба компонента дистального бицепса и проверьте сигнал на серии с более длинным временем эхо.",
  "biceps-partial": "У бугристости лучевой кости найдите дефект и проследите сохранные волокна каждого компонента.",
  "biceps-full": "Найдите проксимальную культю и измерьте расстояние до её прикрепления на лучевой кости.",
  "biceps-bursa": "Ищите жидкость вокруг дистального бицепса у бугристости лучевой кости и проверьте целостность сухожилия.",
  "occult-fracture": "В зоне отёка на серии с подавлением жира ищите линию низкого сигнала на Т1.",
  "capitellar-ocd": "У очага в головочке плечевой кости ищите жидкостную щель, повреждение хряща и смещение фрагмента.",
  "panner-disease": "На Т1 оцените весь центр окостенения головочки плечевой кости и проверьте, есть ли отдельный фрагмент.",
  "traumatic-cartilage": "Проверьте заднелатеральный край головочки плечевой кости на дефект хряща и подлежащей кости.",
  "loose-body": "Просмотрите суставные завороты и подтвердите отдельное внутрисуставное тело в двух плоскостях.",
  "dislocation": "После вывиха проверьте головку лучевой кости, венечный отросток и коллатеральные связки.",
  "anteromedial-coronoid": "Проследите линию перелома переднемедиальной фасетки и оцените, доходит ли она до медиального бугорка.",
  "posttraumatic-instability": "Ищите перерыв латерального связочного комплекса, костный отрыв и нарушение конгруэнтности сустава.",
  "cubital-tunnel": "Аксиально проследите локтевой нерв через канал и сравните его калибр выше, на уровне и ниже сужения.",
  "posterior-interosseous": "Проследите глубокую ветвь лучевого нерва у супинатора и проверьте мышцы-разгибатели на отёк.",
  "pronator-syndrome": "Аксиально проследите срединный нерв через локтевую ямку и проксимальное предплечье.",
  "anconeus-epitrochlearis": "На аксиальной Т1 ищите мышечное брюшко над локтевым нервом в кубитальном канале.",
  "elbow-denervation": "Сопоставьте мышечный отёк на серии с подавлением жира с объёмом мышц и жировым замещением на Т1.",
  "synovitis-arthritis": "Сравните выпот и утолщённую синовию в суставных заворотах, затем проверьте хрящ и кость.",
  "synovial-chondromatosis": "На фоне выпота ищите множественные округлые узлы и свободные тела в суставных заворотах.",
  "tenosynovial-giant-cell-tumor": "При узловом утолщении синовии ищите участки низкого сигнала и оцените их на серии градиентного эха.",
};

const newPatterns = {...traumaCases, ...neuropathyCases, ...synovialCases};
const comparisons = {...lateralCases, ...medialCases, ...anteriorCases, ...posteriorCases, ...newPatterns};
const figures = {...existingFigures, ...traumaFigures, ...nervesSynoviumFigures};

const m=modules[document.body.dataset.clinical],app=document.querySelector('#app');
// The published search index also uses numeric pattern positions.
const existingPatternIds = new Set(m.patterns.map(pattern => pattern.figure));
const patterns = [...m.patterns, ...Object.entries(newPatterns)
  .filter(([id]) => !existingPatternIds.has(id))
  .map(([figure, entry]) => ({figure, label: entry.title}))];
const h=(tag,content,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el};
const lead=h('div');lead.append(h('h1',m.title),h('p',m.lead,'lead'));app.append(lead);
const labels=['Признаки и схемы','Классификации / измерения','Протокол / ловушки','Описание','Анатомия и связи','Источники'];const nav=h('nav',undefined,'tabs');nav.setAttribute('role','tablist');const panels=[];
for(let i=0;i<labels.length;i++){const b=h('button',labels[i]);b.id='tab'+i;b.dataset.tab=i;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel'+i);b.setAttribute('aria-selected',i===0);b.tabIndex=i===0?0:-1;b.classList.toggle('active',i===0);nav.append(b);const panel=h('section',undefined,'panel');panel.id='panel'+i;panel.hidden=i!==0;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);panels.push(panel)}app.append(nav,...panels);
function selectTab(n,focus=false){[...nav.children].forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1;b.classList.toggle('active',i===n);panels[i].hidden=i!==n});if(focus)nav.children[n].focus()}
[...nav.children].forEach((b,i)=>{b.onclick=()=>selectTab(i);b.onkeydown=e=>{let n;if(e.key==='ArrowRight')n=(i+1)%6;if(e.key==='ArrowLeft')n=(i+5)%6;if(e.key==='Home')n=0;if(e.key==='End')n=5;if(n!==undefined){e.preventDefault();selectTab(n,true)}}});

const article = h('article', undefined, 'card patternView');
const gallery = h('div', undefined, 'elbow-lateral-gallery');
const figure = h('div');
figure.id = 'patternFigure';
const description = h('div');
description.innerHTML = '<h2 id="patternTitle"></h2><p id="patternSigns"></p><p class="note" id="patternKey"></p><p class="note warn" id="patternTrap"></p>';
const title = description.querySelector('h2');
title.tabIndex = -1;
const scanHint = h('p', undefined, 'scan-hint');
const scanHintText = document.createTextNode('');
scanHint.append(h('strong', 'Что искать на 1,5 Т'), scanHintText);
const backToChooser = h('button', 'К выбору примера ↑', 'elbow-back');
backToChooser.type = 'button';
const notes = h('div', undefined, 'elbow-lateral-notes');
article.append(backToChooser, gallery, figure, description, notes);
const clinicalSummary = h('details', undefined, 'elbow-summary');
clinicalSummary.append(h('summary', 'Диагностические ориентиры'), h('p', m.notice, 'note'));
const summarySlot = h('div');
summarySlot.dataset.essenceSummary = '';
clinicalSummary.append(summarySlot);
panels[0].append(article, clinicalSummary);

const renderElbowCase = mountElbowGallery(gallery);
function diagramButton(id) {
  return `<button type="button" class="figurebtn" data-figure="${id}" aria-label="Увеличить схему">${figures[id]}</button>`;
}

function choose(pattern) {
  const comparison = comparisons[pattern.figure];
  article.classList.toggle('has-lateral', Boolean(comparison));
  renderElbowCase(comparison);
  const heading = comparison ? '<h3>Двухмерная схема</h3>' : '';
  const diagramIds = comparison?.diagramIds ?? [pattern.figure];
  figure.innerHTML = heading + diagramIds.map(diagramButton).join('');
  notes.hidden = !comparison;
  notes.replaceChildren();
  if (comparison) {
    notes.append(h('h3', 'Вариант заключения'), h('p', comparison.report),
      h('h3', 'На рутинной 1,5 Т'), h('p', comparison.visibility));
    if (comparison.links) {
      const links = h('div', undefined, 'elbow-region-links');
      for (const [url, label] of comparison.links) {
        const link = h('a', label);
        link.href = url;
        links.append(link);
      }
      notes.append(links);
    }
  }
  for (const [id, key] of [['patternSigns','signs'], ['patternKey','key'], ['patternTrap','trap']]) {
    document.getElementById(id).textContent = newPatterns[pattern.figure]?.[key] ?? pattern[key];
  }
  if (comparison) backToChooser.after(title, scanHint);
  else description.prepend(title, scanHint);
  scanHintText.textContent = ' · '+scanHints[pattern.figure];
  title.textContent = comparison?.title ?? pattern.label;
  for (const button of patternButtons) {
    const active = patterns[Number(button.dataset.pattern)] === pattern;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  }
}

const patternButtons = patterns.map((pattern, index) => {
  const button = h('button', comparisons[pattern.figure]?.button ?? pattern.label);
  button.dataset.pattern = index;
  button.dataset.patternId = pattern.figure;
  button.type = 'button';
  button.onclick = () => {
    choose(pattern);
    title.focus({preventScroll: true});
    article.scrollIntoView({block: 'start'});
  };
  return button;
});
const groups = [
  ['elbow-lateral', 'Латеральный отдел', Object.keys(lateralCases)],
  ['elbow-medial', 'Медиальный отдел', Object.keys(medialCases)],
  ['elbow-posterior', 'Задний отдел', Object.keys(posteriorCases)],
  ['elbow-anterior', 'Передний отдел', Object.keys(anteriorCases)],
  ['elbow-trauma', 'Травмы, кости и хрящ', Object.keys(traumaCases)],
  ['elbow-neuropathy', 'Нервы и денервация', Object.keys(neuropathyCases)],
  ['elbow-synovium', 'Синовия и артриты', Object.keys(synovialCases)],
  ['elbow-other', 'Другие области и повреждения', patterns.filter(p => !Object.hasOwn(comparisons, p.figure)).map(p => p.figure)],
];
const chooser = h('div', undefined, 'elbow-chooser');
const groupLabel = h('label', 'Раздел');
groupLabel.htmlFor = 'elbow-group';
const groupSelect = h('select');
groupSelect.id = groupLabel.htmlFor;
chooser.append(groupLabel, groupSelect);
panels[0].insertBefore(chooser, article);

const groupSections = new Map();
const patternGroups = new Map();
for (const [id, label, keys] of groups) {
  const option = h('option', label);
  option.value = id;
  groupSelect.append(option);
  const section = h('section', undefined, 'elbow-pattern-group');
  section.id = id;
  section.setAttribute('aria-label', label);
  const groupButtons = h('div', undefined, 'patterns');
  for (const key of keys) {
    groupButtons.append(patternButtons.find(button => button.dataset.patternId === key));
    patternGroups.set(key, id);
  }
  section.append(groupButtons);
  chooser.append(section);
  groupSections.set(id, section);
}

function showGroup(id, pattern = patterns.find(item => item.figure === groups.find(group => group[0] === id)[2][0])) {
  groupSelect.value = id;
  for (const [key, section] of groupSections) section.hidden = key !== id;
  choose(pattern);
}

groupSelect.onchange = () => showGroup(groupSelect.value);
backToChooser.onclick = () => {
  groupSelect.focus({preventScroll: true});
  chooser.scrollIntoView({block: 'start'});
};

const params = new URLSearchParams(location.search);
const legacyIndex = params.get('pattern252');
const requested = patterns.find(pattern => pattern.figure === params.get('pattern240'))
  ?? (/^(0|[1-9][0-9]*)$/.test(legacyIndex) ? patterns[Number(legacyIndex)] : undefined);
const groupLink = location.hash.slice(1);
const initialGroup = requested ? patternGroups.get(requested.figure)
  : groupSections.has(groupLink) ? groupLink : groups[0][0];
showGroup(initialGroup, requested);

if (requested) {
  window.addEventListener('load', () => {
    requestAnimationFrame(() => article.scrollIntoView({block: 'start'}));
  }, {once: true});
}
const terms = h('details', undefined, 'elbow-terms');
terms.append(h('summary','Сокращения и обозначения'), h('p',
  'UCL — локтевая коллатеральная связка. LUCL — латеральная локтевая коллатеральная связка. RCL — лучевая коллатеральная связка. PLRI — заднелатеральная ротационная нестабильность. ECRB — короткий лучевой разгибатель кисти. PD — протонная плотность. SPIR — спектральное подавление жира с инверсионным импульсом. FSE — быстрое спиновое эхо. TE — время эхо. STIR — подавление жира коротким временем инверсии. FABS — сгибание локтя, отведение плеча и супинация предплечья.'));
lead.append(terms);
panels[1].innerHTML=m.classifications;panels[2].innerHTML=m.protocol;
panels[3].append(h('p','Заготовки требуют заполнения, проверки и удаления неприменимых фраз. Пропуски не должны попадать в итоговый протокол.','note'));
m.templates.forEach(([title,text])=>{const c=h('article',undefined,'card');c.append(h('h2',title),h('div',text,'example'));const b=h('button','Копировать','copy');b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{}if(!ok){const a=h('textarea',undefined,'fallback');a.value=text;c.append(a);a.focus();a.select();try{ok=document.execCommand('copy')}catch{}if(ok)a.remove();else a.setAttribute('aria-label','Текст для ручного копирования')}document.querySelector('#copyStatus').textContent=ok?'Скопировано. Заполните и проверьте текст.':'Выделите текст и скопируйте вручную.'};c.append(b);panels[3].append(c)});
const status=h('p','','status');status.id='copyStatus';status.setAttribute('role','status');panels[3].append(status);const checks=h('article',undefined,'card');checks.append(h('h2','Перед завершением'));m.checklist.forEach(t=>{const l=h('label',undefined,'check'),input=h('input');input.type='checkbox';l.append(input,document.createTextNode(t));checks.append(l)});panels[3].append(checks);
panels[4].append(h('h2','Анатомия и связанные разделы'),h('p','Реальный МР-атлас и дополнительные справочники доступны по ссылкам.'));m.models.forEach(([title,url])=>{const a=h('a',title+' →','modelLink');a.href=url;panels[4].append(a)});
panels[5].append(h('h2','Источники и границы'),h('p','Содержание клинического раздела локтя обновлено 02.12.2026. Независимая врачебная валидация не выполнена. Основной профиль — нативные структуры; послеоперационные изменения требуют соответствующего отдельного алгоритма. Исторические классификации и технические рекомендации датированы ниже.'));m.sources.forEach(s=>{const a=h('a',s.name+' ↗','sourceLink');a.href=s.url;a.target='_blank';a.rel='noopener';panels[5].append(a)});for (const [label, url] of [...traumaSources, ...nervesSynoviumSources]) {
  const link = h('a', label + ' ↗', 'sourceLink');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  panels[5].append(link);
}
panels[5].append(h('p','Методические ограничения и различия между МРТ, рентгенографией, КТ и артроскопией указаны в соответствующих разделах. Число или схема не выбирают лечение автоматически.','foot'));
const zoom=document.querySelector('#zoom');let opener;document.addEventListener('click',e=>{const b=e.target.closest('[data-figure]');if(b){opener=b;document.querySelector('#zoomFigure').innerHTML=figures[b.dataset.figure];zoom.showModal()}});document.querySelector('#closeZoom').onclick=()=>zoom.close();zoom.addEventListener('close',()=>opener?.focus());
