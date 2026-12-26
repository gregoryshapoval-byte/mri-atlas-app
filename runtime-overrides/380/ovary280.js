import {buildDesk,comparePanels,seriesName,shortName} from './adnexa-desk.js';
import {femalePanel} from './female-console.js';
import {appendOvarianScheme} from './female-case-schemes.js';
import {ovarianCases as priorCases} from './ovary280-data.js';
import {stage4Cases} from './ovary-stage4-data.js';
const ovarianCases=[...priorCases,...stage4Cases];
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
const route=buildDesk(cases);
const galleryToCriterion = {
  endo: ['2','endo'], collision: ['2','fat'], mucinous: ['3','multi'],
  fibroma: ['2','fibrous'], metastasis: ['5','solidHigh'],...Object.fromEntries(stage4Cases.filter(c=>c.criterion).map(c=>[c.id,c.criterion])),
};
const criterionToGallery = {
  endo:'endo', multi:'mucinous',
  fibrous:'fibroma', solidIntermediate:'clearcell-dce',
  normal:'normal-atlas',follicle:'normal-atlas',incomplete:'dce-incomplete',tube:'hydrosalpinx',tubeComplex:'hematosalpinx',tubeThick:'hematosalpinx',
  fat:'dermoid-confirmed',fatSolid:'immature-teratoma',earlyLow:'dysgerminoma',earlyHigh:'serous-highgrade',solidLow:'borderline-dce',
};
const morphologyCriteria = {
  noWall:'blood', simple:'simple', endo:'endo', complex:'bloodWall', multi:'multi',
  fat:'fat', fatSolid:'fatSolid', dark:'fibrous', tube:'tube', tube3:'tubeComplex', para:'para', normal:'normal', phys:'follicle',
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
  simple:['simple','В правом яичнике однокамерная киста диаметром 45 мм с простым жидкостным содержимым, гладкой тонкой стенкой, без усиливающейся солидной ткани.','Простая киста правого яичника. O-RADS MRI 2.'],
  para:['para','В левых придатках отдельно от яичника определяется тонкостенная киста с ровным внутренним контуром, без усиливающейся солидной ткани.','Параовариальная киста слева. O-RADS MRI 2.'],
  luteum: ['luteum','У пациентки до менопаузы в яичнике однокамерная киста 24 мм с геморрагическим содержимым без усиливающейся солидной ткани.','Типичная функциональная геморрагическая киста. O-RADS MRI 1.'],
  blood: ['blood','У пациентки до менопаузы в яичнике однокамерная геморрагическая киста 42 мм. На субтракциях стенка и внутренние включения не усиливаются.','Геморрагическая киста без усиления стенки. O-RADS MRI 2.'],
  bloodWall: ['bloodWall','У пациентки до менопаузы в яичнике однокамерная геморрагическая киста 42 мм. Гладкая стенка усиливается, усиливающейся солидной ткани нет.','Геморрагическая киста с усилением гладкой стенки. O-RADS MRI 3.'],
  fibrous: ['fibrous','Солидное образование правого яичника однородно низкосигнальное на Т2 и на диффузионно-взвешенных изображениях с высоким b по всему объёму.','МР-картина образования правого яичника с однородным фиброзным паттерном. O-RADS MRI 2.'],
  solidLow: ['solidLow','Солидная ткань в образовании левого яичника имеет промежуточный сигнал на Т2. На динамической серии её сигнал постепенно нарастает без плеча и плато.','Образование левого яичника с низкорисковой кривой усиления солидной ткани. O-RADS MRI 3.'],
  earlyLow: ['earlyLow','Солидная ткань в образовании правого яичника имеет промежуточный сигнал на Т2. На ранней серии через 35 секунд после окончания введения контраста усиление ткани не превышает усиление наружного миометрия. Динамическая серия не выполнена.','Образование правого яичника с усиливающейся солидной тканью. O-RADS MRI 4 по ранней постконтрастной фазе.'],
  earlyHigh: ['earlyHigh','Солидная ткань в образовании левого яичника имеет промежуточный сигнал на Т2. На ранней серии через 35 секунд после окончания введения контраста усиление ткани превышает усиление наружного миометрия. Динамическая серия не выполнена.','Образование левого яичника с интенсивно усиливающейся солидной тканью. O-RADS MRI 5 по ранней постконтрастной фазе.'],
};
const observedReports = {
  endo: 'МР-сигнал содержимого поддерживает эндометриому. Усиление внутренних включений по опубликованным кадрам оценить нельзя.',
  inclusion: 'Локулированная жидкость повторяет контуры перитонеального пространства. Картина соответствует перитонеальной инклюзионной кисте при подтверждении её анатомических отношений.',
  collision: 'Двухкамерное образование яичника. В меньшем компоненте высокий сигнал на T1 подавляется на T1 FS, что соответствует жиру. Крупный компонент кистозный. Оценить усиление ткани по этим сериям нельзя.',
  mucinous: 'Оба яичника содержат многокамерные кистозные образования с тонкими перегородками. По данным авторов усиления содержимого нет. Для самостоятельного сопоставления не хватает нативной T1.',
  fibroma: 'В правом яичнике кистозно-солидное образование, в левом — солидное. Солидная ткань с обеих сторон имеет низкий сигнал на T2, после контрастирования усиливается однородно, сопоставимо с миометрием.',
  metastasis: 'На корональном T2 в правом яичнике определяется кистозно-солидное образование. Усиление солидного компонента по этой серии оценить нельзя.',
};

