import {pelvicCase,foldOptions,keepProstate} from './pelvis-console.js';
import {cases} from './prostate-real338-data.js';
import {appendCaseScheme,appendCaseReview} from './case-schemes341.js';
import {buildPrimaryCases,primaryGroups,normalLink,piQualV2} from './prostate-primary-stage4.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';

const items=buildPrimaryCases(cases);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b;};
const anchor=(text,href)=>{const a=el('a',text);a.href=href;return a;};
const params=new URLSearchParams(location.search);
const storageKey='atlas-primary-prostate-stage4';
let saved={};
try{saved=JSON.parse(sessionStorage.getItem(storageKey)||'{}')||{}}catch{}
const zone=params.get('scoreZone')||(params.get('finding22')==='tz'?'TZ':null);
const zoneExample=location.hash==='#assessment'&&zone==='TZ'?items.find(c=>c.id==='TZ-4'):null;
let selected=items.find(c=>c.id===params.get('case338'))||zoneExample||items.find(c=>c.id===saved.caseId)||items[0];
let index=selected.id===saved.caseId&&Number.isInteger(saved.frame)?Math.max(0,Math.min(selected.panels.length-1,saved.frame)):0;
if(params.has("frame")&&/^\d+$/.test(params.get("frame")))index=Math.min(selected.panels.length-1,+params.get("frame"));
function remember(){keepProstate(selected.id,index);try{sessionStorage.setItem(storageKey,JSON.stringify({caseId:selected.id,frame:index}))}catch{}}
const section=el('section',undefined,'prostateReal338 primaryProstate4');section.id='real338';
section.append(el('h2','МР-примеры · до лечения'));
const groupButtons=el('div',undefined,'primary4-groups');groupButtons.setAttribute('aria-label','Темы первичной диагностики');
const groupIcons={PZ:'<path d="M4 13Q12 19 20 13" stroke="#76bcf5" stroke-width="4"/>',TZ:'<ellipse cx="12" cy="11" rx="5" ry="4" fill="#e8be70"/>',contrast:'<path d="M5 17L9 12 13 14 19 5" fill="none" stroke="#e5b7f3" stroke-width="2"/>',mimic:'<circle cx="9" cy="11" r="3" fill="#65d8c0"/><circle cx="15" cy="11" r="2.5" fill="#65d8c0"/>',stage:'<path d="M15 9L22 5M16 13L23 15" stroke="#ed8d91" stroke-width="2"/>'};
for(const [id,title] of primaryGroups){
 const b=button('',()=>choose(items.find(c=>c.group===id).id));b.dataset.group=id;
 const icon=el('span');icon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="9" ry="7" fill="none" stroke="#91aabd" stroke-width="1.4"/>'+groupIcons[id]+'</svg>';b.append(icon,el('span',title));groupButtons.append(b);
}
const select=el('select');select.setAttribute('aria-label','Реальный пример простаты');
select.onchange=()=>choose(select.value);
const choices=el('div',undefined,'primary4-cases');choices.setAttribute('aria-label','Популярные примеры выбранной темы');
const heading=el('h3');
const viewport=el('div',undefined,'primary4-viewport'),stageButton=button('',()=>openZoom(selected.panels[index]));stageButton.className='primary4-stage-button';stageButton.setAttribute('aria-label','Увеличить текущую панель');
const image=el('img');image.decoding='async';stageButton.append(image);viewport.append(stageButton);
const prev=button('‹',()=>move(-1)),next=button('›',()=>move(1));prev.setAttribute('aria-label','Предыдущая панель');next.setAttribute('aria-label','Следующая панель');
const frameLabel=el('span');frameLabel.setAttribute('aria-live','polite');
const controls=el('div',undefined,'primary4-paging');controls.append(prev,frameLabel,next);
const panelButtons=el('div',undefined,'primary4-panels');panelButtons.setAttribute('aria-label','Серии и панели');
const caption=el('p',undefined,'primary4-caption');
const context=el('p',undefined,'hint');
const normal=anchor('Норма · соответствующий учебный уровень','');
normal.onclick=remember;
const nodes=anchor('Зоны лимфоузлов таза','male-pelvis-mri.html?nodes=all&series=312-contraste_&frame=10');
const nav=el('div',undefined,'primary4-jumps');nav.append(normal,nodes);
const detailsHost=el('div',undefined,'primary4-review');
const dialog=el('dialog');dialog.id='prostateZoom338';const close=button('Закрыть',()=>dialog.close()),zoomImg=el('img'),zoomCaption=el('p');dialog.append(close,zoomImg,zoomCaption);document.body.append(dialog);
let opener;
dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function openZoom(p,from=stageButton){opener=from;zoomImg.src=p.file;zoomImg.alt=p.label;zoomCaption.textContent=p.label;dialog.showModal()}
section.append(groupButtons,choices,select,heading,viewport,controls,panelButtons,caption,context,nav,detailsHost);
document.getElementById('prostateShortcuts').insertAdjacentElement('afterend',section);
const options=foldOptions(section,[groupButtons,choices,select]);
section.querySelector('h2').classList.add('pcOld');heading.classList.add('pcOld');
function move(delta){index=(index+delta+selected.panels.length)%selected.panels.length;renderFrame()}
function renderFrame(){
 const p=selected.panels[index];image.src=p.file;image.alt=p.label;frameLabel.textContent=(index+1)+' / '+selected.panels.length;caption.textContent=p.label;
 if(selected.id==='bcg-gp'){
  const notes=['Стрелки указывают изменения обеих периферических зон, наконечник — выбухание контура.','Двустороннее снижение ИКД. По одной карте причина не определяется.','Раннее усиление периферической зоны неспецифично.','Исходная T2 до инстилляций, тот же пациент.','Исходная карта ИКД до инстилляций.','Исходная DCE до инстилляций.','Эпителиоидные гистиоциты и гигантские клетки, без некроза.','Сохранённые базальные клетки в исследованных железах.'];
  caption.textContent=p.label+' · '+notes[index];
  if(index<6)caption.append(button(index<3?'До БЦЖ':'После БЦЖ',()=>{index=(index+3)%6;renderFrame()}));
  caption.append(button('Весь кадр',()=>openZoom({file:'evidence21/fsoa-07-637-g'+p.figure+'.jpg',label:'Sarkis et al. · рис. '+p.figure})));
 }
 prev.disabled=next.disabled=selected.panels.length<2;
 for(const b of panelButtons.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.index)===index));
 const backURL=new URL(normal.href);
 backURL.searchParams.set('returnFrame',String(index));normal.href=backURL.href;
 remember();
}
let gpFrame=0;
function choose(id){
 const c=items.find(c=>c.id===id);if(!c)return;
 if(selected.id==='bcg-gp')gpFrame=index;
 selected=c;index=id==='bcg-gp'?gpFrame:0;render();
}
function render(){
 for(const b of groupButtons.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.group===selected.group));
 choices.replaceChildren();
 for(const c of items.filter(c=>c.group===selected.group)){
  const label=c.group==='PZ'||c.group==='TZ'?c.id.split('-')[1]:c.title;
  const b=button(label,()=>choose(c.id));b.setAttribute('aria-pressed',String(c.id===selected.id));choices.append(b);
 }
 select.replaceChildren();
 for(const c of items.filter(c=>c.group===selected.group)){const o=el('option',c.title);o.value=c.id;select.append(o)}select.value=selected.id;
 heading.textContent=selected.title;
 if(selected.id==='bcg-gp')controls.before(caption);else panelButtons.after(caption);
 panelButtons.replaceChildren();
 for(const [i,p] of selected.panels.entries()){
  const b=button(p.label||'Панель '+(i+1),()=>{index=i;renderFrame()});b.dataset.index=i;panelButtons.append(b);
 }
 context.textContent=selected.id.match(/^(PZ|TZ)-/)?'Опубликованная учебная подборка по категориям; точный размер, гистология и исходные серии, которых нет на рисунке, не домысливаются.':'Опубликованное самостоятельное наблюдение/сравнение. Не тот же пациент, что в соседней карточке.';
 if(selected.id==='bcg-gp'){
  context.replaceChildren(el('strong','Подтверждено биопсией · рис. 3'),el('p',selected.caption));
 }else if(['focal-prostatitis','pz-cancer','esur-pz4'].includes(selected.id)){
  context.replaceChildren(el('strong','С чем перепутать? '),el('span',selected.id==='focal-prostatitis'?
   'Здесь показан фокальный простатит в динамике. Гранулематозный вариант у этого пациента не подтверждён.':
   selected.id==='pz-cancer'?'Рак правой PZ с гистологией. DCE на этом рисунке нет.':'Отдельный пример категории 4 с DCE. Категория отражает подозрение на рак.'));
  context.append(el('p','Низкий T2 и ИКД, яркий high-b DWI и раннее усиление возможны и при гранулематозном простатите. Уточните внутрипузырную БЦЖ-терапию, вмешательства и динамику ПСА. МРТ не всегда позволяет исключить опухоль. Сам анамнез не основание снижать категорию.'),
    anchor('Источник · имитаторы рака','https://pmc.ncbi.nlm.nih.gov/articles/PMC4656245/'));
  }
 if(['bcg-gp','focal-prostatitis','pz-cancer','esur-pz4'].includes(selected.id)){
  for(const [id,title] of [['bcg-gp','После БЦЖ · биопсия'],['focal-prostatitis','Воспаление · динамика'],['pz-cancer','Рак · гистология'],['esur-pz4','PZ · T2, DWI, ИКД, DCE']]){
   if(id!==selected.id)context.append(button(title,()=>{choose(id);section.querySelector('.pcStrip').scrollIntoView({block:'start'})}));
  }
 }
 normal.href=normalLink(selected.normalFrame,selected.id);
 detailsHost.replaceChildren();
 appendCaseScheme(detailsHost,'prostate',selected.scheme);
 appendCaseReview(detailsHost,[['Признаки на примере',selected.sign],['Как оценивать',selected.rule]]);
 const report=el('article',undefined,'card');report.append(el('h4','Условный пример описания и заключения'),el('p','Это учебная формулировка для паттерна, не протокол конкретного опубликованного пациента.','hint'),el('p',selected.report,'reportText'));
 const copyStatus=el('p',undefined,'status');copyStatus.setAttribute('role','status');
 report.append(button('Копировать текст',async()=>{try{await navigator.clipboard.writeText(selected.report);copyStatus.textContent='Скопировано.'}catch{const tx=el('textarea');tx.value=selected.report;tx.readOnly=true;report.append(tx);tx.select();copyStatus.textContent='Выделено для ручного копирования.'}}),copyStatus);
 detailsHost.append(report);
 const source=el('details');source.append(el('summary','Источник, лицензия и полная композиция'),el('p',selected.authors+' · рис. '+selected.figure),anchor(selected.license,selected.licenseUrl),el('span',' · '),anchor('Публикация',selected.source));
 const original=button('Увеличить оригинал',()=>openZoom({file:selected.original,label:'Оригинальная композиция'},original));source.append(original);if(selected.caption)source.append(el('p',selected.caption));detailsHost.append(source);
 pelvicCase(section,selected,'primary',{label:selected.id==='bcg-gp'?'Имитаторы рака':undefined,picker:select,items,image:viewport});
 if(!groupButtons.contains(document.activeElement))options.open=false;
 renderFrame();
}
render();
if(zoneExample&&!params.has('case338')){
 const example=anchor('МР-пример TZ · T2, DWI и ИКД','prostate-cancer.html?case338=TZ-4&frame=0#real338');
 example.style.cssText='display:block;padding:10px 0;white-space:normal';
 document.querySelector('#assessment summary').after(example);
}
const calc=document.getElementById('calcExample');
const back=button('↑ Вернуться к калькулятору',()=>{document.getElementById('tab-lesions').click();document.getElementById('assessment').open=true;document.getElementById('calcResult').scrollIntoView({block:'center'})});
back.hidden=true;section.insertBefore(back,heading);
calc.onclick=()=>{choose(calc.dataset.case);back.hidden=false;section.scrollIntoView({block:'start'});select.focus({preventScroll:true})};

// Diagnostic quality matrix; technical criteria are visible, and unknown entries do not score.
const qual=document.getElementById('primaryQuality');
const qualityInputs=[...qual.querySelectorAll('select')],qualityResult=qual.querySelector('output');
function quality(){const [a,b,c]=qualityInputs.map(e=>e.value);const score=a===''||b===''||c===''?null:piQualV2(Number(a),Number(b),c);qualityResult.textContent=score===null?'Укажите оценки всех доступных серий.':'PI-QUAL v2: '+score+' · '+({1:'недостаточное качество; рассмотрите повтор',2:'приемлемое; возможны ограничения',3:'оптимальное качество'})[score]}
qualityInputs.forEach(n=>n.onchange=quality);quality();
setMalePelvisBreadcrumbs();
if(params.has('case338')&&location.hash==='#real338')requestAnimationFrame(()=>section.scrollIntoView({block:'start'}));
