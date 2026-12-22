import {mountQuickAccess} from './quick-access.js';
// Display order is editorial. Tags describe the example, never a risk score.
export const cases = {};
function add(page, rows) {
 for(const [id,title,sign,diff,trap,peer,tags,aliases=''] of rows)
   cases[id]={id,title,sign,diff,trap,peer,tags:tags.split(' '),aliases,page,url:'breast-'+page+'.html#'+id};
}
add('real',[
 ['fibroadenoma','Фиброаденома','Дольчатый узел с чётким контуром','Проверьте границы на ранней фазе','Высокий T2 сам по себе неспецифичен','invasive-mass','узел чёткий','фа'],
 ['invasive-mass','Инвазивная карцинома · узел','Неправильная форма узла','Оцените края и внутреннее усиление','Кривая не заменяет морфологию','fibroadenoma','узел неровный','рак протоковый'],
 ['segmental-dcis','Сегментарное усиление · DCIS','Усиление в пределах сегмента','Проследите распределение к соску','По МРТ нельзя исключить инвазию','levels','нме сегмент','немассовое усиление nme протоковая карцинома in situ'],
 ['linear-idc','Линейное усиление · карцинома','Полоса усиления без узла','Исключите сосуд на смежных срезах','Воспаление может выглядеть сходно','linear-inflammation','нме линия','немассовое усиление nme протоковый рак'],
 ['clumped-ilc','Сгруппированное усиление · дольковый рак','Неоднородные сливающиеся участки','Оцените протяжённость за пределами узла','Слабая заметность на ДВИ не исключает рак','segmental-dcis','нме','немассовое усиление nme clumped'],
 ['linear-inflammation','Перидуктальное воспаление','Линейное усиление без узла','Сопоставьте с ходом протока и клиникой','Линейный рисунок встречается и при раке','linear-idc','нме линия','немассовое усиление nme мастит']
]);
add('postop',[
 ['seroma','Послеоперационная серома','Жидкость в ложе резекции','Проверьте стенку на наличие узла','Тонкий ободок возможен при заживлении','recurrence','операция жидкость ободок'],
 ['scar','Послеоперационный рубец','Деформация в зоне операции','Ищите новое узловое усиление в динамике','Клипса даёт локальное выпадение сигнала','recurrence','операция деформация','фиброз рубца'],
 ['radiation','После облучения','Асимметрия фонового усиления','Сверьте сторону лучевой терапии','Более яркая сторона может быть интактной','levels','операция фон','лучевая терапия'],
 ['fat-necrosis','Жировой некроз','Жир в зоне реконструкции','Сравните T1 и серию с подавлением жира','Оцените также усиливающуюся стенку','enhancing-fat-necrosis','операция жир','олеогранулема'],
 ['enhancing-fat-necrosis','Жировой некроз с усилением','Неправильные края в ложе операции','Проверьте жир на нативной T1','Анамнез операции не исключает опухоль','recurrence','операция жир неровный'],
 ['recurrence','Подозрение на рецидив','Изменился рисунок усиления в ложе','Сопоставьте с прежней МРТ на той же фазе','Заживление также даёт усиление','scar','операция динамика','рубец рецидива']
]);
add('implants',[
 ['implant-folds','Радиальная складка','Линия у края импланта','Проследите связь с оболочкой','Глубокая складка имитирует разрыв','implant-intracapsular','имплант линия оболочка','складки'],
 ['implant-intracapsular','Внутрикапсульный разрыв','Волнистые линии внутри импланта','Ищите спавшуюся оболочку в двух плоскостях','Одна радиальная складка недостаточна','implant-folds','имплант линия оболочка','лингвини разрыв импланта'],
 ['implant-extracapsular','Внекапсульный разрыв','Силикон за фиброзной капсулой','Сверьте с силикон-селективной серией','На T2 жидкость тоже яркая','implant-seroma','имплант силикон','разрыв импланта'],
 ['implant-seroma','Периимплантная серома','Жидкость вокруг импланта','Отличите жидкость от свободного силикона','Поздний выпот требует отдельной оценки','implant-extracapsular','имплант жидкость','выпот']
]);
add('staging',[
 ['extent','Распространённость','Дополнительные участки усиления','Измерьте индексный узел и общий размах','Не суммируйте размеры раздельных узлов','segmental-dcis','стадия узел','мультифокальность'],
 ['nipple','Сосково-ареолярный комплекс','Усиление доходит до соска','Сверьте с противоположным соском','Втяжение само по себе неспецифично','skin','стадия сосок','сак'],
 ['skin','Контакт с кожей','Очаг расположен поверхностно','Разделите контакт и усиление кожи','Отёк сам по себе не определяет T4','nipple','стадия кожа','кожи'],
 ['posterior','Мышца и грудная стенка','Задний край узла у мышцы','Проверьте усиление мышцы и глубжележащие ткани','Исчезновение жировой прослойки не доказывает инвазию','extent','стадия узел','грудная мышца стенка'],
 ['nodes','Регионарные лимфоузлы','Изменение коры лимфоузла','Оцените ворота, сторону и уровень','Размер не определяет статус узла','extent','стадия','аксиллярные лу лимфоузлы']
]);
add('response',[
 ['complete','Полный ответ по МРТ','Исходное усиление исчезло','Сверьте ложе с исходной серией','МР-ответ не доказывает полный патоморфоз','residual-dcis','терапия динамика','нахт'],
 ['partial','Частичный ответ','Сохраняется усиление после терапии','Сравните размер и распределение','Один фрагмент может занижать протяжённость','complete','терапия динамика остаток','нахт'],
 ['residual-dcis','Остаточная DCIS','Сопоставьте исходную зону и ложе','Сверьте с кальцинатами на маммограммах','Компонент in situ может не усиливаться','complete','терапия динамика','нахт'],
 ['false-residual','Ложное впечатление остаточной опухоли','После лечения сохраняется усиление','Сопоставьте с исходной локализацией','Репарация может имитировать опухоль','partial','терапия динамика остаток','нахт']
]);
add('mimics',[
 ['papilloma','Внутрипротоковая папиллома','Узел по ходу протока','Отличите усиление от яркого сигнала до контраста','МРТ не определяет наличие атипии','linear-idc','узел сосок','выделения'],
 ['adenosis','Аденоз','Локальное усиление ткани','Сравните распределение с фоном','Кинетика может имитировать рак','levels','нме','немассовое усиление nme'],
 ['abscess','Абсцесс','Полость с усилением стенки','Оцените центр, стенку и окружающий отёк','Некротическая опухоль может выглядеть сходно','rim-cancer','ободок жидкость','кольцо мастит'],
 ['rim-cancer','Карцинома с периферическим усилением','Узел с усиливающимся ободком','Ищите солидные компоненты стенки','Кольцевидное усиление встречается и при абсцессе','abscess','ободок узел','кольцо рак']
]);
add('bpe',[
 ['levels','Фоновое усиление','Оцените обе железы на ранней фазе','Ищите участок с самостоятельным распределением','Выраженный фон может скрыть находку','segmental-dcis','фон','bpe фоновое паренхиматозное усиление'],
 ['fgt','Фиброгландулярная ткань','Оцените количество ткани на T1','Степень усиления оцените отдельно','Большой объём ткани не означает выраженный фон','levels','фон','fgt']
]);
const norm=s=>s.toLowerCase().replace(/ё/g,'е').trim();
const clockLink={title:'Локализация по часам',url:'breast-mri.html#breastClock',kind:'Циферблат · правая и левая железа'};
export const biCases=[
 ['2','cysts','Простые кисты · учебная оценка'],
 ['3','follow-up','Исходная оценка · диагностическая ловушка'],
 ['4','biopsy','Неровный контур · 4A в публикации'],
 ['5','cancer','Спикулированный узел']
].map(([score,id,title])=>({score,id,title,url:'breast-birads.html#'+id}));
export function breastHits(query){
 const q=norm(query);
 const study={title:'УЦ МЖ · Учебный центр GE',url:'breast-station.html#geLearn',kind:'Уроки'};
 const extra=q&&q.split(/\s+/).every(w=>'уц мж учебный центр обучение уроки ge volume viewer mr breast молочные железы roi карты msi pei ser субтракция практикум'.includes(w))?[study]:[];
 if(/циферблат|час(?:ы|ам|ах|ов)?(?:\s|$)|локализац/.test(q))extra.unshift(clockLink);
 if(/стадир|распростран|^tnm$|^ct$/.test(q))extra.push({title:'Рак МЖ · оценить местное распространение',url:'breast-staging.html#breastT',kind:'Стадирование'});
 const bi=q.replace(/[ .–‑-]/g,'').match(/^(?:birads|бирадс)([2-5]?)$/);
 if(bi)for(const c of biCases)if(!bi[1]||bi[1]===c.score)extra.push({title:'BI-RADS '+c.score+' · '+c.title,url:c.url,kind:'МР-пример'});
 return extra.concat(Object.values(cases).filter(c=>{
   const text=norm([c.title,c.sign,c.aliases,...c.tags].join(' '));
   return norm(query).split(/\s+/).every(w=>text.includes(w));
 }));
}
const labels={узел:'Узел',нме:'Немассовое усиление',фон:'Фон',линия:'Линии',ободок:'Ободок',жидкость:'Жидкость',имплант:'Имплант',операция:'После операции',терапия:'После терапии',стадия:'Стадирование',сегмент:'Сегмент',оболочка:'Оболочка',силикон:'Силикон',жир:'Жир',сосок:'Сосок',кожа:'Кожа',неровный:'Неровные края',чёткий:'Чёткий контур',деформация:'Деформация',динамика:'Динамика',остаток:'Остаточное усиление'};
export function breastHome(host){
 const box=document.createElement('section'), row=document.createElement('div'), out=document.createElement('div');
 box.id='breastHome';row.className='areaShortcuts';out.className='areaMatches';
 const filters=document.createElement('details'),summary=document.createElement('summary');
 summary.textContent='Подбор по нескольким признакам';
 summary.style.cssText='padding:13px 10px;color:#a7f2e3;cursor:pointer;font-weight:600';
 filters.style.cssText='border:1px solid #335661;border-radius:12px;margin-bottom:8px';
 filters.append(summary,row,out);
 box.append(filters);host.prepend(box);
 const panel=mountQuickAccess(host,{area:'breast',groups:findings()});
 const school=document.createElement('div');
 school.id='breastSchool';
 school.style.cssText='display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:7px;grid-column:1/-1;margin-bottom:6px';
 for(const [hash,title,hint] of [['geLearn','УЦ МЖ · Учебный центр','Уроки GE и мой прогресс'],['ge','Практикум GE','Карты и ROI']]){
  const a=document.createElement('a'),caption=document.createElement('small');
  a.href='breast-station.html#'+hash;a.textContent=title;
  a.style.cssText='display:flex;flex-direction:column;justify-content:center;min-height:54px;padding:8px 10px;overflow-wrap:anywhere;border:1px solid #47726f;background:#14343c;color:#a7f2e3;border-radius:12px;font:650 15px/1.3 system-ui;text-decoration:none';
  if(hash==='ge')a.style.background='#172d40';
  caption.textContent=hint;caption.style.cssText='font:400 12px/1.35 system-ui;color:#c1d8e1;margin-top:3px';
  a.append(caption);school.append(a);
 }
 const clock=document.createElement('a');
 clock.href=clockLink.url;
 clock.style.cssText='grid-column:1/-1;display:flex;align-items:center;gap:10px;box-sizing:border-box;min-height:48px;padding:8px 12px;border:1px solid #456581;background:#172d40;color:#e3f3ff;border-radius:12px;font:650 15px/1.3 system-ui;text-decoration:none';
 clock.innerHTML='<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#90d5f9" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/></svg>';
 const label=document.createElement('span'),arrow=document.createElement('span');
 label.textContent=clockLink.title;arrow.textContent='›';arrow.style.cssText='margin-left:auto;color:#8ce4d5;font-size:22px';
 clock.append(label,arrow);school.append(clock);
 panel.nav.prepend(school);
 const key='breastFilters1';
 let state={tags:[],compact:false,more:false};
 try{state=JSON.parse(sessionStorage.getItem(key))||state}catch{}
 filters.open=!!state.tags.length;
 function draw(){
  const {tags,compact,more}=state;
  row.replaceChildren();out.replaceChildren();
  const button=(label,action,active)=>{
   const b=document.createElement('button');b.textContent=label;
   if(active!==undefined)b.setAttribute('aria-pressed',String(active));
   b.onclick=()=>{action();draw()};row.append(b);
  };
  if(compact)button(tags.map(t=>labels[t]).join(' · ')+' — изменить',()=>state.compact=false);
  else{
   for(const [i,t] of Object.keys(labels).entries()){
    if(i>=10&&!more&&!tags.includes(t))continue;
    button(labels[t],()=>{
     const on=tags.includes(t);
     if(on)tags.splice(tags.indexOf(t),1);else tags.push(t);
     if(!on&&!state.collapsedOnce&&tags.length===3&&Object.values(cases).some(c=>tags.every(k=>c.tags.includes(k))))state.compact=state.collapsedOnce=true;
    },tags.includes(t));
   }
   button(more?'Скрыть детали':'Ещё признаки',()=>state.more=!more);
  }
  if(tags.length){
   button('Сбросить',()=>state={tags:[],compact:false,more:false});
   const groups=[[],[]];
   for(const c of Object.values(cases)){
    const match=tags.filter(t=>c.tags.includes(t));
    if(!match.length)continue;
    const a=document.createElement('a');a.textContent=c.title;a.href=c.url;
    const hint=document.createElement('small');hint.textContent=match.map(t=>labels[t]).join(' · ');a.append(hint);
    groups[Number(match.length!==tags.length)].push(a);
   }
   out.append(groups[0].length?'Все признаки':'Нет совпадения по всем признакам',...groups[0]);
   if(groups[1].length){
    const d=document.createElement('details'),s=document.createElement('summary');d.style.width='100%';
    s.textContent='Часть признаков · '+groups[1].length;d.append(s,...groups[1]);out.append(d);
   }
  }
  try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}
 }
 draw();
}

