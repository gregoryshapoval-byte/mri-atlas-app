import {elbowTarget,landmarkURL} from './elbow-atlas.js';
import {diagnostic} from './diagnostic-pairs.js';
import {deck} from './visual-links.js';
import {review as foldCase, revealReview} from './clinical-review.js';
import {modules, figures as existingFigures} from './elbow240-data.js';
import {lateralCases, mountElbowGallery, galleryCredit} from './elbow-lateral.js';
import {medialCases} from './elbow-medial.js';
import {anteriorCases, posteriorCases, muscleDiagram, normalDiagrams, tendonReview, tendonNotes, tendonPair} from './elbow-tendons.js';

import {traumaCases, traumaSources} from './elbow-trauma.js';
import {traumaFigures} from './elbow-trauma-diagrams.js';
import {neuropathyCases, synovialCases, nervesSynoviumSources} from './elbow-nerves-synovium.js';
import {nervesSynoviumFigures} from './elbow-nerves-synovium-diagrams.js';

const scanHints = {
  brachialis:'Норма. Проследите плечевую мышцу под бицепсом до локтевой кости.',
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

const newPatterns = {...traumaCases, ...neuropathyCases, ...synovialCases,brachialis:anteriorCases.brachialis};
const comparisons = {...lateralCases, ...medialCases, ...anteriorCases, ...posteriorCases, ...newPatterns};
const figures = {...existingFigures,...normalDiagrams, ...traumaFigures, ...nervesSynoviumFigures,brachialis:muscleDiagram};

const m=modules[document.body.dataset.clinical],app=document.querySelector('#app');
// The published search index also uses numeric pattern positions.
const existingPatternIds = new Set(m.patterns.map(pattern => pattern.figure));
const patterns = [...m.patterns, ...Object.entries(newPatterns)
  .filter(([id]) => !existingPatternIds.has(id))
  .map(([figure, entry]) => ({figure, label: entry.title}))];
const h=(tag,content,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el};
app.append(h('h1','Локоть · МР-примеры'));
const toolsMenu = h('details', undefined, 'elbow-tools');
const toolsSlot = h('div');
toolsSlot.dataset.reportToolsSlot = '';
toolsMenu.append(h('summary', 'Поиск, избранное и конструктор'), toolsSlot);
app.append(toolsMenu);
const labels=['МР-примеры','Измерения','Протокол','Шаблоны','Анатомия','Источники'];const nav=h('nav',undefined,'tabs elbow-tabs');nav.setAttribute('role','tablist');const panels=[];
for(let i=0;i<labels.length;i++){const b=h('button',labels[i]);b.id='tab'+i;b.dataset.tab=i;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel'+i);b.setAttribute('aria-selected',i===0);b.tabIndex=i===0?0:-1;b.classList.toggle('active',i===0);nav.append(b);const panel=h('section',undefined,'panel');panel.id='panel'+i;panel.hidden=i!==0;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);panels.push(panel)}app.append(nav,...panels);
function selectTab(n,focus=false){[...nav.children].forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1;b.classList.toggle('active',i===n);panels[i].hidden=i!==n});if(focus)nav.children[n].focus()}
[...nav.children].forEach((b,i)=>{b.onclick=()=>selectTab(i);b.onkeydown=e=>{let n;if(e.key==='ArrowRight')n=(i+1)%6;if(e.key==='ArrowLeft')n=(i+5)%6;if(e.key==='Home')n=0;if(e.key==='End')n=5;if(n!==undefined){e.preventDefault();selectTab(n,true)}}});