function action(label, callback) {
  const button = h('button',label);
  button.type = 'button';
  button.onclick = callback;
  return button;
}

function moveTo(element) {
  if(element.id==='acute21'||element.id==='ov-borderline')route(element.id);
  element.tabIndex = -1;
  element.focus({preventScroll:true});
  element.scrollIntoView({block:'start'});
}

function rememberView(hash, changes) {
  const url = new URL(location.href);
  if(hash==='ov-guide'||hash==='schemes'){
    url.searchParams.delete('ovcase');url.searchParams.delete('frame');
  }
  for (const [key,value] of Object.entries(changes)) {
    if (value) url.searchParams.set(key,value);
    else url.searchParams.delete(key);
  }
  url.hash = hash;
  route(hash);
  history.replaceState(history.state,'',url.href);
}

const dialog = $('#ovZoom');
const image = $('#ovZoomImg');
function setPanelCrop(host,img,p){
  host.classList.toggle('ovCropped',!!p?.crop);
  if(p?.crop){const [x,y,w,h]=p.crop;host.style.setProperty('--panel-aspect',String(p.aspect));img.style.width=(100/w)+'%';img.style.left=(-100*x/w)+'%';img.style.top=(-100*y/h)+'%';}
  else{host.style.removeProperty('--panel-aspect');for(const k of ['width','left','top'])img.style[k]='';}
}
function zoom(src,title,caption,p=null) {
  image.src = src;
  image.alt = title;setPanelCrop($('#ovZoomStage'),image,p);
  $('#ovZoomTitle').textContent = title;
  $('#ovZoomCaption').textContent = caption;
  dialog.showModal();
}
$('#ovClose').onclick = () => dialog.close();
dialog.addEventListener('click', event => {if (event.target===dialog) dialog.close();});

// A020–A024. Comparison cases are different patients, never missing frames.
const limits={
 inclusion:['Яичник внутри скопления и соответствие жидкости контурам брюшины проверяют на соседних срезах. При доказанном внепридатковом происхождении шкала не применяется.','normal-atlas','Норма · найти яичник на T2'],
 collision:['Сопоставьте A и B для подтверждения жира. Нужны нативная и постконтрастная T1 FS для оценки тканевого компонента.','dermoid-confirmed','Сравнить с тератомой'],
 mucinous:['Панель D получена после введения контраста. Без нативной T1 и вычитания слабое усиление независимо не проверить.','borderline-dce','Сравнить с пограничной опухолью'],
 fibroma:['Справа есть кистозная часть. Для оценки фиброзного паттерна всей солидной ткани нужна также DWI с высоким b. В подборке её нет.','dce-incomplete','Пример неполного исследования'],
 metastasis:['На панели D доступна только T2. Для оценки солидной ткани нужны DWI, ИКД и серии до и после контрастирования. Известный первичный очаг сам по себе не доказывает метастаз.','serous-highgrade','Сравнить с первичной опухолью']
};
const gallerySelect = $('#ovCaseSelect');
gallerySelect.replaceChildren(...ovarianCases.map(c=>new Option(shortName(c.id),c.id)));
let selectedCase = cases.has(params.get('ovcase')) ? params.get('ovcase') : ovarianCases[0].id;
let selectedFrame=Math.max(0,Math.trunc(Number(params.get('frame'))||0));

