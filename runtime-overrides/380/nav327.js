import {orderExamples,panelSequence} from './nav327-image-match.js';
import {treatmentTimes} from './nav327-treatment.js';
import {fields,profiles,sources} from './nav327-data.js';
import {evaluate,sanitize,neutral,label} from './nav327-engine.js';
import {diffusionCases, examples} from './nav327-diffusion.js';
const $=s=>document.querySelector(s),make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const preview=!!window.NAV327_PREVIEW,storageKey='mriatlas-nav327-v1';let state=sanitize({}),selected=new Set(),lastEvaluation,zoomOpener,compareOpener;
const rootUrl=new URL(location.href);let provided=false;const fromURL={};for(const f of fields)if(rootUrl.searchParams.has('n_'+f.id)){provided=true;fromURL[f.id]=rootUrl.searchParams.get('n_'+f.id);}
if(provided)state=sanitize(fromURL);else try{state=sanitize(JSON.parse(sessionStorage.getItem(storageKey)||'{}'));}catch{}
function readSkipped(value) {
 return new Set((value || '').split(',').filter(id => fields.some(field => field.id === id)));
}
let skippedQuestions = readSkipped(rootUrl.searchParams.get('navSkip'));
if (!provided && !rootUrl.searchParams.has('navSkip')) {
 try { skippedQuestions = readSkipped(sessionStorage.getItem(storageKey + '-skip')); } catch {}
}
function link(text,url){if(preview&&!/^https?:/.test(url))return make('span',text+' · доступно в приложении','muted');const a=make('a',text);a.href=url;return a;}
function save(){const skipped=[...skippedQuestions].join(',');try{sessionStorage.setItem(storageKey,JSON.stringify(state));sessionStorage.setItem(storageKey+'-skip',skipped);}catch{}const u=new URL(location.href);if(skipped)u.searchParams.set('navSkip',skipped);else u.searchParams.delete('navSkip');for(const f of fields){u.searchParams.delete('n_'+f.id);if(state[f.id])u.searchParams.set('n_'+f.id,state[f.id]);}try{history.replaceState(null,'',u);}catch{}}
for(const f of fields){const box=make('div',undefined,'control'),l=make('label',f.label),s=make('select');box.dataset.field=f.id;s.id='field327-'+f.id;l.htmlFor=s.id;for(const [v,t]of f.options){const o=make('option',t);o.value=v;s.append(o);}s.value=state[f.id];s.onchange=()=>{skippedQuestions.delete(f.id);state[f.id]=s.value;if(f.id==='therapy_contrast'){state.enhance='';$('#field327-enhance').value='';}if(f.id==='therapy_kind'){state.therapy_time='';state.therapy_field='';$('#field327-therapy_time').value='';$('#field327-therapy_field').value='';}save();render();collapseMatchingFilters();};box.append(l,s);if(f.help){const h=make('details',undefined,'fieldhelp');h.append(make('summary','Как оценить'),make('p',f.help,'hint'));box.append(h);}$('#'+f.group+'Fields327').append(box);}
function patch(values){Object.assign(state,sanitize({...state,...values}));for(const f of fields)$('#field327-'+f.id).value=state[f.id];save();render();}
let editingFeature;
const starts={dura:{dura:'broad'},posterior:{loc:'posterior'},ring:{enhance:'ring'},node:{structure:'cyst_node',enhance:'node'},ventricle:{loc:'ventricular',comp:'ventricular'},sellar:{loc:'sellar_region',comp:'sellar'},pineal:{loc:'pineal_region',comp:'pineal'},cortical:{loc:'cortical_region',comp:'intra'},mimics:{treatment:'untreated'},treated:{treatment:'treated'},deep:{loc:'deep'},uniform:{enhance:'uniform'},openring:{enhance:'open_ring'},noenhance:{enhance:'none'},csf:{structure:'csf'},blood:{blood:'suspected'},vessels:{vessels:'yes'}};
// Collapse only when reaching the third positive choice with usable results.
// Reopening to adjust a fourth finding must not immediately hide the controls.
function collapseMatchingFilters(){
 const r=lastEvaluation;
 const count=r.selected.length;
 const ready=(r.mode==='results'&&r.main.length>0)||(r.mode==='treated'&&r.therapy.cards.length>0);
 const panel=$('#filters332');
 if(panel.open&&ready&&count>=3&&!panel.dataset.collapsed){
  panel.dataset.collapsed='true';
  panel.open=false;
  showResults();
 }
}
function showResults() {
 const target = $('#output327').hidden ? $('#quickTitle332') : $('#resultsTitle327');
 target.focus({preventScroll:true});
 target.scrollIntoView({block:'start'});
}

