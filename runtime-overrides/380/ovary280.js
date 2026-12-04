import {appendOvarianScheme} from './female-case-schemes.js';
import {ovarianCases} from './ovary280-data.js';
import {assessOvary,scoreFields} from './ovary280-score.js';
import {categoryCases} from './orads-cases.js';
import {caseDiagram} from './orads-schemes.js';

const $ = selector => document.querySelector(selector);
const h = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};
const params = new URLSearchParams(location.search);
const cases = new Map(ovarianCases.map(entry => [entry.id, entry]));
const galleryToCriterion = {
  endo: ['2','endo'], collision: ['2','fat'], mucinous: ['3','multi'],
  fibroma: ['2','fibrous'], metastasis: ['5','solidHigh'],
};
const criterionToGallery = {
  endo:'endo', fat:'collision', fatSolid:'collision', multi:'mucinous',
  fibrous:'fibroma', solidIntermediate:'metastasis', solidHigh:'metastasis',
};
const morphologyCriteria = {
  noWall:'blood', simple:'simple', endo:'endo', complex:'bloodWall', multi:'multi',
  fat:'fat', fatSolid:'fatSolid', dark:'fibrous', tube:'tube', para:'para',
};
const kineticCriteria = {
  low:'solidLow', intermediate:'solidIntermediate', high:'solidHigh',
  earlyLow:'earlyLow', earlyHigh:'earlyHigh',
};
const examples = {
  0: ['incomplete','Образование придатков частично выходит за пределы зоны сканирования. Его стенка и внутренние компоненты оценены не полностью.','Оценка образования неполная. O-RADS MRI 0.'],
  1: ['follicle','У пациентки до менопаузы в правом яичнике определяется фолликул 22 мм с простым жидкостным содержимым.','Физиологический фолликул правого яичника. O-RADS MRI 1.'],
  2: ['endo','В левом яичнике однокамерная киста с высоким сигналом на Т1, сохраняющимся после подавления жира. На Т2 содержимое затемнено. Усиливающийся тканевой узел отсутствует.','МР-картина эндометриомы левого яичника. O-RADS MRI 2.'],
  3: ['multi','В левых придатках многокамерное кистозное образование без жира. Стенки и перегородки гладкие, накапливают контраст. Усиливающаяся солидная ткань не определяется.','Многокамерное кистозное образование левых придатков с гладкими перегородками. O-RADS MRI 3.'],
  4: ['solidIntermediate','В кистозном образовании правого яичника определяется контрастирующийся пристеночный узел с промежуточным сигналом на Т2. Кривая усиления имеет плечо и плато. Начальный наклон не превышает наклон кривой наружного миометрия.','Кистозно-солидное образование правого яичника с промежуточной кривой усиления узла. O-RADS MRI 4.'],
  5: ['solidHigh','В образовании левого яичника определяется усиливающаяся солидная ткань с промежуточным сигналом на Т2. Кривая с плечом и плато, начальный наклон превышает наклон кривой наружного миометрия.','Образование левого яичника с высокорисковой кривой усиления солидной ткани. O-RADS MRI 5.'],
};
const variantExamples = {
  fibrous: ['fibrous','Солидное образование правого яичника однородно низкосигнальное на Т2 и на диффузионно-взвешенных изображениях с высоким b по всему объёму.','МР-картина образования правого яичника с однородным фиброзным паттерном. O-RADS MRI 2.'],
  solidLow: ['solidLow','Солидная ткань в образовании левого яичника имеет промежуточный сигнал на Т2. На динамической серии её сигнал постепенно нарастает без плеча и плато.','Образование левого яичника с низкорисковой кривой усиления солидной ткани. O-RADS MRI 3.'],
  earlyLow: ['earlyLow','Солидная ткань в образовании правого яичника имеет промежуточный сигнал на Т2. На ранней серии через 35 секунд после окончания введения контраста усиление ткани не превышает усиление наружного миометрия. Динамическая серия не выполнена.','Образование правого яичника с усиливающейся солидной тканью. O-RADS MRI 4 по ранней постконтрастной фазе.'],
  earlyHigh: ['earlyHigh','Солидная ткань в образовании левого яичника имеет промежуточный сигнал на Т2. На ранней серии через 35 секунд после окончания введения контраста усиление ткани превышает усиление наружного миометрия. Динамическая серия не выполнена.','Образование левого яичника с интенсивно усиливающейся солидной тканью. O-RADS MRI 5 по ранней постконтрастной фазе.'],
};
const observedReports = {
  endo: 'МР-сигнал содержимого поддерживает эндометриому. Усиление внутренних включений по опубликованным кадрам оценить нельзя.',
  inclusion: 'Локулированная жидкость повторяет контуры перитонеального пространства. Картина соответствует перитонеальной инклюзионной кисте при подтверждении её анатомических отношений.',
  collision: 'В композиции видны соседние жировой и крупный кистозный компоненты. Их усиление по этим кадрам оценить нельзя.',
  mucinous: 'Двусторонние многокамерные кистозные образования с тонкими перегородками. Характер усиления внутренних компонентов требует сопоставления с нативной серией.',
  fibroma: 'Двусторонние солидные образования с низким сигналом на Т2. Фиброзный состав вероятен. Диффузионно-взвешенные изображения в композиции отсутствуют.',
  metastasis: 'Кистозно-солидное образование придатков на Т2. Характер усиления солидной ткани по приведённому кадру не оценивается.',
};