function showCase(id, reveal = false, write = true) {
  selectedCase = id;selectedFrame=0;
  renderGallery();
  if (write) rememberView('real',{ovcase:id,frame:'0'});
  if (reveal) moveTo($('#real'));
}

function renderGallery() {
  const entry = cases.get(selectedCase);
  const gallery = $('#ovCases');
  gallery.replaceChildren();
  gallerySelect.value = entry.id;
  const card = h('article',null,'ovCase');
  card.id = 'ov-'+entry.id;
  const group = h('div',null,'adObservation');

  const worked = h('section',null,'ovWorked');
  worked.append(h('h4','Описание по кадрам'),h('p',entry.report||observedReports[entry.id]),h('h4','Что проверить'),h('p',entry.trap));
  const limit=limits[entry.id];
  if(limit){
    const [reason,other,label]=limit;
    const comparison=h('a',label+' · другое наблюдение');
    comparison.href='orads-mri.html?ovcase='+other+'&frame=0#real';
    worked.append(h('h4','Границы оценки'),h('p',reason),comparison);
  }
  const links = h('div',null,'ovActions');

  const relatedCriterion = entry.id!=='pyosalpinx' && criterionToGallery[criterion.value]===entry.id
    ? [category.value,criterion.value] : galleryToCriterion[entry.id];
  if (relatedCriterion && entry.id!=='pyosalpinx') links.append(action('Связанный критерий',()=>showGuide(...relatedCriterion,true)));
  if (entry.id==='inclusion') links.append(action('Проверить происхождение',()=>{
    rememberView('score',{});
    const origin = $('#ov-origin');
    moveTo(origin.closest('.ovField').hidden ? $('#ov-context') : origin);
  }));
  card.append(group);
  // A fixed-height viewport avoids the screen moving with caption or aspect ratio.
  const figure=h('figure',null,'ovStableFigure'), viewport=h('div',null,'ovStableStage');
  const button=action(null,()=>{const p=entry.panels[selectedFrame];zoom(p.src,entry.title,p.caption,p);});
  button.className='ovImage';const photo=h('img');photo.alt='';button.append(photo);viewport.append(button);
  const pager=h('div',null,'ovActions ovPager'), prev=action('‹',()=>selectPanel(selectedFrame-1)), next=action('›',()=>selectPanel(selectedFrame+1)), count=h('output');
  pager.append(prev,count,next);const caption=h('figcaption'),choices=h('div',null,'ovActions ovPanelChoices');
  const normal=h('div',null,'ovActions');
  let fullFrame=false;
  const focusButton=action('Весь кадр',()=>{const p=entry.panels[selectedFrame];if(!p.focus){zoom(p.src,entry.title,p.caption,p);return;}fullFrame=!fullFrame;applyFocus(p);});
  function applyFocus(p){
    if(!p.focus||fullFrame){setPanelCrop(button,photo,p);focusButton.textContent='Весь кадр';if(p.focus&&fullFrame)focusButton.textContent='Прицельно';return;}
    const [x,y,w,h]=p.crop,[a,b,c,d]=p.focus;
    setPanelCrop(button,photo,{...p,crop:[x+a*w,y+b*h,w*c,h*d],aspect:p.aspect*c/d});
    focusButton.textContent='Весь кадр';
  }
  const choiceButtons=entry.panels.map((p,i)=>action(seriesName(p)+' · '+p.label,()=>selectPanel(i)));choices.append(...choiceButtons);
  function selectPanel(index,write=true){
    selectedFrame=Math.max(0,Math.min(entry.panels.length-1,index));const p=entry.panels[selectedFrame];photo.src=p.src;photo.alt=p.caption;
    fullFrame=false;applyFocus(p);button.setAttribute('aria-label','Увеличить '+entry.title+', кадр '+p.label);
    caption.textContent=p.label+' · '+p.caption;count.textContent=(selectedFrame+1)+' / '+entry.panels.length;prev.disabled=selectedFrame===0;next.disabled=selectedFrame===entry.panels.length-1;
    choiceButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selectedFrame)));
    normal.replaceChildren();
    for(let [title,series,frame,structure] of [['Норма · AX','629-contraste_',5,3410],['Норма · SAG','630-contraste_',29,3410],['Норма · COR','631-contraste_',55,3434]]){
      const a=h('a',title);const tubular=['hydrosalpinx','hematosalpinx','pyosalpinx'].includes(entry.id);const targets=tubular?{'629-contraste_':[8,3434],'630-contraste_':[29,3434],'631-contraste_':[55,3434]}:{'629-contraste_':[5,3410],'630-contraste_':[29,3410],'631-contraste_':[59,3410]};[frame,structure]=targets[series];a.href='female-pelvis-mri.html?'+new URLSearchParams({series,frame,structure,profile:'adnexa',returnOvary:entry.id,returnFrame:selectedFrame,pelvisOrigin:'female'});normal.append(a);
    }
    if(write)rememberView('real',{ovcase:entry.id,frame:String(selectedFrame)});
  }
  figure.append(viewport,pager,caption,choices,focusButton);group.append(figure);selectPanel(selectedFrame,false);
  group.append(links);
  if(entry.scheme){const graphic=h('div',null,'ovGuideFigure');graphic.dataset.caseScheme=entry.id;graphic.innerHTML=caseDiagram(entry.criterion?.[1]||'tube',entry.title);group.append(h('h4','Учебная схема · не реконструкция пациента'),graphic);}
  else appendOvarianScheme(group,entry);
  group.append(normal,worked,h('p',entry.key,'ovKey'));
  const source=entry.source||{author:'Mansour et al. · BJR',url:'https://doi.org/10.1259/bjr.20211325'};
  if(entry.original)group.append(action('Исходная композиция',()=>zoom(entry.original,'Рисунок '+entry.figure+' · исходная композиция','Полная опубликованная композиция; в некоторых рисунках показаны разные пациенты. '+source.author)));
  const attribution=h('p',source.author+' · рис. '+entry.figure+(entry.source?' · панели выделены из исходной композиции.':' · исходные панели и подписи по статье.'),'ovSource');
  if(source.url){const a=h('a','Публикация');a.href=source.url;attribution.append(' · ',a);}
  if(source.license){const a=h('a','CC BY 4.0');a.href=source.license;attribution.append(' · ',a);}
  group.append(attribution);
  gallery.append(card);femalePanel('ov',entry,viewport,pager,{
    report:entry.report||observedReports[entry.id],
    limitation:limit?.[0],
    compare:host=>comparePanels(host,cases,entry,selectedFrame,zoom)
  });
}
gallerySelect.onchange = () => {
  selectedCase = gallerySelect.value;selectedFrame=0;
  renderGallery();
  rememberView('real',{ovcase:selectedCase,frame:'0'});
};

