import {matching426} from './lessons426.js';
function topic426(page,entry){
 const condition=document.getElementById('condition306')?.value;
 return matching426(page,entry.id)||matching426(page,entry.condition)||matching426(page,condition);
}
import {linkedStudy} from './brain-linked-studies.js';
// Case and panel text stay with the native viewer. Never infer a negative finding from missing images.
const cues={
 'chiari-1':['Миндалину измеряйте от линии Мак-Рея. Стрелка на T1 указывает сиринкс.','При общем каудальном смещении мозга исключите гипотензию.','Степень опущения сама по себе не определяет симптомность.'],
 aqueduct1:['Проверьте просвет водопровода на тонких сагиттальных T2.','Сопоставьте размеры III и IV желудочков.','По одному срезу проходимость не установить.'],
 nph:['Тесные борозды у свода при расширенных сильвиевых щелях.','При атрофии борозды свода обычно тоже расширены.','Паттерн DESH требует сопоставления с клиникой.'],
 exvacuo:['Желудочки расширены вместе с бороздами.','При DESH ищите тесноту у свода.','Индекс Эванса сам по себе не определяет причину.'],
 'series-ccm2':['Неоднородное ядро с гипоинтенсивным ободком.','Сверьте структуру на T2 с выпадением сигнала на T2*.','Эффект blooming завышает размеры.'],
 'series-watershed':['Очаги в левой лобно-теменной водораздельной зоне.','Высокий DWI сопоставьте со снижением ИКД там же.','Изолированное повышение DWI возможно за счёт T2.'],
 'v-indentation':['Вдавление контура V нерва в месте прилежания сосуда.','При простом контакте контур нерва сохранён.','Проверьте в других плоскостях и сопоставьте со стороной боли.'],
 'v-contact-fiesta':['Сосуд прилежит к V нерву без явной деформации.','Смещение или вдавление поддерживает компрессию.','Контакт встречается и без симптомов.'],
 'gbm-henriksen-fig10':['В центре полости низкий сигнал на DWI, высокий на ИКД.','Сравните диффузию в центре и солидном компоненте.','Кольцевидное усиление не определяет гистологию.'],
 dwmh2:['Глубокие очаги начинают сливаться.','Отдельно оцените перивентрикулярные изменения.','Fazekas отражает выраженность изменений, а не их причину.'],
 pseudo:['Сопоставьте зону усиления с полем облучения и предыдущей МРТ.','Проверьте динамику без смены противоопухолевой терапии.','Раннее усиление после химиолучевой терапии неспецифично.'],
 progression:['Сопоставьте рост с наименьшими прежними размерами.','Учитывайте сроки лучевой терапии и дозу стероидов.','Эффект лечения может сочетаться с активной опухолью.']
};
const sets=[
 ['chiari','Линия Мак-Рея, положение миндалин, ствола и ликворные пространства','Уровень миндалин справа / слева ___ мм относительно линии Мак-Рея. Ликворные пространства ___. Ствол ___. Видимый отдел спинного мозга ___.'],
 ['csf-disorders|atrophy','Сопоставьте размеры желудочков с бороздами свода и сильвиевыми щелями','Желудочки ___. Борозды свода ___. Сильвиевы щели ___. Региональная атрофия ___.'],
 ['nvc310','Сопоставьте контакт с формой и ходом нерва','Нерв и сторона ___. Сегмент ___. Сосуд ___. Контакт ___. Деформация и калибр нерва ___.'],
 ['stroke|small-vessel|demyelination|toxic-hypoxic','Сверьте распределение очагов на T2/FLAIR и соответствие DWI и ИКД','Локализация, бассейн и размеры ___. T2/FLAIR ___. DWI и ИКД ___. Признаки крови ___.'],
 ['vascular-malformations|dural-av-fistula|venous-aneurysm-sah|moyamoya306|pacns306|rcvs306|vascular-mimics306','Сверьте исходные срезы и сосудистые реконструкции','Сторона и локализация ___. Сосуды ___. Характер и протяжённость изменений ___. Состояние паренхимы ___.'],
 ['glioma-followup|brain-metastases-followup','Сопоставьте с исходной МРТ с учётом дат и вида лечения','Лечение и даты ___. Сравнение с ___. Размеры ранее / сейчас ___. Усиление ___. T2/FLAIR ___. Диффузия и перфузия при наличии ___.'],
 ['brain-cysts|brain-infections|brain-mimics331','Сравните центр и периферию на FLAIR, DWI, ИКД и после контрастирования','Локализация и размеры ___. Содержимое ___. Стенка ___. Диффузия ___. Усиление ___. Масс-эффект ___.'],
 ['epilepsy|brain-clinical299|neurofibromatosis|brain-trauma','Сопоставьте обе стороны и проверьте признак в другой плоскости','Структура и сторона ___. Форма и объём ___. Сигнал по сериям ___. Сопутствующие изменения ___.'],
 ['','Определите эпицентр, границы и характер усиления по доступным сериям','Эпицентр ___. Размеры ___ × ___ × ___ мм. Структура ___. Усиление ___. Диффузия ___. Отёк и масс-эффект ___.']
];
const node=(tag,text='')=>{const el=document.createElement(tag);el.textContent=text;return el};
const action=(text,fn)=>{const b=node('button',text);b.type='button';b.onclick=fn;return b};
// Stage descriptions are independent teaching examples, never a serial study.
function bloodLesson(page,entry){
 if(page!=='stroke')return;
 const stages={
  'blood-super':['Внутримозговой очаг изоинтенсивен на Т1-ВИ и гиперинтенсивен на Т2-ВИ, по периферии эффект магнитной восприимчивости.','Сигнальные характеристики могут соответствовать сверхострой гематоме.'],
  'blood-acute':['В веществе мозга гематома с преимущественно изоинтенсивным сигналом на Т1-ВИ и низким сигналом на Т2-ВИ, с выраженным эффектом магнитной восприимчивости.','МР-картина острой внутримозговой гематомы.'],
  'blood-early':['Содержимое гематомы гиперинтенсивно на Т1-ВИ и преимущественно гипоинтенсивно на Т2-ВИ.','Сигнальные характеристики гематомы соответствуют ранней подострой стадии.'],
  'blood-late':['Содержимое гематомы гиперинтенсивно на Т1- и Т2-ВИ. По периферии низкосигнальный ободок.','Картина поздней подострой стадии внутримозговой гематомы.'],
  'blood-chronic':['В веществе мозга полость с жидкостным сигналом и стойким гипоинтенсивным ободком на Т2*-ВИ.','Хронические постгеморрагические изменения с отложением гемосидерина.'],
  'transformation':['В зоне ишемических изменений в сосудистом бассейне видны петехиальные включения с эффектом магнитной восприимчивости.','Геморрагическая трансформация ишемического инфаркта.']
 };
 const causes={
  avm:['В зоне кровоизлияния клубок извитых сосудов с выпадением сигнала от быстрого кровотока.','Возможна артериовенозная мальформация. Для уточнения ангиоархитектоники требуется сосудистое исследование.'],
  cav:['Очаг с неоднородным ядром из продуктов крови разной давности и гипоинтенсивным гемосидериновым ободком.','МР-картина характерна для кавернозной мальформации.'],
  met:['Внутримозговой узел с геморрагическим компонентом и перифокальным вазогенным отёком.','При известном опухолевом процессе подозрение на геморрагический метастаз.']
 };
 const pair=entry.condition==='blood-other'?causes[entry.id.split('-')[0]]:stages[entry.condition];
 if(pair)return {title:entry.title,description:pair[0],conclusion:pair[1],notice:'Учебный пример по теме. Срок кровоизлияния ориентировочный. Это не описание отдельного кадра.'};
}
function reading(root,entry,index){
 const dialog=node('dialog');dialog.className='brainReading';
 dialog.setAttribute('aria-label','Описание и заключение');
 const page=location.pathname.split('/').pop().replace('.html','');
 const study=linkedStudy(page,entry,index);
 const titles=[...root.querySelectorAll('.tumorCaseStudy > details > h4')];
 const parts=['Описание','Заключение'].map(label=>{
  const heading=titles.find(h=>h.textContent.startsWith(label));
  const lines=[];
  for(let el=heading?.nextElementSibling;el?.tagName==='P';el=el.nextElementSibling)lines.push(el.textContent);
  return lines.join(' ');
 });
 // Use one source for both fields. Never borrow an impression from a different case.
 const lesson=!study&&!parts[1]&&(bloodLesson(page,entry)||topic426(page,entry));
 const pair=study?study.report:lesson?[lesson.description,lesson.conclusion]:parts;
 const notice=study?'Учебный пример по всей серии':lesson?lesson.notice:parts[1]?'Учебный пример':'Из подписей к снимкам';
 dialog.append(action('Закрыть',()=>dialog.close()),node('h3','Описание и заключение'),node('strong',entry.title),
  node('p',notice),node('h4','Описание'),node('p',pair[0]||entry.note||'Недостаточно данных.'),
  node('h4','Заключение'),node('p',pair[1]||'Отдельного заключения к этим кадрам нет.'));
 if(!pair[1]&&entry.trap)dialog.append(node('p',entry.trap));
 if(study){
  const link=node('a','Открыть серию на этом кадре');link.href=study.url;link.style.color='#95e7db';
  dialog.append(link)
 }
 dialog.onclose=()=>dialog.remove();document.body.append(dialog);dialog.showModal()
}
export function brainDesk(root,page,entry,index,shot,compare,cases,figure){
 root.querySelector('.brainBrief')?.remove();
 if(!entry)return;
 if(!root.classList.contains('brainWorkbench')){
  root.classList.add('brainWorkbench');document.body.classList.add('brainDesk');
  const css=node('style',styles);document.head.append(css);
 }
 const panel=entry.panels[index],box=node('section');box.className='brainBrief';
 // Re-evaluate the exact native case on every frame change and dialog opening.
 box.currentStudy425=()=>{
  const linked=linkedStudy(page,entry,index);
  const study=[...root.querySelectorAll('.tumorCaseStudy')].find(n=>n.viewerReport221?.id===entry.id);
  if(linked)return {id:entry.id,sample:{title:entry.title,description:linked.report[0],conclusion:linked.report[1],notice:'Учебный пример по всей серии.'}};
  if(study&&(study.viewerReport221?.sample||study.viewerReport221?.normal))return study.viewerReport221;
  const sample=bloodLesson(page,entry)||topic426(page,entry);
  if(sample)return {id:entry.id,sample};
  return {id:entry.id,missing:true,title:entry.title,caption:panel.note||entry.note};
 };
 const [,diff]=sets.find(([keys])=>!keys||keys.split('|').includes(page));
 const cue=entry.difference?[null,entry.difference,entry.trap]:cues[entry.id]||[];
 const specific=entry.id==='chiari-1'&&index===1?'Сопоставьте нижние полюса обеих миндалин на корональном срезе.':entry.id==='pseudo'&&index===0?'Дооперационная МРТ. Уточните дату завершения лучевой терапии.':cue[0];
 const sign=panel.note||entry.note||entry.title;
 const rows=[specific||sign,cue[1]||diff,cue[2]||entry.trap||'Оценка ограничена опубликованными кадрами. Сверьте полный набор серий.'];
 const details=node('details'),summary=node('summary');
 for(const [i,label] of ['Признак','Отличие','Ловушка'].entries()){
  const line=node('span');line.append(node('b',label+' · '),String(rows[i]).trim());summary.append(line)
 }
 details.append(summary,node('p',[panel.label,sign,entry.trap].filter(Boolean).join(' · ')));
 box.append(details);const nav=node('nav');
 const jump=target=>{if(target.tagName==='DETAILS')target.open=true;target.scrollIntoView({block:'start'})};
 if(!compare&&cases){
  const options=cases.filter(other=>other.panels.length&&other!==entry).sort((a,b)=>Number(b.condition===entry.condition)-Number(a.condition===entry.condition));
  if(options.length||entry.panels.length>1)nav.append(action('Сравнить',()=>{
   const dialog=node('dialog'),select=node('select'),pair=node('div');
   dialog.className='brainReading';pair.className='deskPair';
   const list=[entry,...options].flatMap(other=>other.panels.map((p,i)=>({other,p,i}))).filter(x=>x.p!==panel);
   for(const {other,p,i} of list)select.append(node('option',other.title+' · '+(i+1)+' · '+p.label));
   select.setAttribute('aria-label','Второй кадр');
   const render=()=>{
    const {other,p}=list[select.selectedIndex];
    const column=(c,panel)=>{const div=node('div');div.append(node('strong',c.title),figure(panel),node('small',c.authors||''));return div};
    pair.replaceChildren(column(entry,panel),column(other,p))
   };
   select.onchange=render;
   dialog.append(action('К снимку',()=>dialog.close()),node('p','Выберите кадр для сопоставления. Разные примеры не отражают динамику.'),select,pair);
   dialog.onclose=()=>dialog.remove();document.body.append(dialog);render();dialog.showModal()
  }))
 }
 if(compare){
  nav.append(action('Сравнить',()=>{
   if(!compare.querySelector('.deskBack')){
    const back=action('К снимку',()=>jump(root));back.className='deskBack';compare.querySelector('summary')?.after(back)
   }
   jump(compare)
  }))
 }
 nav.append(action('Описание и заключение',()=>reading(root,entry,index)));
 box.append(nav);shot.before(box)
 if(page==='nvc310'||page==='chiari'){
  const normal=root.querySelector('.tumorShortcuts a[href*="returnCase"]');
  if(normal){
   const shortcut=node('a',normal.textContent);
   shortcut.href=normal.href;shortcut.onclick=e=>{e.preventDefault();normal.click()};
   shortcut.style.cssText='display:block;color:#a6e8df;padding:5px;font:500 14px/1.3 system-ui';
   box.prepend(shortcut)
  }
 }
}
const styles=`
.brainReading select{width:100%;min-height:44px;background:#1a3646;color:white}
.brainReading .deskPair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(204px,100%),1fr));gap:10px;overflow-wrap:anywhere}
.brainReading .deskPair figure{margin:2px 0}
.brainReading .deskPair .neuro-view-image{width:100%}
body.brainDesk #clinicalKeys{position:static}
body.brainDesk #zabramski-photos{order:6}
body.brainDesk .brainWorkbench .brainBrief summary:before{content:"＋";float:right;color:#82d8c6}
body.brainDesk .brainWorkbench .brainBrief details[open] summary:before{content:"−"}

body.brainDesk .brainWorkbench :is(.neuro-view-controls,.whiteMatterPatternMenu,.neuro-view-controls label,.tumorShot,.tumorCaseTools,#gbm-credit){min-width:0!important;max-width:100%!important;box-sizing:border-box}
body.brainDesk .brainWorkbench .neuro-view-controls select{width:100%!important}
body.brainDesk .brainWorkbench .tumorShot{--console-frame-h:clamp(240px,45dvh,470px)}
body.brainDesk main{display:flex!important;flex-direction:column;gap:6px!important;padding:6px 9px!important;min-width:0}
body.brainDesk main>:is(h1,#real,#neuro306,#cases){order:-2;margin:0!important}
body.brainDesk main>h1{font-size:17px!important;line-height:1.2!important}
body.brainDesk header{padding:3px 8px!important;min-height:0!important;position:static!important}
body.brainDesk header nav{flex-wrap:nowrap!important;overflow-x:auto;white-space:nowrap;max-width:100%}
body.brainDesk #real,body.brainDesk .brainWorkbench{padding:0!important;margin:0!important;border:none!important;min-width:0;gap:5px!important;width:100%!important}
.brainWorkbench>h2{display:none!important}
body.brainDesk .brainWorkbench .neuro-view-controls{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:4px!important;padding:0!important;margin:0!important}
body.brainDesk .brainWorkbench .neuro-view-controls label:not([hidden]){font-size:0!important;gap:0!important;display:block!important;line-height:0!important;margin:0!important}
body.brainDesk .brainWorkbench :is(#case306,.whiteMatterPatternMenu summary){font:500 14px/1.2 system-ui!important;min-height:42px!important;height:42px!important;padding:3px 8px!important;margin:0!important}
body.brainDesk .whiteMatterPatternMenu summary span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.brainDesk .brainWorkbench .whiteMatterPatternMenu{margin:0!important;padding:0!important}
body.brainDesk .brainWorkbench .neuro-view-search{padding:0!important;margin:0!important}
body.brainDesk .brainWorkbench .neuro-view-search summary{font-size:13px!important;min-height:28px!important;padding:4px 8px!important}
body.brainDesk #gallery306{display:flex;flex-direction:column;gap:5px!important;margin:0!important;padding:0!important;min-width:0}
body.brainDesk #gallery306>.neuro-view-note,body.brainDesk #gbm-summary{order:2}
body.brainDesk #gallery306>.neuro-view-series,body.brainDesk #gbm-series{order:1}
body.brainDesk #gallery306>div:last-child,body.brainDesk #gbm-credit{order:3}
body.brainDesk .gbm-viewer{display:flex!important;flex-direction:column}
body.brainDesk .gbm-viewer>details,body.brainDesk .gbm-viewer>.brainPatternReading{order:4}
body.brainDesk .brainBrief{display:block;min-width:0;margin:3px 0;padding:0;border:none}
body.brainDesk .brainBrief details{background:#122731;padding:0!important;border:none;margin:0!important;border-radius:10px}
body.brainDesk .brainBrief summary{padding:6px 9px!important;display:block!important;cursor:pointer;list-style:none;color:#edf6fb}
body.brainDesk .brainBrief summary:after{display:none!important}
.brainBrief summary span{display:block;font:400 13px/1.28 system-ui;overflow-wrap:anywhere}
.brainBrief summary span+span{margin-top:3px}
.brainBrief summary b{color:#8ce4d1}
.brainBrief details:not([open]) span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
body.brainDesk .brainBrief nav{display:flex;gap:4px;margin:4px 0 0;padding:0;position:static}
body.brainDesk :is(.brainBrief button,.deskBack,.brainReading button){flex:1;min-width:0;width:auto;border:1px solid #416376;border-radius:9px;min-height:42px;padding:4px;background:#1a3646;color:#edf6fb;font:600 13px/1.2 system-ui}
body.brainDesk .brainReading{background:#11222d;color:#e5f3ff;width:min(92vw,560px);max-height:88dvh;overflow:auto;box-sizing:border-box;padding:16px;border:1px solid #446275;border-radius:16px}
.brainReading::backdrop{background:#030b11cf}
.brainReading textarea{width:100%;box-sizing:border-box;font:15px/1.35 system-ui;color:#dcf4ff;background:#0b1922}
@media(min-width:700px) and (orientation:landscape){
body.brainDesk .brainWorkbench{display:grid!important;grid-template-columns:minmax(0,40%) minmax(0,1fr);grid-template-rows:auto auto auto auto minmax(0,1fr);align-items:start}
body.brainDesk #gallery306{display:contents}
body.brainDesk .brainWorkbench>*,body.brainDesk #gallery306>*{grid-column:1/-1;min-width:0}
body.brainDesk .brainWorkbench :is(.neuro-view-controls,.neuro-view-search,.brainBrief,#count306){grid-column:1}
body.brainDesk .brainWorkbench .neuro-view-controls{grid-row:1}
body.brainDesk .brainWorkbench .neuro-view-search{grid-row:2}
body.brainDesk .brainWorkbench #count306{grid-row:3}
body.brainDesk .brainWorkbench .brainBrief{grid-row:4}
body.brainDesk .brainWorkbench .tumorShot{grid-column:2!important;grid-row:1/6;margin:0!important}
}
`;