function action(label, callback) {
  const button = h('button',label);
  button.type = 'button';
  button.onclick = callback;
  return button;
}

function moveTo(element) {
  element.tabIndex = -1;
  element.focus({preventScroll:true});
  element.scrollIntoView({block:'start'});
}

function rememberView(hash, changes) {
  const url = new URL(location.href);
  for (const [key,value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  url.hash = hash;
  history.replaceState(history.state,'',url.href);
}

const dialog = $('#ovZoom');
const image = $('#ovZoomImg');
function zoom(src,title,caption) {
  image.src = src;
  image.alt = title;
  $('#ovZoomTitle').textContent = title;
  $('#ovZoomCaption').textContent = caption;
  dialog.showModal();
}
$('#ovClose').onclick = () => dialog.close();
dialog.addEventListener('click', event => {if (event.target===dialog) dialog.close();});

const gallerySelect = $('#ovCaseSelect');
const filter = $('#ovFilter');
let selectedCase = cases.has(params.get('ovcase')) ? params.get('ovcase') : ovarianCases[0].id;

function showCase(id, reveal = false, write = true) {
  selectedCase = id;
  filter.value = '';
  renderGallery();
  if (write) rememberView('real',{ovcase:id});
  if (reveal) moveTo($('#real'));
}

function renderGallery() {
  const query = filter.value.trim().toLocaleLowerCase('ru');
  const matches = ovarianCases.filter(c => [c.title,c.key,c.trap].join(' ').toLocaleLowerCase('ru').includes(query));
  const entry = matches.find(c=>c.id===selectedCase) ?? matches[0];
  gallerySelect.replaceChildren(...matches.map(c=>new Option(c.title,c.id)));
  gallerySelect.disabled = !entry;
  $('#ovCount').textContent = matches.length ? 'Примеров: '+matches.length : 'Ничего не найдено';
  const gallery = $('#ovCases');
  gallery.replaceChildren();
  if (!entry) {
    gallery.append(h('p','По этому запросу примеров нет.'));
    return;
  }
  selectedCase = entry.id;
  gallerySelect.value = entry.id;
  const card = h('article',null,'ovCase');
  card.id = 'ov-'+entry.id;
  const group = h('details');
  group.open = true;
  group.append(h('summary','Снимки · '+entry.panels.length+' кадров'));
  const worked = h('section',null,'ovWorked');
  worked.append(h('h4','Описание по кадрам'),h('p',observedReports[entry.id]),h('h4','Что проверить'),h('p',entry.trap));
  const links = h('div',null,'ovActions');
  links.append(action('Описание',()=>{group.open=true; moveTo(worked);}));
  const relatedCriterion = criterionToGallery[criterion.value]===entry.id
    ? [category.value,criterion.value] : galleryToCriterion[entry.id];
  if (relatedCriterion) links.append(action('Связанный критерий',()=>showGuide(...relatedCriterion,true)));
  if (entry.id==='inclusion') links.append(action('Проверить происхождение',()=>{
    const origin = $('#ov-origin');
    moveTo(origin.closest('.ovField').hidden ? $('#ov-context') : origin);
  }));
  card.append(h('h3',entry.title),links,group);
  for (const [index,panel] of entry.panels.entries()) {
    const figure = h('figure');
    const button = action(null,()=>zoom(panel.src,entry.title,panel.caption));
    button.className = 'ovImage';
    button.setAttribute('aria-label','Увеличить '+entry.title+', кадр '+panel.label);
    const photo = h('img');
    photo.src = panel.src;
    photo.alt = panel.caption;
    photo.loading = index===0 ? 'eager' : 'lazy';
    button.append(photo);
    figure.append(button,h('figcaption',panel.label+' · '+panel.caption));
    group.append(figure);
  }
  appendOvarianScheme(group,entry);
  group.append(worked,h('p',entry.key,'ovKey'),action('Оригинальная иллюстрация',()=>
    zoom(entry.original,'Рисунок '+entry.figure+' · оригинал','Mansour, Hamed, Kamal · BJR · doi:10.1259/bjr.20211325')),
    h('p','Mansour et al. · BJR · рис. '+entry.figure+' · исходные панели и подписи по статье.','ovSource'));
  gallery.append(card);
}
gallerySelect.onchange = () => {
  selectedCase = gallerySelect.value;
  renderGallery();
  rememberView('real',{ovcase:selectedCase});
};
filter.addEventListener('input',renderGallery);

const category = $('#ovCategory');
const criterion = $('#ovCriterion');
for (const [score,row] of Object.entries(categoryCases)) category.add(new Option(score+' · '+row.title,score));

function showGuide(score, kind, reveal = false) {
  const row = categoryCases[score];
  if (!row) return;
  category.value = score;
  criterion.replaceChildren(...row.cases.map(([id,title])=>new Option(title,id)));
  criterion.value = row.cases.some(([id])=>id===kind) ? kind : row.cases[0][0];
  renderGuide();
  if (reveal) {
    rememberView('ov-guide',{cat252:String(score),oradsCase252:criterion.value});
    moveTo($('#ov-guide'));
  }
}

function renderGuide() {
  const score = category.value;
  const row = categoryCases[score];
  const [id,title,when,comment] = row.cases.find(([key])=>key===criterion.value);
  const target = $('#ovGuideContent');
  const text = h('div',null,'ovCriterionText');
  const scheme = h('div',null,'ovGuideFigure');
  scheme.innerHTML = caseDiagram(id,title);
  text.append(h('h3',title),h('p',when),h('p',comment),h('p',row.risk,'muted'));
  const actions = h('div',null,'ovActions');
  const galleryCase = criterionToGallery[id];
  if (galleryCase) actions.append(action('Связанный МР-пример',()=>showCase(galleryCase,true)));
  actions.append(action('Все схемы категории',()=>{
    const schemes = $('#schemes');
    schemes.open = true;
    document.querySelector('#categoryChoices [data-category="'+score+'"]').click();
    rememberView('schemes',{cat252:score,oradsCase252:id});
    moveTo(schemes);
  }));
  const [exampleKind,description,conclusion] = variantExamples[id] ?? examples[score];
  const exampleTitle = row.cases.find(([key])=>key===exampleKind)[1];
  const worked = h('details',null,'ovWorked');
  worked.append(h('summary','Учебный пример описания и заключения'),
    h('p',exampleTitle),h('p',description),h('h4','Заключение'),h('p',conclusion));
  target.replaceChildren(text,scheme,actions);
  if (galleryCase) target.append(h('p','Категория в учебном примере предполагает полный протокол. По отдельным опубликованным кадрам оценка ограничена.','muted'));
  target.append(worked);
}

function rememberCriterion() {
  rememberView('ov-guide',{cat252:category.value,oradsCase252:criterion.value});
}
category.onchange = () => {showGuide(category.value); rememberCriterion();};
criterion.onchange = () => {renderGuide(); rememberCriterion();};

for (const [score,id] of [[3,'solidLow'],[4,'solidIntermediate'],[5,'solidHigh']]) {
  const [,title,when,comment] = categoryCases[score].cases.find(([key])=>key===id);
  const card = h('article');
  const image = h('div',null,'ovGuideFigure');
  image.innerHTML = caseDiagram(id,title);
  card.append(h('h3','O-RADS MRI '+score),image,h('p',when),h('p',comment));
  $('#ovCurves').append(card);
}

const form = $('#ovScore');
for (const [id,label,options] of scoreFields) {
  const wrapper = h('div',null,'ovField');
  wrapper.dataset.field = id;
  const fieldLabel = h('label',label);
  const select = h('select');
  select.id = 'ov-'+id;
  select.name = id;
  fieldLabel.htmlFor = select.id;
  select.add(new Option('Выберите…',''));
  for (const [value,text] of options) select.add(new Option(text,value));
  wrapper.append(fieldLabel,select);
  form.append(wrapper);
}
const reset = h('button','Сбросить');
reset.type = 'reset';
form.append(reset);

function update() {
  const values = Object.fromEntries(new FormData(form));
  const routine = values.context === 'routine';
  const adequate = routine && values.adequate === 'yes';
  const relevantOrigin = adequate && values.origin && values.origin !== 'other';
  const solid = relevantOrigin && values.pattern === 'solid';
  for (const [field,visible] of Object.entries({
    adequate:routine, origin:adequate, implants:relevantOrigin, pattern:relevantOrigin,
  })) form.querySelector('[data-field='+field+']').hidden = !visible;
  form.querySelector('[data-field=kinetics]').hidden = !solid;
  const kinetics = form.elements.namedItem('kinetics');
  kinetics.disabled = !solid;
  values.kinetics = solid ? kinetics.value : '';
  const result = assessOvary(values);
  const box = $('#ovResult');
  box.dataset.score = result.score ?? '';
  box.replaceChildren(h('h3',result.score===null?'Категория не назначена':'O-RADS MRI '+result.score),h('p',result.reason));
  const actions = $('#ovResultActions');
  actions.replaceChildren();
  if (solid && values.kinetics) actions.append(action('Сравнить кривые 3–5',()=>{
    const curves = $('#ov-borderline');
    curves.open = true;
    moveTo(curves);
  }));
  if (result.score===null) return;
  if (result.score>=2) box.append(h('p',categoryCases[result.score].risk+' · групповой показатель.'));
  const kind = result.score===5 && values.implants==='yes' ? 'peritoneal' :
    (values.pattern==='solid' ? kineticCriteria[values.kinetics] : morphologyCriteria[values.pattern]);
  actions.append(action('Критерии категории '+result.score,()=>showGuide(result.score,kind,true)));
  if (criterionToGallery[kind]) actions.append(action('Связанный МР-пример',()=>{
    showGuide(result.score,kind);
    rememberView('ov-guide',{cat252:String(result.score),oradsCase252:criterion.value});
    showCase(criterionToGallery[kind],true);
  }));
}

form.addEventListener('change',update);
form.addEventListener('reset',()=>setTimeout(update,0));
form.addEventListener('submit',event=>event.preventDefault());
$('#ovCopy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#ovReport').value);
    $('#ovCopyStatus').textContent = 'Скопировано';
  } catch {
    $('#ovReport').focus();
    $('#ovReport').select();
    $('#ovCopyStatus').textContent = 'Текст выделен — скопируйте вручную.';
  }
};