const category = $('#ovCategory');
const criterion = $('#ovCriterion');
for (const [score,row] of Object.entries(categoryCases)) category.add(new Option(score+' · '+row.title,score));

function showGuide(score, kind, reveal = false, pattern = '') {
  const row = categoryCases[score];
  if (!row) return;
  category.value = score;
  criterion.replaceChildren(...row.cases.map(([id,title])=>new Option(title,id)));
  criterion.value = row.cases.some(([id])=>id===kind) ? kind : row.cases[0][0];
  renderGuide(pattern);
  if (reveal) {
    rememberView('ov-guide',{cat252:String(score),oradsCase252:criterion.value});
    moveTo($('#ov-guide'));
  }
}

function renderGuide(pattern='') {
  const score = category.value;
  const row = categoryCases[score];
  const [id,title,when,comment] = row.cases.find(([key])=>key===criterion.value);
  const target = $('#ovGuideContent');
  const text = h('div',null,'ovCriterionText');
  const scheme = h('div',null,'ovGuideFigure');
  target.dataset.criterion=id;
  if($('#categoryChoices [aria-pressed=true]')?.dataset.category!==score)
    $('#categoryChoices [data-category="'+score+'"]')?.click();
  scheme.innerHTML = caseDiagram(id,title);
  text.append(h('h3',title),h('p',when),h('p',comment),h('p',row.risk,'muted'));
  const actions = h('div',null,'ovActions');
  const multiEndo = id==='multi' && pattern==='endoMulti';
  const galleryCase = !multiEndo && criterionToGallery[id];
  if(galleryCase){
    const open=action('Связанный МР-пример',()=>showCase(galleryCase,true));
    open.dataset.ovExample=galleryCase;actions.append(open);
  }else{
    const note=h('p','Для этого критерия нет отдельного МР-примера. Ниже показана схема.');
    note.dataset.ovMissing=id;
    note.style.cssText='padding:9px 11px;background:#1a303d;color:#cee4ef;border-radius:9px';
    text.append(note);
  }
  actions.append(action('Все схемы категории',()=>{
    const schemes = $('#schemes');
    schemes.open = true;
    document.querySelector('#categoryChoices [data-category="'+score+'"]').click();
    rememberView('schemes',{cat252:score,oradsCase252:id});
    moveTo(schemes);
  }));
  const [exampleKind,description,conclusion] = multiEndo ?
    ['multi','В левом яичнике единое многокамерное образование с эндометриоидным содержимым. Гладкие перегородки усиливаются. Усиливающейся солидной ткани нет.','Многокамерная эндометриома левого яичника. O-RADS MRI 3.'] :
    variantExamples[id] ?? examples[score];
  const exampleTitle = row.cases.find(([key])=>key===exampleKind)[1];
  const worked = h('details',null,'ovWorked');
  worked.append(h('summary','Описание и заключение · учебный пример'),
    h('p',exampleTitle),h('p',description),h('h4','Заключение'),h('p',conclusion));
  target.replaceChildren(text,scheme,actions);
  if (galleryCase) target.append(h('p','Категория в учебном примере предполагает полный протокол. По отдельным опубликованным кадрам оценка ограничена.','muted'));
  if(exampleKind===id)target.append(worked);
  else if(!galleryCase)target.append(h('p','Отдельного примера описания и заключения для этого варианта пока нет.','muted'));
}

