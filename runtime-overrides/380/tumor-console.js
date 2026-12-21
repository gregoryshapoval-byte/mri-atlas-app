import {review as foldCase, revealReview} from './clinical-review.js';
import {isStage8Page,stage8Report,stage8Practical,stage8Anatomy,stage8Related} from './brain-stage8-console.js';
import {isStage7Page,stage7Report,stage7Practical,stage7Anatomy,stage7Related} from './atrophy-csf-console.js';
import {isInfectionPage,infectionReport,infectionPractical,infectionAnatomy,infectionRelated} from './infection-console.js';
import {isVascularPage,vascularReport,vascularPractical,vascularRelated} from './vascular-console.js';
import {isWhiteMatterPage,whiteMatterReports,whiteMatterAnatomy,whiteMatterRelated,whiteMatterPractical,whiteMatterIcon} from './white-matter-console.js';
import {isFollowupPage,followupReports} from './followup-console.js';
// Reusable fixed-frame clinical workflow; no new diagnostic inference.
const pages = new Set(['glioblastoma','meningioma','diffuse-gliomas','sellar','vestibular','cns-lymphoma','ependymal','pilocytic','craniopharyngioma','glioneuronal','hemangioblastoma','neurocytoma','brain-oncology247','brain-tumor-cases','brain-metastases','brain-mimics331','brain-cortical330']);
export const tumorConsoleEnabled = page => pages.has(page)||isFollowupPage(page);
const fileFor = page => page==='brain-oncology247'?'brain-oncology-reference327.html':page+'.html';
const e = (tag,text,cls) => {const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
function button(text,fn){const n=e('button',text);n.type='button';n.onclick=fn;return n}
function link(text,href){const n=e('a',text);n.href=href;return n}
export function reveal(target){revealReview(target);if(!target)return;for(let n=target;n;n=n.parentElement){if(n.tagName==='DETAILS')n.open=true;}target.scrollIntoView({block:'start'});}
export function installTumorConsole(root) {
  root.classList.add('tumorConsole');
  if(!document.querySelector('link[data-tumor-console]')){
    const css=e('link');css.rel='stylesheet';css.href='tumor-console.css';css.dataset.tumorConsole='';document.head.append(css);
  }
}
// Each listed frame has the exact original structure point; these are reference
// anatomy examples, not spatial registration of the clinical patient.
export const anatomyTargets = {
 trigeminal:['Тройничный нерв (V)','ax',95,7033],facial:['Лицевой нерв (VII)','ax',101,7135],
 vestibulocochlear:['Преддверно-улитковый нерв (VIII)','ax',103,7159],glossopharyngeal:['Языкоглоточный нерв (IX)','ax',112,7173],
 pallidum:['Бледный шар','ax',62,6840],mammillary:['Сосцевидное тело','ax',76,6339],
 tonsil:['Миндалина мозжечка','cor',105,6295],aqueduct:['Водопровод мозга','sag',1,6221],
 pineal:['Шишковидная железа','cor',89,3837],putamen:['Скорлупа','ax',63,6838],
 midbrain:['Средний мозг','sag',7,5812],cisterna:['Большая затылочная цистерна','sag',6,5641],
 optic:['Зрительный нерв','cor',37,7024],
 frontal:['Лобная доля','ax',43,6553],parietal:['Теменная доля','ax',45,6566],
 temporal:['Височная доля','ax',83,6579],callosal:['Тело мозолистого тела','sag',9,6642],genu:['Колено мозолистого тела','sag',9,6641],splenium:['Валик мозолистого тела','sag',9,6643],
 cerebellum:['Задняя доля мозжечка','ax',107,6274],pituitary:['Задняя доля гипофиза','cor',59,3834],
 fourth:['IV желудочек','ax',102,6099],lateral:['Передний рог бокового желудочка','ax',56,6671],
 dura:['Твёрдая мозговая оболочка','ax',66,5620],cpa:['Мостомозжечковый угол','ax',111,5980],
 pons:['Мост','ax',96,5819],thalamus:['Таламус','ax',62,6328],
 hippocampus:['Гиппокамп','ax',79,6760],third:['III желудочек','ax',65,6348],
};
const siteRules = [
 [/мозолист|калл[её]з|splenium|genu/i,'callosal'],[/мостомозжеч|\bММУ\b|вестибулярн.*шванном/i,'cpa'],
 [/IV желудоч|четверт[ыо]й желудоч|fourth/i,'fourth'],[/III желудоч|третий желудоч/i,'third'],
 [/мозжеч|cerebell/i,'cerebellum'],[/гипофиз|гипофизар|селляр|pitnet|knosp/i,'pituitary'],
 [/таламус|таламическ/i,'thalamus'],[/понтин|\bмост[аеу]?\b/i,'pons'],
 [/лобн|frontal/i,'frontal'],[/теменн|parietal/i,'parietal'],[/височн|temporal/i,'temporal'],
 [/гиппокамп/i,'hippocampus'],[/боков.*желудоч|нейроцитом/i,'lateral'],
 [/дуральн|пахименинг|тв[её]рд.*оболоч|менингиом/i,'dura']
];
export function anatomyFor(page,entry) {
  if(isStage8Page(page))return anatomyTargets[stage8Anatomy(page,entry)];
  if(isStage7Page(page))return anatomyTargets[stage7Anatomy(page,entry)];
  if(isInfectionPage(page))return anatomyTargets[infectionAnatomy(entry)];
  if(isWhiteMatterPage(page))return whiteMatterAnatomy[entry.id];
  if(isVascularPage(page)){
    const site=page==='stroke'&&(/^(ischemia-[0-3]|series-watershed|hyper-[0-4]|series-hyper)$/.test(entry.id))?'frontal':page==='vascular-malformations'&&(/^tel-\d|^series-tel$/.test(entry.id))?'pons':page==='venous-aneurysm-sah'&&entry.id==='pattern-7-1'?'thalamus':page==='vascular-malformations'&&/^dva-cerebellum-/.test(entry.id)?'cerebellum':null;
    return site?anatomyTargets[site]:undefined;
  }
  const text=[entry.id,entry.title,entry.note].filter(Boolean).join(' ');
  if(entry.id==='gbm-multiple')return anatomyTargets.thalamus;
  if(/колено мозолист|gbm-genu/i.test(text))return anatomyTargets.genu;
  if(/валик[а]? мозолист|gbm-splenium/i.test(text))return anatomyTargets.splenium;
  const matched=siteRules.find(([re])=>re.test(text));
  if(matched)return anatomyTargets[matched[1]];
  if(/внутрижелудоч|intraventric/i.test(text))return undefined;
  const defaults={sellar:'pituitary',vestibular:'cpa',meningioma:'dura',neurocytoma:'lateral',craniopharyngioma:'pituitary'};
  return anatomyTargets[defaults[page==='brain-tumor-cases'?entry.condition:page]];
}
export function normalURL(target,returnPath) {
 const [,series,frame,point]=target;
 const params=new URLSearchParams({set:'multiplanar',series,frame:String(frame+1),point:String(point),returnCase:returnPath});
 return 'brain.html?'+params.toString();
}
export const reportExamples = {
 ...followupReports,
 'gbm-henriksen-fig10':['В некротической полости очага сигнал на ДВИ b1000 снижен, на карте ИКД повышен.','Представленные карты соответствуют облегчённой диффузии в некротической полости. В публикации — глиобластома; по двум картам тип опухоли не устанавливается.'],
 gbm:['В левой лобной доле определяется образование с неоднородным контрастным усилением.','В публикации — глиобластома. Представленные исследовательские карты не заменяют рутинную оценку ИКД.'],
 'gbm-multiple':['В правом полушарии множественные внутримозговые образования, в том числе в правой лобной доле и глубокой перивентрикулярной области с вовлечением таламуса.','Множественное опухолевое поражение правого полушария. В публикации — мультифокальная глиобластома.'],
 'gbm-genu':['Объёмное поражение с центром в колене мозолистого тела распространяется в обе лобные доли; дополнительный очаг в правой верхней лобной извилине.','Опухолевое поражение мозолистого тела и обоих полушарий по типу «бабочки» с дополнительным очагом. В публикации — глиобластома.'],
 'gbm-splenium':['Образования в правой височно-оперкулярной области и в области валика мозолистого тела с распространением в оба полушария; по описанию авторов — периферическое усиление и кистозно-некротический компонент последнего очага.','Мультифокальное опухолевое поражение с вовлечением мозолистого тела. В публикации — глиобластома.'],
 'gbm-cerebellum':['Внутримозговое образование левой гемисферы мозжечка с распространением в левую мозжечковую ножку и ствол мозга.','Опухолевое поражение левой гемисферы мозжечка с распространением на ствол. В публикации — глиобластома.'],
 'met-1-series':['В правой теменной доле кольцевидно усиливающийся очаг с выраженным перифокальным вазогенным отёком. В публикации по ДВИ нет центрального ограничения; карта ИКД в наборе отсутствует.','Кольцевидно усиливающееся образование правой теменной доли, в источнике расценено как метастаз рака лёгкого.'],
 'met-2-series':['Кольцевидно усиливающийся очаг в мозжечке с перифокальным отёком и масс-эффектом на IV желудочек. Боковые желудочки расширены, без описанного авторами трансэпендимального отёка. Дополнительный усиливающийся очаг в мосту.','Метастатическое поражение мозжечка (подтверждено в источнике); дополнительный очаг в мосту предположительно метастатический.'],
 'met-3-series':['Множественные контрастирующиеся образования; в левой лобной области геморрагический очаг с вазогенным отёком, остальные очаги не демонстрируют аналогичного сигнала на T2*.','Множественное метастатическое поражение с геморрагическим компонентом одного очага; в источнике мелкоклеточный рак лёгкого.'],
 'met-1-01':['В правой теменной доле определяется очаг с кольцевидным контрастным усилением.','Кольцевидно усиливающееся образование правой теменной доли; в публикации расценено как метастаз рака лёгкого.'],
 'met-6-11':['По правой теменной конвекситальной поверхности определяется дуральный метастатический очаг по данным публикации.','Дуральное поражение правой теменной области; в источнике — метастаз.'],
 'met-7-11':['Определяется лептоменингеальное контрастное усиление.','Лептоменингеальное поражение; в публикации метастатическая природа подтверждена исследованием ликвора.'],
};
const related = {
 ...whiteMatterRelated,
 ...vascularRelated,
 ...infectionRelated,
 ...stage7Related,
 ...stage8Related,
 'glioma-followup':[['Первичная глиобластома','glioblastoma.html'],['Метастазы после лечения','brain-metastases-followup.html'],['Навигатор после лечения','brain-oncology247.html?n_treatment=treated']],
 'brain-metastases-followup':[['Метастазы до лечения','brain-metastases.html'],['Глиомы после лечения','glioma-followup.html'],['Навигатор после лечения','brain-oncology247.html?n_treatment=treated']],
 glioblastoma:[['Метастазы','brain-metastases.html?condition306=single'],['Абсцесс','brain-mimics331.html?condition306=abscess'],['Опухолевидная демиелинизация','brain-mimics331.html?condition306=tdl'],['Лимфома ЦНС','cns-lymphoma.html?condition306=solid']],
 meningioma:[['Дуральный метастаз','brain-metastases.html?condition306=dural'],['Пахименингит','brain-mimics331.html?condition306=pachy']],
 'diffuse-gliomas':[['Глиобластома','glioblastoma.html'],['Демиелинизация','brain-mimics331.html?condition306=tdl']],
 sellar:[['Краниофарингиома','craniopharyngioma.html'],['Менингиома','meningioma.html']],
 vestibular:[['Менингиома ММУ','meningioma.html?condition306='+encodeURIComponent('Менингиома мостомозжечкового угла')],['Эпидермоид','brain-cysts.html']],
 'cns-lymphoma':[['Глиобластома','glioblastoma.html'],['Токсоплазмоз','brain-mimics331.html?condition306=toxoplasmosis']],
 ependymal:[['Нейроцитома','neurocytoma.html'],['Метастаз в желудочке','brain-metastases.html?condition306=ventricle']],
 pilocytic:[['Гемангиобластома','hemangioblastoma.html'],['Метастазы','brain-metastases.html']],
 craniopharyngioma:[['Опухоли гипофиза','sellar.html']],
 glioneuronal:[['Корковые имитаторы','brain-cortical330.html']],
 hemangioblastoma:[['Пилоцитарная астроцитома','pilocytic.html?condition306=cyst'],['Метастазы','brain-metastases.html']],
 neurocytoma:[['Эпендимарные опухоли','ependymal.html'],['Внутрижелудочковые метастазы','brain-metastases.html?condition306=ventricle']],
 'brain-metastases':[['Глиобластома','glioblastoma.html'],['Абсцесс','brain-mimics331.html?condition306=abscess'],['Менингиома','meningioma.html']],
 'brain-mimics331':[['Глиобластома','glioblastoma.html'],['Метастазы','brain-metastases.html'],['Лимфома ЦНС','cns-lymphoma.html']],
};
function navigationToCase(page,entry,index) {
  const url=new URL(fileFor(page),location.href);url.searchParams.set('condition306',entry.condition);url.searchParams.set('case306',entry.id);url.searchParams.set('panel306',String(index+1));url.hash=page==='chiari'?'cases':'neuro306';
  const current=new URL(location.href);
  if(current.pathname===url.pathname)for(const key of ['wmCompare','vascularCompare','infectionCompare','stage7Compare','stage8Compare'])if(current.searchParams.has(key))url.searchParams.set(key,current.searchParams.get(key));
  return url.pathname.split('/').pop()+url.search+url.hash;
}
export function casePanelFromLocation(entry) {
 const url=new URL(location.href);
 if(url.searchParams.get('case306')!==entry.id)return 0;
 const n=Number(url.searchParams.get('panel306'));return Number.isInteger(n)&&n>=1&&n<=entry.panels.length?n-1:0;
}
export function saveTumorPanel(entry,index) {
 const url=new URL(location.href);
 url.searchParams.set('case306',entry.id);url.searchParams.set('panel306',String(index+1));
 // Keep the topic/condition that the viewer has already set.
 history.replaceState(history.state,'',url);
}
// Decorative, never a diagnostic schematic. Shared neutral glyph for unclassified patterns.
export function clinicalPatternIcon(page,id){
  if(id==='all')return whiteMatterIcon('all');
  if(/демиел|tdl|demyel/iu.test(id))return whiteMatterIcon('tdl');
  if(/имит|mimic|differ|comparison/iu.test(id))return whiteMatterIcon('mimics');
  if(/кров|blood|hemorr/iu.test(id))return whiteMatterIcon('microbleeds');
  const geometry=/ventric|желудоч|csf/iu.test(id)?'<path d="M12 9v12l12 8 12-8V9M24 29v10"/><circle cx="24" cy="27" r="5"/>':/multiple|множеств/iu.test(id)?'<circle cx="14" cy="17" r="5"/><circle cx="33" cy="15" r="3"/><circle cx="29" cy="33" r="6"/>':/necrosis|некроз|cyst|кист/iu.test(id)?'<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="7" stroke-dasharray="3 3"/>':'<path d="M24 7C12 3 5 14 8 27c2 13 9 16 16 10 7 6 14 3 16-10C43 14 36 3 24 7v30"/><circle cx="30" cy="21" r="6"/>';
  return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="12" fill="#101d2b"/><g fill="none" stroke="#e2a9cf" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+geometry+'</g></svg>');
}
export function clearCaseToolbar(root){
 if(root._tumorSwipeClick){root.removeEventListener('click',root._tumorSwipeClick,true);root._tumorSwipeClick=null;}
 root.onkeydown=root.ontouchstart=root.ontouchmove=root.ontouchend=root.ontouchcancel=null;
 root.removeAttribute('tabindex');root.removeAttribute('aria-label');
}
export function buildCaseToolbar(root,entry,onChange,initial=0) {
 clearCaseToolbar(root);
 let index=initial;
 const nav=e('div','','tumorFrameNav');
 const previous=button('‹',()=>go(index-1));previous.setAttribute('aria-label','Предыдущий кадр');
 const count=e('span');count.setAttribute('aria-live','polite');
 const next=button('›',()=>go(index+1));next.setAttribute('aria-label','Следующий кадр');
 nav.append(previous,count,next);
 function update(i){index=i;count.textContent='Кадр '+(i+1)+' / '+entry.panels.length;previous.disabled=i===0;next.disabled=i===entry.panels.length-1;}
 function go(i){if(i>=0&&i<entry.panels.length)onChange(i);}
 update(initial);
 root.tabIndex=0;root.setAttribute('aria-label','Опубликованные МР-кадры. Стрелками можно перелистывать.');
 root.onkeydown=ev=>{if(ev.target!==root||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(ev.key))return;ev.preventDefault();go(index+(['ArrowRight','ArrowDown'].includes(ev.key)?1:-1));};
 // Discrete published panels, not contiguous DICOM slices. Swipes move one panel.
 let start=null,suppressClick=false;
 if(root._tumorSwipeClick)root.removeEventListener('click',root._tumorSwipeClick,true);
 root._tumorSwipeClick=ev=>{if(suppressClick){ev.preventDefault();ev.stopPropagation();suppressClick=false;}};
 root.addEventListener('click',root._tumorSwipeClick,true);
 root.ontouchstart=ev=>{suppressClick=false;start=ev.touches.length===1?[ev.touches[0].clientX,ev.touches[0].clientY]:null;};
 root.ontouchmove=ev=>{if(ev.touches.length!==1)start=null;};
 root.ontouchcancel=()=>{start=null;suppressClick=false;};
 root.ontouchend=ev=>{if(!start||!ev.changedTouches.length)return;const t=ev.changedTouches[0];const dx=t.clientX-start[0],dy=t.clientY-start[1];start=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){suppressClick=true;go(index+(dx<0?1:-1));}};
 return {nav,update};
}
export function makeCaseTools(page,entry,{scheme,comparison,timeline,reference,readIndex=()=>0}={}) {
 const section=e('section','','tumorCaseTools');
 const shortcuts=e('nav','','tumorShortcuts');shortcuts.setAttribute('aria-label','Быстрые действия');
 const study=e('section','','tumorCaseStudy');
 const heading=e('h3','Разбор случая и пример описания');
 const source=e('p',(isWhiteMatterPage(page)||isVascularPage(page)||isInfectionPage(page)||isStage7Page(page)||isStage8Page(page))?'Учебный разбор по опубликованным панелям, не полный протокол исследования. Этиологический диагноз и категория по одной иллюстрации не устанавливаются.':'Учебный разбор по доступным опубликованным панелям; не полный протокол исследования. Заключение не устанавливает гистологию по МРТ.');
 source.className='tumorMuted';
 const report=e('details');report.append(e('summary','Описание и заключение по кадрам'));
 const explicit=isWhiteMatterPage(page)?whiteMatterReports[entry.id]:isVascularPage(page)?vascularReport(page,entry):isInfectionPage(page)?infectionReport(entry):isStage7Page(page)?stage7Report(page,entry):isStage8Page(page)?stage8Report(page,entry):reportExamples[entry.id];
 if(explicit){
   study.dataset.viewer221=entry.id;
   study.viewerReport221={id:entry.id,sample:{title:entry.title,description:explicit[0],conclusion:explicit[1],notice:"Учебный пример по выбранной серии."}};
   report.append(e('h4','Описание'),e('p',explicit[0]),e('h4','Заключение (учебный пример)'),e('p',explicit[1]));
 }else{
   const notes=[...new Set([entry.note,...entry.panels.map(p=>p.note)].filter(Boolean))];
   report.append(e('h4','Описание · доступные сведения из подписей'));
   if(notes.length)report.append(...notes.map(n=>e('p',n)));
   else report.append(e('p','В наборе нет достаточного описания видимых находок. Полноценное заключение по этим панелям не составляется.'));
   report.append(e('h4','Случай в публикации'),e('p',entry.title));
 }
 const check=e('details');check.append(e('summary','Работа на 1,5 Т'),e('p','Сопоставляйте только реально выполненные серии. Если исследовательская карта или нужная последовательность отсутствует, не заменяйте её другой картой и не делайте отрицательный вывод по отсутствующему признаку.'));
 if(isWhiteMatterPage(page))check.append(e('p',whiteMatterPractical(page,entry)));
 if(isVascularPage(page))check.append(e('p',vascularPractical(page,entry)));
 if(isInfectionPage(page))check.append(e('p',infectionPractical(entry)));
 if(isStage7Page(page))check.append(e('p',stage7Practical(page,entry)));
 if(isStage8Page(page))check.append(e('p',stage8Practical(page)));
 if(entry.trap)check.append(e('p',entry.trap));
 if(reference)check.append(button('Протокол и критерии выбранного паттерна',()=>{const r=reference();if(r){for(const d of r.querySelectorAll(':scope > details'))d.open=true;reveal(r);}}));
 shortcuts.append(button('Описание',()=>reveal(report)));
 const end=report.querySelectorAll('h4')[1];
 if(explicit&&end)shortcuts.append(button('Заключение',()=>reveal(end)));
 if(scheme)shortcuts.append(button('Схема',()=>reveal(scheme)));
 if(timeline)shortcuts.append(button(entry.id==='completion-mixed'?'Разные участки':'Динамика',()=>reveal(timeline)));
 if(comparison)shortcuts.append(button('Сравнение',()=>reveal(comparison)));
 const target=anatomyFor(page,entry);
 if(target){
   const normal=link('Норма · '+target[0],normalURL(target,navigationToCase(page,entry,readIndex())));
   normal.addEventListener('click',()=>normal.href=normalURL(target,navigationToCase(page,entry,readIndex())));
   shortcuts.append(normal);
 }
 const relatedNav=e('nav','','tumorShortcuts');
 const canonicalPage=page==='brain-tumor-cases'?entry.condition:page;
 if(page==='brain-tumor-cases'&&pages.has(canonicalPage)&&canonicalPage!==page)relatedNav.append(link('Профильный пример',entry.canonicalLink||fileFor(canonicalPage)));
 for(const [label,href] of related[canonicalPage]||[])relatedNav.append(link(label,href));
 if(relatedNav.childElementCount){study.append(e('h3','Смежные сравнения'),relatedNav);}
 const abbreviations=e('details');abbreviations.append(e('summary','Сокращения МРТ'),e('p','ДВИ (DWI) — диффузионно-взвешенные изображения; ИКД (ADC) — измеряемый коэффициент диффузии; FLAIR — серия с подавлением сигнала свободной жидкости; КУ — контрастное усиление; SWI — изображения, взвешенные по магнитной восприимчивости.'),link('Полный словарь','neuro-glossary299.html'));
 study.prepend(heading,source,report,check,abbreviations);
 if(timeline)section.append(timeline);
 if(scheme){scheme.open=true;section.append(scheme)}
 section.append(shortcuts,study);
 foldCase(section,shortcuts,[study],entry.id);
 return section;
}