const startGroups = [...document.querySelectorAll('#quick332 [data-nav-group]')];
function closeStartGroups() { for (const group of startGroups) group.open = false; }
for (const group of startGroups) {
 group.querySelector('summary').addEventListener('click', () => {
  if (!group.open) for (const other of startGroups) if (other !== group) other.open = false;
 });
}
for (const button of document.querySelectorAll('[data-start]')) {
 button.onclick = () => {
  $('#filters332').open = false;
  closeStartGroups();
  $('#more327').open = false;
  $('#less327').open = false;
  for (const group of document.querySelectorAll('.advanced')) group.open = false;
  editingFeature = undefined;
  skippedQuestions.clear();
  state = sanitize(starts[button.dataset.start]);
  selected.clear();
  patch({});
  showResults();
 };
}

$('#reset327').onclick = () => {
 editingFeature = undefined;
 skippedQuestions.clear();
 state = sanitize({});
 selected.clear();
 patch({});
 $('#filters332').open = false;
 showResults();
};
$('#showResults332').onclick = () => {
 $('#filters332').open = false;
 showResults();
};

const nextAnswer = $('#nextAnswer327');
const skipQuestion = $('#skipQuestion327');
function focusAfterQuestion() {
 ($('#next327').hidden ? $('#resultsTitle327') : nextAnswer).focus({preventScroll:true});
}
function renderNext(question) {
 const field = document.getElementById('field327-' + question.field);
 $('#next327').hidden = !field || skippedQuestions.has(question.field) || field.closest('.control').hidden || $('#output327').hidden;
 if ($('#next327').hidden) return;
 $('#nextQuestion327').textContent = question.text;
 nextAnswer.replaceChildren(...Array.from(field.options, option => option.cloneNode(true)));
 nextAnswer.value = field.value;
 nextAnswer.onchange = () => {
  field.value = nextAnswer.value;
  field.onchange();
  focusAfterQuestion();
 };
 skipQuestion.onclick = () => {
  skippedQuestions.add(question.field);
  save();
  render();
  focusAfterQuestion();
 };
}
function matchingEvidence(list,cls=''){const ul=make('ul',undefined,'evidence '+cls);for(const r of list)ul.append(make('li',r.reason));return ul;}
function compareControl(p){const b=make('button',selected.has(p.id)?'В сравнении ✓':'Добавить к сравнению');b.type='button';b.dataset.compare=p.id;b.setAttribute('aria-pressed',String(selected.has(p.id)));b.onclick=()=>{if(selected.has(p.id))selected.delete(p.id);else if(selected.size<3)selected.add(p.id);else{$('#status327').textContent='В сравнении максимум три варианта. Снимите один из выбранных.';return;}render();document.querySelector('[data-compare=\"'+p.id+'\"]')?.focus();};return b;}
function featureNames(keys) {
 return keys.map(key => key === 'adc' ? 'DWI / ИКД' : fields.find(field => field.id === key)?.label || key).join(', ');
}

function imageEvidence(match) {
 if (!match) return 'Снимки для этого варианта пока не добавлены.';
 if (!match.matches.length) return 'Справочный пример. Выбранные признаки снимками не подтверждены.';
 const unconfirmed = [...match.differences, ...match.missing, ...match.unproven];
 return 'На снимках примера — ' + featureNames(match.matches)
  + (unconfirmed.length ? '. Не подтверждено — ' + featureNames(unconfirmed) : '') + '.';
}

const selectionEditor = $('#selectionEditor327');
const selectionValue = $('#selectionValue327');
function renderSelection(active) {
 if (!active.some(field => field.id === editingFeature)) editingFeature = undefined;
 const chips = active.map(field => {
  const chip = make('button', label(field.id,state[field.id]), 'chip');
  chip.type = 'button';
  chip.dataset.editFeature = field.id;
  chip.setAttribute('aria-label', 'Изменить признак «' + field.label + '» — ' + chip.textContent);
  chip.setAttribute('aria-expanded', String(field.id === editingFeature));
  chip.setAttribute('aria-controls', selectionEditor.id);
  chip.onclick = () => {
   editingFeature = editingFeature === field.id ? undefined : field.id;
   renderSelection(active);
   if (editingFeature) selectionValue.focus();
   else $('#selection327 [data-edit-feature="' + field.id + '"]').focus();
  };
  return chip;
 });
 $('#selection327').replaceChildren(...chips);
 $('#selected332').hidden = !active.length;
 selectionEditor.hidden = !editingFeature;
 if (!editingFeature) return;
 const id = editingFeature;
 const field = active.find(field => field.id === id);
 const control = $('#field327-' + id);
 $('#selectionLabel327').textContent = field.label;
 const options = [...control.options].map(option => option.cloneNode(true));
 options[0].textContent = 'Убрать признак';
 selectionValue.replaceChildren(...options);
 selectionValue.value = control.value;
 selectionValue.onchange = () => {
  editingFeature = undefined;
  control.value = selectionValue.value;
  control.onchange();
  const chip = $('#selection327 [data-edit-feature="' + id + '"]');
  if (chip) chip.focus({preventScroll:true});
  else showResults();
 };
}

