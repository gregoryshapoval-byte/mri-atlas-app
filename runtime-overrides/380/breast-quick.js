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
export function breastHits(query){
 return Object.values(cases).filter(c=>{
   const text=norm([c.title,c.sign,c.aliases,...c.tags].join(' '));
   return norm(query).split(/\s+/).every(w=>text.includes(w));
 });
}
const labels={узел:'Узел',нме:'Немассовое усиление',фон:'Фон',линия:'Линии',ободок:'Ободок',жидкость:'Жидкость',имплант:'Имплант',операция:'После операции',терапия:'После терапии',стадия:'Стадирование',сегмент:'Сегмент',оболочка:'Оболочка',силикон:'Силикон',жир:'Жир',сосок:'Сосок',кожа:'Кожа',неровный:'Неровные края',чёткий:'Чёткий контур',деформация:'Деформация',динамика:'Динамика',остаток:'Остаточное усиление'};
export function breastHome(host){
 const box=document.createElement('section'), row=document.createElement('div'), out=document.createElement('div');
 box.id='breastHome';row.className='areaShortcuts';out.className='areaMatches';
 box.innerHTML='<strong>Что видно на МРТ?</strong>';
 const station=document.createElement('a');
 station.href='breast-station.html';station.textContent='Работа на станции · карты, ROI, ДВИ →';
 station.style.cssText='display:block;padding:11px 9px;margin:0 0 9px;border:1px solid #47726f;background:#14343c;color:#a7f2e3;border-radius:12px;font-size:15px';
 box.prepend(station);
 box.append(row,out);host.prepend(box);
 const key='breastFilters1';
 let state={tags:[],compact:false,more:false};
 try{state=JSON.parse(sessionStorage.getItem(key))||state}catch{}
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
