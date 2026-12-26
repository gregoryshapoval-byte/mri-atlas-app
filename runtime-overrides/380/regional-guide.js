import {workId} from './clinical-case.js';
import {guideLink} from './guide-data419.js';
const plans={
 "brain":{pins:[["Fazekas","brain-109"],["MTA","brain-110"],["Эванс","brain-117"]],groups:[
  {"key":"white","title":"Очаги на FLAIR","links":[["Глубокое белое вещество","brain-109"],["У стенок желудочков","brain-115"],["Проверить критерии РС","brain-112"]]},
  {"key":"vent","title":"Расширены желудочки","links":[["Ширина передних рогов","brain-117"],["Форма мозолистого тела","brain-118"],["Борозды у свода","brain-119"]]},
  {"key":"ring21","title":"Очаг с кольцевидным усилением","links":[["Сопоставить типы усиления","brain-221"],["Оценить диффузию в очаге","brain-220"]],"tile":"ring"}]},
 "orbits":{pins:[["Орбита","orbits-206"],["Неврит","orbits-209"],["Мышцы","orbits-208"]],groups:[
  {"key":"nerve","title":"Усиление вдоль зрительного нерва","links":[["Нерв или оболочки","orbits-209"],["Компрессия у верхушки","orbits-210"],["Проследить до хиазмы","orbits-207"]]},
  {"key":"mass","title":"Объёмный процесс","links":[["Определить компартмент","orbits-222"],["Утолщены мышцы","orbits-208"]]}]},
 "temporal-bone":{pins:[["Koos","temporal-bone-213"],["VII нерв","temporal-bone-212"],["КТ","temporal-bone-211"]],groups:[
  {"key":"Очаг в ВСП","title":"Узел во внутреннем слуховом проходе","links":[["Ход лицевого нерва","temporal-bone-212"],["Шваннома и её распространение","temporal-bone-213"],["Костные ориентиры на КТ","temporal-bone-211"]]}]},
 "spine":{pins:[["Schizas","spine-120"],["Lee","spine-121"],["Castellvi","spine-123"]],groups:[
  {"key":"Стеноз","title":"Сужение на аксиальном срезе","links":[["Центральный канал","spine-120"],["Латеральный карман","spine-122"],["Межпозвонковое отверстие","spine-121"]]},
  {"key":"Отёк позвонка","title":"Отёк у замыкательных пластинок","links":[["Дегенерация или инфекция","spine-124"],["Есть отдельный очаг в кости","bones-196"]]},
  {"key":"epidural21","title":"Эпидуральная ткань после операции","links":[["Коллекция и компрессия","spine-001"],["Диск или рубец","spine-002"]],"tile":"После операции"},
  {"key":"veins21","title":"Извитые сосуды вдоль спинного мозга","links":[["Спинальная дуральная АВФ · МР-пример","spine-224"],["Ориентиры конуса","spine-125"]],"tile":"Спинной мозг"}]},
 "face-neck":{pins:[["Фасции","face-neck-198"],["Уровни ЛУ","face-neck-199"],["Железы","face-neck-200"]],groups:[
  {"key":"Масса шеи","title":"Глубокая масса шеи","links":[["Аденома или опухоль Уортина · МРТ","face-neck-243"],["Парафарингеально","face-neck-201"],["Вдоль сосудистого пучка","face-neck-202"],["В слюнной железе","face-neck-200"]]},
  {"key":"Узел на шее","title":"Изменённый лимфоузел","links":[["Киста или метастаз · T2, КУ и ИКД","face-neck-242"],["Кистозный компонент","face-neck-203"],["Оценить подозрительные признаки","face-neck-204"]]},
  {"key":"primary21","title":"Асимметрия носоглотки или очаг языка","links":[["Носоглотка · опухоль или гиперплазия","face-neck-244"],["Периневральный рост","face-neck-254"],["Язык · оценить глубину","face-neck-245"]]}]},
 "shoulder":{pins:[["SLAP","shoulder-138"],["Patte","shoulder-141"],["Goutallier","shoulder-139"]],groups:[
  {"key":"nerve","title":"Отёк или атрофия мышц","links":[["Надостная, подостная или дельтовидная — уровень поражения нерва","shoulder-140"],["Жировая инфильтрация на T1","shoulder-139"],["Дефект сухожилия и ретракция","shoulder-141"]]},
  {"key":"instability","title":"Дефект после вывиха","links":[["Головка плеча","shoulder-136"],["Край гленоида","shoulder-145"],["Сопоставить оба дефекта","shoulder-137"]]}]},
 "elbow":{pins:[["Бицепс","elbow-147"],["Локт. нерв","elbow-148"],["PIN","elbow-149"]],groups:[
  {"key":"nerve","title":"Изменён нерв или видна денервация","links":[["Кубитальный канал","elbow-148"],["Задний межкостный нерв","elbow-149"],["Область круглого пронатора","elbow-150"]]},
  {"key":"front","title":"Изменения спереди","links":[["Проверить прикрепление бицепса","elbow-147"],["Проследить нерв","elbow-146"]]}]},
 "wrist":{pins:[["Palmer","wrist-151"],["Atzei","wrist-152"],["Geissler","wrist-156"]],groups:[
  {"key":"disc","title":"Высокий сигнал в ТФХК","links":[["Вариант нормы или разрыв","wrist-162"],["Сверить с нормальной анатомией","wrist-153"],["Оценить дистальный лучелоктевой сустав","wrist-161"]]},
  {"key":"cross","title":"Изменены запястные соотношения","links":[["Измерить углы","wrist-158"],["Сравнить SLAC и SNAC","wrist-160"]]},
  {"key":"lunate21","title":"Отёк полулунной кости","links":[["Болезнь Кинбека · сопоставить форму и сигнал","wrist-229"],["Локтезапястная импакция · сравнить с ТФХК","wrist-230"]],"tile":"edema"}]},
 "knee":{pins:[["RAMP","knee-171"],["Outerbridge","knee-166"],["TT–TG","knee-179"]],groups:[
  {"key":"line","title":"Субхондральная линия или дефект","links":[["Сравнить SIFK и SIF-ON","knee-169"],["Измерить субхондральную зону","knee-183"],["Оценить хрящ над ней","knee-181"]]},
  {"key":"meniscus","title":"Линия у заднего рога","links":[["Медиально у капсулы — RAMP","knee-171"],["Латерально — ZIP","knee-172"]]},
  {"key":"cartilage","title":"Дефект хряща","links":[["Глубина и площадь","knee-181"],["Сравнить степени","knee-182"]]}]},
 "hip":{pins:[["ARCO","hip-131"],["FAI","hip-130"],["Сплетение","hip-128"]],groups:[
  {"key":"hip-0","title":"Отёк головки или шейки","links":[["Дугообразная граница — остеонекроз","hip-131"],["Линейная зона — стрессовый перелом","bones-197"],["Изменён контур перехода головки в шейку","hip-130"]]},
  {"key":"hip-6","title":"Изменения по ходу нерва","links":[["Крестцовое сплетение","hip-128"],["Седалищный нерв","hip-129"]]}]},
 "male-pelvis":{pins:[["PI-RADS","male-pelvis-043"],["ПСА","male-pelvis-044"],["PI-RR","male-pelvis-045"]],groups:[
  {"key":"pirads","title":"Очаг в простате на DWI или T2","links":[["После БЦЖ · МРТ и биопсия","male-pelvis-004"],["Простатит или опухоль","male-pelvis-005"],["Первичная оценка очага","male-pelvis-043"],["Проверить качество серии","male-pelvis-046"],["Оценить выход за пределы железы","male-pelvis-048"]]},
  {"key":"pirr","title":"Изменения после лечения","links":[["Подозрение на местный рецидив","male-pelvis-045"],["Динамика на фоне АДТ","male-pelvis-049"]]}]},
 "female-pelvis":{pins:[["Миомы","female-pelvis-030"],["O-RADS","female-pelvis-034"],["РШМ FIGO","female-pelvis-032"]],groups:[
  {"key":"myoma","title":"Узел у полости матки","links":[["Миометрий — отношение узла к полости и серозе","female-pelvis-030"],["Объёмная схема миомы","female-pelvis-031"],["При установленном раке эндометрия — глубина инвазии","female-pelvis-040"]]},
  {"key":"cyst","title":"Кистозное образование придатков","links":[["Острая боль · исключить перекрут","female-pelvis-006"],["Сопоставить морфологию со схемами","female-pelvis-035"],["Проверить распространение эндометриоза","female-pelvis-042"],["Перейти к оценке O-RADS MRI","female-pelvis-034"]]},
  {"key":"param21","title":"Изменения на границе шейки и параметрия","links":[["Инвазия параметрия · косая T2","female-pelvis-233"],["Карта распространения","female-pelvis-039"],["Открыть FIGO","female-pelvis-032"]],"tile":"cervix"}]},
 "abdomen":{pins:[["Bosniak","abdomen-021"],["LI-RADS","abdomen-092"],["IPMN","abdomen-018"]],groups:[
  {"key":"Очаг в почке","title":"Очаг в почке","links":[["Кистозный или солидный","abdomen-084"],["Проверить усиление","abdomen-022"],["Кистозная масса — Bosniak","abdomen-021"],["Солидный узел","abdomen-101"]]},
  {"key":"Очаг печени","title":"Очаг печени","links":[["Сравнить паттерны усиления","abdomen-100"],["ФНГ или аденома","abdomen-102"],["ГЦР или холангиокарцинома","abdomen-103"]]},
  {"key":"Протоки","title":"Расширен проток","links":[["Где обрыв и что измерить","abdomen-008"],["Множественные стриктуры","abdomen-007"],["Жёлчные протоки — уровень изменений","abdomen-099"],["Панкреатический проток — анатомия","abdomen-080"],["Кисты поджелудочной железы","abdomen-095"]]},
  {"key":"За брюшиной","title":"Забрюшинная масса","links":[["Уточнить орган происхождения","abdomen-029"],["Фиброз или лимфома","abdomen-106"]]}]},
 "breast":{pins:[["BI-RADS","breast-062"],["NME","breast-063"],["Циферблат","breast-064"]],groups:[
  {"key":"nme","title":"Усиление без отчётливого узла","links":[["Сверить с фоновым усилением","breast-067"],["Сравнить clumped и clustered-ring","breast-063"],["Оценить размах","breast-070"]]},
  {"key":"mass","title":"Усиливающийся узел","links":[["Кривая усиления","breast-065"],["Размер и распространение","breast-070"],["Сравнить МР-примеры","breast-066"]]}]},
 "foot":{pins:[["Hepple","foot-185"],["Синдесмоз","foot-190"],["Дельта 3D","foot-184"]],groups:[
  {"key":"cartilage","title":"Дефект блока таранной кости","links":[["Измерить дефект","foot-191"],["Сопоставить со стадиями Hepple","foot-185"]]},
  {"key":"cross","title":"Нарушена непрерывность волокон","links":[["Латеральные связки","foot-189"],["Дистальный синдесмоз","foot-190"],["Медиальный комплекс","foot-184"]]}]},
 "bones":{pins:[["Bone-RADS","bones-196"],["Переломы","bones-197"],["ARCO","hip-131"]],groups:[
  {"key":"","title":"Изменение сигнала костного мозга","links":[["Отдельный случайный очаг","bones-196"],["Линия на фоне отёка","bones-197"],["Дугообразная граница в головке бедра","hip-131"]],"tile":"signal"}]},
 "upper-limb":{pins:[["Туннели","upper-limb-215"],["Сплетение","upper-limb-214"],["Bone-RADS","bones-196"]],groups:[
  {"key":"Нерв","title":"Изменён сигнал нерва","links":[["Задний и передний межкостные нервы","upper-limb-248"],["Плечевое сплетение","upper-limb-214"],["Компрессия в канале","upper-limb-215"],["Узел на нерве","upper-limb-216"]]},
  {"key":"Мягкие ткани","title":"Масса мягких тканей","links":[["Липома предплечья и АЛО плеча · МРТ","upper-limb-246"],["Жировой сигнал — липома или атипичная липоматозная опухоль","lower-limb-219"],["Связь с нервом","upper-limb-216"]]}]},
 "lower-limb":{pins:[["Туннели","lower-limb-218"],["Переломы","lower-limb-217"],["Bone-RADS","bones-196"]],groups:[
  {"key":"Мягкие ткани","title":"Узел в мягких тканях","links":[["Липома и АЛО бедра · МРТ","lower-limb-247"],["Жировой сигнал — липома или атипичная липоматозная опухоль","lower-limb-219"],["Узел по ходу нерва","upper-limb-216"]]},
  {"key":"Нерв","title":"Отёк мышц или изменение нерва","links":[["Приводящие мышцы · запирательный нерв","lower-limb-250"],["Туннельная невропатия","lower-limb-218"],["Проследить седалищный нерв","hip-129"]]},
  {"key":"trauma21","title":"После травмы · скопление или отрыв","links":[["Поверх фасции · Морель — Лавалле","lower-limb-249"],["Хамстринги · ретракция","lower-limb-253"]]}]},
 "pelvis":{pins:[["Parks","pelvis-050"],["mrT","pelvis-053"],["VI-RADS","pelvis-058"]],groups:[
  {"key":"Ход в перианальной клетчатке","title":"Ход в перианальной клетчатке","links":[["Отношение к сфинктерам","pelvis-050"],["Ответвления и скопления","pelvis-051"],["Сопоставить классификации","pelvis-052"]]},
  {"key":"Ткань за мышечным слоем прямой кишки","title":"Ткань за мышечным слоем прямой кишки","links":[["Глубина инвазии","pelvis-059"],["Изменения по ходу вен","pelvis-055"],["Расстояние до MRF","pelvis-054"],["После лечения — рестадирование","pelvis-060"]]}]},
};
export function regionalGuide(area){
 const plan=plans[area];
 if(!plan)return;
 return {pins:plan.pins.map(guideLink),groups:plan.groups.map(g=>({...g,links:g.links.map(guideLink)}))};
}

