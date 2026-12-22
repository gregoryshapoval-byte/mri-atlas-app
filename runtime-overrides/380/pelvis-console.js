import {worked423} from './case-pairs423.js';
import {appendCasePair,bindViewer221} from './report-forms18.js';
import {cases as atlasCases,leadingFrame as leadFrame} from './male-pelvis-navigator-data.js';
import {diagnostic,material} from './diagnostic-pairs.js';
import {review as foldCase, following} from './clinical-review.js';
import {originURL} from './pelvis-quick.js';
const page=location.pathname.split('/').pop();
const origin=new URLSearchParams(location.search).get('pelvisOrigin');
const el=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e};
function button(label,fn){const b=el('button',label);b.type='button';b.onclick=fn;return b}
function link(title,path){
 const a=el('a',title);a.href=originURL(path,origin);return a
}
const guides={
 quality:['Качество исследования','Проверьте геометрию, артефакты и сопоставимость серий.','Ограничения отдельных последовательностей указывайте явно.','[T2, DWI/ADC, DCE]. [Артефакты, влияние на интерпретацию].'],
 surveillance:['Прямая кишка · наблюдение без операции','Сопоставьте ложе, мезоректум и узлы с исходной МРТ.','Отличайте наблюдение без операции от контроля ложа резекции.','[Исходная опухоль, даты]. [Стенка, рубец, DWI/ADC, узлы, депозиты, динамика].'],
 followup:['Перианальная область · динамика','Сопоставьте ход, полости и ветви в одинаковых плоскостях.','Сверьте сроки лечения, метод и положение сетона.','[Лечение, дата сравнения]. [Ход, ветви, полости, активность, сетон, новые изменения].'],
 primary:['До лечения · PI-RADS v2.1','Периферическая зона — DWI и ADC. Переходная — T2.','Ограничение диффузии само по себе не определяет категорию.','[Зона, сектор, уровень, сторона]. [Размер, мм]. T2 […], DWI/ADC […], DCE […]. [Капсула, семенные пузырьки].'],
 rp:['После простатэктомии','Ложе, анастомоз и раннее очаговое усиление.','Учитывайте интервал после операции и качество DCE.','[Дата операции, ПСА]. [Ложе и анастомоз]. [Узел, размеры, DCE, DWI/ADC, динамика].'],
 rt:['После лучевой терапии простаты','Сопоставьте DWI/ADC и DCE с исходным очагом.','Диффузное снижение T2 после облучения неспецифично.','[Срок после ЛТ, ПСА]. [Исходный очаг]. [T2, DWI/ADC, DCE, размеры, динамика].'],
 adt:['Андрогендепривационная терапия','Сравните с исходной серией в той же плоскости.','Изменения на фоне гормонотерапии описывайте с учётом лечения. Не переносите первичную категорию автоматически.','[Препарат, длительность, ПСА]. [Объём железы]. [Исходный очаг, динамика T2, DWI/ADC и усиления].'],
 comp:['После операции · осложнения','Положение относительно анастомоза, стенка и содержимое.','Уточните тип вмешательства и срок.','[Операция и срок]. [Локализация, размеры, стенка, содержимое, связь с соседними структурами].'],
 bladder:['Мочевой пузырь · VI-RADS','Проверьте основание образования на T2, DWI/ADC и DCE.','После вмешательства укажите ограничения оценки стенки.','[Наполнение, вмешательства]. [Стенка, локализация, число, размеры, основание]. [T2, DWI/ADC, DCE, мышечный слой, клетчатка].'],
 urethra:['Мужская уретра','Проследите сегмент, протяжённость и окружающие ткани.','Уточните операции, вмешательства и степень растяжения просвета.','[Сегмент, длина, просвет]. [Периуретральные ткани, затёки, свищи, анастомоз].'],
 rect:['Прямая кишка · первичное стадирование','Укажите глубину выхода за мышечную оболочку и расстояние до мезоректальной фасции.','МРТ оценивает отношение к фасции. Окончательный циркулярный край резекции (CRM) определяют по препарату.','[Высота нижнего края, длина, окружность]. [mrT, глубина экстрамурального роста, мм]. [Мезоректальная фасция (MRF), расстояние, мм, ближайшая структура]. [EMVI, депозиты, узлы, сфинктеры при низкой опухоли].'],
 crt:['Прямая кишка · после лечения','Сравните ложе на T2 с высоким b и картой ADC.','Оценку ответа сопоставьте с эндоскопией и клиническими данными.','[Срок и вид терапии]. [Исходный уровень, T2, DWI/ADC, фиброз, остаточная ткань]. [MRF, EMVI, депозиты, узлы, динамика].'],
 postop:['Прямая кишка · после операции','Ложе, анастомоз, рубец и изменение в динамике.','Учитывайте объём резекции и срок после операции.','[Операция и дата]. [Ложе, анастомоз, размеры, компартмент, T2, DWI/ADC, усиление, вовлечённые органы, динамика].'],
 fistula:['Перианальная область','От внутреннего отверстия проследите ход относительно обоих сфинктеров.','Наружное отверстие само по себе не определяет тип свища.','[Внутреннее отверстие, часы и высота]. [Ход, сфинктеры, наружное отверстие]. [Ветви, затёки, полости и размеры, отношение к леватору]. [Динамика, сетон].'],
 sinus:['Крестцово-копчиковая область','Проверьте связь с анальным каналом и межсфинктерным пространством.','По одному кожному отверстию источник хода не устанавливают.','[Отверстия, длина и направление]. [Ветви, полости, отношение к копчику и сфинктерам, связь с анальным каналом].'],
 testis:['Мошонка','Сначала определите положение относительно паренхимы яичка.','Учитывайте данные УЗИ и клинический контекст.','[Сторона, внутри или вне яичка]. [Размеры, контуры, T1, T2, DWI/ADC, усиление, придаток и оболочки].'],
 presacral:['Пресакральная область','Проверьте источник образования и отношение к крестцу.','Оцените связь с позвоночным каналом и соседними органами.','[Уровень, размеры, содержимое, солидные компоненты]. [Крестец, канал, прямая кишка, фасции].']
};
const stages={
 primary:[['После РПЭ','prostate-recurrence.html?case338=pirr-6&frame=4#real338'],['После ЛТ','prostate-recurrence.html?case338=pirr-3&frame=4#real338'],['Гормонотерапия','prostate-adt.html?case338=adt-response&frame=3#real338']],
 rect:[['Фиброз','rectal-post-treatment.html?postCase=fibrosis#cases'],['Остаточная опухоль','rectal-post-treatment.html?postCase=residual-dwi#cases'],['После операции','rectal-post-treatment.html?postCase=anatomy-15#cases']],
 fistula:[['Динамика','perianal-cases.html#followup'],['Копчиковый ход','pilonidal-sinus.html?from=pelvis&case270=tract#photos270']],
 sinus:[['Перианальный свищ','perianal-cases.html?case252=aly-1&frame=0#cases']],
 bladder:[['Стенка и наполнение','virads.html?urinaryCase=underfill#examples'],['VI-RADS 3','virads.html?urinaryCase=vi3#examples'],['VI-RADS 4','virads.html?urinaryCase=vi4#examples']]
};
const pairs={
 primary:'PZ-3 PZ-4|TZ-3 TZ-4|PZ-1 PZ-3|PZ-5 PZ-4|TZ-2 TZ-3|TZ-5 TZ-4|bph tz-cancer|diffuse-prostatitis pz-cancer focal-prostatitis|bcg-gp pz-cancer|svi svi-hemorrhage|esur-pz3 esur-pz4|esur-pz2 esur-pz3',
 rp:'rp-scar pirr-6|rp-anastomosis rp-scar|pirr-5 rp-low-1',
 rt:'rt-change pirr-3|pirr-4 rt-change',
 comp:'lymphocele urinoma|hematoma abscess',
 bladder:'vi3 vi4|vi1 vi2|vi5 vi4|pitfall3 vi3|underfill vi3|clot vi2|cystitis post-turbt',
 urethra:'anastomosis-scar anastomosis|stricture trauma|fistula-abscess urethral-fistula',
 rect:'early-t1 intramural-t2 t3b-depth|t3b-depth intramural-t2|t4a-peritoneum t4b-vesicles|low-ias low-eas|lateral reactive|emvi-vessels deposit-vein|mrf t3d-mrf',
 crt:'fibrosis residual-dwi|complete residual-dwi|shine dark|ww-scar residual-dwi|mucin-post edema',
 postop:'anatomy-15 rec-07|comp-04 comp-05|rec-10 comp-04',
 fistula:'aly-1 aly-3|aly-2 aly-4|arkenbosch-1 arkenbosch-2|aly-6 aly-1',
 sinus:'tract anal-fistula|sphincter anal-fistula|branches abscess|cyst tract',
 presacral:'tailgut epidermoid|meningocele tailgut'
};
if(origin==='female'){
 const femaleReturn=a=>{
  if(!a?.getAttribute('href')?.startsWith('male-pelvis-mri.html?'))return;
  const u=new URL(a.href);u.searchParams.set('returnOrigin','female');
  a.setAttribute('href','male-pelvis-mri.html'+u.search+u.hash)
 };
 document.addEventListener('click',e=>femaleReturn(e.target.closest('a')),true);
 document.addEventListener('DOMContentLoaded',()=>{
  for(const a of document.querySelectorAll('header a, #back270')){
   if(/^region.html[?]area=(male-pelvis|pelvis)$/.test(a.getAttribute('href'))){
    a.href='region.html?area=female-pelvis';a.textContent='‹ Женский таз'
   }
  }
  for(const a of document.querySelectorAll('a[href]'))femaleReturn(a)
 })
}
const style=`
.pcMode .pcCompareBelow{display:block;max-width:100%;margin:5px 0;padding:8px;min-height:40px;border:1px solid #416470;border-radius:8px;color:#b9f1e7;background:#18333d;white-space:normal;overflow-wrap:anywhere;font:600 13px/1.2 system-ui}
.pcStrip,.pcStrip *{box-sizing:border-box;min-width:0;max-width:100%;overflow-wrap:anywhere}
.pcStrip{font:14px/1.3 system-ui;color:#e3edf6;margin:4px 0;scroll-margin-top:5px;width:100%;text-align:left}
.pcStrip .pcHead{display:flex;gap:6px;align-items:center;color:#95ddcf;background:#152733;padding:5px 8px;border-radius:8px;font-size:13px;font-weight:650}
.pcStrip .pcHead span{flex:1}
.pcStrip strong{display:block;color:#f0f7ff;font-size:15px;line-height:1.2}
.pcStrip .pcBar{display:grid;grid-template-columns:1fr 1fr 1.08fr 1.28fr;gap:3px;background:#101b24;padding:4px 0}
.pcStrip button,.pcStrip a{display:block;width:auto;border:1px solid #416470;border-radius:8px;color:#b9f1e7;background:#18333d;padding:6px;font:600 13px/1.2 system-ui;min-height:40px;margin:0;text-align:center;white-space:normal;text-decoration:none}
.pcStrip .pcBar button{padding:3px 0;font-size:clamp(10px,3vw,14px)}
.pcStrip button[aria-pressed=true]{color:#10222c;background:#89dfcd}
.pcStrip .pcBody{background:#122c31;border-left:3px solid #81dcc8;border-radius:7px;padding:5px 9px}
.pcStrip .pcBody p{margin:3px 0;font:inherit;color:inherit}
.pcStrip b{color:#92e5d6}
.pcStrip .pcBrief p:last-child b{color:#ffdcab}
.pcStrip .pcBody button,.pcStrip .pcBody a{margin:5px 0;display:grid;place-items:center}
.pcStrip textarea{width:100%;font:inherit;color:inherit;background:#101c26;margin:6px 0;padding:7px}
.pcStrip small{color:#ffdcab;font-size:12px}
.pcStrip .pcRoutes{display:flex;flex-wrap:wrap;gap:4px}
.pcStrip .pcRoutes a{flex:1 1 98px}
.pcStrip .pcList{width:100%;font-size:15px;height:44px;background:#102633;color:#e3edf6}
.pcStrip [hidden],.pcOld{display:none!important}
body.pcMode:not(:has(#cases[hidden])) #clinicalKeys,body.pcMode:not(:has(#cases[hidden])) #clinicalBrief,body.pcMode:not(:has(#cases[hidden])) #caseKeys,body.pcMode:not(:has(#cases[hidden])) #clinicalDraft{display:none!important}
body.pcMode:has(#followup:not([hidden]),#vaginal:not([hidden])) #clinicalKeys,body.pcMode:has(#followup:not([hidden]),#vaginal:not([hidden])) #clinicalBrief{display:none!important}
.pcMode .pcStrip{scroll-margin-top:6px}
.pcMode .sectionTabs [aria-pressed=true]{color:#eafffb!important;background:#155451!important}
.pcMode .pcStrip{scroll-margin-top:var(--pc-top,6px)}
.pcMode .pcStrip .pcHead button{flex-shrink:0}
.pcMode .pcStrip+.fistulaComparisonStages{clear:both}
.pcMode .pcComparison{float:none;width:100%}
.pcMode #real338,.pcMode #examples,.pcMode #cases,.pcMode #photos270{scroll-margin-top:0!important}
.pcMode .pcStrip+figure{margin-top:4px}
.pcMode .primary4-viewport,.pcMode .p10-stage,.pcMode .post7-gallery,.pcMode .fistula8-viewer{margin-top:2px!important}
.pcMode #real338>details.pcOptions{margin:0;padding:0}
.pcMode .pcOptions summary{cursor:pointer;padding:7px;color:#a6e9dc;font:13px system-ui}
@media(max-width:350px){.pcStrip{font:13px/1.2 system-ui}.pcStrip strong{font-size:14px}}
@media(min-width:650px) and (max-height:520px){
 .pcStrip.pcFirst:not(.pcComparison){float:left;width:46%;margin-right:1%;margin-top:0}
 .pcStrip.pcFirst:not(.pcComparison)+*{display:flow-root;width:53%;box-sizing:border-box}
 .pcStrip.pcFirst+*+*{clear:both}
}
`;
const short=s=>String(s||'').replace(/\bEAS\b/g,'наружный сфинктер (EAS)').replace(/\bIAS\b/g,'внутренний сфинктер (IAS)').split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z])/)[0];
const txt=v=>typeof v==='string'?v:'';
function reportParts(v){
 if(Array.isArray(v))return v;
 const str=txt(v).replace(/^Описание\s*[:.]\s*/i,'');
 return str.split(/\s*(?:Заключение|Вывод)\s*[:.]\s*/i)
}
export function keepProstate(id,frame,pair=-1){
 const u=new URL(location.href);
 u.searchParams.set('case338',id);u.searchParams.set('frame',String(Math.max(0,frame)));
 if(pair>=0)u.searchParams.set('pair',pair);else u.searchParams.delete('pair');
 if(u.href!==location.href)history.replaceState(history.state,'',u)
}
export function foldOptions(host,controls){
 const box=el('details');box.className='pcOptions';box.append(el('summary','Все группы и примеры'));
 controls[0].before(box);box.append(...controls);return box
}
export function pelvicCase(host,c,kind,config={}){
 if(!host||!c)return;
 if(!document.getElementById('pelvicStyle')){
  const sheet=el('style',style);sheet.id='pelvicStyle';document.head.append(sheet)
 }
 document.body.classList.add('pcMode');
 host.querySelector(':scope > .pcStrip')?.remove();
 const [context,distinction,trap,prompt]=guides[kind];
 const items=config.items||[],list=(pairs[kind]||'').split('|').map(x=>x.split(' ')).find(x=>x.includes(c.id));
 const peer=items.find(r=>r.id===list?.[(list.indexOf(c.id)+1)%list.length]);
 const sign=c.finding||c.sign||c.why||config.sign||c.title;
 const diff=c.boundary||c.check||c.rule||distinction;
 const caution=c.trap||c.limit||c.tip||trap;
 const prefix=({primary:'p',rp:'pp',rt:'pp',comp:'pp',rect:'r',crt:'rr',postop:'rr',surveillance:'rr',bladder:'b',urethra:'u',fistula:'f',testis:'s',presacral:'sac'})[kind];
 const target=({'rect/t3-mrf':'r-intramural-t2','postop/rec-02':'rr-anatomy-15','testis/epidermoid':'ext-seminoma'})[kind+'/'+c.id]||(peer&&prefix+'-'+peer.id);
 const reference=target&&atlasCases.find(x=>x.id===target);
 const ref=kind==='sinus'?peer?.frames?.[0]:reference&&material(atlasCases,target,leadFrame);
 diagnostic(host,{caseId:c.id,sign,peerSign:reference?.finding||reference?.sign,title:reference?.title||peer?.title,frame:ref,axis:diff,limit:caution});
 const parts=reportParts(config.report||c.report);
 const scope=location.pathname.endsWith('perianal-cases.html')?'fistula':
  location.pathname.endsWith('prostate-comparisons.html')?'primary':kind;
 const sample=worked423(scope,c.id,{description:parts[0],conclusion:parts[1]});
 const notice=scope==='fistula'?'По материалам выбранной публикации.':config.notice;
 let active={...sample,title:c.title,notice:sample.notice||notice};
 let tab=0;
 const root=el('div'),head=el('div'),bar=el('div'),body=el('div'),title=el('span',config.label||context);
 bindViewer221(root,c.id,active);
 root.className='pcStrip';root.dataset.case=c.id;root.dataset.kind=kind;
 head.className='pcHead';bar.className='pcBar';body.className='pcBody';
 title.append(el('strong',c.title));head.append(title);root.append(head,bar,body);
 const image=config.image||host.querySelector('.primary4-viewport,.p10-viewer,.post7-gallery,.rectal6-stage,.fistula8-viewer,.u9stage,.u9scheme');
 if(image?.parentElement===host){image.before(root);root.classList.add('pcFirst')}else host.prepend(root);
 const jump=()=>{
  const tabs=document.querySelector('.sectionTabs');
  const top=tabs&&getComputedStyle(tabs).position==='sticky'?tabs.offsetHeight:0;
  root.style.setProperty('--pc-top',top+6+'px');
  root.scrollIntoView({block:'start',behavior:'instant'})
 };
 if(kind==='quality'||config.image?.classList.contains('clinicalGallery')){
  root.classList.add('pcComparison')
 }
 const pick=()=>{const target=config.picker;if(!target)return;
  const details=target.closest('details');if(details)details.open=true;
  target.scrollIntoView({block:'center'});target.focus({preventScroll:true})
 };
 if(config.picker)head.append(button('Выбор',pick));
 const show=i=>{
  tab=i;
  [...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  body.replaceChildren();body.classList.toggle('pcBrief',i===0);root.classList.toggle('pcFirst',!i&&image?.parentElement===host);
  if(!i){
   if(config.missing)body.append(el('small','Только учебная схема · клинического снимка нет'));
   for(const [label,value] of [['Признак',sign],['Отличие',diff],['Ловушка',caution]]){
    const p=el('p');p.append(el('b',label+' · '),short(value));body.append(p)
   }
  }else if(i===1){
   body.append(el('strong',c.title),el('p',sign),el('p',diff),el('p',caution));
   if(peer){
    body.append(el('strong','Сопоставить · '+peer.title),el('p',peer.sign||peer.finding||peer.why||peer.title),el('p',peer.boundary||peer.trap||peer.rule||peer.tip||peer.limit||''));
    const u=new URL(location.href);
    const key={surveillance:'postCase',primary:'case338',rp:'case338',rt:'case338',comp:'case338',bladder:'urinaryCase',urethra:'urinaryCase',rect:'case252',crt:'postCase',postop:'postCase',fistula:'case252',sinus:'case270',presacral:'presacralCase'}[kind];
    if(key){
     for(const k of ['pair','category','scenario','lessonVariant','topic10'])u.searchParams.delete(k);
     u.searchParams.set(key,peer.id);u.searchParams.set('frame',String(config.initial?.(peer)||0));
     u.hash=({primary:'real338',rp:'real338',rt:'real338',comp:'real338',bladder:'examples',urethra:'examples',sinus:'photos270',presacral:'presacralCases'})[kind]||'cases';
     body.append(link('Открыть сравниваемый пример',page+u.search+u.hash))
    }
   }
   const routes=stages[kind]||(['rp','rt','adt','comp'].includes(kind)?[['Первичное исследование','prostate-cancer.html?case338=esur-pz3&frame=0#real338'],...stages.primary]:['crt','postop','surveillance'].includes(kind)?[['До лечения','rectal-cancer.html?case252=t3b-depth&tab252=cases#cases'],...stages.rect]:[]);
   if(!peer&&distinction!==diff)body.append(el('p',distinction));
   if(!peer&&trap!==caution)body.append(el('p',trap));
   const nav=el('div');nav.className='pcRoutes';
   for(const [name,url] of routes){
    const target=new URL(url,location.href);
    if(target.pathname===location.pathname&&[c.id,peer?.id].filter(Boolean).some(id=>[...target.searchParams.values()].includes(id)))continue;
    nav.append(link(name,url))
   }
   body.append(nav);
  }else{
   const desc=i===2;
   const {description,conclusion:end}=active;
   if(!appendCasePair(body,c.title,description,end&&end.length<6?c.title+' · '+end:end,c.id,active.notice,active.refs))
    body.append(el('strong',c.title),el('p',sign));
   if(!desc)body.append(el('p',trap));
   if(c.panels?.some(f=>f.method==='КТ'))body.append(el('small','В подборке есть КТ. Уточните метод выбранной панели.'));
   if(kind==='fistula'&&scope!=='fistula')body.append(el('small','Часы и классификации относятся к условному примеру.'));

  }
  if(i)body.append(button('К ориентирам и снимкам',()=>{show(0);jump()}))
 };
 bar.append(...[config.missing?'Схема':'Снимки','Отличия','Описание','Заключение'].map((name,i)=>button(name,()=>{show(i);jump()})));
 host.querySelector(':scope > .pcCompareBelow')?.remove();
 if(peer&&!ref&&diff&&image?.parentElement===host&&!config.missing){
  const below=button('Отличия и ограничения',()=>{show(1);jump()});
  below.className='pcCompareBelow';
  const after=image.nextElementSibling;
  const anchor=after?.matches('.primary4-paging,.u9bar,.rectal6-page')?after:image;
  anchor.after(below)
 }
 show(0);
 queueMicrotask(()=>{
  if(!root.isConnected||config.missing||kind==='quality')return;
  const plate=host.querySelector('.case-scheme,.post5-scheme,.rectal6-scheme,.u9scheme');
  if(!plate)return;
  let end=plate;
  while(end.parentElement!==host&&end.parentElement.childElementCount===1)end=end.parentElement;
  const extra=following(end);
  if(end.parentElement!==host&&end.parentElement.parentElement===host)extra.push(...following(end.parentElement));
  const compare=host.querySelector(':scope > .pcCompareBelow');
  if(compare)extra.push(compare);
  // Keep the tract, classification and navigation together. Preserve phase and timepoint controls.
  const special=c.id==='bcg-gp'||kind==='fistula'||kind==='followup'||kind==='sinus';
  if(!special)extra.push(...host.querySelectorAll(':scope > .primary4-jumps,:scope > .primary4-caption,:scope > .post5-caption,:scope > .u9caption,:scope > .rectal6-jumps'));
  const keep='.tractModel,.fistula8-jumps,.warning,.rectal-comparison,.post7-normal,.rectal-case-jumps,.pcStrip';
  foldCase(host,end,extra.filter(n=>!n.matches(keep)),c.id);
 });
 if(!document.body.dataset.pcStarted&&!new URLSearchParams(location.search).has('postCompare')&&location.hash&&['#cases','#followup','#vaginal','#examples','#real338','#photos270','#presacralCases','#stage10Topics','#stage10PresacralTopics','#case305-'+c.id].includes(location.hash)&&(!config.anchor||location.hash===config.anchor)&&(!(location.hash==='#followup'||location.hash==='#vaginal')||host.closest(location.hash))){
  document.body.dataset.pcStarted='1';
  const position=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{if(root.isConnected&&root.offsetHeight)jump();
   else if(location.hash==='#cases'){
    const active=document.querySelector('#cases .pcStrip');
    if(active?.offsetHeight){
     const tabs=document.querySelector('.sectionTabs');
     active.style.setProperty('--pc-top',((tabs?.offsetHeight||0)+6)+'px');active.scrollIntoView({block:'start'})
    }
   }}));
  if(document.readyState==='complete')position();else window.addEventListener('load',position,{once:true})
 }
 return panel=>{
  active={...sample,title:c.title,notice:sample.notice||notice,...panel};
  bindViewer221(root,c.id,active);
  if(tab>=2)show(tab);
 };
}