function card(candidate) {
 const {profile, supports, against} = candidate;
 const article = make('article', undefined, 'candidate compact-candidate327');
 article.dataset.entity = profile.id;
 article.append(make('h3', profile.title), make('p', supports[0]?.reason || profile.check));

 const [example] = comparisonExamples(profile.id);
 article.append(make('p', imageEvidence(example), 'image-evidence327'));

 const actions = make('div', undefined, 'actions');
 const photos = make('button', example
  ? 'Снимки и сравнение' : 'Признаки и сравнение');
 photos.type = 'button';
 photos.onclick = () => openComparison([profile.id], photos);
 actions.append(photos, compareControl(profile));
 article.append(actions);

 const details = make('details');
 details.append(make('summary', 'Признаки и источники'),
  make('h4', 'Что совпадает'), matchingEvidence(supports));
 if (against.length) details.append(make('h4', 'Что менее типично'), matchingEvidence(against, 'against'));
 details.append(make('h4', 'Что проверить'), make('p', profile.check), make('p', profile.trap, 'hint'),
  link('Открыть разбор →', profile.url), make('h4', 'Источники признаков'));
 for (const id of profile.sources) details.append(link(sources[id].title, sources[id].url), make('br'));
 article.append(details);
 return article;
}
function render(){
 const skipped = new Set([...skippedQuestions, ...fields.filter(field => state[field.id] === 'uncertain').map(field => field.id)]);
 const r=evaluate(state, skipped);lastEvaluation=r;renderTreated331(r);
 if(r.selected.length<3)delete $('#filters332').dataset.collapsed;
 $('#filterSummary332').textContent = r.mode === 'treated' ? 'Все признаки после лечения'
  : r.selected.length ? 'Все признаки · ' + r.selected.length + ' выбрано' : 'Все признаки';
 const mimicsHome = r.mode === 'start' && state.treatment === 'untreated';
 $('#mimics327').hidden = !mimicsHome;
 $('#output327').hidden = r.mode === 'start' && !r.notes.length && !mimicsHome && !r.selected.length;
 $('#resultsTitle327').textContent = mimicsHome ? 'Неопухолевые имитаторы'
  : r.mode === 'treated' ? 'После лечения'
  : ['region','ventricle','origin','midline','cortical'].includes(r.mode) ? 'Уточните расположение'
  : 'Варианты для сравнения';
 for(const f of fields){const box=$('#field327-'+f.id).closest('.control');box.hidden=r.mode==='treated'?!r.therapy.visible.includes(f.id):f.group==='therapy';}
 const time=$('#field327-therapy_time'),allowedTime=treatmentTimes(state.therapy_kind);
 for(const o of time.options)o.disabled=!!o.value&&o.value!=='uncertain'&&!allowedTime.includes(o.value);
 for(const group of document.querySelectorAll('.advanced'))group.hidden=[...group.querySelectorAll('.control')].every(c=>c.hidden);
 $('#mainFields327').hidden=r.mode==='treated';

 const displayFields=r.mode==='treated'?fields.filter(f=>r.therapy.visible.includes(f.id)):fields;
 renderSelection(displayFields.filter(field => state[field.id]));
 for(const b of document.querySelectorAll('[data-start]'))b.setAttribute('aria-pressed',String(Object.entries(starts[b.dataset.start]).every(([k,v])=>state[k]===v)));
 $('#notes327').replaceChildren(...r.notes.map(n=>make('p',n,'notice warning')));$('#treated327').hidden=r.mode!=='treated';$('#vascular329').hidden=r.mode!=='vascular';$('#noResults327').hidden=r.mode!=='results'||r.main.length>0;
 const branching=['region','ventricle','origin','midline','cortical'].includes(r.mode);$('#region327').hidden=!branching;$('#region327').replaceChildren();if(branching){
 const rows=r.mode==='cortical'?[['cortex','Центр в коре','Пузырчатый очаг, изменение коры или тканевой узел.'],['juxta','Узелки под сохранённой корой','Сравните FLAIR с ликвором и оцените рисунок узелков.'],['hemisphere','Глубокая тканевая масса','Общий глиальный и неопухолевый ряд.']]:r.mode==='midline'?((state.loc==='sellar_region'||!state.loc&&state.comp==='sellar')?[['pituitary','Гипофиз / седло','Масса центрирована в железе; оцените отдельно её симметрию.'],['suprasellar','Супраселлярная цистерна','Нормальная железа может быть видна отдельно от образования.'],['stalk','Воронка / гипоталамус / хиазма','Проследите истинную структуру происхождения.'],['parasellar','Кавернозный синус / параселлярно','Оцените твёрдую оболочку и отношения с артерией.']]:[['pineal','Истинный центр в эпифизе','Киста, паренхиматозная или герминогенная опухоль и имитаторы.'],['tectal','Пластинка четверохолмия','Отличайте ткань среднего мозга от первичной пинеальной массы.'],['falcotentorial','Серп / намёт рядом','Дуральное происхождение; эпифиз может быть смещён.']]):r.mode==='region'?[['cerebellum','Вещество мозжечка','Гемангиобластома, пилоцитарная опухоль, метастаз, медуллобластома — с учётом возраста и строения.'],['fourth','IV желудочек','Эпендимома, субэпендимома, опухоль сплетения, RGNT и другие варианты.'],['cpa','ММУ / ВСП','Шваннома, менингиома, эпидермоидная или арахноидальная киста.'],['brainstem','Ствол','Глиальные опухоли и другие имитаторы.']]:r.mode==='ventricle'?[['lateral','Боковой желудочек','Уточните перегородку у Монро, стенку или сплетение.'],['monro','Область Монро / перегородка','Нейроцитома, SEGA; коллоидная киста — при передневерхнем центре III желудочка.'],['trigone','Треугольник бокового желудочка','Внутрижелудочковая менингиома, опухоль сплетения, вторичные очаги.'],['third','III желудочек','Отделите передневерхнюю кисту от массы нижней части / дна.'],['fourth','IV желудочек','Стенка, obex, сплетение, выходы Люшка / Мажанди.']]:[['cerebellum','Источник в мозжечке','Далее оценивать как мозжечковую массу с возможным воздействием на IV желудочек.'],['brainstem','Источник в стволе','Отделить экзофитный рост от первичной массы IV желудочка.'],['hemisphere','Источник в полушарии','Подбор по внутримозговому центру; учитывать врастание в желудочек.'],['cpa','Источник в ММУ','Экстрааксиальный процесс, сдавливающий соседние структуры.'],['suprasellar','Супраселлярный источник','Масса вне просвета III желудочка.'],['pineal','Пинеальный источник','Отделить эпифиз от III желудочка и четверохолмия.']];
 const region = $('#region327');
 region.classList.toggle('region-compact327', r.mode === 'region');
 const hints = make('details', undefined, 'region-hints327');
 hints.append(make('summary', 'Что искать в каждом отделе ЗЧЯ'));
 for (const [id, title, body] of rows) {
  const button = make('button', r.mode === 'region' ? title : 'Выбрать этот центр');
  button.type = 'button';
  button.dataset.region = id;
  button.onclick = () => {
   patch(r.mode==='origin'?{loc:id,comp:['cpa','falcotentorial'].includes(id)?'extra':['pituitary','suprasellar','stalk','parasellar'].includes(id)?'sellar':id==='pineal'?'pineal':'intra',attachment:'',vent_relation:''}:{loc:id,...(['midline','cortical'].includes(r.mode)?{comp:id==='tectal'?'intra':id==='falcotentorial'?'extra':id==='pineal'?'pineal':['cortex','juxta','hemisphere'].includes(id)?'intra':'sellar',attachment:'',vent_relation:''}:{})});
   showResults();
  };
  if (r.mode === 'region') {
   region.append(button);
   const hint = make('p');
   hint.append(make('strong', title), document.createElement('br'), body);
   hints.append(hint);
  } else {
   const article = make('article', undefined, 'candidate');
   article.append(make('h3', title), make('p', body), button);
   region.append(article);
  }
 }
 if (r.mode === 'region') region.append(hints);
 }

 const other = [...r.main.slice(3), ...r.more];
 $('#results327').replaceChildren(...r.main.slice(0, 3).map(card));
 $('#moreCards327').replaceChildren(...other.map(card));
 $('#more327').hidden = !other.length;
 $('#moreTitle327').textContent = 'Другие варианты · ' + other.length;
 $('#lessCards327').replaceChildren(...r.less.map(c=>{const a=make('article',undefined,'less-row');a.dataset.lessEntity=c.profile.id;a.append(make('h3',c.profile.title),make('p','Совпадает: '+c.supports.map(x=>x.reason).join(' ')),matchingEvidence(c.against,'against'),make('p',imageEvidence(comparisonExamples(c.profile.id)[0]),'image-evidence327'));const actions=make('div',undefined,'actions'),photos=make('button',examples.some(e=>e.entity===c.profile.id)?'Снимки и сравнение':'Признаки и сравнение');photos.type='button';photos.onclick=()=>openComparison([c.profile.id],photos);actions.append(photos,compareControl(c.profile),link('Открыть разбор →',c.profile.url));a.append(actions);return a;}));$('#less327').hidden=!r.less.length;$('#lessTitle327').textContent='Менее типичные при выбранных признаках · '+r.less.length;
 renderNext(mimicsHome || branching && r.next.field === 'loc' ? {} : r.next);
 $('#status327').textContent=r.mode==='start'?'Выберите локализацию или МР-признак.':r.mode==='treated'?'Отдельная ветвь после лечения.':r.mode==='region'?'Уточните центр в ЗЧЯ; это группы поиска.':r.mode==='ventricle'?'Выберите желудочек и отдел; прикрепление уточняется отдельно.':r.mode==='cortical'?'Уточните корковый или подкорковый центр.':r.mode==='midline'?'Выберите исходную структуру; это не готовый диагноз.':r.mode==='vascular'?'Требуется уточнение сосудистого происхождения.':r.mode==='origin'?'Уточните источник: компрессия и врастание не равны массе просвета.':r.main.length+' основных ориентиров · '+r.more.length+' дополнительных. Порядок не является вероятностью.';
 const valid=new Set([...r.main,...r.more,...r.less].map(c=>c.profile.id));for(const id of [...selected])if(!valid.has(id))selected.delete(id);
 $('#compareBar327').hidden=!selected.size;$('#compareNames327').textContent='Для сравнения: '+selected.size+' / 3';document.documentElement.dataset.nav327='ready';
}
function picture(panel,id=''){const wrap=make('span',undefined,'imagepanel328'),img=make('img');if(id)img.id=id;img.src=window.NAV327_ASSETS?.[panel.file]||panel.file;img.alt=panel.label;wrap.append(img);if(panel.box){const [x,y,w,h]=panel.box;wrap.style.aspectRatio=w+'/'+h;wrap.classList.add('cropped');const fit=()=>{img.style.width=img.naturalWidth/w*100+'%';img.style.left=-x/w*100+'%';img.style.top=-y/h*100+'%';};img.onload=fit;if(img.complete&&img.naturalWidth)fit();}return wrap;}
function showZoom(panel,button){zoomOpener=button;$('#zoomTitle327').textContent=panel.label;$('#zoomPanel327').replaceChildren(picture(panel,'image327'));$('#zoomNote327').textContent=panel.note||'';$('#scale327').value='100';$('#zoomPanel327').style.width='100%';$('#zoom327').showModal();history.pushState({navModal332:'zoom'},'',location.href);$('#closeZoom327').focus();}
const comparisonIntro = $('#compareIntro327').textContent;

