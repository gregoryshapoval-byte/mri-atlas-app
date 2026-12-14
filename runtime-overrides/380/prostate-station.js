import {contrastCases} from './prostate-primary-stage4.js';
const $=id=>document.getElementById(id);
function buttons(id,labels,active,choose){
 $(id).replaceChildren(...labels.map((label,i)=>{
  const b=document.createElement('button');
  b.textContent=label;
  b.setAttribute('aria-pressed',i===active);
  b.onclick=()=>choose(i);
  return b;
 }));
}
const views=[
 [[73,65,1.14],[74,65,1.13],[74,66,1.13],[72,64,1.12]],
 [[26,49,1.16],[25,50,1.17],[24,50,1.17],[25,50,1.15]],
 [[19,76,1.1],[20,75,1.1],[18,75,1.09],[21,74,1.1]],
 [[49,48,1.85],[49,45,1.72],[49,49,1.65],[49,48,1.7],[49,48,1.63]]
];
const pitfalls=['Не принимай клин за дискретный узел.','Отрицательное ДКУ не исключает рак.','Не повышай категорию до 5 за усиление.','Одновременное с фоном начало тоже подходит при фокальном усилении.'];
function example(){
 const n=+$('example').value,c=contrastCases[n];
 $('report').hidden=true;
 $('report').textContent=c.report;
 $('answer').onclick=()=>{$('report').hidden=!$('report').hidden};
 $('signs').innerHTML='<p><b>Признак</b> · '+c.sign.split('; по источнику')[0]+'</p><p><b>Отличие</b> · '+['Линейная форма, ДВИ 2.','Фокальное изменение без раннего усиления.','Выражены оба компонента диффузионной рестрикции, ДВИ 4.','ДВИ 3 и совпадающее фокальное усиление.'][n]+'</p><p><b>Ловушка</b> · '+pitfalls[n]+'</p>';
 $('credit').innerHTML='<p>'+c.sign+'</p><a href="'+c.source+'">'+c.authors+' · рис. '+c.figure+'</a> · <a href="'+c.licenseUrl+'">'+c.license+'</a><p>Панели разделены, применён экранный масштаб.</p><a href="prostate-cancer.html?case338='+c.id+'#real338">Схема, норма и исходная иллюстрация →</a>';
 let full=false,frame=0;
 function show(i){
  frame=i;
  const [x,y,z]=views[n][i],img=$('scan');
  img.src=c.panels[i].file;
  img.alt=c.panels[i].label+' · '+$('example').selectedOptions[0].text;
  img.style.transformOrigin=x+'% '+y+'%';
  img.style.transform=full?'none':'scale('+z+')';
  $('zoom').textContent=full?'Прицельно':'Весь кадр';
  buttons('series',c.panels.map(p=>p.label.slice(4).split(' (')[0]),i,show);
 }
 show(0);
 $('zoom').onclick=()=>{full=!full;show(frame)};
 $('feedback').textContent='';
 buttons('quiz',[2,3,4,5],-1,i=>{
  $('feedback').textContent=(i+2===[2,3,4,4][n]?'Верно. ':'Проверь ведущую серию. ')+c.rule;
 });
}
$('example').onchange=example;
example();