const article = h('article', undefined, 'card patternView');
const gallery = h('div', undefined, 'elbow-lateral-gallery');
const figure = h('div');
figure.id = 'patternFigure';
const description = h('div');
description.innerHTML = '<h3>Признаки и ловушки</h3><p id="patternSigns"></p><p class="note" id="patternKey"></p><p class="note warn" id="patternTrap"></p>';
const title = h('h2');
title.id = 'patternTitle';
const scanHint = h('p', undefined, 'scan-hint');
const scanHintText = document.createTextNode('');
scanHint.append(h('strong', 'Что искать на 1,5 Т'), scanHintText);
const backToChooser = h('button', 'К выбору примера ↑', 'elbow-back');
backToChooser.type = 'button';
const notes = h('div', undefined, 'elbow-lateral-notes');
const related = h('div', undefined, 'elbow-region-links');
const jumps = h('nav', undefined, 'elbow-case-jumps');
jumps.setAttribute('aria-label', 'Разделы примера');
function jump(label, target) {
  const button = h('button', label);
  button.type = 'button';
  target.tabIndex = -1;
  button.onclick = () => {
    revealReview(target);target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  };
  jumps.append(button);
  return button;
}
const photosJump = jump('Снимки', gallery);
jump('Схема', figure);
const reportJump = jump('Описание', notes);
const signsJump = jump('Признаки', description);
const pairBox=h('div');pairBox.className='tendonTools';
const relatedJump = jump('Сравнить', related);
const openRelated=relatedJump.onclick;
notes.addEventListener('click',event=>{
 if(event.target.closest('a[href^="elbow-mri.html"]')){
  try{sessionStorage.setItem('elbowReturn',JSON.stringify({id:caseSelect.value,y:window.scrollY,details:true}))}catch{}
 }
});
relatedJump.onclick=()=>{
 if(!pairBox.isConnected)return openRelated();
 if(pairBox.hidden&&!pairBox.children.length) tendonPair(pairBox,caseSelect.value,comparisons,galleryCredit);
 pairBox.hidden=!pairBox.hidden;
 relatedJump.setAttribute('aria-expanded',String(!pairBox.hidden));
 if(pairBox.hidden)return;
 pairBox.tabIndex=-1;pairBox.focus({preventScroll:true});pairBox.scrollIntoView({block:'start'});
};
const tendonStyle=h('style');
tendonStyle.textContent=`
 .tendonTools[hidden]{display:none!important}
.tendonTools{margin:8px 0;min-width:0;overflow-wrap:anywhere;scroll-margin-top:54px}
.tendonTools :is(a,button,select,summary){display:inline-block;vertical-align:middle;box-sizing:border-box;max-width:100%;margin:3px 4px 3px 0;padding:10px;min-height:44px;background:#193847;border:1px solid #47707d;color:#b1f1ea;border-radius:10px;font:600 14px/1.35 system-ui;white-space:normal}
.tendonTools button:disabled{opacity:.5}
.tendonTools :is(textarea,select){width:100%;display:block}
.tendonTools textarea{box-sizing:border-box;font:16px/1.35 system-ui;background:#102633;color:#e8f4ff;padding:10px;border-radius:10px}
.tendonAB{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;align-items:start}
.tendonAB figure{margin:0;min-width:0;font-size:13px}
.tendonAB .elbow-lateral-photo{width:100%;padding:0;margin:6px 0}
.tendonAB img{width:100%;height:clamp(135px,32vw,300px);object-fit:contain;background:#000}
.tendonAB strong{display:block;min-height:4em}
.tendonTools small{display:block;color:#b9d1db}
@media(max-width:335px){.tendonAB{grid-template-columns:1fr}}
`;
document.head.append(tendonStyle);
const anatomyLink = h('a', 'Срез нормы ↗');
jumps.append(anatomyLink);
anatomyLink.addEventListener('click',()=>{
 try{sessionStorage.setItem('elbowReturn',JSON.stringify({id:caseSelect.value,y:window.scrollY}))}catch{}
});
article.append(title, jumps, gallery, figure, description, notes, related, backToChooser);
const clinicalSummary = h('details', undefined, 'elbow-summary');
clinicalSummary.append(h('summary', 'Диагностические ориентиры'), h('p', m.notice, 'note'));
const summarySlot = h('div');
summarySlot.dataset.essenceSummary = '';
clinicalSummary.append(summarySlot);
panels[0].append(article, clinicalSummary);

const renderElbowCase = mountElbowGallery(gallery);
const pairedCases = {
  lateral: ['lateral-partial'],
  'lateral-partial': ['lateral', 'lcl'],
  lcl: ['lateral-partial'],
  medial: ['medial-partial'],
  'medial-partial': ['medial', 'ucl-partial'],
  'ucl-partial': ['medial-normal', 'medial-partial'],
};

function updateAnatomyLink(pattern, comparison) {
  const id = pattern.figure;
  const target=elbowTarget(id);
  anatomyLink.hidden=!target;
  if(!target)return;
  const {series,frame,structure,title:landmark}=target;
  const url = new URL(comparison?.anatomy ?? 'elbow-mri.html', location.href);
  url.searchParams.set('series', series);
  url.searchParams.set('frame', String(frame));
  url.searchParams.set('elbowCase', id);
  url.searchParams.set('structure', structure);
  anatomyLink.title=landmark;
  anatomyLink.href = url.href;
  anatomyLink.setAttribute('aria-label', 'Норма · ' + landmark);
}
function diagramButton(id) {
  return `<button type="button" class="figurebtn" data-figure="${id}" aria-label="Увеличить схему">${figures[id]}</button>`;
}