function showComparison(opener, title, intro, content) {
 compareOpener = opener;
 $('#compareTitle327').textContent = title;
 $('#compareIntro327').textContent = intro;
 $('#compareContent327').replaceChildren(content);
 $('#compare327').showModal();
 history.pushState({navModal332:'compare'}, '', location.href);
 $('#closeCompare327').focus();
}

function casePanel(panel, title, compact = false) {
 const figure = make('figure');
 const button = make('button', undefined, 'imagebutton');
 button.type = 'button';
 button.setAttribute('aria-label', 'Увеличить: ' + title + ' · ' + panel.label);
 button.append(picture(panel));
 button.onclick = () => showZoom(panel, button);
 button.querySelector('img').onerror = () => {
  button.replaceChildren(make('p', 'Изображение не загрузилось.', 'notice warning'));
 };
 figure.append(button, make('figcaption', panel.label + (!compact && panel.note ? ' · ' + panel.note : '')));
 return figure;
}

function caseSource(box, example) {
 box.append(make('p', (example.authors || 'Авторы исходной публикации') + ' · ' +
  (example.license || 'Лицензия в исходном модуле'), 'credit'), link('Публикация', example.source));
 if (example.license_url) box.append(link('Условия лицензии', example.license_url));
}

const pairedExampleIds = new Set(diffusionCases.map(({example}) => example.id));