function findings(){
 const shot=(title,caption,url,file,crop)=>({title,caption,url,file,crop});
 const casesByFrame={
  series0:shot("Минимальное · 3 примера","Две MIP и пара T1 FS / MIP","bpe-series.html?grade=0","atlas422/m00.jpg"),
  series1:shot("Слабое · 3 примера","Две MIP и пара T1 FS / MIP","bpe-series.html?grade=1","atlas422/m10.jpg"),
  series2:shot("Умеренное · 3 примера","Две MIP и пара T1 FS / MIP","bpe-series.html?grade=2","atlas422/m20.jpg"),
  series3:shot("Выраженное · 3 примера","Две MIP и пара T1 FS / MIP","bpe-series.html?grade=3","atlas422/m30.jpg"),
  "fibroadenoma":shot("Фиброаденома","Динамическая T1","breast-real.html?quickPhoto=1#fibroadenoma","breast-real/fibroadenoma-dce.webp",[2.1,1.10296,0.022,0.10296]),
  "invasive-mass":shot("Инвазивная карцинома · узел","Динамическая T1","breast-real.html?quickPhoto=1#invasive-mass","breast-real/invasive-mass-dce.webp",[1.94,1.14207,0.9306,0.09317]),
  "papilloma":shot("Внутрипротоковая папиллома","Узел по ходу протока","breast-mimics.html?quickPhoto=1#papilloma","breast-mimics/papilloma-c.png",[1.25,1.41304,0.1125,0.26304]),
  "adenosis:2":shot("Аденоз","Локальное усиление ткани","breast-mimics.html?quickPhoto=2#adenosis","breast-mimics/adenosis-c.png",[2.1457,1.0,1.07198,0.0]),
  "rim-cancer":shot("Карцинома с периферическим усилением","Узел с усиливающимся ободком","breast-mimics.html?quickPhoto=1#rim-cancer","breast-mimics/rim-cancer-a.png",[1.37,1.44625,0.2035,0.18797]),
  "enhancing-fat-necrosis":shot("Жировой некроз с усилением","Неправильные края в ложе операции","breast-postop.html?quickPhoto=1#enhancing-fat-necrosis","breast-postop/enhancing-fat-necrosis-b.webp",[1.46,1.16402,0.322,0.04167]),
  "segmental-dcis":shot("Сегментарное усиление · DCIS","Усиление в пределах сегмента","breast-real.html?quickPhoto=1#segmental-dcis","breast-real/segmental-dcis-post.webp",[1.18,1.19454,0.0828,0.11549]),
  "linear-idc":shot("Линейное усиление · карцинома","После контрастирования","breast-real.html?quickPhoto=1#linear-idc","breast-real/linear-idc-sub.webp",[1.48,1.42847,0.024,0.21423]),
  "clumped-ilc":shot("Сгруппированное усиление · дольковый рак","После контрастирования","breast-real.html?quickPhoto=1#clumped-ilc","breast-real/clumped-ilc-sub.webp",[1.42,1.24692,0.2856,0.10871]),
  "linear-inflammation":shot("Перидуктальное воспаление","После контрастирования","breast-real.html?quickPhoto=1#linear-inflammation","breast-real/linear-inflammation-sub.webp",[1.47,1.4311,0.1363,0.18352]),
  "residual-dcis:2":shot("Остаточная DCIS","После лечения · ранняя постконтрастная T1","breast-response.html?quickPhoto=2#residual-dcis","breast-response/residual-dcis-b.png",[2.17576,1.0,0.98435,0.0]),
  "cysts":shot("Практикум BI-RADS · сравнение серий","T2 с подавлением жира · один из срезов","breast-birads.html?quickPhoto=1#cysts","breast-birads/cysts-1.png"),
  "cysts:2":shot("Практикум BI-RADS · сравнение серий","T1 с подавлением жира после контраста","breast-birads.html?quickPhoto=2#cysts","breast-birads/cysts-2.png"),
  "seroma":shot("Послеоперационная серома","STIR","breast-postop.html?quickPhoto=1#seroma","breast-postop/seroma-a.webp",[1.27,1.70333,0.1053,0.36615]),
  "seroma:2":shot("Послеоперационная серома","После контрастирования","breast-postop.html?quickPhoto=2#seroma","breast-postop/seroma-b.webp",[1.24,1.57042,0.096,0.28825]),
  "abscess":shot("Абсцесс","Жидкостный сигнал","breast-mimics.html?quickPhoto=1#abscess","breast-mimics/abscess-a.webp",[1.74074,1.0,0.20551,0.0]),
  "abscess:2":shot("Абсцесс","Усиление стенки","breast-mimics.html?quickPhoto=2#abscess","breast-mimics/abscess-b.png",[1.69,1.01879,0.1863,0.0]),
  "implant-seroma":shot("Периимплантная серома","Жидкость вокруг импланта","breast-implants.html?quickPhoto=1#implant-seroma","breast-implants/seroma.jpg"),
  "abscess:3":shot("Абсцесс","Субтракция","breast-mimics.html?quickPhoto=3#abscess","breast-mimics/abscess-c.webp",[1.68,1.01753,0.1836,0.0]),
  "enhancing-fat-necrosis:2":shot("Жировой некроз с усилением","Неправильные края в ложе операции","breast-postop.html?quickPhoto=2#enhancing-fat-necrosis","breast-postop/enhancing-fat-necrosis-c.webp",[1.44,1.12747,0.308,0.02584]),
  "fibroadenoma:3":shot("Фиброаденома","DWI","breast-real.html?quickPhoto=3#fibroadenoma","breast-real/fibroadenoma-dwi.webp",[2.06,1.08374,0.0106,0.08374]),
  "fibroadenoma:4":shot("Фиброаденома","Карта ИКД","breast-real.html?quickPhoto=4#fibroadenoma","breast-real/fibroadenoma-adc.webp",[2.0,1.04696,0.01,0.04696]),
  "invasive-mass:3":shot("Инвазивная карцинома · узел","DWI","breast-real.html?quickPhoto=3#invasive-mass","breast-real/invasive-mass-dwi.webp",[2.05,1.21039,1.029,0.12999]),
  "invasive-mass:4":shot("Инвазивная карцинома · узел","Карта ИКД","breast-real.html?quickPhoto=4#invasive-mass","breast-real/invasive-mass-adc.webp",[1.98,1.1639,0.9702,0.09923]),
  "linear-idc:2":shot("Линейное усиление · карцинома","DWI","breast-real.html?quickPhoto=2#linear-idc","breast-real/linear-idc-dwi.webp",[1.88,1.04492,0.0088,0.0]),
  "linear-idc:3":shot("Линейное усиление · карцинома","Карта ИКД","breast-real.html?quickPhoto=3#linear-idc","breast-real/linear-idc-adc.webp",[1.86,1.45835,0.0086,0.19546]),
  "linear-inflammation:2":shot("Перидуктальное воспаление","DWI","breast-real.html?quickPhoto=2#linear-inflammation","breast-real/linear-inflammation-dwi.png",[1.8,1.04935,0.192,0.0]),
  "linear-inflammation:3":shot("Перидуктальное воспаление","Карта ИКД","breast-real.html?quickPhoto=3#linear-inflammation","breast-real/linear-inflammation-adc.webp",[1.77,1.23536,0.1848,0.07469]),
  "clumped-ilc:2":shot("Сгруппированное усиление · дольковый рак","DWI","breast-real.html?quickPhoto=2#clumped-ilc","breast-real/clumped-ilc-dwi.png",[1.78831,1.0,0.5979,0.0]),
  "clumped-ilc:3":shot("Сгруппированное усиление · дольковый рак","Карта ИКД","breast-real.html?quickPhoto=3#clumped-ilc","breast-real/clumped-ilc-adc.png",[1.76,1.11527,0.57,0.03837]),
  "levels":shot("Фоновое усиление","Минимальное","breast-bpe.html?quickPhoto=1#levels","breast-bpe/bpe-minimal.png"),
  "levels:2":shot("Фоновое усиление","Слабое","breast-bpe.html?quickPhoto=2#levels","breast-bpe/bpe-mild.webp"),
  "levels:3":shot("Фоновое усиление","Умеренное","breast-bpe.html?quickPhoto=3#levels","breast-bpe/bpe-moderate.png"),
  "levels:4":shot("Фоновое усиление","Выраженное","breast-bpe.html?quickPhoto=4#levels","breast-bpe/bpe-marked.png"),
  "fgt":shot("Фиброгландулярная ткань","A · Почти полностью жировая","breast-bpe.html?quickPhoto=1#fgt","breast-bpe/fgt-a.png"),
  "fgt:2":shot("Фиброгландулярная ткань","B · Рассеянная фиброгландулярная ткань","breast-bpe.html?quickPhoto=2#fgt","breast-bpe/fgt-b.png"),
  "fgt:3":shot("Фиброгландулярная ткань","C · Неоднородная фиброгландулярная ткань","breast-bpe.html?quickPhoto=3#fgt","breast-bpe/fgt-c.webp"),
  "fgt:4":shot("Фиброгландулярная ткань","D · Очень большое количество фиброгландулярной ткани","breast-bpe.html?quickPhoto=4#fgt","breast-bpe/fgt-d.png"),
  "radiation":shot("После облучения","Асимметрия фонового усиления","breast-postop.html?quickPhoto=1#radiation","breast-postop/radiation-a.webp"),
  "papilloma:2":shot("Внутрипротоковая папиллома","Узел по ходу протока","breast-mimics.html?quickPhoto=2#papilloma","breast-mimics/papilloma-d.png",[1.23,1.38292,0.1035,0.24835]),
  "nipple":shot("Сосково-ареолярный комплекс","A · Аксиальная реконструкция постконтрастной T1","breast-staging.html?quickPhoto=1#nipple","breast-staging/nipple-h7a.webp"),
  "nipple:2":shot("Сосково-ареолярный комплекс","B · Сагиттальная реконструкция той же серии","breast-staging.html?quickPhoto=2#nipple","breast-staging/nipple-h7b.webp"),
  "extent":shot("Распространённость","A · Ранняя постконтрастная T1","breast-staging.html?quickPhoto=1#extent","breast-staging/extent-h3a.webp"),
  "extent:2":shot("Распространённость","B · Сагиттальная реконструкция постконтрастной T1","breast-staging.html?quickPhoto=2#extent","breast-staging/extent-h3b.webp"),
  "skin":shot("Контакт с кожей","B · Сагиттальная реконструкция постконтрастной T1","breast-staging.html?quickPhoto=1#skin","breast-staging/skin-h11b.webp"),
  "skin:2":shot("Контакт с кожей","A · Ранняя постконтрастная T1","breast-staging.html?quickPhoto=2#skin","breast-staging/skin-h12a.webp"),
  "skin:3":shot("Контакт с кожей","B · T2","breast-staging.html?quickPhoto=3#skin","breast-staging/skin-h12b.webp"),
  "posterior":shot("Мышца и грудная стенка","A · Нативная T1","breast-staging.html?quickPhoto=1#posterior","breast-staging/posterior-h14a.webp"),
  "posterior:2":shot("Мышца и грудная стенка","B · Сагиттальная реконструкция постконтрастной T1","breast-staging.html?quickPhoto=2#posterior","breast-staging/posterior-h14b.webp"),
  "posterior:3":shot("Мышца и грудная стенка","E · Постконтрастная T1 с подавлением жира","breast-staging.html?quickPhoto=3#posterior","breast-staging/posterior-k5e.png"),
  "nodes":shot("Регионарные лимфоузлы","A · Аксиальная постконтрастная T1 с подавлением жира","breast-staging.html?quickPhoto=1#nodes","breast-staging/nodes-h15a.webp",[1.77,1.03545,0.7623,0.02223]),
  "nodes:2":shot("Регионарные лимфоузлы","C · Корональная постконтрастная T1 с подавлением жира","breast-staging.html?quickPhoto=2#nodes","breast-staging/nodes-h15c.webp",[1.73,1.13099,0.7081,0.02731]),
  "nodes:3":shot("Регионарные лимфоузлы","D · Корональная постконтрастная T1 с подавлением жира","breast-staging.html?quickPhoto=3#nodes","breast-staging/nodes-h15d.webp",[1.72,1.12445,0.7056,0.02457]),
  "nodes:4":shot("Регионарные лимфоузлы","F · Постконтрастная T1 с подавлением жира","breast-staging.html?quickPhoto=4#nodes","breast-staging/nodes-k5f.png"),
  "scar":shot("Послеоперационный рубец","Деформация в зоне операции","breast-postop.html?quickPhoto=1#scar","breast-postop/scar-a.png",[2.08746,1.0,0.03525,0.0]),
  "scar:2":shot("Послеоперационный рубец","Деформация в зоне операции","breast-postop.html?quickPhoto=2#scar","breast-postop/scar-b.png",[2.08746,1.0,0.04361,0.0]),
  "fat-necrosis":shot("Жировой некроз","Жир в зоне реконструкции","breast-postop.html?quickPhoto=1#fat-necrosis","breast-postop/fat-necrosis-b.webp",[1.8,1.14336,0.088,0.0]),
  "recurrence:2":shot("Подозрение на рецидив","Первое исследование · сагиттальная постконтрастная T1 с подавлением жира","breast-postop.html?quickPhoto=2#recurrence","breast-postop/recurrence-b.webp",[1.31,1.30476,0.1705,0.21722]),
  "recurrence:3":shot("Подозрение на рецидив","Второе исследование · сагиттальное постконтрастное изображение","breast-postop.html?quickPhoto=3#recurrence","breast-postop/recurrence-c.webp",[1.3,1.30417,0.156,0.21228]),
  "complete":shot("Полный ответ по МРТ","До лечения · контрастная МРТ","breast-response.html?quickPhoto=1#complete","breast-response/complete-a.webp",[1.91,1.09451,0.8827,0.07333]),
  "complete:2":shot("Полный ответ по МРТ","После лечения · контрастная МРТ","breast-response.html?quickPhoto=2#complete","breast-response/complete-b.webp",[1.91,1.10282,0.8827,0.07768]),
  "partial":shot("Частичный ответ","До лечения · контрастная МРТ","breast-response.html?quickPhoto=1#partial","breast-response/partial-a.webp",[1.9263,1.0,0.08017,0.0]),
  "partial:2":shot("Частичный ответ","Промежуточная МРТ · с контрастом","breast-response.html?quickPhoto=2#partial","breast-response/partial-b.webp",[1.93929,1.0,0.08408,0.0]),
  "partial:3":shot("Частичный ответ","После лечения · контрастная МРТ","breast-response.html?quickPhoto=3#partial","breast-response/partial-c.webp",[1.93929,1.0,0.08408,0.0]),
  "residual-dcis":shot("Остаточная DCIS","До лечения · МРТ с контрастом","breast-response.html?quickPhoto=1#residual-dcis","breast-response/residual-dcis-a.png",[2.22981,1.0,1.01132,0.0]),
  "residual-dcis:3":shot("Остаточная DCIS","После лечения · поздняя постконтрастная T1","breast-response.html?quickPhoto=3#residual-dcis","breast-response/residual-dcis-d.png",[2.22981,1.0,1.02123,0.0]),
  "false-residual":shot("Ложное впечатление остаточной опухоли","До лечения · МРТ с контрастом","breast-response.html?quickPhoto=1#false-residual","breast-response/false-residual-a.png",[3.04459,1.0,1.70774,0.0]),
  "false-residual:2":shot("Ложное впечатление остаточной опухоли","После лечения · ранняя постконтрастная T1","breast-response.html?quickPhoto=2#false-residual","breast-response/false-residual-b.png",[2.95062,1.0,1.6396,0.0]),
  "false-residual:3":shot("Ложное впечатление остаточной опухоли","После лечения · поздняя постконтрастная T1","breast-response.html?quickPhoto=3#false-residual","breast-response/false-residual-d.png",[2.96894,1.0,1.65289,0.0]),
  "implant-folds":shot("Радиальная складка","Линия у края импланта","breast-implants.html?quickPhoto=1#implant-folds","breast-implants/normal.jpg"),
  "implant-intracapsular":shot("Внутрикапсульный разрыв","Волнистые линии внутри импланта","breast-implants.html?quickPhoto=1#implant-intracapsular","breast-implants/intracapsular.jpg",[1.78,1.40782,0.741,0.30878]),
  "implant-extracapsular":shot("Внекапсульный разрыв","Силикон за фиброзной капсулой","breast-implants.html?quickPhoto=1#implant-extracapsular","breast-implants/extracapsular.jpg",[1.06,1.15243,0.0336,0.08926]),
  "fat-necrosis:2":shot("Жировой некроз","Жир в зоне реконструкции","breast-postop.html?quickPhoto=2#fat-necrosis","breast-postop/fat-necrosis-c.webp",[1.78,1.04949,0.0858,0.0]),
  "fat-necrosis:3":shot("Жировой некроз","Жир в зоне реконструкции","breast-postop.html?quickPhoto=3#fat-necrosis","breast-postop/fat-necrosis-d.webp",[1.76,1.12922,0.076,0.0]),
  "enhancing-fat-necrosis:3":shot("Жировой некроз с усилением","Неправильные края в ложе операции","breast-postop.html?quickPhoto=3#enhancing-fat-necrosis","breast-postop/enhancing-fat-necrosis-d.webp",[1.42,1.0667,0.294,0.0])
 };
 return [
  {key:"mass",title:"Узел",head:"Узловое образование",icon:["#77decd","M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],
   items:[casesByFrame["fibroadenoma"],casesByFrame["invasive-mass"],casesByFrame["papilloma"],casesByFrame["adenosis:2"],casesByFrame["rim-cancer"],casesByFrame["enhancing-fat-necrosis"]]},
  {key:"nme",title:"Усиление без узла",head:"Немассовое усиление · NME",icon:["#8ebffd","M3 12L20 3M3 12L20 21M7 12H10M13 10H16M13 14H16M19 8H21M19 16H21"],
   items:[casesByFrame["segmental-dcis"],casesByFrame["linear-idc"],casesByFrame["clumped-ilc"],casesByFrame["linear-inflammation"],casesByFrame["adenosis:2"],casesByFrame["residual-dcis:2"]]},
  {key:"liquid",title:"Жидкость",head:"Кисты и жидкостные скопления",icon:["#f5c276","M12 2Q1 14 7 19Q12 24 17 19Q23 14 12 2ZM8 14Q8 17 11 18"],
   items:[casesByFrame["cysts"],casesByFrame["cysts:2"],casesByFrame["seroma"],casesByFrame["seroma:2"],casesByFrame["abscess"],casesByFrame["abscess:2"],casesByFrame["implant-seroma"]]},
  {key:"rim",title:"Ободок",head:"Периферическое усиление",icon:["#e6a1cb","M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],
   items:[casesByFrame["abscess:2"],casesByFrame["abscess:3"],casesByFrame["rim-cancer"],casesByFrame["enhancing-fat-necrosis:2"],casesByFrame["seroma:2"]]},
  {key:"diffusion",title:"DWI / ИКД",head:"Диффузия · DWI и карты ИКД",icon:["#b2a1ff","M6 3V20L2 16M6 20L10 16M18 21V4L14 8M18 4L22 8"],
   items:[casesByFrame["fibroadenoma:3"],casesByFrame["fibroadenoma:4"],casesByFrame["invasive-mass:3"],casesByFrame["invasive-mass:4"],casesByFrame["linear-idc:2"],casesByFrame["linear-idc:3"],casesByFrame["linear-inflammation:2"],casesByFrame["linear-inflammation:3"],casesByFrame["clumped-ilc:2"],casesByFrame["clumped-ilc:3"]]},
  {key:"bpe",title:"Фон",head:"Фоновое усиление и количество ткани",icon:["#89dce9","M3 19H21M5 15V12M10 15V9M15 15V6M20 15V3"],
   items:[casesByFrame["series0"],casesByFrame["series1"],casesByFrame["series2"],casesByFrame["series3"],casesByFrame["levels"],casesByFrame["levels:2"],casesByFrame["levels:3"],casesByFrame["levels:4"],casesByFrame["fgt"],casesByFrame["fgt:2"],casesByFrame["fgt:3"],casesByFrame["fgt:4"],casesByFrame["radiation"]]},
  {key:"duct",title:"Протоки",head:"Протоки и сосково-ареолярный комплекс",icon:["#77decd","M2 12H8L19 3M8 12H22M8 12L19 21M14 7L21 8M14 17L21 16"],
   items:[casesByFrame["papilloma"],casesByFrame["papilloma:2"],casesByFrame["linear-idc"],casesByFrame["linear-inflammation"],casesByFrame["nipple"],casesByFrame["nipple:2"]]},
  {key:"spread",title:"Стадирование",head:"Протяжённость, кожа и грудная стенка",icon:["#8ebffd","M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15M6 12H18"],
   items:[casesByFrame["extent"],casesByFrame["extent:2"],casesByFrame["nipple:2"],casesByFrame["skin"],casesByFrame["skin:2"],casesByFrame["skin:3"],casesByFrame["posterior"],casesByFrame["posterior:2"],casesByFrame["posterior:3"]]},
  {key:"nodes",title:"Лимфоузлы",head:"Регионарные лимфоузлы",icon:["#f5c276","M4 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0M14 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0M7 9L12 15L17 10M12 15V22"],
   items:[casesByFrame["nodes"],casesByFrame["nodes:2"],casesByFrame["nodes:3"],casesByFrame["nodes:4"]]},
  {key:"post",title:"После операции",head:"Ложе операции и изменения после облучения",icon:["#e6a1cb","M4 20L20 4M4 13L11 20M8 9L15 16M12 5L19 12"],
   items:[casesByFrame["scar"],casesByFrame["scar:2"],casesByFrame["seroma"],casesByFrame["fat-necrosis"],casesByFrame["enhancing-fat-necrosis:2"],casesByFrame["radiation"],casesByFrame["recurrence:2"],casesByFrame["recurrence:3"]]},
  {key:"response",title:"Ответ на лечение",head:"Динамика на фоне терапии",icon:["#b2a1ff","M3 3V21H21M6 6L12 12L16 10L21 17M16 17H21V12"],
   items:[casesByFrame["complete"],casesByFrame["complete:2"],casesByFrame["partial"],casesByFrame["partial:2"],casesByFrame["partial:3"],casesByFrame["residual-dcis"],casesByFrame["residual-dcis:2"],casesByFrame["residual-dcis:3"],casesByFrame["false-residual"],casesByFrame["false-residual:2"],casesByFrame["false-residual:3"]]},
  {key:"implant",title:"Импланты",head:"Оболочка, силикон и жидкость",icon:["#89dce9","M2 17C2 4 22 4 22 17Q12 22 2 17ZM6 15Q12 5 18 15"],
   items:[casesByFrame["implant-folds"],casesByFrame["implant-intracapsular"],casesByFrame["implant-extracapsular"],casesByFrame["implant-seroma"]]},
  {key:"fat",title:"Жир",head:"Жировой некроз и послеоперационные изменения",icon:["#77decd","M3 8a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 15a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],
   items:[casesByFrame["fat-necrosis"],casesByFrame["fat-necrosis:2"],casesByFrame["fat-necrosis:3"],casesByFrame["enhancing-fat-necrosis"],casesByFrame["enhancing-fat-necrosis:2"],casesByFrame["enhancing-fat-necrosis:3"]]}
 ].map(group=>organizeBreast(group,casesByFrame));
}

const tasks={
 mass:['Оценить находку по BI-RADS','breast-mri.html#birads',
  ['Чёткий контур','Форма и края','fibroadenoma'],['Неровные края','Карцинома и её имитация','invasive-mass enhancing-fat-necrosis'],['По ходу протока','Внутрипротоковый узел','papilloma'],['Ободок','Периферическое усиление','rim-cancer'],['Локальное усиление','Аденоз','adenosis:2']],
 nme:['Описать распределение и усиление','breast-mri.html#lexicon',
  ['Сегментарное','По направлению к соску','segmental-dcis'],['Линейное','Опухоль или воспаление','linear-idc linear-inflammation'],['Сгруппированное','Внутренний рисунок','clumped-ilc'],['Локальное','Аденоз','adenosis:2'],['После лечения','Остаточное усиление','residual-dcis:2']],
 liquid:['Проверить паттерн','breast-mri.html#patterns',
  ['Киста','Сравнить серии','cysts cysts:2'],['В ложе операции','Серома','seroma seroma:2'],['С воспалением','Содержимое и стенка','abscess abscess:2'],['Вокруг импланта','Периимплантная жидкость','implant-seroma']],
 rim:['Проверить на субтракции','breast-station.html#map',
  ['Абсцесс','Стенка и субтракция','abscess:2 abscess:3'],['Опухоль','Усиление по периферии','rim-cancer'],['После операции','Жировой некроз и серома','enhancing-fat-necrosis:2 seroma:2']],
 diffusion:['Как сопоставить DWI и ИКД','breast-station.html#dwi',
  ['Узел с чётким контуром','Фиброаденома','fibroadenoma:3 fibroadenoma:4'],['Неправильный узел','Инвазивная карцинома','invasive-mass:3 invasive-mass:4'],['Линейное усиление','Опухоль и воспаление','linear-idc:2 linear-idc:3 linear-inflammation:2 linear-inflammation:3'],['Сгруппированное усиление','Дольковая карцинома','clumped-ilc:2 clumped-ilc:3']],
 bpe:['Проверить выбор фазы и карты','breast-station.html#read',
  ['Фоновое усиление','BPE · 12 новых примеров и 4 исходных','series0 series1 series2 series3 levels levels:2 levels:3 levels:4'],['Количество ткани','FGT · категории A–D','fgt fgt:2 fgt:3 fgt:4'],['После облучения','Изменения фона','radiation']],
 duct:['Описание по BI-RADS','breast-mri.html#lexicon',
  ['Узел в протоке','Папиллома','papilloma papilloma:2'],['Линейное усиление','Опухоль или воспаление','linear-idc linear-inflammation'],['Сосок и ареола','Две плоскости','nipple nipple:2']],
 spread:['Оценить местную категорию T','breast-staging.html#breastT',
  ['Размах опухоли','Размер и отдельный очаг','extent extent:2'],['Сосок и ареола','Сагиттальная реконструкция','nipple:2'],['Кожа','Контакт и вовлечение','skin skin:2 skin:3'],['Грудная стенка','Отличить от поражения мышцы','posterior posterior:2 posterior:3']],
 nodes:['Оценить распространённость','breast-staging.html#breastT',
  ['Аксиальная серия','Локализация узла','nodes'],['Корональные срезы','Сопоставить уровни','nodes:2 nodes:3'],['Дополнительный кадр','Постконтрастная T1','nodes:4']],
 post:['Сопоставить раннюю фазу и SUB','breast-station.html#map',
  ['Рубец','Деформация ложа','scar scar:2'],['Жидкость','Серома','seroma'],['Жировой некроз','С усилением и без него','fat-necrosis enhancing-fat-necrosis:2'],['После облучения','Изменения ткани','radiation'],['Подозрение на рецидив','Сравнить кадры','recurrence:2 recurrence:3']],
 response:['Как поставить ROI','breast-station.html#roi',
  ['Усиление исчезло','До и после лечения','complete complete:2'],['Уменьшилось','Три исследования','partial partial:2 partial:3'],['Сохраняется','Остаточная DCIS','residual-dcis residual-dcis:2 residual-dcis:3'],['Ложное впечатление','Сравнить раннюю и позднюю фазы','false-residual false-residual:2 false-residual:3']],
 implant:['Оценить целостность импланта','breast-mri.html#implants',
  ['Складка или разрыв?','Сопоставить линии оболочки','implant-folds implant-intracapsular'],['За капсулой','Силикон','implant-extracapsular'],['Жидкость','Периимплантная серома','implant-seroma']],
 fat:['Сопоставить серии','breast-station.html#modes',
  ['Жир в зоне реконструкции','Сравнить три кадра','fat-necrosis fat-necrosis:2 fat-necrosis:3'],['Неровные края','Жировой некроз с усилением','enhancing-fat-necrosis enhancing-fat-necrosis:2 enhancing-fat-necrosis:3']]
};
function organizeBreast(group,frames){
 const [title,url,...topics]=tasks[group.key];
 const colors=['#7be1d4','#88bdf3','#ffcc8c','#eda9c8','#c7b5ff'];
 return {...group,action:{title,url},topics:topics.map(([title,hint,keys],i)=>({
  title,hint,color:colors[i],rows:keys.split(' ').map(k=>frames[k].url)
 }))};
}