const requestedCategory = params.get('cat252') ?? params.get('cat');
const requestedCriterion = params.get('oradsCase252') ?? params.get('oradsCase');
const guideScore = Object.hasOwn(categoryCases,requestedCategory) ? requestedCategory : '2';
showGuide(guideScore,requestedCriterion);
renderGallery();
update();

const oldScheme = $('#schemes');
let target;
const fragment = location.hash;
if (fragment==='#ov-borderline') {
  target = $('#ov-borderline');
  target.open = true;
} else if (fragment==='#schemes' || (requestedCriterion && !fragment && !params.has('ovcase'))) {
  oldScheme.open = true;
  document.querySelector('#categoryChoices [data-category="'+guideScore+'"]').click();
  target = [...$('#caseCards').children].find(card=>card.dataset.case===requestedCriterion) ?? oldScheme;
} else if (fragment==='#real' || (!fragment && cases.has(params.get('ovcase')))) {
  target = $('#real');
} else if (fragment==='#ov-guide' || ((!fragment || fragment==='#score') && Object.hasOwn(categoryCases,requestedCategory))) {
  target = $('#ov-guide');
}
if (target) {
  const reveal = () => requestAnimationFrame(()=>moveTo(target));
  if (document.readyState==='complete') reveal();
  else window.addEventListener('load',reveal,{once:true});
}