function diffusionPanels(example) {
 const dwi = example.panels.find(panel => panelSequence(panel).includes('DWI'));
 const adc = example.panels.find(panel => panel !== dwi && panelSequence(panel).includes('ADC'));
 return pairedExampleIds.has(example.id) && dwi && adc ? [dwi, adc] : [];
}

function appendCasePanels(box, example, panels, preferred = []) {
 for (const panel of preferred) box.append(casePanel(panel, example.title));
 const pair = diffusionPanels(example);
 if (pair.length) {
  const row = make('div', undefined, 'diffusion-pair327');
  row.append(...pair.map(panel => casePanel(panel, example.title)));
  box.append(row);
 }
 for (const panel of panels) {
  if (!pair.includes(panel) && !preferred.includes(panel)) box.append(casePanel(panel, example.title));
 }
}

// Key by publication and figure, never by the filtered position in the grid.
const diffusionReports221=new Map([
 ['svd-arora-fig1',['На фоне двусторонних изменений белого вещества на FLAIR справа видны очаги высокого сигнала на DWI со снижением ИКД.','Свежие ишемические очаги справа на фоне хронических изменений белого вещества.']],
 ['brain-infections--abscess-gd',['В центре образования с кольцевидным усилением определяется высокий сигнал на DWI с соответствующим снижением ИКД.','Ограничение диффузии содержимого полости. В данном наблюдении картина соответствует пиогенному абсцессу.']],
 ['mets-kiyose-fig5b',['В центре очага сигнал на DWI снижен, на карте ИКД повышен.','В центральной части показанного метастаза ограничения диффузии нет.']],
 ['mets-kiyose-fig5c',['В центре очага высокий сигнал на DWI совпадает с участком сниженного ИКД.','В данном наблюдении метастаз рака лёгкого с ограничением диффузии в центре.']],
 ['review338-hiv-lymphoma',['В солидном компоненте образования, накапливающем контрастный препарат, выявлено ограничение диффузии.','Изменения соответствуют верифицированной в данном случае первичной лимфоме ЦНС.']],
 ['ischemia-lu-fig1',['В водораздельной зоне определяются очаги повышенного сигнала на DWI со сниженным ИКД.','МР-признаки острых ишемических изменений в зоне смежного кровоснабжения.']],
 ['thalamic-infarct-alsayed-fig3',['В правом таламусе небольшой очаг высокого сигнала на DWI с соответствующим снижением ИКД.','МР-признаки острого малого глубокого инфаркта правого таламуса.']],
 ['subacute-infarct-cai-fig1',['В правой теменной доле определяется небольшой участок повышенного сигнала на DWI без отчётливого снижения ИКД.','С учётом сроков и динамики в представленном случае изменения соответствуют подострому инфаркту.']],
 ['brain-infections--tdl-gd',['В очаге с незамкнутым кольцевидным усилением ИКД снижен по периферии и повышен в центре.','Сочетание признаков поддерживает предположение об опухолевидной демиелинизации.']],
 ['stage5-toxoplasmosis',['Выявлены множественные очаги с контрастным усилением стенок. По данным публикации, диффузия ограничена в стенках очагов.','В клиническом контексте данного наблюдения изменения соответствуют церебральному токсоплазмозу.']],
 ['stage5-tuberculoma',['Определяются множественные однородно усиливающиеся очаги. В исходном исследовании ограничения диффузии не выявлено.','В представленном наблюдении множественные туберкулёмы головного мозга.']],
 ['exp34-mvnt-complete',['В левой височной доле видна группа субкортикальных узелков. В отмеченном участке ИКД повышен.','По совокупности признаков вероятна многоузловая вакуолизирующая нейрональная опухоль (MVNT).']],
 ['stage5-hematoma',['На шестые сутки в зоне гематомы правой лобной доли и базальных ядер сигнал снижен на DWI и карте ИКД. На SWI отмечается потеря сигнала.','Ранняя подострая внутримозговая гематома. Низкий сигнал на карте ИКД в этой зоне не является самостоятельным признаком ишемии.']],
 ['sellar-meningioma-fig1',['В области турецкого седла определяется объёмное образование с супраселлярным распространением.','В представленном случае менингиома селлярной и супраселлярной области. По одной диффузии тип образования не определяется.']],
 ['pitnet-khaladkar-fig1',['В ткани объёмного образования гипофиза выявлен высокий сигнал на DWI с соответствующим снижением ИКД.','В данном наблюдении инвазивная макроаденома гипофиза с участком ограничения диффузии.']],
 ['gbm-henriksen-fig10',['В некротической полости опухоли сигнал на DWI снижен, ИКД повышен.','В показанном случае глиобластомы центральный некроз без ограничения диффузии. Солидную часть следует оценивать отдельно.']],
 ['epidermoid-alosaimi-fig2',['В левом мостомозжечковом углу определяется образование с высоким сигналом на DWI. ИКД неоднородный, ниже, чем у прилежащего ликвора, местами сопоставим с ИКД паренхимы мозга.','С учётом совокупности серий картина соответствует эпидермоидной кисте левого мостомозжечкового угла.']],
 ['neurocytoma--cn',['Внутрижелудочковое образование связано с прозрачной перегородкой, содержит мелкие кисты. В солидной части ИКД снижен.','В представленном случае центральная нейроцитома с ограничением диффузии в солидном компоненте.']],
 ['brain-oncology247--pediatric-medullo',['В солидном компоненте образования задней черепной ямки у ребёнка определяется высокий сигнал на DWI с низким ИКД.','В данном наблюдении медуллобластома. По диффузии молекулярный вариант опухоли не определяется.']]
]);
function diffusionPair221(box,example){
 const pair=diffusionReports221.get(example.id);
 if(!pair)return;
 const details=make('details');
 details.dataset.diffusionReport=example.id;
 details.append(make('summary','Описание и заключение по случаю'));
 for(const [i,name] of ['description','conclusion'].entries()){
  const p=make('p',pair[i]);
  p.dataset.section=name;
  details.append(make('b',i?'Заключение':'Описание'),p);
 }
 box.append(details);
}