// Keep reporting modules off the startup path. Drafts never enter history or storage.
const workspaces=new Map();
const returnPoints=new WeakMap();
globalThis.window?.addEventListener?.('pagehide',()=>{
 for(const item of workspaces.values())item.holder.querySelector('[data-draft]')?.clearDraft();
});
export function addWork(host,area,group){
 const id=workId(area,group);
 const wrapper=document.createElement('div'),bar=document.createElement('div');
 wrapper.dataset.workId=id;wrapper.className='regionalWork';bar.style.cssText='display:flex;gap:6px;padding:5px 8px';
 bar.className='workTabs6';
 wrapper.append(bar);host.append(wrapper);
 const jump=document.createElement('button');jump.type='button';jump.hidden=true;
 jump.textContent='Сверить';jump.setAttribute('aria-label','Перейти к схемам и критериям');
 jump.style.cssText='padding:6px;min-height:44px;background:#183642;color:#a8e7dd;border:1px solid #396274;border-radius:10px;font:600 14px system-ui;margin:0';
 jump.onclick=()=>{
  const target=wrapper.nextElementSibling;
  if(target?.tagName==='DETAILS')target.open=true;
  if(target) returnPoints.set(target,{top:wrapper.closest('dialog').scrollTop,jump});
  const first=target?.tagName==='DETAILS'?target.querySelector('a'):target;
  if(first){first.scrollIntoView({block:'center'});first.focus({preventScroll:true})}
 };
 let mode='',pending=false;
 wrapper.restorePhoto=()=>open('photos');
 wrapper.captureWork=()=>{
  const photos=wrapper.querySelector('[data-frame]');
  if(!mode||!photos)return;
  return {id,mode,frame:Number(photos.dataset.frame),view:photos.snapshotView?.()};
 };
 wrapper.resumeWork=async state=>{
  const legacy=area==='bones'&&state?.id==='bones/'+group.title;
  if(!state||(!legacy&&state.id!==id)||!Number.isInteger(state.frame)||!['photos','report'].includes(state.mode))return;
  if(mode!=='photos')await open('photos');
  const photos=wrapper.querySelector('[data-frame]');
  if(!photos||!photos.firstElementChild?.children[state.frame])return;
  photos.chooseFrame(state.frame);
  photos.restoreView?.(state.view);
  if(state.mode==='report')await open('report');
 };
 async function open(next){
  mode=mode===next?'':next;
  jump.hidden=!mode;
  const head=wrapper.closest('dialog')?.querySelector('header,.qHead');
  Object.assign(bar.style,{background:'#101e2b',position:mode?'sticky':'static',zIndex:'1',top:(head?.offsetHeight||0)+'px'});
  for(const b of bar.querySelectorAll('[data-mode]')){
   b.setAttribute('aria-expanded',b.dataset.mode===mode);
   b.style.background=b.dataset.mode===mode?'#165551':'#173444';
  }
  let item=workspaces.get(id);
  if(!mode){if(item?.holder.parentElement===wrapper)item.holder.hidden=true;return}
  // A second tap can switch mode (or close the block) during the first import.
  // Read the latest mode after import, then mount at most one viewer per group.
  if(pending)return;
  pending=true;
  wrapper.setAttribute('aria-busy','true');
  try{
   let mountWork;
   if(!item){
    ({mountWork}=await import('./console-work.js'));
    if(!wrapper.isConnected||!mode)return;
    item=workspaces.get(id);
   }
   if(!item){
    const holder=document.createElement('div');wrapper.append(holder);
    const select=mountWork(holder,area,group,mode);
    if(!select)throw Error(id);
    workspaces.set(id,{holder,select});
   }else{
    item.holder.hidden=false;wrapper.append(item.holder);item.select(mode);
   }
   const dialog=wrapper.closest('dialog');
   if(dialog){
    const y=wrapper.getBoundingClientRect().top-dialog.getBoundingClientRect().top-(head?.offsetHeight||0);
    if(y<0||y>innerHeight*.28)dialog.scrollTop+=y;
   }
  }catch(e){console.error(e);bar.append('Не удалось открыть раздел')}
  finally{pending=false;wrapper.removeAttribute('aria-busy')}
 }
 for(const [key,text] of [['photos','МР-снимки'],['report','Описание и заключение']]){
  const b=document.createElement('button');b.type='button';b.textContent=text;b.dataset.mode=key;
  b.setAttribute('aria-expanded','false');
  b.style.cssText='min-width:0;white-space:normal;overflow-wrap:anywhere;flex:1;min-height:44px;background:#173444;color:#a8e7dd;border:1px solid #396274;border-radius:10px;font:600 15px system-ui;margin:0';
  b.onclick=()=>open(key);bar.append(b);
 }
 if(workspaces.get(id)?.holder.querySelector('[data-draft]'))bar.querySelector('[data-mode=report]').textContent='Черновик';
 bar.append(jump);
 return wrapper;
}

