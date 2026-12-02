import {modules, figures as existingFigures} from './elbow240-data.js';
import {lateralCases, mountElbowGallery} from './elbow-lateral.js';
import {medialCases} from './elbow-medial.js';
import {anteriorCases, posteriorCases} from './elbow-tendons.js';

import {traumaCases, traumaSources} from './elbow-trauma.js';
import {traumaFigures} from './elbow-trauma-diagrams.js';
import {neuropathyCases, synovialCases, nervesSynoviumSources} from './elbow-nerves-synovium.js';
import {nervesSynoviumFigures} from './elbow-nerves-synovium-diagrams.js';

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
  if (comparison) backToChooser.after(title);
  else description.prepend(title);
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