function diffusionCard({example, pattern, finding, contextSeries = []}) {
 const box = make('section', undefined, 'example');
 box.dataset.caseId = example.case_id;
 box.append(make('p', pattern, 'kind'), make('h3', example.title), make('p', finding));
 appendCasePanels(box, example, []);
 diffusionPair221(box,example);
 if (contextSeries.length) {
  const context = make('details');
  context.append(make('summary', 'Сопоставить с ' + contextSeries.join(' / ')));
  for (const sequence of contextSeries) {
   const panel = example.panels.find(panel => panelSequence(panel).includes(sequence));
   if (panel) context.append(casePanel(panel, example.title));
  }
  box.append(context);
 }
 box.append(make('p', example.trap, 'hint'), link('Открыть разбор →', example.link));
 caseSource(box, example);
 return box;
}

function openDiffusion(opener) {
 const content = make('div', undefined, 'diffusion-grid327');
 const question = make('fieldset', undefined, 'diffusion-question327');
 question.append(make('legend', 'Что на карте ИКД в том же участке?'));
 const answers = [
  ['low', 'Снижен'],
  ['not-low', 'Не снижен'],
  ['', 'Не оценено'],
 ];
 const controls = make('div', undefined, 'quick');
 const results = make('div');
 const status = make('p', undefined, 'muted');
 status.setAttribute('role', 'status');
 const buttons = answers.map(([answer, label]) => {
  const button = make('button', label);
  button.type = 'button';
  button.dataset.adcAnswer = answer;
  button.onclick = () => showCases(answer);
  return button;
 });
 controls.append(...buttons);
 question.append(controls);
 content.append(question, status, results);

 function showCases(answer) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.adcAnswer === answer));
  const relevant = answer ? diffusionCases.filter(item => item.adcAnswer === answer) : diffusionCases;
  const featured = relevant.slice(0, 3);
  const more = [...relevant.slice(3), ...diffusionCases.filter(item => !relevant.includes(item))];
  const others = make('details', undefined, 'subresults');
  others.id = 'otherDiffusion327';
  others.append(make('summary', 'Другие примеры · ' + more.length), ...more.map(diffusionCard));
  status.textContent = answer === 'low' ? 'Примеры со сниженным ИКД'
   : answer === 'not-low' ? 'Примеры без явного снижения ИКД' : 'Примеры для сравнения';
  results.replaceChildren(...featured.map(diffusionCard), others);
 }

 showCases('');
 showComparison(opener, 'DWI и ADC на реальных снимках',
  'Выберите, как выглядит тот же участок на ИКД, или сразу просмотрите примеры.', content);
}

