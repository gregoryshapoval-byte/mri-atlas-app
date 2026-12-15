// One entry per published example. Coordinates are in the packaged panel, before scaling.
const types=['I','II','III','IV'];
const profiles=[
 ['Подострая кровь','На T1 яркое ядро. Проверьте соответствие на T2 и SWI.','Гематома может скрывать исходную мальформацию.'],
 ['Смешанное ядро','На T2 ищите сетчатое ядро и тёмный ободок.','Эффект blooming завышает размеры очага.'],
 ['Хронический очаг','Сопоставьте компактный дефект сигнала на T2* с T1.','Хроническое кровоизлияние другой природы может выглядеть сходно.'],
 ['Точечные очаги','Сверьте SWI или T2* с тем же уровнем на T1 и T2.','Одиночный фокус неспецифичен. Исключите микрокровоизлияние и сосуд.']
];
const sources=[
 ['Arkoudis и соавт. · 2025','10.4329/wjr.v17.i12.114595','by-nc'],
 ['Carrassi и соавт. · 2025, табл. 1','10.3390/jcm14238614','by'],
 ['Nicolosi и соавт. · 2026','10.1186/s13244-026-02209-4','by']
];
const rows=[
 [1,'ccm1-peduncle','Ножка мозжечка',0,[
 ['i-t1','T1',252,392,214,'Яркое ядро в правой средней ножке мозжечка.'],
 ['i-t2','T2',252,382,220,'Светлый центр и тёмный ободок у IV желудочка.'],
 ['i-swi','SWI',235,400,337,'Круг — очаг. Пунктирный прямоугольник — соседняя аномалия венозного развития.']
 ],'В правой средней ножке мозжечка очаг с гиперинтенсивным на T1 и T2 центром, гипоинтенсивным ободком и выпадением сигнала на SWI. Рядом аномалия венозного развития.','Вероятная кавернозная мальформация I типа по Zabramski с признаками подострого кровоизлияния.'],
 [1,'ccm1-frontal','Лобный очаг',1,[
 ['1-1','T1',187,89,116,'Гиперинтенсивное ядро лобного очага.'],
 ['1-2','T2',183,89,116,'Периферический гипоинтенсивный ободок.']
 ],'В лобной доле определяется очаг с гиперинтенсивным на T1 ядром и ободком низкого сигнала на T2.','МР-паттерн кавернозной мальформации I типа по Zabramski с подострыми продуктами крови.'],
 [2,'series-ccm2','Лобная доля',2,[
 ['ccm2-0','T1',250,159,201,'Стрелка указывает на неоднородный лобный очаг.'],
 ['ccm2-1','T2 FSE',250,166,200,'Неоднородное ядро с тёмным ободком.'],
 ['ccm2-2','T2*',251,169,196,'Выпадение сигнала в проекции очага.']
 ],'В лобной доле очаг неоднородного сигнала с гипоинтенсивным ободком на T2 и выраженным эффектом магнитной восприимчивости на T2*.','Кавернозная мальформация II типа по Zabramski.'],
 [2,'ccm2-posterior','Задняя черепная ямка',0,[
 ['ii-t2','T2',274,373,277,'Сетчатое ядро с тёмным ободком в пунктирном круге.'],
 ['ii-t1','T1',266,380,295,'Смешанный сигнал с яркими включениями.'],
 ['ii-swi','SWI',275,395,348,'Кавернома в круге. Стрелки указывают на поверхностный сидероз.']
 ],'В задней черепной ямке очаг с неоднородным сетчатым ядром и гипоинтенсивным ободком на T2. На SWI выраженное выпадение сигнала.','Кавернозная мальформация II типа по Zabramski.'],
 [2,'ccm2-coronal','У желудочка',1,[
 ['2-1','T2 · кор.',126,121,142,'Смешанный сигнал ядра и тёмная периферия.'],
 ['2-2','FLAIR · кор.',125,119,145,'Тот же очаг у бокового желудочка.']
 ],'У бокового желудочка определяется очаг с неоднородным ядром и ободком низкого сигнала на T2.','МР-картина кавернозной мальформации II типа по Zabramski.'],
 [3,'ccm3-chronic','У переднего рога',1,[
 ['3-2','T2*',142,120,148,'Компактный тёмный очаг у переднего рога бокового желудочка.'],
 ['3-1','T1',140,118,148,'Очаг малоконтрастен. Ориентир — передние рога.']
 ],'У переднего рога бокового желудочка компактный участок выраженного снижения сигнала на T2*, слабо различимый на T1.','В представленном случае паттерн III типа по Zabramski. Изолированная зона отложения гемосидерина неспецифична.'],
 [4,'series-ccm4','Субкортикальный очаг',2,[
 ['ccm4-01','SWI',410,170,182,'Белая стрелка указывает на точечный субкортикальный очаг слева.'],
 ['ccm4-00','T2* GRE',460,169,188,'Тёмная точка у конца белой стрелки.'],
 ['ccm4-10','T2 FSE',478,114,192,'Внутри белого круга очаг едва различим.'],
 ['ccm4-11','T1',356,111,192,'На T1 в области круга очаг практически не виден.']
 ],'Субкортикально слева точечный гипоинтенсивный фокус на SWI и T2* без отчётливого соответствия на T1 и T2.','В публикации — IV тип по Zabramski. По одиночному фокусу достоверно отличить каверному от микрокровоизлияния нельзя.'],
 [4,'ccm4-multiple','Множественные фокусы',1,[
 ['4-1','Серия с эффектом восприимчивости',167,236,230,'Несколько тёмных фокусов. Точная последовательность не указана.']
 ],'Визуализируются множественные мелкие фокусы снижения сигнала на серии, чувствительной к магнитной восприимчивости.','Пример IV типа по Zabramski из публикации. Для дифференциации с микрокровоизлияниями учитывают распределение очагов и клинический контекст.']
];
function roi([key,label,x,y,size,note],src){
 const file=src===0?'cavernoma-zabramski/'+key+'.webp':src===1?'cavernoma284/type-'+key+'.png':'neuro290/'+key+'.png';
 
 return {file,label:label.includes('кор.')?label:label+' · акс.',modality:'MRI',note,
   box:[Math.round(x-size/2),Math.round(y-size/2),size,size],targeted:true};
}
export function cavernomas(cases){
 const entries=rows.map(([t,id,name,src,frames,description,conclusion])=>{
   const [authors,doi,cc]=sources[src], [phase,difference,trap]=profiles[t-1],zType=types[t-1];
   return {id,zType,title:'Кавернома '+zType+' типа · '+name,condition:'cavernoma',page:'vascular-malformations',
     phase:'Zabramski '+zType+' · '+phase, difference,trap,note:description,report:[description,conclusion],
     panels:frames.map(f=>roi(f,src)),authors,source:'https://doi.org/'+doi,
     license:'CC '+cc.toUpperCase()+' 4.0',license_url:'https://creativecommons.org/licenses/'+cc+'/4.0/'};
 });
 const old=cases.filter(c=>c.id!=='series-ccm2').map(c=>{
   if(c.id==='exp34-cortical-cavernoma'){
     const boxes=[[41,83,98,98],[31,51,87,87],[31,54,84,84],[47,51,106,106]];
     return {...c,zType:'?',panels:c.panels.map((p,i)=>({...p,box:boxes[i],targeted:true})),
       report:[c.note,'Кавернозная мальформация правого крючка. Тип по Zabramski в этом примере не указан.']};
   }
   const group=entries.find(e=>e.panels.some(p=>p.file==='neuro290/'+c.id+'.png'));
   return group?{...c,aliasOf:group.id,aliasPanel:group.panels.findIndex(p=>p.file===c.panels[0].file)}:c;
 });
 return [...entries,...old];
}
export function typeBar(control,entry,entries,onSelect){
 control.querySelector('.zTypes')?.remove();
 if(!entry?.zType)return;
 const bar=document.createElement('div');bar.className='zTypes';
 bar.setAttribute('role','group');bar.setAttribute('aria-label','Тип по Zabramski');
 bar.style.cssText='display:flex;gap:4px;grid-column:1/-1;width:100%;margin:4px 0';
 for(const type of [...types,'?']){
   const b=document.createElement('button');b.type='button';b.textContent=type==='?'?'Без типа':type;
   b.setAttribute('aria-pressed',String(type===entry.zType));
   b.style.cssText='flex:1;min-width:0;width:auto;padding:4px;min-height:42px;font:600 14px system-ui;border-radius:10px;border:1px solid #477082;'+
      (type===entry.zType?'background:#88e6d5;color:#092332':'background:#152c3a;color:#ecf6ff');
   b.onclick=()=>{if(type!==entry.zType)onSelect(entries.find(e=>e.zType===type).id)};
   bar.append(b);
 }
 control.querySelector('#case306').parentElement.before(bar);
}
export function typeScheme(parent,entry){
 if(!types.includes(entry.zType))return false;
 const diagram=document.querySelector('[data-zabramski-type="'+entry.zType+'"] .z284-diagrams');
 if(!diagram)return false;
 parent.querySelector('summary').textContent=entry.phase;
 parent.append(diagram.cloneNode(true),diagram.nextElementSibling.cloneNode(true));
 return true;
}
