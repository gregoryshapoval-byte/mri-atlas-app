import {classifyKinetics} from './breast232-math.js';
const $=id=>document.getElementById(id);
function el(tag,text,cls){
 const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;
}
function link(text,href){const a=el('a',text);a.href=href;return a}
function button(text,fn){const b=el('button',text);b.type='button';b.onclick=fn;return b}
const modes=[
 ['pre','T1 PRE · нативная серия','Выбери объём до введения из той же динамики. Проверь T1 без подавления жира и водную реконструкцию Dixon, если они доступны. Для вычитания сравнивай одинаковые реконструкции.','Кровь, белковое содержимое протока и жир могут быть яркими до введения. Не используй в качестве базовой другую T1 с отличающимся контрастом.'],
 ['post','T1 POST · DCE · ранняя фаза','Открой ранний объём после введения. В режиме Cine прокрути время на фиксированном срезе. Оцени характер усиления, затем контуры на исходниках.','Сверяй время фаз с началом введения. Первое сохранённое изображение может быть слишком ранним или поздним.'],
 ['sub','SUB · Subtraction · вычитание','Сопоставь T1 POST и PRE одной динамики. Проверь порядок POST минус PRE. При наличии только исходных серий используй синхронное сравнение.','Белая и чёрная кайма вдоль одной границы предполагает смещение. Перед измерением проверь совмещение, особенно после автоматической коррекции движения.'],
 ['late','Delayed · поздняя фаза','Вернись к тому же участку и сравни сигнал с ранней фазой. На последующих фазах уточни, есть ли медленно проявляющиеся участки.','Позднее усиление фона может снижать контрастность очага. Для расчёта кривой используй исходные сигналы одной динамической серии.'],
 ['mip','MIP · проекция максимальной интенсивности','Открой раннюю субтракцию как MIP. Поверни проекцию, при наложении сосудов уменьши толщину слоя. Вернись к срезам, проходящим через находку.','В проекции теряется глубина, разные структуры накладываются. Размер и распространённость уточняй по исходным срезам и MPR.'],
 ['mpr','MPR · реконструкции в других плоскостях','Построй сагиттальную и корональную реконструкции из тонкосрезовой 3D T1. Для протока ориентируй косую плоскость вдоль его хода к соску.','Толстый исходный срез ограничивает детализацию. При сомнении проверь контур в исходной плоскости.'],
 ['reg','Registration · Motion Correction · совмещение','Сравни контуры железы и положение узла до и после коррекции. Перепроверь карту и ROI на всех временных точках.','Локальная деформация может сохраниться при хорошем совпадении всей железы. Не оценивай кривую, если маркер соскальзывает с цели.'],
 ['curve','TIC · Time Course · кривая ROI','Выбери серию T1 DCE, проверь ось времени и тип сигнала по вертикали. Установи ROI в усиливающейся ткани. Сравни раннюю и позднюю точки.','Если отображается уже нормированное усиление в процентах, формула для исходной интенсивности сигнала к этим числам неприменима.'],
 ['color','Color overlay · кинетическая карта · перфузия','Сначала найди название параметра. Дискретные классы могут обозначать тип поздней кривой, непрерывная шкала — величину параметра. Проверь порог окраски и исходную серию.','Цветовая шкала настраивается. Карта усиления T1 не даёт прямого измерения кровотока. Если подпись содержит CBF, CBV или MTT, проверь, какой выбран протокол и для какого органа он предназначен.'],
 ['ser','SER · Signal Enhancement Ratio','В распространённом варианте это (S1 − S0) / (S2 − S0). Проверь, какие точки программа считает ранней и поздней. При положительном позднем приросте SER выше 1 означает, что ранний сигнал выше позднего.','SER выше 1 ещё не доказывает падение более 10%. При S0 = 100, S1 = 200, S2 = 190 отношение равно 1,11, а позднее изменение −5%, то есть плато. При знаменателе близком к нулю отношение нестабильно.'],
 ['pei','PEI · Positive Enhancement Integral','Интеграл положительного усиления относительно исходного уровня в заданном интервале. Проверь начало, конец и длительность окна. Сверь яркую зону с исходной кривой.','Выраженное длительное усиление может дать большой интеграл без вымывания. Сравнение между исследованиями требует сопоставимого расчёта и временного окна.'],
 ['slope','MSI · Maximum Slope of Increase · Wash-in','Максимальный наклон показывает самый крутой участок подъёма. Для Wash-in уточни в справке, выводится максимальная или средняя скорость, в каких единицах.','Сосуд может быть самым ярким участком. При редких измерениях быстрый подъём легко пропустить. Наклон и процент раннего усиления — разные параметры.'],
 ['peak','Peak enhancement · TTP · время до пика','На графике проверь, что выбрано — величина максимального усиления или время его достижения. Для TTP выясни, от какого события отсчитывается время.','На карте времени до пика большое значение означает более поздний максимум. Значение PE может обозначать процент или абсолютное изменение, проверь единицы.'],
 ['out','Wash-out · снижение после пика','Уточни, сравнивает ли алгоритм позднюю фазу с ранней или с пиком. Посмотри, выводится скорость или процент снижения.','Отрицательный наклон и положительная величина падения могут описывать одно явление. Проверь знак, формулу и легенду.'],
 ['pk','Ktrans · kep · ve · iAUC','В модели Тофтса Ktrans описывает перенос из плазмы во внесосудистое внеклеточное пространство, kep — обратный перенос, ve — долю этого пространства. Ktrans и kep обычно указаны в мин⁻¹. iAUC — начальная площадь под кривой за заданное время.','Проверь модель, временное разрешение, исходную T1, способ оценки артериальной входной функции и качество подгонки. Ktrans зависит от кровотока и проницаемости. Значения не переводятся напрямую в категории BI-RADS.'],
 ['diff','DWI · ADC · диффузия','Открой высокое b и карту ИКД рядом с T2 и ранней T1. Измеряй на количественной карте ADC.','На инвертированной шкале видимость меняется. Проверь численное значение, единицы и соответствие анатомии.'],
 ['silicone','Dixon · Water / Fat · силикон','Проверь соответствие водной и жировой реконструкций по подкожному жиру, исключи локальную перестановку воды и жира. Для целостности силиконового импланта найди специальные серии с выделением и подавлением сигнала силикона.','Стандартную водную реконструкцию Dixon нельзя автоматически считать силикон-селективной.']
];
for(const [id,title,action,trap] of modes){
 const d=el('details');d.id=id;
 const p=el('p',trap,'warn');p.prepend(el('b','Проверка. '));
 d.append(el('summary',title),el('p',action),p);
 const target={diff:'#dwi',curve:'#roi',color:'#map',ser:'#roi',silicone:'breast-implants.html#sequences',reg:'#errors'}[id];
 if(target)d.append(link('Перейти к разбору →',target));
 $('modesList').append(d);
}
const empty=el('p','Совпадений нет. Попробуй сокращение без единиц измерения.');empty.hidden=true;$('modesList').append(empty);
function filter(){
 const norm=s=>s.toLowerCase().replace(/[^а-яёa-z0-9]/g,'');
 const q=norm($('filter').value);let matches=0;
 for(const d of $('modesList').querySelectorAll('details')){
  d.hidden=!norm(d.textContent+' '+d.id).includes(q);
  if(!d.hidden)matches++;
 }
 empty.hidden=matches!==0;
}
$('filter').oninput=filter;
function route(){
 const id=location.hash.slice(1);
 const mode=modes.some(m=>m[0]===id);
 const section=mode?'modes':$(id)?.matches('main>section')?id:'read';
 for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==section;
 for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',a.hash==='#'+section?'page':'false');
 if(mode||section==='modes'){
  $('filter').value='';filter();
  for(const d of $('modesList').querySelectorAll('details'))d.open=d.id===id;
 }
 requestAnimationFrame(()=>mode?$(id).scrollIntoView():window.scrollTo(0,0));
}
window.addEventListener('hashchange',route);
window.addEventListener('load',route,{once:true});
document.querySelector('nav').addEventListener('click',e=>{if(e.target.hash===location.hash)route()});
const sourceMap=['Gity и соавт. · рис. 1b, c, e','10.4048/jbc.2015.18.2.187','BY-NC','by-nc/3.0'];
const observers=new Map();
function viewer(host,panels,source,first){
 const box=$(host),switcher=el('div','','row'),frame=el('a',null,'frame'),img=el('img'),tip=el('div',null,'tip'),controls=el('div',null,'row');
 frame.append(img);
 const zoom=button('Весь кадр',()=>{full=!full;render()});
 const toggle=button('Скрыть подпись',()=>{tip.hidden=!tip.hidden;toggle.textContent=tip.hidden?'Подпись':'Скрыть подпись'});
 controls.append(zoom,toggle);
 const credit=el('small');credit.append(link(source[0],'https://doi.org/'+source[1]),' · ',link('CC '+source[2],'https://creativecommons.org/licenses/'+source[3]+'/'));
 let index=first,full=false;
 function render(){
  const [name,file,hint,x,y,z]=panels[index];
  if(img.getAttribute('src')!==file)img.src=file;
  img.alt=name+'. '+hint;frame.href=file;frame.setAttribute('aria-label','Открыть исходный кадр · '+name);
  const position=()=>{
   if(!img.naturalWidth||!img.clientWidth)return;
   const w=img.clientWidth,h=img.clientHeight;
   const f=Math.min(w/img.naturalWidth,h/img.naturalHeight);
   img.style.transformOrigin=(w/2+(x/100-.5)*img.naturalWidth*f)+'px '+(h/2+(y/100-.5)*img.naturalHeight*f)+'px';
  };
  img.onload=position;img.reposition=position;position();
  img.style.transform=full?'none':'scale('+z+')';
  zoom.textContent=full?'Приблизить область':'Весь кадр';
  tip.textContent=hint;
  [...switcher.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
  try{sessionStorage.setItem('ws:'+file.split('/').pop().split('-')[0],index)}catch{}
 }
 panels.forEach(([name],j)=>switcher.append(button(name,()=>{index=j;full=false;render()})));
 try{const saved=sessionStorage.getItem('ws:'+panels[0][1].split('/').pop().split('-')[0]);if(saved!==null&&panels[Number(saved)])index=Number(saved)}catch{}
 box.replaceChildren(switcher,frame,controls,tip,credit);render();
 observers.get(host)?.disconnect();
 const observer=new ResizeObserver(()=>img.reposition());observer.observe(frame);observers.set(host,observer);
}
viewer('mapViewer',[
 ['T2','breast-mimics/adenosis-b.png','Стрелка в задних отделах левой железы. Участок почти изоинтенсивен на T2.',100,65,1.87],
 ['SUB','breast-mimics/adenosis-c.png','На ранней субтракции виден узел неправильной формы с тонкими спикулами.',100,65,1.87],
 ['Карта','breast-mimics/adenosis-e.png','Сопоставь зону у стрелки с SUB. Шкала этой публикации не задаёт палитру твоей станции.',100,65,1.87]
],sourceMap,2);
let second=new URLSearchParams(location.search).get('example')==='2';
function diffusion(){
 const id=second?'fibroadenoma':'invasive-mass';
 const tips=second?['Отграниченный узел справа с внутренней перегородкой.','Высокий сигнал на T2.','Яркий узел справа при b = 1000 с/мм².','Убедительного снижения ИКД в этом примере нет. Возможен вклад T2.']:['Узел неправильной формы с неоднородным усилением слева.','Узел изо- или гипоинтенсивен относительно окружающей железистой ткани.','Яркие участки у стрелок при b = 1000 с/мм².','В соответствующей зоне ИКД снижен. Находка поддерживает ограничение диффузии.'];
 const profiles=second?[[2,61,2.1],[1,59,2],[1,63,2.06],[1,62,2]]:[[99,54,1.94],[99,54,1.95],[98,54,2.05],[99,53,1.98]];
 viewer('dwiViewer',['DCE','T2','DWI','ADC'].map((name,i)=>[name,'breast-real/'+id+'-'+name.toLowerCase()+'.webp',tips[i],...profiles[i]]),['Peng и соавт. · рис. '+(second?3:4),'10.3390/diagnostics11122273','BY','by/4.0'],2);
 const dest=new URL(location.href);
 if(second)dest.searchParams.set('example','2');else dest.searchParams.delete('example');
 if(dest.href!==location.href)history.replaceState(history.state,'',dest);
 $('switchCase').textContent=second?'К примеру 1':'К примеру 2';
 $('openCase').href='breast-real.html#'+id;
}
$('switchCase').onclick=()=>{second=!second;diffusion()};diffusion();

// These are invented signal intensities for the diagram only.
const zones=[
 ['А · усиливающаяся стенка',[100,230,210,185,170],'Участок подходит для анализа. Убедись, что ROI остаётся внутри стенки во всех фазах.'],
 ['Б · другой участок стенки',[100,165,185,201,220],'Этот участок накапливает постепенно. При пороге 100% его цвет исчезнет, хотя сигнал растёт.'],
 ['В · центр полости',[100,103,103,104,104],'Не выбирай центр без убедительного усиления. Малые колебания могут отражать шум.'],
 ['Г · соседний сосуд',[100,330,230,180,160],'В сосуде тоже возможен быстрый подъём со спадом. Проследи ход на соседних срезах и перенеси ROI.']
];
let zone=0,mode='single',reverse=false;
const zoneButtons=[...document.querySelectorAll('[data-zone]')];
const type={washout:'III · вымывание',plateau:'II · плато',persistent:'I · продолженный рост'};
const colors=['#ff857b','#f4c778','#70d6ff'];
const fmt=x=>x.toLocaleString('ru-RU',{maximumFractionDigits:1});
function graph(values){
 const times=[0,90,150,210,300];
 const points=values.map((v,i)=>[26+times[i]*.96,136-v*.34]);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 344 163');svg.setAttribute('role','img');
 svg.setAttribute('aria-label',values.map((v,i)=>times[i]+' с, сигнал '+fmt(v)).join('. '));
 svg.innerHTML='<path d="M22 18V137H326" fill="none" stroke="#64829b"/><text x="30" y="13">Сигнал, усл. ед.</text><text x="328" y="154">с</text>'+
 '<polyline fill="none" stroke="#87ead7" stroke-width="2.6" points="'+points.map(p=>p.join(',')).join(' ')+'"/>'+
 points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#87ead7"/><text text-anchor="middle" x="'+x+'" y="'+(y-9)+'">'+fmt(values[i])+'</text><text text-anchor="middle" x="'+x+'" y="154">'+times[i]+'</text>').join('');
 $('plot').replaceChildren(svg);
}
function renderLab(){
 const palette=reverse?[...colors].reverse():colors;
 const threshold=Number($('threshold').value);
 const classes=['washout','plateau','persistent'];
 document.querySelectorAll('.legend span').forEach((s,i)=>s.style.color=palette[i]||'#b7c8d6');
 zoneButtons.forEach((b,j)=>{
  const v=zones[j][1],r=classifyKinetics(v[0],v[1],v[4]);
  const visible=r.early>=threshold;
  b.style.background=visible?palette[classes.indexOf(r.delayed)]:'#313f50';
  b.style.color=visible?'#07141e':'white';
  b.setAttribute('aria-pressed',String(mode==='mix'?j<3:j===zone));
  b.setAttribute('aria-label',zones[j][0]+(visible?' · '+type[r.delayed]:' · ниже порога'));
 });
 $('mix').setAttribute('aria-pressed',String(mode==='mix'));
 $('motion').setAttribute('aria-pressed',String(mode==='motion'));
 let [title,v,hint]=zones[zone];
 if(mode==='mix'){
  title='Условная общая ROI · равные доли';
  v=v.map((_,i)=>(zones[0][1][i]+zones[1][1][i]+zones[2][1][i])/3);
  hint='Усреднение скрыло вымывание в стенке А. Проверь участки отдельно. Эта средняя кривая не характеризует весь узел.';
 }else if(mode==='motion'){
  title='А → В · смещение после ранней фазы';
  v=[100,230,103,104,104];
  hint='На 150-й секунде ROI попала из стенки в центр. Спад ложный. Проверь совмещение или укажи, что кинетика не поддаётся оценке.';
 }
 const r=classifyKinetics(v[0],v[1],v[4]);
 const result=$('zoneResult');
 result.replaceChildren(el('b',title));
 if(mode==='motion'||(mode==='single'&&zone>=2)){
  result.append(el('div','Кривую очага здесь не определяем.','warn'));
 }else{
  const ser=(v[1]-v[0])/(v[4]-v[0]);
  result.append(el('div','Прирост +'+fmt(r.early)+'% · '+r.initial),el('div','Поздно '+(r.late>0?'+':'')+fmt(r.late)+'% · '+type[r.delayed]),el('small','SER по трём точкам · '+fmt(ser)));
 }
 if(mode==='single'&&r.early<threshold)result.append(el('small','Ниже порога окраски. Исходная кривая сохранена.'));
 graph(v);$('interpret').textContent=hint;
}
zoneButtons.forEach((b,i)=>b.onclick=()=>{zone=i;mode='single';renderLab()});
for(const key of ['mix','motion'])$(key).onclick=()=>{zone=0;mode=mode===key?'single':key;renderLab()};
$('palette').onclick=()=>{reverse=!reverse;renderLab()};
$('threshold').onchange=renderLab;
renderLab();
for(const [title,body] of [
 ['Пустой шаблон','Сторона __. Локализация __. Размеры __ мм. Морфология __. Фоновое усиление __. Ранняя фаза __. Поздняя фаза __. ДВИ и ИКД __. Ограничения __. Заключение и рекомендации __.'],
 ['Описание','Учебный пример. В солидном компоненте узла отмечается быстрое раннее накопление контрастного препарата с последующим вымыванием. В других участках усиление продолжается.'],
 ['Ограничение','Учебный пример. Из-за движения между фазами и несовпадения положения очага достоверно оценить кинетику усиления не удаётся.'],
 ['Заключение','Учебный пример. Узловое образование левой молочной железы с подозрительными МР-признаками. BI-RADS 4. Рекомендована морфологическая верификация.']
]){
 const box=el('details'),status=el('small'),fallback=el('textarea');
 fallback.readOnly=true;fallback.value=body;fallback.hidden=true;fallback.setAttribute('aria-label','Выделить вручную');
 box.append(el('summary',title),el('p',body),button('Копировать',async()=>{
  try{await navigator.clipboard.writeText(body);status.textContent='Скопировано'}
  catch{fallback.hidden=false;fallback.focus();fallback.select();status.textContent='Скопируй выделенный текст'}
 }),status,fallback);
 $('reports').append(box);
}
for(const [title,url] of [
 ['Анализ SER по интенсивности сигнала','https://pmc.ncbi.nlm.nih.gov/articles/PMC5777541/'],
 ['GE · READY View и доступные опции','https://www.gehealthcare.com/middle-east/products/advanced-visualization/all-applications/ready-view'],
 ['GE · SIGNA Voyager MR29.1, с. 47 · примеры карт SER','https://landing1.gehealthcare.com/rs/005-SHS-767/images/EU%20SIGNA%20Voyager%20AIR%20Edition%20-%20SIGNAWorks%20AIR%20IQ%20Edition%20Datasheet%20%28MR29.1%29%20%281%29.pdf#page=47'],
 ['ACR BI-RADS v2025 · МРТ, кинетика, с. 2','https://edge.sitecorecloud.io/americancoldf5f-acrorgf92a-productioncb02-3650/media/ACR/Files/RADS/BI-RADS/BI-RADS-Summary-Form-MRI.pdf'],
 ['Выбор ROI и артефакты движения','https://pmc.ncbi.nlm.nih.gov/articles/PMC3426736/'],
 ['SER · формула и область применения','https://doi.org/10.1117/1.JMI.5.1.011014'],
 ['Мультипараметрическая МРТ и модели DCE','https://pmc.ncbi.nlm.nih.gov/articles/PMC5605035/'],
 ['EUSOBI · измерение ИКД','https://pmc.ncbi.nlm.nih.gov/articles/PMC7033067/'],
 ['Ловушки при МРТ молочных желёз','https://pmc.ncbi.nlm.nih.gov/articles/PMC3473994/']
])$('refs').append(link(title,url));
route();