$('#openDiffusion327').onclick = event => openDiffusion(event.currentTarget);

function comparisonExamples(id) {
 const items = orderExamples(examples.filter(example => example.entity === id), state);
 const showContrastFirst = !neutral(state.enhance) && state.enhance !== 'no';
 const showDiffusionFirst = !neutral(state.adc);
 if (showContrastFirst || showDiffusionFirst) {
  const hasRelevantImage = match => (showContrastFirst && match.matches.includes('enhance'))
   || (showDiffusionFirst && match.matches.includes('adc') && pairedExampleIds.has(match.ex.id));
  // Keep the existing order within cases with the same level of image evidence.
  items.sort((a, b) => Number(!!a.differences.length) - Number(!!b.differences.length)
   || Number(hasRelevantImage(b)) - Number(hasRelevantImage(a)));
 }
 return items;
}

function preferredContrastPanels(match) {
 if (!match.matches.includes('enhance') || state.enhance === 'no') return [];
 if (match.matches.includes('adc') && pairedExampleIds.has(match.ex.id)) return [];
 return match.ex.panels.filter(panel => panelSequence(panel).includes('T1+C'));
}

function comparisonPreview(profile, match, detail) {
 const tile = make('article', undefined, 'preview-tile327');
 tile.dataset.previewEntity = profile.id;
 const heading = make('h3', profile.title.split(' / ')[0]);
 heading.setAttribute('aria-label', profile.title);
 tile.append(heading);
 const frame = make('div', undefined, 'preview-frame327');
 if (match) {
  const {ex} = match;
  const pair = diffusionPanels(ex);
  const panel = (match.matches.includes('adc') && pair[1])
   || preferredContrastPanels(match)[0] || ex.panels[0];
  if (panel) frame.append(casePanel(panel, ex.title, true));
 }
 tile.append(frame);
 tile.append(make('p', imageEvidence(match), 'image-evidence327'));
 const full = make('button', 'Все снимки');
 full.type = 'button';
 full.setAttribute('aria-label', 'Все снимки — ' + profile.title);
 full.onclick = () => {
  detail.querySelector('h3').focus({preventScroll:true});
  detail.scrollIntoView({block:'start'});
 };
 tile.append(full);
 return tile;
}