const mechanisms4 = {
 medial:['Медиальный комплекс и вальгусная перегрузка',
 'Корональная PD FS. От медиального надмыщелка ведите передний пучок к бугорку венечного отростка. Разделите его передние и задние волокна, если они различимы. Глубокую жидкостную щель у прикрепления подтвердите на соседних срезах. Поверхностнее отдельно оцените общее сухожилие сгибателей и пронаторов.',
 'На аксиальных срезах задний пучок идёт к медиальному краю локтевого отростка и формирует дно кубитального канала. Проверьте локтевой нерв. Поперечный пучок соединяет венечный и локтевой отростки, отдельно виден непостоянно.',
 'При вальгусе с разгибанием ищите медиальное растяжение, латеральную компрессию хряща и заднемедиальный конфликт. Проверьте остеофиты, отёк и стрессовый перелом локтевого отростка, свободные тела.',
 'Утолщение у метателя возможно при адаптации. Статическая МРТ не измеряет раскрытие щели под нагрузкой. Проверьте охват обоих прикреплений и заднего отдела.',
 'Пример при сохранённых поверхностных волокнах — частичный разрыв глубоких волокон переднего пучка медиальной коллатеральной связки у локтевого прикрепления.',
 ['ucl-partial','medial-partial','loose-body']],
 lateral:['Латеральный комплекс и ротационная нестабильность',
 'От латерального надмыщелка глубже общего сухожилия разгибателей проследите лучевую коллатеральную связку до кольцевидной. Латеральная локтевая коллатеральная связка огибает головку лучевой кости сзади и идёт к гребню супинатора. Сверьте корональные и аксиальные срезы.',
 'Кольцевидная связка охватывает головку лучевой кости между краями лучевой вырезки локтевой кости. Проверьте оба прикрепления и интерпозицию. Добавочная латеральная связка от кольцевидной к гребню супинатора вариабельна.',
 'При осевой нагрузке с супинацией и вальгусом ищите заднее смещение головки лучевой кости, импакцию заднего отдела головочки плечевой кости, повреждение капсулы, разгибателей и медиальных стабилизаторов.',
 'Если гребень супинатора вне поля, дистальный отдел не оценён. Общий проксимальный участок связок бывает неразделим. Конгруэнтность в покое не исключает динамическую нестабильность.',
 'Пример — проксимальный разрыв латерального связочного комплекса с повреждением общего сухожилия разгибателей. Для оценки заднелатеральной ротационной нестабильности требуется клиническое сопоставление.',
 ['lcl','lateral-partial','posttraumatic-instability']],
 triad:['После вывиха и «ужасная триада»',
 'Уточните факт вывиха до вправления. Для триады нужны вывих локтя и переломы головки лучевой кости и венечного отростка. Отёк без доказанного перелома не завершает триаду.',
 'Проверьте конгруэнтность обоих сочленений, головку и шейку лучевой кости, верхушку и основание венечного отростка, блоковидную вырезку и локтевой отросток. Измерьте смещение фрагментов и суставную ступеньку в мм.',
 'Ищите импакцию головочки плечевой кости, дефекты хряща, свободные фрагменты, разрывы капсулы, обоих связочных комплексов и общих сухожилий.',
 'После вправления направление вывиха по МРТ может быть неясно. Для геометрии переломов полезна КТ. При выходе линии за поле укажите неполный охват предплечья.',
 'Пример при подтверждённом вывихе — переломы головки лучевой кости и верхушки венечного отростка после вправления вывиха локтя («ужасная триада»).',
 ['dislocation','traumatic-cartilage','lcl']],
 varus:['Варусная заднемедиальная ротационная травма',
 'При осевой нагрузке с варусом ищите перелом переднемедиальной фасетки венечного отростка и ответную импакцию медиальной части блока плечевой кости.',
 'Проверьте распространение на бугорок прикрепления переднего пучка медиальной связки, латеральный комплекс, разгибатели и остаточную неконгруэнтность.',
 'Головка лучевой кости может быть интактна. Для оценки фасетки и основания отростка при неполном охвате или сложной фрагментации нужна КТ. Динамическую нестабильность по одному положению не устанавливают.',
 'Пример — перелом переднемедиальной фасетки венечного отростка в сочетании с проксимальным разрывом латерального связочного комплекса. Паттерн варусной заднемедиальной ротационной травмы.',
 ['anteromedial-coronoid','lcl']],
 axial:['Осевая травма и повреждение Эссекса–Лопрести',
 'При переломе головки лучевой кости после падения на кисть уточните боль в предплечье и запястье. Оцените головку, шейку, проксимальный лучелоктевой сустав и доступную часть межкостной мембраны.',
 'Полный комплекс включает перелом головки, разрыв межкостной мембраны предплечья и повреждение дистального лучелоктевого сустава. Проверьте возможность проксимальной миграции лучевой кости и повреждения треугольного фиброзно-хрящевого комплекса.',
 'Центральный пучок мембраны и запястье обычно вне поля. Нормальный проксимальный фрагмент мембраны не исключает продольную нестабильность. При подозрении нужна своевременная оценка травматологом всего предплечья и запястья, включая сравнительные рентгенограммы лучезапястных суставов.',
 'Пример — перелом головки лучевой кости. Центральная часть межкостной мембраны и дистальный лучелоктевой сустав вне зоны исследования. Исключить сочетанное повреждение Эссекса–Лопрести невозможно.',
 ['occult-fracture','dislocation']]
};
function mechanismPanel(id){
 const first=({'ucl-partial':'medial','medial-normal':'medial','medial-partial':'medial',medial:'medial',normal:'lateral',lcl:'lateral','lateral-partial':'lateral',lateral:'lateral','posttraumatic-instability':'lateral',dislocation:'triad','anteromedial-coronoid':'varus','occult-fracture':'axial','traumatic-cartilage':'triad'})[id];
 if(!first)return;
 const box=h('details'),head=h('summary','Механизм травмы · '+mechanisms4[first][0]);
 head.style.cssText='padding:12px;cursor:pointer;color:#79ded0';
 box.append(head);
 for(const key of [first,...Object.keys(mechanisms4).filter(k=>k!==first)]){
  const [name,...rows]=mechanisms4[key],targets=rows.pop(),part=h('details'),label=h('summary',name);
  label.style.cssText='cursor:pointer;padding:12px;font-weight:bold';
  part.open=key===first;part.append(label);
  for(const row of rows)part.append(h('p',row));
  for(const target of targets)if(target!==id){
   const link=h('a',comparisons[target].button||comparisons[target].title);
   link.href='elbow-clinical.html?pattern240='+target;
   link.style.cssText='display:block;padding:10px';part.append(link);
  }
  box.append(part);
 }
 box.append(h('p','Обзоры · МРТ локтя (2020, PMC7509698) · сложная нестабильность (2016, PMC5367531) · Эссекс–Лопрести (2006, PMC2686054).','foot'));
 gallery.prepend(box);
}
function choose(pattern) {
  const comparison = comparisons[pattern.figure];
  const review=tendonReview[pattern.figure];
  const other=comparisons[review?.[2]||pairedCases[pattern.figure]?.[0]||({normal:'lateral','medial-normal':'medial'})[pattern.figure]];
  const ref=other?.frames?.[0];
  diagnostic(article,{currentNormal:['normal','medial-normal'].includes(pattern.figure),normal:other===comparisons.normal||other===comparisons['medial-normal'],noPair:!!review,caseId:pattern.figure,sign:review?.[1]||comparison?.sign||pattern.label,peerSign:tendonReview[review?.[2]]?.[1]||other?.sign,title:other?.title,frame:ref&&{src:ref[0],label:ref[1]},axis:scanHints[pattern.figure],limit:comparison?.visibility});
  const links = comparison?.links ?? (pairedCases[pattern.figure] ?? []).map(id =>
    ['elbow-clinical.html?pattern240=' + id, comparisons[id].title + ' →']);
  article.classList.toggle('has-lateral', Boolean(comparison));
  scanHintText.textContent = ' · ' + scanHints[pattern.figure];
  relatedJump.removeAttribute("aria-expanded");pairBox.remove();pairBox.replaceChildren();pairBox.hidden=true;
  renderElbowCase(comparison, scanHint);
  if(comparison)mechanismPanel(pattern.figure);
  if(review&&pattern.figure!=='brachialis'){
    scanHintText.textContent=' · '+review[0]+' '+review[1];
    gallery.prepend(pairBox);
    relatedJump.setAttribute('aria-expanded','false');
  }
  if (!comparison) gallery.after(scanHint);
  const heading = comparison ? '<h3>Двухмерная схема</h3>' : '';
  const diagramIds = [...(comparison?.diagramIds ?? [pattern.figure])];
  if(review&&pattern.figure!=='brachialis'){
    const id=pattern.figure;
    diagramIds.unshift(id.startsWith('biceps')?'biceps-normal':id.startsWith('medial')?'medial-normal':id.startsWith('lateral')?'normal':'triceps-normal');
  }
  figure.innerHTML = heading + diagramIds.map(diagramButton).join('');
  if(diagramIds.length>1){
    const panels=[...figure.querySelectorAll('.figurebtn')];
    const group=h('div');figure.append(group);group.append(...panels);
    const names={...(review?{[pattern.figure]:'Патология',normal:'Норма','medial-normal':'Норма','biceps-normal':'Норма','triceps-normal':'Норма'}:{}),'lateral-partial':'Частичный разрыв',lcl:'Связки','ucl-attachments':'Прикрепления','ucl-partial':'Частичный разрыв'};
    deck(group,panels,diagramIds.map((id,i)=>names[id]||'Вариант '+(i+1)),Math.max(0,diagramIds.indexOf(pattern.figure)));
  }
  notes.hidden = !comparison;
  notes.replaceChildren();
  related.hidden = links.length === 0;
  related.replaceChildren();
  photosJump.hidden = !comparison;
  reportJump.hidden = !comparison;
  signsJump.hidden = Boolean(comparison);
  relatedJump.hidden = pattern.figure==='brachialis'||(related.hidden&&!review);
  relatedJump.textContent=review?'Норма / Патология':'Связанные примеры';
  if (comparison) {
    if(review)tendonNotes(notes,pattern.figure,comparison,landmarkURL);
    else notes.append(h('h3', 'Вариант заключения'), h('p', comparison.report),
      h('h3', 'На рутинной 1,5 Т'), h('p', comparison.visibility));
    for (const [url, label] of links) {
      const link = h('a', label);
      link.href = url;
      related.append(link);
    }
  }
  for (const [id, key] of [['patternSigns','signs'], ['patternKey','key'], ['patternTrap','trap']]) {
    document.getElementById(id).textContent = newPatterns[pattern.figure]?.[key] ?? pattern[key];
  }
  title.textContent = comparison?.title ?? pattern.label;
  caseSelect.value = pattern.figure;
  updateAnatomyLink(pattern, comparison);
  foldCase(article,figure,[description,notes,related],pattern.figure);
}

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
const caseLabel = h('label', 'Пример');
caseLabel.htmlFor = 'elbow-case';
const caseSelect = h('select');
caseSelect.id = caseLabel.htmlFor;
const groupField = h('div');
groupField.append(groupLabel, groupSelect);
const caseField = h('div');
caseField.append(caseLabel, caseSelect);
chooser.append(groupField, caseField);
panels[0].insertBefore(chooser, article);