// A full navigation would discard the in-memory draft. Only local atlas pages
// can be opened here. The cancel handler unwinds only this panel, including on Android.
function protectDraft(event){
 const link=event.target.closest('a[href]');
 const dialog=link?.closest('dialog#guide419[open],dialog.qSheet[open]');
 if(!dialog||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||
    ![...workspaces.values()].some(item=>item.holder.querySelector('[data-draft]')))return;
 const url=new URL(link.href,location.href);
 if(url.origin!==location.origin||!url.pathname.startsWith(new URL('.',location.href).pathname)||
    !url.pathname.endsWith('.html'))return;
 event.preventDefault();event.stopImmediatePropagation();
 const source=link.closest('details')||link;
 const returnPoint=returnPoints.get(source);
 returnPoints.delete(source);
 const top=returnPoint?.top??dialog.scrollTop;
 const panel=document.createElement('div'),head=document.createElement('div');
 const back=document.createElement('button'),frame=document.createElement('iframe');
 panel.className='reference6';head.className='qHead';
 back.type='button';back.className='qBack';back.textContent='‹ К находке';
 back.style.cssText='width:auto;min-height:44px;font:600 16px system-ui;color:#a8f4e3;background:#183642;border:1px solid #396274;border-radius:10px;padding:8px 14px';
 const note=document.createElement('span');note.textContent='Черновик сохранён в окне';
 note.style.cssText='font:13px system-ui;color:#c7dce5';
 head.style.cssText='display:flex;align-items:center;gap:12px;padding:6px 10px';
 panel.style.cssText='display:flex;flex-direction:column;height:89dvh;background:#101b25';
 frame.title=link.textContent.trim();frame.style.cssText='display:block;width:100%;flex:1;min-height:0;border:0';
 frame.src=url.href;
 const hidden=[...dialog.children].filter(n=>!n.hidden);
 for(const child of hidden)child.hidden=true;
 head.append(back,note);panel.append(head,frame);dialog.prepend(panel);
 back.focus({preventScroll:true});
 const stop=new AbortController(),options={capture:true,signal:stop.signal};
 function close(){
  stop.abort();panel.remove();
  for(const child of hidden)child.hidden=false;
  dialog.scrollTop=top;(returnPoint?.jump||link).focus({preventScroll:true});
 }
 function exit(e){
  e?.preventDefault();e?.stopImmediatePropagation();
  close();
  if(history.state?.reference6)history.back();
 }
 back.onclick=exit;
 dialog.addEventListener('cancel',exit,options);
 dialog.addEventListener('close',close,options);
 window.addEventListener('popstate',close,options);
 try{history.pushState({...history.state,reference6:true},'',location.href)}catch{}
}
globalThis.document?.addEventListener?.('click',protectDraft,true);