function rememberCriterion() {
  rememberView('ov-guide',{cat252:category.value,oradsCase252:criterion.value});
}
$('#categoryChoices').addEventListener('click',event=>{
  const score=event.target.closest('button[data-category]')?.dataset.category;
  if(!score||score===category.value)return;
  showGuide(score);
  rememberView('schemes',{cat252:score,oradsCase252:criterion.value});
});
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
  const hem = relevantOrigin && values.pattern==='hem';
  const needWall = hem && (values.menopause==='post'||values.size==='gt3');
  const solid = relevantOrigin && values.pattern === 'solid';
  for (const [field,visible] of Object.entries({
    adequate:routine, origin:adequate, implants:relevantOrigin, pattern:relevantOrigin, menopause:hem||relevantOrigin&&values.pattern==='phys',
    size:hem&&values.menopause!=='post'||relevantOrigin&&values.pattern==='phys', wall:needWall,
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
  if(values.context==='acute')actions.append(action('Перекрут и другие причины острой боли',()=>{
   location.hash='acute21';
  }));
  if (solid && values.kinetics) actions.append(action('Сравнить кривые 3–5',()=>{
    location.hash='ov-borderline';
  }));
  if (result.score===null) return;
  if (result.score>=2) box.append(h('p',categoryCases[result.score].risk+' · групповой показатель.'));
  const kind = result.score===5 && values.implants==='yes' ? 'peritoneal' :
    result.score===0 ? 'incomplete' :
    values.pattern==='hem' ? ({1:'luteum',2:'blood',3:'bloodWall'})[result.score] :
    values.pattern==='endoMulti' ? 'multi' :
    (values.pattern==='solid' ? kineticCriteria[values.kinetics] : morphologyCriteria[values.pattern]);
  actions.append(action('Критерии категории '+result.score,()=>showGuide(result.score,kind,true,values.pattern)));
  if(kind&&(values.pattern==='endoMulti'||!criterionToGallery[kind]))
    box.append(h('p','Для этого варианта нет отдельного МР-примера. Откройте критерии категории.','muted'));
  if (values.pattern!=='endoMulti' && criterionToGallery[kind]) actions.append(action('Связанный МР-пример',()=>{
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
function openSection(initial=false){
 const hash=location.hash.slice(1);
 const fallback=params.has('acute21')?'acute21':cases.has(params.get('ovcase'))?'real':
  requestedCriterion?'schemes':requestedCategory?'ov-guide':'ov-home';
 const dest=hash.startsWith('ov-sign-')||document.getElementById(hash)?hash:fallback;
 const mode=route(dest);
 if(mode==='menu'||(!initial&&mode==='case'))window.scrollTo({top:0,behavior:'instant'});
 else if(!initial)document.getElementById(dest)?.scrollIntoView({block:'start',behavior:'instant'});
}
openSection(true);
window.addEventListener('hashchange',()=>openSection());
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
  if(fragment==='#score'){
    oldScheme.open=true;
    document.querySelector('#categoryChoices [data-category="'+guideScore+'"]').click();
  }
  target = $('#ov-guide');
}
if (target) {
  const reveal = () => requestAnimationFrame(()=>moveTo(target));
  if (document.readyState==='complete') reveal();
  else window.addEventListener('load',reveal,{once:true});
}