const groupCases = new Map();
const patternGroups = new Map();
const cases = new Map(patterns.map(pattern => [pattern.figure, pattern]));
for (const [id, label, keys] of groups) {
  if (!keys.length) continue;
  groupSelect.add(new Option(label, id));
  groupCases.set(id, keys);
  for (const key of keys) patternGroups.set(key, id);
}

function showGroup(id, pattern = cases.get(groupCases.get(id)[0])) {
  groupSelect.value = id;
  caseSelect.replaceChildren(...groupCases.get(id).map(key =>
    new Option(comparisons[key]?.button ?? cases.get(key).label, key)));
  choose(pattern);
}

function rememberCase() {
  const url = new URL(location.href);
  url.searchParams.delete('pattern252');
  url.searchParams.set('pattern240', caseSelect.value);
  url.hash = '';
  history.replaceState(history.state, '', url.href);
}
groupSelect.onchange = () => {
  showGroup(groupSelect.value);
  rememberCase();
};
caseSelect.onchange = () => {
  choose(cases.get(caseSelect.value));
  rememberCase();
};
backToChooser.onclick = () => {
  groupSelect.focus({preventScroll: true});
  chooser.scrollIntoView({block: 'start'});
};

const params = new URLSearchParams(location.search);
const legacyIndex = params.get('pattern252');
const requested = patterns.find(pattern => pattern.figure === params.get('pattern240'))
  ?? (/^(0|[1-9][0-9]*)$/.test(legacyIndex) ? patterns[Number(legacyIndex)] : undefined);
