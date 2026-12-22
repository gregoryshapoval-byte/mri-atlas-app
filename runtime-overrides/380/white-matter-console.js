// Stage 4: teaching comparisons. Source images remain in their original cases.
// A group is not a longitudinal examination unless its note explicitly says so.
export const isWhiteMatterPage=page=>['demyelination','small-vessel'].includes(page);
export const whiteMatterReports={
 'ms-pv':['На аксиальной FLAIR определяются овальные гиперинтенсивные очаги у стенок боковых желудочков.','Перивентрикулярный паттерн, характерный для демиелинизации. В источнике — РС; по одному кадру критерии диагноза не оцениваются.'],
 'ms-jc':['На FLAIR гиперинтенсивный очаг непосредственно прилежит к коре.','Юкстакортикальный очаг в опубликованном случае РС; топография поддерживает демиелинизирующий паттерн.'],
 'ms-cortical':['На корональной T2 определяются изменения сигнала в коре височной доли в отмеченной области.','Кортикальный очаг по данным публикации. При рутинной МРТ 1,5 Т корковую локализацию необходимо подтверждать доступными сериями.'],
 'ms-t2':['На аксиальном T2 определяются овальные очаги у бокового желудочка.','Топография и форма больше соответствуют демиелинизирующему паттерну в данном опубликованном примере РС.'],
 'ms-callosal':['На сагиттальном T1 видны гипоинтенсивные изменения в отмеченной каллозосептальной области.','Изменения мозолистого тела в опубликованном случае РС. Не отдельная дополнительная область диссеминации в пространстве.'],
 chiasm:['На FLAIR отмечено поражение заднего оптического пути с вовлечением области хиазмы.','Оптический паттерн в опубликованном случае NMOSD; этиология требует клинико-серологической оценки.'],
 optic:['После введения контраста в представленном аксиальном кадре определяется протяжённое усиление левого зрительного нерва.','Признаки оптического неврита по данным источника. Протяжённость и распределение — ориентиры дифференциальной диагностики, не самостоятельный диагноз NMOSD.'],
 postrema:['На сагиттальном T2 в дорсальном отделе продолговатого мозга отмечено изменение сигнала.','Поражение области area postrema в опубликованном примере NMOSD. Сопоставить с соответствующим клиническим синдромом.'],
 hypothalamus:['На аксиальном FLAIR отмечено гипоталамическое и периепендимальное распределение изменений.','Паттерн, возможный при AQP4-NMOSD; МРТ не заменяет определение антител.'],
 'mog-fluffy':['В инфратенториальной области на FLAIR определяется плохо отграниченный гиперинтенсивный очаг.','Нечёткий очаг в опубликованном примере MOGAD; признак неспецифичен и требует клинико-серологического сопоставления.'],
 'ms-cord-sag':['На сагиттальном T2 видны короткий очаг и отдельный хронический очаг по подписи авторов.','Мультифокальное поражение спинного мозга в опубликованном случае РС. Активность по одному T2-кадру не определять.'],
 'ms-cord-ax':['На поперечном T2 в отмеченной зоне вовлечены серое вещество и задние столбы.','Очаг миелопатии в опубликованном случае РС; распределение не является патогномоничным.'],
 'nmo-cord-sag':['На сагиттальном T2 определяется протяжённое изменение сигнала в грудном отделе спинного мозга.','Паттерн протяжённого миелита в AQP4-положительном случае; этиология не определяется одной длиной очага.'],
 'nmo-cord-ax':['На аксиальном T2 поражение занимает преимущественно центральные отделы спинного мозга.','Центральный паттерн миелита в опубликованном AQP4-NMOSD.'],
 'mog-cord-sag':['На сагиттальном T2 видно линейное протяжённое поражение шейно-грудного отдела спинного мозга.','Паттерн миелита в опубликованном случае MOGAD.'],
 'mog-cord-ax':['На аксиальном T2 преимущественно вовлечено серое вещество, формируя H-образный паттерн.','Поражение серого вещества спинного мозга в опубликованном случае MOGAD; признак не специфичен.'],
 'svd-wmh':['На аксиальном T2 определяются перивентрикулярные и глубокие гиперинтенсивные изменения белого вещества.','Паттерн изменений белого вещества в сосудистом примере. Этиология и суммарный балл по одному кадру не устанавливаются.'],
 'svd-lacune':['На T2 отмечены мелкие ликвороподобные полостные изменения.','Лакуны по данным публикации; при оценке исследования сопоставлять T1, T2 и FLAIR, исключать ПВП.'],
 'svd-cmb':['На SWI определяются множественные гипоинтенсивные включения, отмеченные авторами.','Микрокровоизлияния в опубликованном сосудистом примере. Оценить распределение и исключить имитаторы по полному набору серий.'],
 coexist:['На SWI в отмеченной области виден очаг потери сигнала.','Микрокровоизлияние в опубликованном случае РС. Сосудистая патология и демиелинизация могут сосуществовать.'],
 'completion-tdl':['На представленных ДВИ, ИКД и T1 после контрастирования — очаг с периферическими изменениями диффузии и незамкнутым контрастным кольцом.','Тумефактивная демиелинизация по данным источника; сравнить с опухолью и абсцессом, не устанавливать диагноз по кольцу отдельно.'],
 'completion-balo':['На PD/T2 и FLAIR определяется очаг с концентрическим слоистым строением. Представлены исходные серии и контроль через три месяца.','Бало-подобный паттерн в опубликованном случае РС; динамику оценивать по одноимённым сериям.'],
 'completion-adem':['На T2 в представленных плоскостях видны субкортикальные изменения сигнала.','Изменения в опубликованном случае острого диссеминированного энцефаломиелита. МРТ без клинического контекста не подтверждает ОДЭМ.'],
 'faz-zero':['На опубликованном FLAIR не показаны изменения белого вещества, учитываемые шкалой Fazekas.','В источнике Fazekas 0 по всему исследованию. Один иллюстративный срез не заменяет оценку всей серии.'],
 dwmh1:['В глубоком белом веществе на T2 раздельные точечные гиперинтенсивные очаги.','Изменения глубокого белого вещества по морфологии DWMH 1 (Fazekas), согласно исходной иллюстрации.'],
 dwmh2:['В глубоком белом веществе на T2 определяются очаги с тенденцией к слиянию.','Паттерн DWMH 2 (Fazekas) в исходной иллюстрации; перивентрикулярную степень оценивать отдельно.'],
 dwmh3:['В глубоком белом веществе на T2 определяются обширные сливные изменения.','Паттерн DWMH 3 (Fazekas) в исходной иллюстрации. Выраженность изменений сама по себе не устанавливает этиологию.'],
 pvh1:['На T2 определяется тонкая перивентрикулярная кайма или небольшие участки около рогов желудочков.','Перивентрикулярный паттерн PVH 1 (Fazekas) по исходной иллюстрации.'],
 pvh2:['На T2 определяется гладкий перивентрикулярный ореол повышенного сигнала.','Перивентрикулярный паттерн PVH 2 (Fazekas); глубокие изменения оценивать отдельно.'],
 pvh3:['На T2 видны неровные перивентрикулярные гиперинтенсивные изменения с распространением в глубокое белое вещество.','Перивентрикулярный паттерн PVH 3 (Fazekas) по исходному примеру.'],
 lacune:['На T2 видны полостные изменения с ликвороподобным сигналом, отмеченные стрелками.','Лакуны по данным источника; для уверенной характеристики требуется оценка всей серии T1/T2/FLAIR.'],
 pvs:['На T2 в области базальных ядер отмечены расширенные ликвороподобные пространства.','Расширенные периваскулярные пространства в опубликованном примере. Оценить форму по нескольким срезам и сигнал на FLAIR.'],
 cmb0:['На T2* видны очаги потери сигнала инфратенториальной локализации.','Инфратенториальные микрокровоизлияния по данным публикации.'],
 cmb1:['На T2* определяются очаги потери сигнала в глубоких ядрах (таламусе и скорлупе по подписи авторов).','Глубокий паттерн микрокровоизлияний. Оценивать вместе с другими маркерами болезни мелких сосудов.'],
 cmb2:['На T2* отмечены лобарные очаги потери сигнала.','Лобарные микрокровоизлияния — один из возможных маркеров ЦАА. По данному кадру категория Boston 2.0 не присваивается.']
};
// Exact existing reference points, zero-based source frame indices. No patient registration.
export const whiteMatterAnatomy={
 'ms-pv':['Передний рог бокового желудочка','ax',56,6671],
 'ms-t2':['Передний рог бокового желудочка','ax',56,6671],
 'ms-callosal':['Тело мозолистого тела','sag',9,6642],
 'ms-cortical':['Височная доля','ax',83,6579],
 postrema:['Продолговатый мозг','ax',107,5808],hypothalamus:['Гипоталамус','ax',71,6338],
 chiasm:['Цистерна перекреста (смежная область)','ax',76,5644],
 pvs:['Скорлупа · область базальных ядер','ax',63,6838],cmb1:['Таламус','ax',62,6328]
};
export const whiteMatterRelated={
 demyelination:[['Критерии РС (McDonald 2024)','multiple-sclerosis.html#criteria'],['Болезнь мелких сосудов','small-vessel.html?condition306=fazekas#neuro306'],['Инфекции и опухолевые имитаторы','brain-mimics331.html']],
 'small-vessel':[['РС и сосудистые имитаторы','demyelination.html?condition306=mimics#neuro306'],['Острая ишемия','stroke.html?condition306=ischemia#neuro306'],['Наследственные артериопатии','brain-clinical299.html#genetic']]
};
export function whiteMatterPractical(page,entry){
 if(page==='small-vessel')return 'На 1,5 Т: полные FLAIR/T2 и T1 для топографии и полостей, ДВИ/ИКД для острой ишемии, SWAN (GE) или другая серия магнитной восприимчивости для кровяных продуктов. Не сопоставлять число микрокровоизлияний между разными методиками как точную динамику. Fazekas оценивается по всей серии, PVH и DWMH отдельно.';
 return 'На 1,5 Т: сагиттальная 3D FLAIR с реконструкциями и аксиальная T2; ДВИ/ИКД и контрастная T1 по клинической задаче. При оптическом или спинальном синдроме — соответствующее отдельное исследование. Центральная вена и парамагнитный ободок требуют подходящей серии, разрешения и контроля качества; их невизуализация на рутинной SWAN не исключает РС.';
}
export function buildWhiteMatterCases(page,cases){
 return cases.map(c=>{
  const secondary=page==='demyelination'&&c.id.includes('cord-')?'myelitis':page==='small-vessel'&&c.id==='cmb2'?'caa':null;
  return secondary?{...c,conditions:[...new Set([...(c.conditions??[]),secondary])]}:c;
 });
}
const D='demyelination',S='small-vessel';
const item=(page,id,index=0)=>({page,id,index});
const group=(title,note,items)=>({title,note,items});
const cross=group('РС и болезнь мелких сосудов · аксиальные T2','Разные опубликованные примеры: форма и топография важнее количества очагов. Это не последовательные срезы одного пациента.',[item(D,'ms-t2'),item(D,'svd-wmh')]);
export const whiteMatterComparisons={
 [D]:[
 cross,
 group('РС · прилежание к желудочку и коре','Разные FLAIR-примеры двух топографий. Не относить глубокий субкортикальный очаг к юкстакортикальным при сохранённой полосе белого вещества.',[item(D,'ms-pv'),item(D,'ms-jc')]),
 group('РС / NMOSD / MOGAD · миелит на сагиттальных T2','Три примера из обзорной публикации; длина и протяжённость не устанавливают этиологию.',[item(D,'ms-cord-sag'),item(D,'nmo-cord-sag'),item(D,'mog-cord-sag')]),
 group('РС / NMOSD / MOGAD · поперечные T2','Три примера распределения очага в поперечнике спинного мозга. H-паттерн не является специфичным.',[item(D,'ms-cord-ax'),item(D,'nmo-cord-ax'),item(D,'mog-cord-ax')]),
 group('NMOSD и MOGAD · примеры распределения FLAIR','Показаны отдельные опубликованные иллюстрации разных топографий, не диагностическая шкала.',[item(D,'chiasm'),item(D,'hypothalamus'),item(D,'mog-fluffy')]),
 group('Тумефактивный очаг · ДВИ / ИКД / T1 с КУ','Три панели одного опубликованного наблюдения; сопоставление, не регистрация. Паттерн не исключает опухоль и инфекцию.',[item(D,'completion-tdl',0),item(D,'completion-tdl',1),item(D,'completion-tdl',2)]),
 group('Бало · FLAIR исходно и через три месяца','Динамика одного наблюдения согласно подписи источника. Сопоставляются только FLAIR-панели.',[item(D,'completion-balo',1),item(D,'completion-balo',3)])
 ],
 [S]:[
 group('Fazekas · глубокое белое вещество 1–3','Раздельные примеры T2; балл по всему исследованию. Нулевая степень показана отдельно в галерее (FLAIR).',[item(S,'dwmh1'),item(S,'dwmh2'),item(S,'dwmh3')]),
 group('Fazekas · перивентрикулярные изменения 1–3','Три T2-иллюстрации отдельной шкалы PVH. Не суммировать с DWMH.',[item(S,'pvh1'),item(S,'pvh2'),item(S,'pvh3')]),
 group('Лакуна и расширенное ПВП · T2','Сопоставление двух опубликованных примеров; подтверждать форму, ликворный сигнал и периферические изменения на всех сериях. Размеры на иллюстрациях не измерять.',[item(S,'lacune'),item(S,'pvs')]),
 group('Микрокровоизлияния · инфратенториальные, глубокие, лобарные','T2* из обзорной публикации. Это примеры локализаций, не диагноз ЦАА у конкретного пациента.',[item(S,'cmb0'),item(S,'cmb1'),item(S,'cmb2')]),
 cross
 ]};