const extraSchemes={
 glioblastoma:{multiple:['gbm-multiple.svg','Условное расположение нескольких очагов; схема паттерна, не маска пациента.'],cerebellar:['gbm-cerebellum.svg','Условная схема мозжечкового очага и направления распространения; не маска пациента.']},
 'brain-metastases':{ventricle:['met-ventricle.svg','Учебная схема внутрижелудочкового образования; не привязана к конкретной стороне или кадру.']}
};
export function appendTumorScheme(parent,page,condition,entry){
 let row=extraSchemes[page]?.[condition];
 if(page==='brain-metastases'&&entry&&/^met-2-/.test(entry.id))row=['met-posterior.svg','Условная схема: очаг мозжечка с масс-эффектом на IV желудочек, а не опухоль в его просвете.'];
 else if(page==='brain-metastases'&&condition==='ventricle'&&entry&&!/^(met-8-|exp34-iv-met)/.test(entry.id))row=null;
 if(!row)return false;
 const figure=e('figure'),img=e('img');img.src='tumor-schemes/'+row[0];img.alt=row[1];img.loading='lazy';
 img.width=420;img.height=row[0].startsWith('gbm-')?310:290;img.style.maxWidth='100%';img.style.height='auto';figure.append(img,e('figcaption',row[1]));parent.append(figure);return true;
}