function openComparison(ids,opener){
 const content = document.createDocumentFragment();
 const previews = ids.length > 1 ? make('section', undefined, 'compare-previews327') : null;
 if (previews) {
  previews.setAttribute('aria-label', 'Ключевые кадры выбранных вариантов');
  previews.tabIndex = -1;
  content.append(previews);
 }
 for(const id of ids){const p=profiles.find(x=>x.id===id),c=[...lastEvaluation.main,...lastEvaluation.more,...lastEvaluation.less].find(x=>x.profile.id===id),col=make('article',undefined,'comparison');col.dataset.comparison=id;
 if (previews) {
  const heading = make('h3', p.title);
  heading.tabIndex = -1;
  const back = make('button', 'К ключевым кадрам', 'return-previews327');
  back.type = 'button';
  back.onclick = () => {
   previews.focus({preventScroll:true});
   previews.scrollIntoView({block:'start'});
  };
  col.append(heading, back);
 }
 const rationale = make('details');
 rationale.append(make('summary', 'Признаки и полный разбор'));
 if (ids.length === 1) rationale.append(make('h4', p.title));
 if (c) {
  rationale.append(make('h4', 'Совпадает'), matchingEvidence(c.supports));
  if (c.against.length) rationale.append(make('h4', 'Менее типично'), matchingEvidence(c.against, 'against'));
 }
 rationale.append(make('p', p.check), link('Подробный модуль →', p.url));
 const items = comparisonExamples(id);
 if (previews) previews.append(comparisonPreview(p, items[0], col));
 if(!items.length)col.append(make('p','Для этого варианта реальные снимки в новом сравнении пока не подключены. Доступен текстовый разбор; отсутствие примера не исключает вариант.','noexamples'));
 for(const match of items){const ex=match.ex,box=make('section',undefined,'example');box.dataset.example=ex.id;if(ex.case_id)box.dataset.caseId=ex.case_id;box.dataset.match=match.status;box.append(make('h4',ex.title));
 appendCasePanels(box, ex, ex.panels, preferredContrastPanels(match));
 box.append(make('p',match.complete?'Разметка подборки соответствует выбранным признакам.':match.status==='different'?'Пример для сравнения: есть отличия от выбранного паттерна.':match.matches.length?'Частичное совпадение с выбранным паттерном.':'Справочный пример диагноза; совпадение с выбранным паттерном не подтверждено.','match-badge '+match.status));
 if(match.matches.length)box.append(make('p','Совпадает по разметке случая: '+featureNames(match.matches)+'. Это относится к подборке, не к каждому отдельному кадру.','hint'));
 if(match.differences.length)box.append(make('p','Иначе описано в этом случае: '+featureNames(match.differences)+'.','against'));
 if(match.missing.length||match.unproven.length){const details=make('details');details.append(make('summary','Какие признаки пример не подтверждает'),make('p',featureNames([...match.missing,...match.unproven])+' — разметки или необходимых серий недостаточно.','hint'));box.append(details);}
 for(const warning of match.warnings)box.append(make('p',warning,'notice warning'));
 box.append(make('p','Серии в подборке: '+(match.sequences.join(', ')||'точные последовательности в подписи не указаны')+'.','hint'));
 if (ex.note) box.append(make('p', ex.note));
 if (ex.trap) box.append(make('p', ex.trap, 'hint'));
 caseSource(box, ex);
 col.append(box);
 }
 col.append(rationale);
 content.append(col);
 }
 showComparison(opener, ids.length === 1 ? 'Снимки и сравнение' : 'Сравнение вариантов', comparisonIntro, content);
}

$('#openCompare327').onclick=e=>openComparison([...selected],e.target);const closeModal332=id=>{const mode=id==='zoom327'?'zoom':'compare';if(history.state?.navModal332===mode)history.back();else $('#'+id).close();};$('#closeCompare327').onclick=()=>closeModal332('compare327');$('#closeZoom327').onclick=()=>closeModal332('zoom327');for(const id of ['compare327','zoom327'])$('#'+id).oncancel=e=>{e.preventDefault();closeModal332(id);};$('#compare327').onclose=()=>compareOpener?.focus();$('#zoom327').onclose=()=>zoomOpener?.focus();$('#scale327').oninput=e=>$('#zoomPanel327').style.width=e.target.value+'%';
for(const s of Object.values(sources)){$('#sources327').append(link(s.title,s.url),make('br'));}
window.addEventListener('popstate',()=>{const mode=history.state?.navModal332;if(mode!=='zoom'&&$('#zoom327').open)$('#zoom327').close();if(!mode&&$('#compare327').open)$('#compare327').close();const p=new URLSearchParams(location.search);const next={};for(const f of fields)next[f.id]=p.get('n_'+f.id);const restored=sanitize(next);const restoredSkips=readSkipped(p.get('navSkip'));if(fields.every(f=>restored[f.id]===state[f.id])&&restoredSkips.size===skippedQuestions.size&&[...restoredSkips].every(id=>skippedQuestions.has(id)))return;skippedQuestions=restoredSkips;state=restored;for(const f of fields)$('#field327-'+f.id).value=state[f.id];render();});render();

if(!preview)import('./personal252.js').then(m=>m.installPersonal252($('#personalTools327')));

function renderTreated331(r){
 const root=$('#treatedCards331');root.replaceChildren();if(r.mode!=='treated')return;
 for(const row of r.therapy.cards){const a=make('article',undefined,'candidate');a.dataset.therapyCard=row.id;a.append(make('h4',row.title),make('p',row.body));
 if(row.refs.length){const d=make('details');d.append(make('summary','Источники'));for(const id of row.refs){const src=sources[id];if(src)d.append(link(src.title,src.url),make('br'));}a.append(d);}root.append(a);}
}

// Open the existing comparison without presetting an ADC finding.
// Consume the parameter so back/reload cannot reopen a dismissed dialog.
if(rootUrl.searchParams.get('openDwi21')==='1'){
 const destination = new URL(location.href);
 destination.searchParams.delete('openDwi21');
 history.replaceState(history.state,'',destination);
 openDiffusion($('#openDiffusion327'));
}