// Independent synthetic time series. Index 3 already contains contrast.
const curves=[
 [50,50,50,67,75,81,76,72,74,73,71],
 [50,49,50,80,89,92,81,74,76,73,71],
 [50,50,51,51,57,65,68,70,72,73,74],
 [48,49,49,99,87,75,64,60,67,63,61],
 [50,50,50,75,83,85,81,78,79,79,78]
];
const names=['Обзор','Очаг','Фон','Сосуд','ДГПЖ'];
const points=[[130,64],[77,89],[183,89],[29,68],[144,53]];
const phases=curves[0].map((_,i)=>i+1);
const fields=['p1','p2','q1','q2'];
$('windows').innerHTML=fields.map((id,i)=>'<label>'+['Pre · начало','Pre · конец','Post · начало','Post · конец'][i]+'<select id="'+id+'">'+phases.map(p=>'<option>'+p+'</option>').join('')+'</select></label>').join('');
const windows=()=>fields.map(id=>+$(id).value);
let roi,phase,ready,map=0,shared=null,ranges;
const task=()=>$('task').selectedIndex;
const shifted=()=>task()===1&&!$('motion').checked;
function trace(i){
 return curves[i].map((v,k)=>shifted()&&k===4&&i<2?36:v);
}
function anatomy(fill,fillMapMode=false,withMotion=true){
 const dx=withMotion&&shifted()&&phase===5?24:0;
 const spot=(i,rx,ry)=>'<ellipse data-i="'+i+'" cx="'+points[i===2?0:i][0]+'" cy="'+points[i===2?0:i][1]+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill(i)+'" />';
 const marker=fillMapMode? '':'<ellipse cx="'+points[roi][0]+'" cy="'+points[roi][1]+'" rx="'+(roi?9:77)+'" ry="'+(roi?9:37)+'" fill="none" stroke="#ffe390" stroke-width="2" pointer-events="none"/>';
 return '<svg viewBox="0 0 260 126" aria-label="Учебная схема аксиального среза"><text x="7" y="16">R</text><text x="240" y="16">L</text><g transform="translate('+dx+' 0)">'+spot(0,93,53)+spot(2,89,50)+'<ellipse cx="130" cy="51" rx="59" ry="33" fill="#263e50"/>'+spot(4,20,16)+spot(1,14,10)+spot(3,5,7)+'</g>'+marker+'<text x="5" y="122">Схема</text></svg>';
}
function draw(){
 const [a,b,c,d]=windows(),v=trace(roi);
 $('anatomy').innerHTML=anatomy(i=>'hsl(205 14% '+(trace(i)[phase-1]-18)+'%)');
 buttons('regions',names,roi,selectROI);
 const x=i=>18+26*i,y=s=>138-s*1.22;
 const line=(i,color)=>'<polyline fill="none" stroke="'+color+'" stroke-width="2" points="'+trace(i).map((s,k)=>x(k)+','+y(s)).join(' ')+'"/>';
 const band=(l,r,color)=>'<rect x="'+(x(l-1)-10)+'" width="'+Math.max(0,26*(r-l)+20)+'" height="106" fill="'+color+'"/>';
 $('plot').innerHTML='<svg viewBox="0 0 296 124">'+band(a,b,'#184650')+band(c,d,'#443451')+line(2,'#90adff')+line(roi,'#ffde87')+'<path stroke="#fff" d="M'+x(phase-1)+' 0v106"/>'+v.map((s,k)=>'<g data-phase="'+(k+1)+'"><rect fill="transparent" x="'+(x(k)-12)+'" width="25" height="124"/><circle cx="'+x(k)+'" cy="'+y(s)+'" r="3" fill="#ffde87"/><text text-anchor="middle" x="'+x(k)+'" y="120">'+k*12+'</text></g>').join('')+'</svg>';
 buttons('phases',phases,phase-1,i=>pick(i+1));
 $('readout').innerHTML='<b>'+names[roi]+' '+v[phase-1]+'</b> · <span>Фон '+trace(2)[phase-1]+'</span> усл. ед. · '+(phase-1)*12+' с<br>Бирюзовый — Pre, сиреневый — Post.';
}
function pick(p){phase=p;draw()}
function selectROI(i){roi=i;draw();if(!ready)$('result').textContent=''}
$('anatomy').onclick=e=>{if(e.target.dataset.i)selectROI(+e.target.dataset.i)};
$('plot').onclick=e=>{const g=e.target.closest('[data-phase]');if(g)pick(+g.dataset.phase)};
function invalidate(){
 ready=false;
 shared=null;
 ranges=Array.from({length:5},()=>[0,100]);
 $('result').textContent='Карты не рассчитаны. Проверь диапазоны и нажми Compute.';
 $('openMaps').hidden=true;
 draw();
}
function reset(){
 const i=task();
 roi=[0,1,3][i];phase=[4,5,4][i];
 $('goal').textContent=[
 'Урок 1. Фаза 4 уже на подъёме. Исправь Pre 1–4 и поздний Post 11–11. На этой модели конец первого прохождения задан фазами 7–8.',
 'Урок 2. Сравни фазы 4, 5 и 6. Устрани смещение и проверь контур до пересчёта.',
 'Урок 3. Яркая точка вне железы. Выбери мишень в правой периферической зоне и сравни начало подъёма с синим фоном.'
 ][i];
 fields.forEach((id,k)=>$(id).value=(i?[1,3,7,8]:[1,4,11,11])[k]);
 $('motion').checked=false;
 $('type').value='Positive';
 invalidate();
}
$('task').onchange=reset;
$('reset').onclick=reset;
for(const id of [...fields,'motion','type'])$(id).onchange=invalidate;
$('compute').onclick=()=>{
 const [a,b,c,d]=windows();
 let error='';
 if(a>b||b>=c||c>d)error='Проверь порядок и пересечение интервалов.';
 else if($('type').value!=='Positive')error='Для Т1 LAVA с ростом сигнала выбери Positive. Это знак изменения сигнала, а не ДКУ+ по PI-RADS.';
 else if(b>=4)error='Фаза 4 содержит болюс. Заверши Pre на третьей стабильной точке.';
 else if(a===b)error='В упражнении возьми минимум две стабильные точки для усреднения.';
 else if(c<7||d>8)error='Для этой модели выбери Post в пределах 7–8. На станции границы зависят от кривой.';
 else if(shifted())error='На пятой фазе контур ушёл вправо. Проверь Motion Correction в Preprocessing.';
 else if(task()===2&&roi!==1)error='Ищи очаг внутри железы слева на экране (метка R). Сосуд лежит снаружи.';
 ready=!error;
 $('result').textContent=error||['Готово. Исходный уровень больше не включает приток контраста.','Готово. В модели контуры совпали. На GE проверь каждую фазу после коррекции.','Готово. Очаг усиливается с 4-й фазы, фон с 5-й. Для ДКУ+ проверь совпадение с Т2 или ДВИ.'][task()];
 $('openMaps').hidden=!ready;
 $('result').scrollIntoView({block:'nearest'});
};
reset();
const maps=[
 ['MSI','Максимальная скорость нарастания','Самый крутой подъём. Проверь сосуд и скачок от движения.','усл. ед./с'],
 ['EI','Интеграл усиления','Площадь над базовой линией зависит от длины окна. Большая площадь возможна и при медленном накоплении.','усл. ед.·с'],
 ['MSD','Максимальная скорость снижения','Самый резкий спад показан по модулю. Проверь соседние точки и движение.','усл. ед./с'],
 ['MTE','Среднее время усиления','Здесь время взвешено по приросту сигнала. Длительное плато сдвигает его вправо.','с'],
 ['TTP','Время до пика','От начала ряда до максимума в окне. При плато время пика чувствительно к шуму.','с']
];
function measure(i,m){
 const [a,b,,d]=windows(),v=trace(i);
 const base=v.slice(a-1,b).reduce((s,t)=>s+t,0)/(b-a+1);
 const h=v.slice(b-1,d).map(t=>Math.max(0,t-base));
 const slopes=h.slice(1).map((t,j)=>(t-h[j])/12);
 const sum=h.reduce((s,t)=>s+t,0);
 return [Math.max(0,...slopes),12*(sum-(h[0]+h[h.length-1])/2),-Math.min(0,...slopes),
 h.reduce((s,t,j)=>s+12*(j+b-1)*t,0)/(sum||1),12*(b-1+h.indexOf(Math.max(...h)))][m];
}
document.addEventListener('map-choice',e=>{
 const next=maps.findIndex(m=>m[0]===e.detail);
 if(next>=0){map=next;paint()}
});
function paint(){
 buttons('mapNames',maps.map(m=>m[0]),map,i=>{map=i;paint()});
 const [name,title,tip,unit]=maps[map];
 const advice=['Сверь время начала усиления на ранней T1. Быстрый подъём сам по себе не означает ДКУ+.','Для ДКУ важен момент появления фокуса. EI может быть высоким за счёт поздних фаз.','Проверь смещение ROI. Вымывание не требуется для ДКУ+.','Среднее время зависит от длительности наблюдения. Для PI-RADS не требуется.','Пик может быть поздним при раннем начале усиления. Вернись к первым фазам.'];
 $('mapInfo').innerHTML='<h2>'+title+'</h2><p>'+advice[map]+'</p><details><summary>Расчёт и ограничения</summary><p>'+tip+'</p></details>';
 $('mapContent').hidden=!ready;
 $('pending').textContent=ready?'':'Для расчёта своей карты открой «ROI и фазы», проверь Pre и Post и нажми Compute.';
 if(!ready)return;
 const src=shared??map,[l,r]=ranges[src];
 const values=m=>names.map((_,i)=>measure(i,m));
 const top=m=>Math.max(...values(m),0.001);
 const ratio=(i,m)=>100*measure(i,m)/top(m);
 const visible=i=>ratio(i,src)>=l&&ratio(i,src)<=r;
 $('heat').innerHTML=anatomy(i=>!i||!visible(i)?'#101923':'hsl('+(236-232*ratio(i,map))+' 85% 55%)',true);
 $('legend').innerHTML='<div class="scale"></div>0 → '+top(map).toFixed(2)+' '+unit+' · '+name+'<br>'+names.slice(1).map((n,j)=>n+' '+(visible(j+1)?measure(j+1,map).toFixed(2):'скрыт')).join(' · ');
 for(const [id,v] of [['low',l],['high',r]]){
  $(id).value=v;$(id+'Val').textContent=v+'%';
 }
 $('shared').checked=shared!==null;
 $('mask').textContent='Маска '+maps[src][0]+' · % от максимума учебной шкалы. '+(shared===null?'Меняется только эта карта.':'Одна маска на всех картах. Сними флажок для независимой настройки.')+' Скрытая ткань не означает отсутствия усиления.';
 const [a,b,c,d]=windows();
 $('final').textContent='Pre '+a+'–'+b+' · Post '+c+'–'+d+' · Positive · Constant · Kernel 0 · Motion Correction '+($('motion').checked?'Yes':'No')+'. В модели конец Post ограничивает расчёт. Начало Post служит для проверки выбора окна.';
}
$('shared').onchange=()=>{shared=$('shared').checked?map:null;paint()};
$('clear').onclick=()=>{ranges[shared??map]=[0,100];paint()};
for(const id of ['low','high'])$(id).oninput=()=>{
 const v=+$(id).value,i=shared??map,[l,r]=ranges[i];
 ranges[i]=id==='low'?[Math.min(v,r),r]:[l,Math.max(v,l)];
 paint();
};
const problems=[
 ['Панель MR Standard неактивна','Закрой Auto Contour крестиком на самой панели инструмента. Если контур нужен, сначала проверь его на исходных срезах, поправь Add / Remove, затем Accept and Measure. Вернись в MR Standard.'],
 ['Карта чёрная или пропал очаг','Убедись, что загружена многофазная T1 LAVA. Проверь рост сигнала, Enhancement Type → Positive, диапазон MR Units, затем Compute. Расширь Clip Min & Max и отключи Shared Segmentation. Проверь шкалу активной карты.'],
 ['В Pre попал подъём','Раскрой Pre & Post Enhancement Image. По вертикальной линии сопоставь точку с кадром. Например, 45 828 мс ≈ 45,8 с от начала шкалы, не обязательно от инъекции. Если сигнал уже вырос, закончи Pre раньше. Не копируй 1–4 и 11–11 из другого исследования.'],
 ['Кривая скачет или двоится контур','Сравни капсулу и уретру на соседних фазах. Preprocessing → Motion Correction → Compute. Проверь результат рядом с исходной серией. Если мишень всё ещё смещается, количественные выводы ненадёжны.'],
 ['Курсор и ROI дают разные кривые','Проверь подпись ROI и Stats Type → Avg. Одиночная точка чувствительна к шуму. Размести малую область внутри очага без капсулы, сосудов и уретры. Для сравнения выбери неизменённую ткань той же зоны. После Mirror ROI проверь положение вручную, особенно при асимметрии ДГПЖ.'],
 ['Красное пятно в центре','Сверь с Т2 в двух плоскостях. Отграниченный инкапсулированный узел ДГПЖ может интенсивно усиливаться. Проследи сосуд по соседним срезам. Красный цвет отражает верх шкалы текущей карты.'],
 ['На Т1 ярко ещё до введения','Сопоставь исходную Т1 и раннюю фазу с одинаковым окном. Проверь кровоизлияние после биопсии. При наличии субтракции сначала исключи сдвиг контуров.'],
 ['Как проверить результат перед сохранением','Открой шестерёнку → Final Settings. Сверь Pre, Post, Enhancement, Motion Correction, Base и Kernel. После изменений нажми Compute. Перед Save All проверь метки серии и правила экспорта отделения.']
];
$('errors').innerHTML=problems.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('');
// Supplemental views
// Fixed teaching series, independent of temporary Pre/Post or motion edits.
function comparison(a,b,peakIndex=-1,meanTime=0){
 const x=i=>18+26*i,y=s=>138-s*1.22;
 const line=(v,color)=>'<polyline fill="none" stroke="'+color+'" stroke-width="2" points="'+v.map((s,k)=>x(k)+','+y(s)).join(' ')+'"/>';
 const marks=peakIndex<0?'':'<path stroke="#fff" d="M'+x(peakIndex)+' 5v94"/><path stroke="#84e4cf" stroke-dasharray="3 3" d="M'+x(meanTime/12)+' 5v94"/>';
 return '<svg viewBox="0 0 296 122" aria-label="Сигнал в зависимости от времени в секундах">'+marks+line(b,'#90adff')+line(a,'#ffde87')+phases.map((p,i)=>'<text text-anchor="middle" x="'+x(i)+'" y="115">'+12*i+'</text>').join('')+'</svg>';
}
function timing(i=1){
 const ids=[1,2,3,4];
 buttons('timingRegions',ids.map(j=>names[j]),ids.indexOf(i),k=>timing(ids[k]));
 const calc=v=>{
  const base=(v[0]+v[1]+v[2])/3;
  const h=v.map((t,k)=>k<3?0:Math.max(0,t-base));
  const sum=h.reduce((a,b)=>a+b,0);
  return [12*v.indexOf(Math.max(...v)),h.reduce((a,b,k)=>a+b*12*k,0)/sum];
 };
 const values=curves.map(calc);
 for(const [m,id] of ['peak','mean'].entries()){
  const range=ids.map(j=>values[j][m]),min=Math.min(...range),max=Math.max(...range);
  $(id).innerHTML=anatomy(j=>{
   const t=(values[j][m]-min)/(max-min);
   return j?'hsl('+240*(m?1-t:t)+' 85% 50%)':'#233345';
  },true,false);
  const target=$(id).querySelector('[data-i="'+i+'"]');
  target.setAttribute('stroke','white');
  target.setAttribute('stroke-width',2);
  $(id).parentNode.querySelector('small').textContent=min.toFixed(1)+' → '+max.toFixed(1)+' с';
 }
 const [peak,mean]=values[i];
 $('timePlot').innerHTML=comparison(curves[i],curves[2],peak/12,mean);
 const pair=j=>names[j]+' · TTP '+values[j][0]+' с · MTE '+values[j][1].toFixed(1)+' с';
 $('times').innerHTML='<b>'+pair(i)+'</b><br><span>'+pair(2)+'</span><br>'+(peak===120?'Максимум на последней фазе. Пик за пределами ряда не исключён.':'Белая вертикаль показывает пик, пунктир — среднее время усиления.');
 $('sourceWindow').textContent='Отдельный пример · 11 фаз через 12 с, база 1–3, весь ряд до 120 с. Настройки MR Standard применяются на вкладке «Карты».';
}
let locked=false,mirrored=false;
function mirrorView(){
 const offset=+$('offset').value,angle=+$('angle').value;
 const cx=130+offset,r=angle*Math.PI/180;
 const cos=Math.cos(r),sin=Math.sin(r);
 const distance=(cx-77)*cos+(64-89)*sin;
 const x=77+2*distance*cos,y=89+2*distance*sin;
 const valid=Math.hypot(x-183,y-89)<8;
 $('offsetValue').value=offset;
 $('angleValue').value=angle+'°';
 for(const id of ['offset','angle','lockPlane'])$(id).disabled=locked;
 $('reflect').disabled=!locked||mirrored;
 const axis='<path class="guide" d="M130 7V121"/><path class="axis" transform="rotate('+angle+' '+cx+' 64)" d="M'+cx+' 4V122"/>';
 const roiMark=(a,b,color)=>'<circle cx="'+a+'" cy="'+b+'" r="7" stroke="'+color+'"/>';
 const axial=anatomy(j=>['#47596e','#a49765','#74889d','#314354','#657987'][j],true,false);
 $('mirrorViews').innerHTML=axial.replace('0 0 260 126','0 0 260 218').replace('</svg>',
  '<path class="plane" d="M10 64H250"/>'+axis+roiMark(77,89,'#ffde87')+(mirrored?roiMark(x,y,valid?'#90adff':'#ff8686'):'')+
  '<g transform="translate(0 125) scale(.5 .7)"><ellipse cx="130" cy="64" rx="93" ry="49" fill="#627991"/><path class="guide" d="M130 4V120"/><path class="axis" d="M'+cx+' 4V120"/></g>'+
  '<ellipse cx="195" cy="169" rx="35" ry="29" fill="#627991"/><path class="plane" d="M195 128V205"/><path stroke="#ef9b81" d="M6 169H254"/><text x="15" y="214">Корональная</text><text x="152" y="214">Сагиттальная</text></svg>');
 $('mirrorPlot').innerHTML=mirrored&&valid?comparison(curves[1],curves[2]):'';
 $('mirrorStatus').innerHTML=!locked?'В модели регулируются сдвиг и поворот в аксиальной плоскости. Для начала выровняй ось по пунктиру.':!mirrored?'Плоскость зафиксирована. Примени Mirror ROI к активной области.':!valid?'Отражение смещено относительно контрольного участка. Нажми Reset Plane и поправь ось.':'<b>Очаг · подъём с 36 с</b><br><span>Фон · подъём с 48 с</span><br>Контрольная область попала в симметричный участок модели. Проверь соответствие ткани на Т2.';
}
$('angle').oninput=$('offset').oninput=mirrorView;
$('resetPlane').onclick=()=>{locked=mirrored=false;mirrorView()};
$('lockPlane').onclick=()=>{locked=true;mirrorView()};
$('reflect').onclick=()=>{mirrored=true;mirrorView()};
function route(){
 const id=['roi','maps','time','mirror','help'].includes(location.hash.slice(1))?location.hash.slice(1):'cases';
 document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==id);
 document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+id?'page':'false'));
 if(id==='maps')paint();
 if(id==="time")timing();
 if(id==="mirror")mirrorView();
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