export const whiteMatterCaseURL=(page,entry,index)=>(page==='brain-oncology247'?'brain-oncology-reference327':page)+'.html?'+new URLSearchParams({condition306:entry.condition,case306:entry.id,panel306:String(index+1)})+(page==='chiari'?'#cases':'#neuro306');

const e=(tag,text,cls)=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;};
const b=(text,fn)=>{const node=e('button',text);node.type='button';node.onclick=fn;return node;};
const a=(text,href)=>{const node=e('a',text);node.href=href;return node;};
export function makeWhiteMatterComparison(page,library,cases,figure,openCase,options={}){
 const groups=options.groups??whiteMatterComparisons[page];if(!groups)return null;
 const details=e('details',null,'followupCompare whiteMatterCompare');details.id=options.id??'white-matter-comparisons';details.append(e('summary','Сравнение МР-примеров'));
 const control=e('select');control.setAttribute('aria-label',options.label??'Выбор сравнения белого вещества');
 groups.forEach((g,i)=>{const opt=e('option',g.title);opt.value=String(i);control.append(opt);});
 const parameter=options.parameter??'wmCompare';
 const linked=typeof location!=='undefined'?new URLSearchParams(location.search).get(parameter):null;
 let preferLinked=linked!==null&&/^\d+$/.test(linked)&&Number(linked)<groups.length;
 control.value=preferLinked?linked:'0';
 const note=e('p',null,'tumorMuted'),grid=e('div',null,'followupPair whiteMatterPair');
 const getEntry=spec=>spec.page===page?cases.find(c=>c.id===spec.id):library[spec.page]?.cases.find(c=>c.id===spec.id);
 function render(){
  const group=groups[Number(control.value)]||groups[0];note.textContent=group.note;
  grid.replaceChildren(...group.items.map(spec=>{
   const entry=getEntry(spec),panel=entry?.panels[spec.index];
   const node=e('section');
   if(!panel){node.append(e('p','Пример недоступен'));return node;}
   node.append(e('h4',entry.title),figure(panel),e('p',entry.authors,'tumorMuted'));
   node.append(spec.page===page?b('Открыть кадр',()=>openCase(entry,spec.index)):a('Открыть в профильном разделе',whiteMatterCaseURL(spec.page,entry,spec.index)));
   return node;
  }));
 }
 control.onchange=()=>{render();if(typeof location!=='undefined'&&typeof history!=='undefined'){const url=new URL(location.href);url.searchParams.set(parameter,control.value);history.replaceState(history.state,'',url);}};
 details.selectCase=id=>{
  if(preferLinked){preferLinked=false;return;}
  const current=groups[Number(control.value)]||groups[0];
  if(current.items.some(x=>x.page===page&&x.id===id))return;
  const next=groups.findIndex(g=>g.items.some(x=>x.page===page&&x.id===id));
  if(next>=0){control.value=String(next);if(details.open)render();else grid.replaceChildren();}
 };
 details.append(control,note,grid);
 if(typeof location!=='undefined'&&location.hash==='#'+details.id){details.open=true;render();}
 details.addEventListener('toggle',()=>{if(details.open&&!grid.childElementCount)render();});
 return details;
}