const groupLink = location.hash.slice(1);
const initialGroup = patternGroups.get(requested?.figure) ??
  (groupCases.has(groupLink) ? groupLink : groups[0][0]);
showGroup(initialGroup, requested);
if(params.has('returnElbow')){
 try{
  const snapshot=JSON.parse(sessionStorage.getItem('elbowReturn'));
  sessionStorage.removeItem('elbowReturn');
  if(snapshot?.id===caseSelect.value&&Number.isFinite(snapshot.y)){
   if(snapshot.details)revealReview(notes);
   window.addEventListener('load',()=>requestAnimationFrame(()=>window.scrollTo(0,snapshot.y)),{once:true});
  }
 }catch{}
 const clean=new URL(location.href);clean.searchParams.delete('returnElbow');history.replaceState(history.state,'',clean);
}

const terms = h('details', undefined, 'elbow-terms');
terms.append(h('summary','Сокращения и обозначения'), h('p',
  'UCL — локтевая коллатеральная связка. LUCL — латеральная локтевая коллатеральная связка. RCL — лучевая коллатеральная связка. PLRI — заднелатеральная ротационная нестабильность. ECRB — короткий лучевой разгибатель кисти. PD — протонная плотность. SPIR — спектральное подавление жира с инверсионным импульсом. FSE — быстрое спиновое эхо. TE — время эхо. STIR — подавление жира коротким временем инверсии. FABS — сгибание локтя, отведение плеча и супинация предплечья.'));
