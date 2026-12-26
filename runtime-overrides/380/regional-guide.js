import {guideRows} from './guide-data419.js';
const plans={
 "brain":{"pins":[["Fazekas","Fazekas · глубокое белое вещество"],["MTA","Атрофия · MTA"],["Эванс","Желудочки · индекс Эванса"]],"groups":[
  {"key":"white","title":"Очаги на FLAIR","links":[["Глубокое белое вещество","Fazekas · глубокое белое вещество"],["У стенок желудочков","Перивентрикулярные очаги · Fazekas"],["Проверить критерии РС","Рассеянный склероз · критерии"]]},
  {"key":"vent","title":"Расширены желудочки","links":[["Ширина передних рогов","Желудочки · индекс Эванса"],["Форма мозолистого тела","Каллозальный угол"],["Борозды у свода","DESH · борозды у свода"]]},
  {"key":"ring21","title":"Очаг с кольцевидным усилением","links":[["Сопоставить типы усиления","Кольцевидное усиление · сравнение МР-примеров"],["Оценить диффузию в очаге","Головной мозг · сопоставить DWI и ИКД"]]}]},
 "orbits":{"pins":[["Орбита","Орбита · диагностический навигатор"],["Неврит","Неврит и периневрит · отличия"],["Мышцы","Глазодвигательные мышцы · толщина"]],"groups":[
  {"key":"nerve","title":"Усиление вдоль зрительного нерва","links":[["Нерв или оболочки","Неврит и периневрит · отличия"],["Компрессия у верхушки","Верхушка орбиты · компрессия"],["Проследить до хиазмы","Зрительные нервы и хиазма"]]},
  {"key":"mass","title":"Объёмный процесс","links":[["Определить компартмент","Ретробульбарное образование · компартмент"],["Утолщены мышцы","Глазодвигательные мышцы · толщина"]]}]},
 "temporal-bone":{"pins":[["Koos","Вестибулярная шваннома · Koos I–IV"],["VII нерв","Лицевой нерв · сегменты"],["КТ","КТ · ориентиры височной кости"]],"groups":[
  {"key":"Очаг в ВСП","title":"Узел во внутреннем слуховом проходе","links":[["Ход лицевого нерва","Лицевой нерв · сегменты"],["Шваннома и её распространение","Вестибулярная шваннома · Koos I–IV"],["Костные ориентиры на КТ","КТ · ориентиры височной кости"]]}]},
 "spine":{"pins":[["Schizas","Центральный стеноз · Schizas"],["Lee","Фораминальный стеноз · Lee"],["Castellvi","Переходный позвонок · Castellvi"]],"groups":[
  {"key":"Стеноз","title":"Сужение на аксиальном срезе","links":[["Центральный канал","Центральный стеноз · Schizas"],["Латеральный карман","Диск и корешок · латеральный карман"],["Межпозвонковое отверстие","Фораминальный стеноз · Lee"]]},
  {"key":"Отёк позвонка","title":"Отёк у замыкательных пластинок","links":[["Дегенерация или инфекция","Modic I и спондилодисцит"],["Есть отдельный очаг в кости","Солитарный очаг · Bone-RADS"]]},
  {"key": "epidural21", "title": "Эпидуральная ткань после операции", "links": [["Коллекция и компрессия", "Позвоночник · эпидуральный абсцесс"], ["Диск или рубец", "Позвоночник · диск или рубец"]]},
  {"key":"veins21","title":"Извитые сосуды вдоль спинного мозга","links":[["Спинальная дуральная АВФ · МР-пример","Перимедуллярные вены · спинальная дуральная АВФ"],["Ориентиры конуса","Конус и конский хвост"]]}]},
 "face-neck":{"pins":[["Фасции","Пространства шеи · локализация"],["Уровни ЛУ","Лимфоузлы шеи · уровни"],["Железы","Слюнные железы · дифференциальная диагностика"]],"groups":[
  {"key":"Масса шеи","title":"Глубокая масса шеи","links":[["Аденома или опухоль Уортина · МРТ","Околоушная железа · два паттерна"],["Парафарингеально","Парафарингеальное пространство"],["Вдоль сосудистого пучка","Каротидное пространство"],["В слюнной железе","Слюнные железы · дифференциальная диагностика"]]},
  {"key":"Узел на шее","title":"Изменённый лимфоузел","links":[["Киста или метастаз · T2, КУ и ИКД","Кистозный узел или боковая киста"],["Кистозный компонент","Кистозный лимфоузел"],["Оценить подозрительные признаки","Подозрительные узлы шеи"]]},
  {"key":"primary21","title":"Асимметрия носоглотки или очаг языка","links":[["Носоглотка · опухоль или гиперплазия","Носоглотка · опухоль или гиперплазия"],["Периневральный рост","Носоглотка · периневральное распространение"],["Язык · оценить глубину","Боковой край языка · глубина инвазии"]]}]},
 "shoulder":{"pins":[["SLAP","SLAP · верхняя губа"],["Patte","Манжета · Patte, Lafosse и Goutallier"],["Goutallier","Мышцы манжеты · Goutallier"]],"groups":[
  {"key":"nerve","title":"Отёк или атрофия мышц","links":[["Надостная, подостная или дельтовидная — уровень поражения нерва","Невропатии · уровни поражения"],["Жировая инфильтрация на T1","Мышцы манжеты · Goutallier"],["Дефект сухожилия и ретракция","Манжета · Patte, Lafosse и Goutallier"]]},
  {"key":"instability","title":"Дефект после вывиха","links":[["Головка плеча","Hill–Sachs · 3D"],["Край гленоида","Костный Bankart"],["Сопоставить оба дефекта","Glenoid track · костный дефект"]]}]},
 "elbow":{"pins":[["Бицепс","Дистальный бицепс · прикрепление"],["Локт. нерв","Кубитальный канал"],["PIN","Задний межкостный нерв"]],"groups":[
  {"key":"nerve","title":"Изменён нерв или видна денервация","links":[["Кубитальный канал","Кубитальный канал"],["Задний межкостный нерв","Задний межкостный нерв"],["Область круглого пронатора","Круглый пронатор"]]},
  {"key":"front","title":"Изменения спереди","links":[["Проверить прикрепление бицепса","Дистальный бицепс · прикрепление"],["Проследить нерв","Нервы локтя · ход и компрессия"]]}]},
 "wrist":{"pins":[["Palmer","ТФХК · Palmer"],["Atzei","ТФХК · Atzei"],["Geissler","Стадии Geissler"]],"groups":[
  {"key":"disc","title":"Высокий сигнал в ТФХК","links":[["Вариант нормы или разрыв","ТФХК · разрыв или вариант нормы"],["Сверить с нормальной анатомией","ТФХК · нормальная анатомия"],["Оценить дистальный лучелоктевой сустав","Дистальный лучелоктевой сустав · положение"]]},
  {"key":"cross","title":"Изменены запястные соотношения","links":[["Измерить углы","Карпальные углы"],["Сравнить SLAC и SNAC","SLAC и SNAC · сравнение"]]},
  {"key":"lunate21","title":"Отёк полулунной кости","links":[["Болезнь Кинбека · сопоставить форму и сигнал","Полулунная кость · болезнь Кинбека"],["Локтезапястная импакция · сравнить с ТФХК","Полулунная кость · локтезапястная импакция"]]}]},
 "knee":{"pins":[["RAMP","RAMP · классификация и схемы"],["Outerbridge","Хрящ · МР-Outerbridge"],["TT–TG","Расстояние TT–TG"]],"groups":[
  {"key":"line","title":"Субхондральная линия или дефект","links":[["Сравнить SIFK и SIF-ON","SIFK и SIF-ON"],["Измерить субхондральную зону","SIFK · измерения"],["Оценить хрящ над ней","Хрящ · глубина и размер дефекта"]]},
  {"key":"meniscus","title":"Линия у заднего рога","links":[["Медиально у капсулы — RAMP","RAMP · классификация и схемы"],["Латерально — ZIP","ZIP · задний рог латерального мениска"]]},
  {"key":"cartilage","title":"Дефект хряща","links":[["Глубина и площадь","Хрящ · глубина и размер дефекта"],["Сравнить степени","Хрящ · сравнение степеней Outerbridge"]]}]},
 "hip":{"pins":[["ARCO","Остеонекроз головки · ARCO 2019"],["FAI","Импинджмент · измерения и схемы"],["Сплетение","Крестцовое сплетение"]],"groups":[
  {"key":"hip-0","title":"Отёк головки или шейки","links":[["Дугообразная граница — остеонекроз","Остеонекроз головки · ARCO 2019"],["Линейная зона — стрессовый перелом","Стрессовые переломы · критерии"],["Изменён контур перехода головки в шейку","Импинджмент · измерения и схемы"]]},
  {"key":"hip-6","title":"Изменения по ходу нерва","links":[["Крестцовое сплетение","Крестцовое сплетение"],["Седалищный нерв","Седалищный нерв"]]}]},
 "male-pelvis":{"pins":[["PI-RADS","PI-RADS · оценка очага"],["ПСА","Плотность ПСА · объём и риск"],["PI-RR","PI-RR · местный рецидив"]],"groups":[
  {"key":"pirads","title":"Очаг в простате на DWI или T2","links":[["После БЦЖ · МРТ и биопсия","Гранулематозный простатит после БЦЖ"],["Простатит или опухоль", "Простата · воспалительный имитатор рака"],["Первичная оценка очага","PI-RADS · оценка очага"],["Проверить качество серии","PI-QUAL v2 · качество МРТ"],["Оценить выход за пределы железы","Простата · местное распространение"]]},
  {"key":"pirr","title":"Изменения после лечения","links":[["Подозрение на местный рецидив","PI-RR · местный рецидив"],["Динамика на фоне АДТ","Простата на фоне АДТ · динамика"]]}]},
 "female-pelvis":{"pins":[["Миомы","Миомы · интерактивная схема FIGO"],["O-RADS","O-RADS MRI · расчёт"],["РШМ FIGO","Шейка матки · FIGO"]],"groups":[
  {"key":"myoma","title":"Узел у полости матки","links":[["Миометрий — отношение узла к полости и серозе","Миомы · интерактивная схема FIGO"],["Объёмная схема миомы","Миомы · 3D FIGO"],["При установленном раке эндометрия — глубина инвазии","Эндометрий · карта стадирования"]]},
  {"key":"cyst","title":"Кистозное образование придатков","links":[["Острая боль · исключить перекрут", "Острая боль · перекрут придатков"],["Сопоставить морфологию со схемами","O-RADS MRI · схемы категорий"],["Проверить распространение эндометриоза","Эндометриоз · карта распространения"],["Перейти к оценке O-RADS MRI","O-RADS MRI · расчёт"]]},
  {"key":"param21","title":"Изменения на границе шейки и параметрия","links":[["Инвазия параметрия · косая T2","Шейка матки · инвазия параметрия на T2"],["Карта распространения","Шейка матки · карта стадирования"],["Открыть FIGO","Шейка матки · FIGO"]]}]},
 "abdomen":{"pins":[["Bosniak","Почки · выбор категории Bosniak v2019"],["LI-RADS","Печень · LI-RADS"],["IPMN","IPMN · оценка HRS и WF"]],"groups":[
  {"key":"Очаг в почке","title":"Очаг в почке","links":[["Кистозный или солидный","Почки · сравнение образований"],["Проверить усиление","Почки · расчёт усиления на МРТ"],["Кистозная масса — Bosniak","Почки · выбор категории Bosniak v2019"],["Солидный узел","Почки · солидные очаги"]]},
  {"key":"Очаг печени","title":"Очаг печени","links":[["Сравнить паттерны усиления","Печень · сравнение очагов"],["ФНГ или аденома","Печень · ФНГ или аденома"],["ГЦР или холангиокарцинома","Печень · ГЦР или холангиокарцинома"]]},
  {"key":"Протоки","title":"Расширен проток","links":[["Где обрыв и что измерить", "МРХПГ · уровень и причина обрыва"],["Множественные стриктуры", "ПСХ · множественные стриктуры"],["Жёлчные протоки — уровень изменений","МРХПГ · паттерны поражения"],["Панкреатический проток — анатомия","Панкреатические протоки · анатомия и МРХПГ"],["Кисты поджелудочной железы","Поджелудочная железа · кисты"]]},
  {"key":"За брюшиной","title":"Забрюшинная масса","links":[["Уточнить орган происхождения","Забрюшинная масса · орган происхождения"],["Фиброз или лимфома","Фиброз или лимфома"]]}]},
 "breast":{"pins":[["BI-RADS","BI-RADS · категории"],["NME","NME · clumped и clustered-ring"],["Циферблат","Циферблат молочной железы"]],"groups":[
  {"key":"nme","title":"Усиление без отчётливого узла","links":[["Сверить с фоновым усилением","Фоновое усиление · BPE"],["Сравнить clumped и clustered-ring","NME · clumped и clustered-ring"],["Оценить размах","Размах и размер очага"]]},
  {"key":"mass","title":"Усиливающийся узел","links":[["Кривая усиления","Кинетика контрастирования"],["Размер и распространение","Размах и размер очага"],["Сравнить МР-примеры","Категории на снимках"]]}]},
 "foot":{"pins":[["Hepple","Таранная кость · Hepple I–V"],["Синдесмоз","Синдесмоз · объём повреждения"],["Дельта 3D","Дельтовидная связка · 3D"]],"groups":[
  {"key":"cartilage","title":"Дефект блока таранной кости","links":[["Измерить дефект","Блок таранной кости · размер и стабильность"],["Сопоставить со стадиями Hepple","Таранная кость · Hepple I–V"]]},
  {"key":"cross","title":"Нарушена непрерывность волокон","links":[["Латеральные связки","Латеральные связки · дефект и ретракция"],["Дистальный синдесмоз","Синдесмоз · объём повреждения"],["Медиальный комплекс","Дельтовидная связка · 3D"]]}]},
 "bones":{"pins":[["Bone-RADS","Солитарный очаг · Bone-RADS"],["Переломы","Стрессовые переломы · критерии"],["ARCO","Остеонекроз головки · ARCO 2019"]],"groups":[
  {"key":"","title":"Изменение сигнала костного мозга","links":[["Отдельный случайный очаг","Солитарный очаг · Bone-RADS"],["Линия на фоне отёка","Стрессовые переломы · критерии"],["Дугообразная граница в головке бедра","Остеонекроз головки · ARCO 2019"]]}]},
 "upper-limb":{"pins":[["Туннели","Туннельные невропатии · критерии"],["Сплетение","Плечевое сплетение · анатомия"],["Bone-RADS","Солитарный очаг · Bone-RADS"]],"groups":[
  {"key":"Нерв","title":"Изменён сигнал нерва","links":[["Задний и передний межкостные нервы","Денервация предплечья"],["Плечевое сплетение","Плечевое сплетение · анатомия"],["Компрессия в канале","Туннельные невропатии · критерии"],["Узел на нерве","Опухоль оболочек периферических нервов"]]},
  {"key":"Мягкие ткани","title":"Масса мягких тканей","links":[["Липома предплечья и АЛО плеча · МРТ","Верхняя конечность · липома и АЛО на МРТ"],["Жировой сигнал — липома или атипичная липоматозная опухоль","Липома и атипичная липоматозная опухоль"],["Связь с нервом","Опухоль оболочек периферических нервов"]]}]},
 "lower-limb":{"pins":[["Туннели","Туннельные невропатии · критерии"],["Переломы","Стрессовые переломы · признаки"],["Bone-RADS","Солитарный очаг · Bone-RADS"]],"groups":[
  {"key":"Мягкие ткани","title":"Узел в мягких тканях","links":[["Липома и АЛО бедра · МРТ","Нижняя конечность · липома и АЛО на МРТ"],["Жировой сигнал — липома или атипичная липоматозная опухоль","Липома и атипичная липоматозная опухоль"],["Узел по ходу нерва","Опухоль оболочек периферических нервов"]]},
  {"key":"Нерв","title":"Отёк мышц или изменение нерва","links":[["Приводящие мышцы · запирательный нерв","Медиальное бедро · денервация"],["Туннельная невропатия","Туннельные невропатии · критерии"],["Проследить седалищный нерв","Седалищный нерв"]]},
  {"key":"trauma21","title":"После травмы · скопление или отрыв","links":[["Поверх фасции · Морель — Лавалле","Бедро · отслоение или отрыв"],["Хамстринги · ретракция","Хамстринги · отрыв и ретракция"]]}]},
 "pelvis":{"pins":[["Parks","Parks · типы I–IV"],["mrT","Прямая кишка · схема mrT"],["VI-RADS","Мочевой пузырь · VI-RADS"]],"groups":[
  {"key":"","title":"Ход в перианальной клетчатке","links":[["Отношение к сфинктерам","Parks · типы I–IV"],["Ответвления и скопления","St James · степени 1–5"],["Сопоставить классификации","Garg · сопоставление со St James и Parks"]]},
  {"key":"","title":"Ткань за мышечным слоем прямой кишки","links":[["Глубина инвазии","Прямая кишка · экстрамуральная глубина"],["Изменения по ходу вен","Прямая кишка · EMVI · МР-пример"],["Расстояние до MRF","Прямая кишка · MRF · МР-пример"],["После лечения — рестадирование","Прямая кишка · рестадирование"]]}]},
};
// Resolve through the catalogue so tab, frame and origin parameters stay intact.
export function regionalGuide(area){
 const plan=plans[area];
 if(!plan)return;
 function resolve(links){
  return links.flatMap(([title,detail])=>{
   const matches=guideRows.filter(row=>row[2]===detail);
   const row=matches.length===1?matches[0]:matches.find(r=>r[0]===area);
   return row?[{title,detail,url:row[1]}]:[];
  });
 }
 return {pins:resolve(plan.pins),groups:plan.groups.map(g=>({...g,links:resolve(g.links)})).filter(g=>g.links.length)};
}

// Keep reporting modules off the startup path. Drafts never enter history or storage.
const workspaces=new Map();
const returnPoints=new WeakMap();
globalThis.window?.addEventListener?.('pagehide',()=>{
 for(const item of workspaces.values())item.holder.querySelector('[data-draft]')?.clearDraft();
});
export function addWork(host,area,group){
 const id=area+'/'+(group.key||group.title);
 const wrapper=document.createElement('div'),bar=document.createElement('div');
 wrapper.className='regionalWork';bar.style.cssText='display:flex;gap:6px;padding:5px 8px';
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
  if(!state||state.id!==id||!Number.isInteger(state.frame)||!['photos','report'].includes(state.mode))return;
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
// can be opened here. The Android Back handler looks for .qHead .qBack first.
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