const glyphs={
 ms:['#bfa0f6','<path d="M24 7v34M20 12C5 8 3 35 20 36M28 12c15-4 17 23 0 24"/><path d="m17 17 4 5m-8 3 6 3m12-11-3 5" stroke-width="3.5"/>'],
 nmosd:['#83caff','<path d="M5 10l19 16L43 10M13 38l11-12 11 12"/><circle cx="24" cy="26" r="5"/>'],
 mogad:['#64d9c4','<path d="M24 7v34M16 8v32M32 8v32M16 24h16"/><path d="M16 12v24M32 12v24" stroke-width="5"/>'],
 adem:['#f4ca81','<path d="M24 8C10 4 5 15 7 27c0 10 8 13 17 12 10 1 18-2 17-12C43 15 36 4 24 8z"/><circle cx="14" cy="19" r="4"/><circle cx="30" cy="29" r="5"/><circle cx="33" cy="15" r="3"/>'],
 tdl:['#f2a6bd','<path d="M35 15a15 15 0 1 0 1 18"/><path d="m31 13 6 3m-5 20 6-3"/><circle cx="22" cy="24" r="4"/>'],
 balo:['#f1a9c0','<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="5"/>'],
 myelitis:['#8ac9ff','<rect x="17" y="5" width="14" height="38" rx="7"/><path d="M24 13v20" stroke-width="5"/>'],
 mimics:['#f5cb75','<circle cx="16" cy="20" r="9"/><circle cx="33" cy="26" r="8" stroke-dasharray="3 3"/><path d="m39 32 6 6"/>'],
 fazekas:['#84b9ff','<path d="M24 7C7 4 3 19 9 32c3 8 10 9 15 5 5 4 12 3 15-5 6-13 2-28-15-25zM24 7v30"/><circle cx="15" cy="18" r="3"/><circle cx="31" cy="27" r="5"/><circle cx="16" cy="30" r="2"/>'],
 'lacune-pvs':['#6ed7c5','<circle cx="14" cy="23" r="8"/><circle cx="14" cy="23" r="3"/><path d="M30 10l8 10-8 10 8 9"/>'],
 microbleeds:['#ff9990','<path d="M24 8C10 3 4 15 8 30c3 11 13 13 16 8 4 5 13 3 16-8 4-15-2-27-16-22z"/><circle cx="14" cy="17" r="3" fill="currentColor"/><circle cx="32" cy="20" r="3" fill="currentColor"/><circle cx="25" cy="34" r="2" fill="currentColor"/>'],
 css:['#eaa2ba','<path d="M7 34C3 20 11 8 23 8s21 12 18 26M12 21c5-7 8-9 14-6m-15 11 6-4m15-3 5 8" stroke-width="3"/>'],
 caa:['#f5cb75','<path d="M24 8C10 4 4 16 8 31c3 10 13 11 16 7 4 4 13 3 16-7 4-15-2-27-16-23z"/><circle cx="12" cy="19" r="3"/><circle cx="34" cy="16" r="3"/><circle cx="35" cy="30" r="3"/>'],
 all:['#a7b9ca','<rect x="8" y="8" width="14" height="14" rx="3"/><rect x="26" y="8" width="14" height="14" rx="3"/><rect x="8" y="26" width="14" height="14" rx="3"/><rect x="26" y="26" width="14" height="14" rx="3"/>']
};
const vector=(content,viewBox='0 0 48 48')=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+viewBox+'">'+content+'</svg>');
export function whiteMatterIcon(id){
 const [color,drawing]=glyphs[id]??glyphs.all;
 return vector('<rect x="1" y="1" width="46" height="46" rx="12" fill="#101d2b"/><g color="'+color+'" stroke="'+color+'" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+drawing+'</g>');
}
// Preserve the existing select and its URL state; the compact accordion invokes its change event.
export function mountWhiteMatterPatternMenu(controls,pattern,conditions,hasScans,iconFor=whiteMatterIcon,{includeAll=true}={}){
 const details=e('details',null,'whiteMatterPatternMenu');
 const summary=e('summary'),icon=e('img'),heading=e('span');icon.alt='';summary.append(icon,heading);details.append(summary);
 const list=e('div',null,'whiteMatterChoiceList'),buttons=new Map();
 const items=includeAll&&conditions.length>1?[...conditions,{id:'all',title:'Все паттерны'}]:[...conditions];
 for(const c of items){
  const choice=b('',()=>{pattern.value=c.id;pattern.dispatchEvent(new Event('change',{bubbles:true}));details.open=false;});
  choice.className='whiteMatterChoice';
  const thumb=e('img');thumb.src=iconFor(c.id);thumb.alt='';
  const label=e('span');label.append(e('strong',c.title));
  if(c.id!=='all'&&!hasScans(c.id))label.append(e('small','Учебная схема и критерии'));
  choice.append(thumb,label,e('span','›','whiteMatterArrow'));list.append(choice);buttons.set(c.id,choice);
 }
 details.append(list);
 pattern.parentElement.hidden=true;
 controls.prepend(details);
 return ()=>{
  const c=items.find(x=>x.id===pattern.value)??items[0];icon.src=iconFor(c.id);
  heading.textContent=c.title;
  const count=conditions.filter(x=>x.id!=='all').length;
  if(count>1){
   const badge=summary.querySelector('b')||e('b','Выбор · '+count);
   badge.style.cssText='white-space:nowrap;color:#90e3d3;font:600 13px system-ui;flex:none';
   heading.style.minWidth='0';
   summary.style.gridTemplateColumns='36px auto minmax(0,1fr) 16px';
   summary.insertBefore(badge,heading);
   summary.setAttribute('aria-label','Выбор патологии ('+count+'). '+c.title);
  }
  for(const [id,choice]of buttons)choice.setAttribute('aria-pressed',String(id===pattern.value));
 };
}

// Original schematic marks, deliberately not patient masks or diagnostic MRI.
const brainBase='<path d="M207 48C148 26 76 68 76 145c0 72 65 118 131 99l3-16 3 16c66 19 131-27 131-99 0-77-72-119-131-97l-3 15z" fill="#394e60" stroke="#9bb1c4" stroke-width="2"/><path d="M210 63v165" stroke="#17232f" stroke-width="3"/><path d="M190 104c-21-22-31-7-20 14l7 15-9 30q-9 20 14 22l13-12V115zM230 104c21-22 31-7 20 14l-7 15 9 30q9 20-14 22l-13-12V115z" fill="#111d28" stroke="#91a9bc" stroke-width="2"/>';
const text=(x,y,label,anchor='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="#e5eff5" font-size="13">'+label+'</text>';
const mark=(x,y,rx,ry=rx,color='#f2c777')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+color+'" fill-opacity=".78" stroke="'+color+'" stroke-width="1.5"/>';
const line=(d,color='#f2c777',width=4)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>';
const arrow=(d)=>line(d,'#d2e8ee',1.5);
function brainDiagram(id){
 let title='',note='',marks='',base=brainBase;
 if(['ms-pv','ms-t2','ms-jc','ms-cortical','ms-callosal','svd-wmh'].includes(id)){
  const ms=id!=='svd-wmh';title=ms?'Топография демиелинизации':'Сосудистый паттерн белого вещества';
  if(id==='ms-jc'||id==='ms-cortical'){marks=line('M85 95Q72 124 78 153','#93a9ba',5)+mark(88,127,11,17,'#d8a2ef')+arrow('M85 120L62 98');note='Очаг непосредственно у коры';}
  else if(id==='ms-callosal'){base='<path d="M80 160C60 94 114 48 205 48s140 50 138 115c-4 45-50 60-96 54l-63-29-73 14z" fill="#394e60" stroke="#9bb1c4" stroke-width="2"/><path d="M122 164q-20-46 41-65 62-18 111 29l-11 14q-53-33-94-16-32 10-27 35z" fill="#9bb1c4"/><path d="M142 162q1-31 38-37 44-8 79 17" fill="none" stroke="#15232d" stroke-width="8"/>';marks=mark(173,115,10,5,'#d8a2ef')+mark(231,120,10,5,'#d8a2ef');note='Каллозосептальная зона · сагиттальная схема';}
  else if(ms){marks='<g transform="rotate(-56 163 113)">'+mark(163,113,6,17,'#d8a2ef')+'</g><g transform="rotate(56 257 125)">'+mark(257,125,6,17,'#d8a2ef')+'</g>'+mark(165,181,7,14,'#d8a2ef');note='Овальные очаги у стенки желудочка';}
  else {marks=[[130,101],[115,145],[151,194],[286,95],[291,168],[271,205]].map(([x,y])=>mark(x,y,8,5)).join('')+line('M159 108Q140 138 155 177M261 108Q280 138 265 177','#e3bb77',9);note='Глубокие и перивентрикулярные изменения';}
 }else if(/^dwmh[123]$/.test(id)){
  const n=Number(id.at(-1));title='Fazekas · глубокие изменения '+n;note=['','Раздельные точечные очаги','Начинающееся слияние','Обширные сливные поля'][n];
  marks=n===1?[[123,108],[145,195],[282,120],[275,189]].map(([x,y])=>mark(x,y,5)).join(''):n===2?mark(128,128,19,10)+mark(146,135,15,11)+mark(279,178,25,13)+mark(270,164,12,11):mark(130,150,37,45)+mark(285,145,34,48);
 }else if(/^pvh[123]$/.test(id)){
  const n=Number(id.at(-1));title='Fazekas · перивентрикулярные '+n;note=['','Тонкая кайма / «шапочки»','Гладкий ореол','Неровное распространение в глубокое белое вещество'][n];
  if(n===1)marks=mark(178,102,13,5)+mark(242,102,13,5)+mark(177,184,13,5)+mark(243,184,13,5);
  if(n===2)marks=line('M165 106Q146 128 158 145L151 167Q150 192 179 196M255 106Q274 128 262 145L269 167Q270 192 241 196','#e3bb77',13);
  if(n===3)marks=line('M165 106Q134 123 148 145L131 163Q148 196 179 202M255 106Q286 123 272 145L289 163Q272 196 241 202','#e3bb77',26)+mark(130,148,13,17)+mark(290,160,16,16);
 }else if(id==='faz-zero'){title='Fazekas · 0';note='Без учитываемых гиперинтенсивных очагов';}
 else if(['lacune','pvs','svd-lacune'].includes(id)){
  title=id==='pvs'?'Расширенные ПВП':'Лакунарная полость';note=id==='pvs'?'Вытянутые каналы вдоль перфорирующих сосудов':'Ликворная полость · возможный периферический глиоз';
  marks=id==='pvs'?line('M136 118l15 19m-20 0 15 19m134-16 11-19m-7 31 11-19','#92dceb',6):'<ellipse cx="143" cy="151" rx="15" ry="12" fill="#14232e" stroke="#e3bb77" stroke-width="4"/>';
 }else if(['cmb0','cmb1','cmb2','svd-cmb','coexist','css','caa'].includes(id)){
  title=id==='css'?'Кортикальный поверхностный сидероз':id==='caa'||id==='cmb2'?'Лобарные геморрагические маркеры':id==='cmb1'?'Глубокие микрокровоизлияния':id==='cmb0'?'Инфратенториальные микрокровоизлияния':'Микрокровоизлияния';
  note=id==='css'?'Линейные отложения по кортикальной поверхности':id==='caa'||id==='cmb2'?'Маркер возможной ЦАА, не диагноз':id==='cmb0'?'Очаги в мосту / мозжечке':id==='cmb1'?'Очаги в глубоких ядрах':'Распределение оценивать по всей серии';
  if(id==='cmb0'){base='<path d="M85 164C70 89 142 62 194 120L210 155 226 120C278 62 350 89 335 164 319 235 253 237 210 205 167 237 101 235 85 164z" fill="#394e60" stroke="#9bb1c4" stroke-width="2"/><ellipse cx="210" cy="123" rx="35" ry="33" fill="#748998" stroke="#9bb1c4"/>';marks=mark(212,125,6,6,'#101117')+mark(135,176,7,7,'#101117')+mark(288,169,6,6,'#101117');}
  else if(id==='css')marks=line('M92 136q14-25 28-27m-14-3q16-25 39-19m139 20q22 2 32 26','#101117',8);
  else {const points=id==='cmb1'?[[174,153],[246,153],[170,184]]:id==='coexist'?[[126,134]]:[[111,121],[305,104],[120,194],[299,198]];marks=points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="#101117" stroke="#e5b1c3" stroke-width="1.4"/>').join('');}
 }else return null;
 return {title,note,body:base+marks};
}
function cordDiagram(id){
 if(!id?.includes('cord-')&&id!=='myelitis')return null;
 const kind=id.startsWith('ms-')?'ms':id.startsWith('nmo-')?'nmo':id.startsWith('mog-')?'mog':'general';
 const color='#d8a2ef';
 const column='<rect x="76" y="52" width="50" height="190" rx="24" fill="#526b80" stroke="#91a9bc" stroke-width="2"/><path d="M101 64v168" stroke="#17232f" stroke-width="2" stroke-dasharray="4 4"/><ellipse cx="274" cy="145" rx="70" ry="49" fill="#526b80" stroke="#91a9bc" stroke-width="2"/><path d="M252 113q-12 16 17 29-23 13-17 31 17-7 22-22 5 15 22 22 6-18-17-31 29-13 17-29-17 6-22 21-5-15-22-21z" fill="#263b4e" stroke="#8297aa"/>';
 const sag=kind==='ms'?mark(88,121,8,19,color):mark(101,137,kind==='mog'?5:14,64,color);
 const ax=kind==='ms'?mark(243,163,16,8,color):kind==='mog'?line('M252 113l10 28-10 31m44-59-10 28 10 31m-34-31h24',color,5):mark(274,145,33,23,color);
 return {title:kind==='ms'?'РС · очаг спинного мозга':kind==='nmo'?'NMOSD · центральный протяжённый очаг':kind==='mog'?'MOGAD · H-паттерн':'Миелит · оценка двух плоскостей',note:'Типовая двухплоскостная схема, не реконструкция пациента',body:column+sag+ax+text(101,260,'SAG T2')+text(274,213,'AX T2')};
}
export function whiteMatterScheme(id){
 const d=cordDiagram(id)||brainDiagram(id);if(!d)return null;
 const svg='<rect width="420" height="300" rx="14" fill="#111e2a"/><g font-family="system-ui,sans-serif">'+text(210,25,d.title)+d.body+text(210,280,d.note)+'</g>';
 return {src:vector(svg,'0 0 420 300'),caption:d.title+' · учебная схема, не маска пациента. '+d.note+'.'};
}
export function appendWhiteMatterScheme(parent,page,entry,condition){
 if(!isWhiteMatterPage(page))return false;
 const id=entry?.id??condition;
 const scheme=whiteMatterScheme(id);if(!scheme)return false;
 const figure=e('figure',null,'whiteMatterScheme'),img=e('img');img.src=scheme.src;img.alt=scheme.caption;img.width=420;img.height=300;img.loading='lazy';
 figure.append(img,e('figcaption',scheme.caption));parent.append(figure);return true;
}