clinicalSummary.before(terms);
clinicalSummary.insertBefore(h('p', m.lead), summarySlot);
panels[1].innerHTML=m.classifications;panels[2].innerHTML=m.protocol;
panels[3].append(h('p','Заготовки требуют заполнения, проверки и удаления неприменимых фраз. Пропуски не должны попадать в итоговый протокол.','note'));
m.templates.forEach(([title,text])=>{const c=h('article',undefined,'card');c.append(h('h2',title),h('div',text,'example'));const b=h('button','Копировать','copy');b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{}if(!ok){const a=h('textarea',undefined,'fallback');a.value=text;c.append(a);a.focus();a.select();try{ok=document.execCommand('copy')}catch{}if(ok)a.remove();else a.setAttribute('aria-label','Текст для ручного копирования')}document.querySelector('#copyStatus').textContent=ok?'Скопировано. Заполните и проверьте текст.':'Выделите текст и скопируйте вручную.'};c.append(b);panels[3].append(c)});
const status=h('p','','status');status.id='copyStatus';status.setAttribute('role','status');panels[3].append(status);const checks=h('article',undefined,'card');checks.append(h('h2','Перед завершением'));m.checklist.forEach(t=>{const l=h('label',undefined,'check'),input=h('input');input.type='checkbox';l.append(input,document.createTextNode(t));checks.append(l)});panels[3].append(checks);
panels[4].append(h('h2','Анатомия и связанные разделы'),h('p','Реальный МР-атлас и дополнительные справочники доступны по ссылкам.'));m.models.forEach(([title,url])=>{const a=h('a',title+' →','modelLink');a.href=url;panels[4].append(a)});
panels[5].append(h('h2','Источники и границы'),h('p','Сухожилия, мышцы и сумки обновлены 19.12.2026. Независимая врачебная валидация не выполнена. Основной профиль — нативные структуры; послеоперационные изменения требуют соответствующего отдельного алгоритма. Исторические классификации и технические рекомендации датированы ниже.'));m.sources.forEach(s=>{const a=h('a',s.name+' ↗','sourceLink');a.href=s.url;a.target='_blank';a.rel='noopener';panels[5].append(a)});for (const [label, url] of [...traumaSources, ...nervesSynoviumSources]) {
  const link = h('a', label + ' ↗', 'sourceLink');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  panels[5].append(link);
}
panels[5].append(h('p','Методические ограничения и различия между МРТ, рентгенографией, КТ и артроскопией указаны в соответствующих разделах. Число или схема не выбирают лечение автоматически.','foot'));
const zoom=document.querySelector('#zoom');let opener;document.addEventListener('click',e=>{const b=e.target.closest('[data-figure]');if(b){opener=b;document.querySelector('#zoomFigure').innerHTML=figures[b.dataset.figure];zoom.showModal()}});document.querySelector('#closeZoom').onclick=()=>zoom.close();zoom.addEventListener('close',()=>opener?.focus());
