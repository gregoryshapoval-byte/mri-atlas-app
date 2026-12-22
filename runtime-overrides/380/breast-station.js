import {classifyKinetics} from './breast232-math.js';
const $=id=>document.getElementById(id);
function el(tag,text,cls){
 const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;
}
function link(text,href){const a=el('a',text);a.href=href;return a}
function button(text,fn){const b=el('button',text);b.type='button';b.onclick=fn;return b}
const modes=[
 ['geComputeMode','SER · Final Settings → Compute','В MR Breast SER выбери нативную, раннюю и позднюю фазы. Нажми Compute и проверь заголовки окон в Functional Maps.','WATER и Phase вместо MSI, PEI и SER означают, что в окне видна фаза, а не рассчитанная карта.'],
 ['geClipMode','Clip Min & Max · Shared Segmentation','Задай диапазон на исходной карте. Включи Shared Segmentation для переноса выделения на остальные карты.','Сверь координаты с WATER. В маску может попасть сосуд. Если зона исчезла, отключи Clip и сравни.'],
 ['geThresholdMode','Algorithm Threshold · порог расчёта','Если карта пустая, проверь исходные серии и фазы, затем порог отбора и шкалу. После изменения параметров расчёта повтори Compute.','Уточни единицы и алгоритм в справке своей версии GE. Не переноси числа из тренажёра.'],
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
 if(['geComputeMode','geClipMode','geThresholdMode','slope','ser','pei','sub','curve','post'].includes(id))d.append(link('Уроки GE →','#geLearn'));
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
 if(id==='geCases'&&!$('caseViewer').children.length)showCase();
 const section=mode?'modes':$(id)?.matches('main>section')?id:'read';
 for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==section;
 for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',a.hash==='#'+section?'page':'false');
 if(mode||section==='modes'){
  $('filter').value='';filter();
  for(const d of $('modesList').querySelectorAll('details'))d.open=d.id===id;
 }
 if(id==='errors'&&new URLSearchParams(location.search).get('reportBI')==='4'){
  const conclusion=$('reports').lastElementChild;
  conclusion.open=true;
  requestAnimationFrame(()=>conclusion.scrollIntoView({block:'center',behavior:'instant'}));
 }else requestAnimationFrame(()=>mode?$(id).scrollIntoView():window.scrollTo(0,0));
}
window.addEventListener('hashchange',route);
window.addEventListener('load',route,{once:true});
document.querySelector('nav').addEventListener('click',e=>{if(e.target.hash===location.hash)route()});
const sourceMap=['Gity и соавт. · рис. 1b, c, e','10.4048/jbc.2015.18.2.187','BY-NC','by-nc/3.0'];
const observers=new Map();
function viewer(host,panels,source,first,figure=null){
 const box=$(host),switcher=el('div','','row'),frame=el('a',null,'frame'),img=el('img'),tip=el('div',null,'tip'),controls=el('div',null,'row');
 frame.append(img);
 const zoom=button('Весь кадр',()=>{full=!full;render()});
 const toggle=button('Скрыть подпись',()=>{tip.hidden=!tip.hidden;toggle.textContent=tip.hidden?'Подпись':'Скрыть подпись'});
 controls.append(zoom);if(!figure)controls.append(toggle);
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
   if(figure){
     const offset=(pct,size,windowSize)=>{
       const max=Math.max(0,(size*z-windowSize)/2);
       return Math.min(max,Math.max(-max,(.5-pct/100)*size*z));
     };
     img.style.transform=full?'none':'translate('+offset(x,img.naturalWidth*f,w)+'px,'+offset(y,img.naturalHeight*f,h)+'px) scale('+z+')';
     return;
   }
   img.style.transformOrigin=(w/2+(x/100-.5)*img.naturalWidth*f)+'px '+(h/2+(y/100-.5)*img.naturalHeight*f)+'px';
  };
  img.onload=position;img.reposition=position;position();
  if(!figure)img.style.transform=full?'none':'scale('+z+')';
  zoom.hidden=z===1;
  zoom.textContent=full?'Приблизить область':'Весь кадр';
  tip.textContent=hint;
  [...switcher.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
  try{sessionStorage.setItem(figure?'clinical:'+panels[0][1]:'ws:'+file.split('/').pop().split('-')[0],index)}catch{}
 }
 panels.forEach(([name],j)=>switcher.append(button(name,()=>{index=j;full=false;render()})));
 try{const saved=sessionStorage.getItem(figure?'clinical:'+panels[0][1]:'ws:'+panels[0][1].split('/').pop().split('-')[0]);if(saved!==null&&panels[Number(saved)])index=Number(saved)}catch{}
 box.replaceChildren(switcher,frame,controls);
 if(figure){box.append(figure);$('caseSource').replaceChildren(credit)}
 else box.append(tip,credit);
 render();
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

// The series are already distributed with the pinned runtime. No patient workstation photos.
const cc=(who,doi,nc=false)=>[who,doi,nc?'BY-NC':'BY',nc?'by-nc/4.0':'by/4.0'];
const massPanels=(id,positions)=>['DCE','T2 FS','ДВИ','ИКД'].map((name,i)=>
 [name,'breast-real/'+id+'-'+['dce','t2','dwi','adc'][i]+'.webp',...positions[i]]);
const peng=fig=>cc('Peng и соавт. · рис. '+fig,'10.3390/diagnostics11122273');
const clinical=[
 {name:'Фоновое усиление · обе железы',pattern:'background',source:cc('La Forgia и соавт. · рис. 5b','10.3390/jpm11040256'),
  panels:[['После контраста','breast-response/complete-b.webp',50,50,1]],
  caption:'Сравни распределение фона справа и слева.',
  sign:'Слабое двустороннее фоновое усиление, на этом кадре примерно симметричное.',
  check:'Сравни обе железы на одной фазе. Ищи участок, выделяющийся на фоне железистой ткани.',
  caution:'Кадр после неоадъювантной терапии. По публикации фон снизился с умеренного до слабого. По одному кадру ответ опухоли не оценивают.'},
 {name:'Сосуд · ловушка при выборе ROI',pattern:'vessel',source:cc('Aslan и соавт. · рис. 3','10.4274/dir.2023.232393',true),
  panels:[['SUB + T2','breast-birads/follow-up-1.webp',15,48,2.55]],
  caption:'На левой панели сравни ветвящийся ход с отдельным узлом.',
  sign:'Линейные ветвящиеся структуры на субтракции. Цель упражнения — исключить сосуд из ROI.',
  check:'На станции проследи непрерывность на соседних срезах. Проверь форму на исходной T1 после контраста.',
  caution:'Авторская окружность на T2 относится к узлу 8 мм. Нажми «Весь кадр» для сравнения панелей. Стопки срезов здесь нет.'},
 {name:'Простые кисты',pattern:'cysts',source:cc('Jones и соавт. · рис. 5','10.1259/bjr.20220280'),
  panels:[['T2 FS','breast-birads/cysts-1.png',85,54,1.9],['T1 FS после','breast-birads/cysts-2.png',85,55,1.9]],
  caption:'Полость с тонкой стенкой, без внутреннего узла.',
  sign:'Чётко очерченные полости с высоким сигналом на T2. В публикации внутреннее усиление отсутствует.',
  check:'Сопоставь стенку и содержимое. На станции проверь вычитание и наличие пристеночного компонента.',
  caution:'Срезы могут различаться по уровню. Только яркого сигнала на T2 для диагноза недостаточно.'},
 {name:'Фиброаденома',pattern:'fibro',source:peng(3),
  panels:massPanels('fibroadenoma',[[19,64,2.35],[18,63,2.2],[15,66,2.3],[15,66,2.25]]),
  caption:'Овальная форма и тёмная внутренняя перегородка.',
  sign:'Справа овальный узел с тёмной перегородкой и высоким сигналом на T2.',
  check:'ДВИ b1000 сопоставь с ИКД. Выраженного снижения ИКД в этом примере нет.',
  caution:'Яркость на ДВИ может отражать вклад T2. Одна перегородка не устанавливает диагноз.'},
 {name:'Инвазивная протоковая карцинома',pattern:'invasive',source:peng(4),
  panels:massPanels('invasive-mass',[[77,46,2.25],[76,47,2.15],[78,48,2.3],[77,47,2.25]]),
  caption:'Неправильная форма и неоднородное усиление.',
  sign:'Слева узел неправильной формы, неоднородно накапливающий контраст.',
  check:'Высокий сигнал на ДВИ b1000 и снижение ИКД в соответствующей зоне поддерживают ограничение диффузии.',
  caution:'Гистологический тип известен из публикации. Карты ИКД недостаточно для его определения.'},
 {name:'Сегментарное NME',pattern:'nme',source:cc('Aydin и соавт. · рис. 2','10.3390/diagnostics15233084'),
  panels:[['T1 FS после · сагиттально','breast-real/segmental-dcis-post.webp',50,61,1.38]],
  caption:'Сегментарное распределение от соска в глубину железы.',
  sign:'В нижненаружном квадранте справа — сгруппированные участки усиления без отдельного узла, местами кольцевидные.',
  check:'Оцени распределение и внутренний рисунок по серии срезов. В источнике гистологически подтверждена протоковая карцинома in situ.',
  caution:'Единственный сагиттальный кадр не позволяет измерить полную протяжённость или восстановить кинетику.'},
 {name:'Аденоз · ловушка на цветовой карте',pattern:'adenosis',source:sourceMap,
  panels:[['T2 FS','breast-mimics/adenosis-b.png',87,65,2.15],['SUB','breast-mimics/adenosis-c.png',91,70,2.22],['Карта','breast-mimics/adenosis-e.png',86,67,2.15]],
  caption:'Стрелка в задних отделах левой железы.',
  sign:'Неправильный узел с тонкими спикулами и быстрым усилением. В публикации описан аденоз.',
  check:'Сверь участок на субтракции и авторской карте. Подозрительная морфология требует самостоятельной оценки.',
  caution:'Цветовая карта из статьи не идентифицирована как SER, MSI или PEI этой станции.'}
];
function schematic(c){
 const shapes={
   background:'<path d="M37 67Q46 20 68 35T85 66M155 66Q166 22 185 36T204 68" fill="none" stroke="#71919e" stroke-width="14"/>',
   vessel:'<path d="M61 79Q65 59 59 48L42 31M60 51L73 27M65 42L84 40" fill="none" stroke="#bce6ed" stroke-width="4"/>',
   cysts:'<g fill="#b9e8ef"><circle cx="181" cy="51" r="13"/><circle cx="199" cy="67" r="7"/><circle cx="51" cy="65" r="6"/></g>',
   fibro:'<ellipse cx="57" cy="58" rx="20" ry="14" fill="#b5dce2"/><path d="M45 47Q55 52 61 71" stroke="#182f3d" stroke-width="3" fill="none"/>',
   invasive:'<path d="M162 37L175 41L185 33L188 45L202 49L196 60L200 70L182 66L173 76L166 65L154 59L161 51Z" fill="#b5dce2"/>',
   nme:'<g fill="#a9dde5">'+[[56,55],[72,52],[76,62],[92,47],[96,58],[100,69],[113,52],[118,64],[122,77]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4"/>').join('')+'</g>',
   adenosis:'<path d="M169 55L181 59L188 44L190 58L206 51L196 65L211 71L195 72L197 84L185 75L173 82L178 69L162 62L181 63Z" fill="#b5dce2"/>'
 };
 const outlines=c.pattern==='nme'?'M172 9L159 90Q62 98 32 52Q64 16 172 9Z':'M10 84Q14 15 57 16Q108 11 113 76L127 76Q132 11 183 16Q226 15 230 84Q120 75 10 84Z';
 const marks={background:'M28 69V75H93V69M147 69V75H212V69',vessel:'M29 63L52 51M46 51H52L50 57',cysts:'M150 31L167 43',fibro:'M83 29L58 53',invasive:'M148 24L161 36',nme:'M43 54L130 35M43 54L130 85',adenosis:'M150 35L177 54'};
 const fig=el('figure');
 fig.innerHTML='<svg viewBox="0 0 240 102" role="img" aria-label="Учебная схема. '+c.caption+'"><path d="'+outlines+'" fill="#243d50" stroke="#7392a1"/>'+shapes[c.pattern]+
  '<g class="mark" stroke="#ffd277" stroke-width="3" fill="none"><path d="'+marks[c.pattern]+'"/></g></svg>';
 fig.append(el('figcaption','Схема · '+c.caption));
 return fig;
}
// Fields describe the supplied panels, not inferred series.
const noDiffusion='ДВИ и ИКД не представлены.';
const noCurve='Нет фаз для построения кривой.';
const profiles={
 background:['Фон','nme','Примерно симметрично, по ходу паренхимы.','T2 нет. '+noDiffusion,'Один кадр после терапии. '+noCurve],
 vessel:['Сосуд','nme','На SUB прослеживается ветвление. Нужны соседние срезы.','На T2 отмечен узел, а не сосуд. '+noDiffusion,'Пик в сосуде не описывает узел. '+noCurve],
 cysts:['Кисты','fibro','Полости без внутреннего усиления.','Жидкостный сигнал на T2. '+noDiffusion,'Нет усиливающегося компонента для ROI.'],
 fibro:['Фиброаденома','invasive','Овальный узел с тёмной перегородкой.','Высокий T2 и яркий сигнал на ДВИ. Явного снижения ИКД нет.',noCurve],
 invasive:['Карцинома','fibro','Неправильная форма, неоднородное усиление.','На T2 сигнал изо- или низкий. На ДВИ высокий, на ИКД низкий.',noCurve],
 nme:['NME','background','Усиление без узла, сегментарное, с участками сгруппированного кольцевидного рисунка.','T2 нет. '+noDiffusion,'Один постконтрастный кадр. Протяжённость по нему не измерить.'],
 adenosis:['Аденоз','invasive','Неправильный узел со спикулами может имитировать карциному.','Почти изоинтенсивный на T2. '+noDiffusion,'Авторы описали быстрый подъём с вымыванием. Исходных точек для пересчёта нет.']
};
function pairRows(){
 const first=clinical[$('caseChoice').selectedIndex].pattern;
 const pair=[profiles[first],profiles[$('casePeer').value]];
 const rows=['Морфология и усиление','T2 · ДВИ · ИКД','Кинетика'].map((label,i)=>{
   const block=el('div',null,'pairRow');
   block.append(el('b',label));
   for(const c of pair){
     const column=el('div');column.append(el('strong',c[0]),el('span',c[i+2]));block.append(column);
   }
   return block;
 });
 $('casePair').replaceChildren(...rows);
}
function compareCase(c){
 const select=$('casePeer');
 select.replaceChildren();
 for(const other of clinical)if(other!==c)select.add(new Option(other.name,other.pattern));
 select.value=profiles[c.pattern][1];
 pairRows();
 for(const panel of $('caseDiff').querySelectorAll('details'))panel.open=false;
}
$('casePeer').onchange=pairRows;
$('peerOpen').onclick=()=>{
 $('caseChoice').selectedIndex=clinical.findIndex(c=>c.pattern===$('casePeer').value);
 showCase();window.scrollTo(0,0);
};
$('caseBack').onclick=()=>window.scrollTo(0,0);
const lessons=[
 ['Вымывание',230,170,'Быстрый подъём со спадом возможен при аденозе и при карциноме. Проверь форму и края узла. Для сосуда с похожим пиком решающим будет непрерывный ход.'],
 ['Плато',200,190,'SER выше 1, но позднее снижение всего на 5 %. Это плато. При одинаковом плато у овального и спикулированного узлов оценка морфологии различается.'],
 ['Рост',165,220,'Продолженный рост возможен у фиброаденомы. Такая же кривая не снимает подозрения при сегментарном NME с группами колец.']
];
function showLesson(i){
 const [label,early,late,why]=lessons[i],k=classifyKinetics(100,early,late);
 [...$('curveOptions').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 const number=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2});
 $('curveLesson').replaceChildren(el('p','100 → '+early+' → '+late+' · SER '+number((early-100)/(late-100))),
  el('b','Раннее усиление '+k.initial+' · '+label.toLowerCase()+' ('+number(k.late)+' %)'),el('p',why));
}
lessons.forEach(([label],i)=>$('curveOptions').append(button(label,()=>showLesson(i))));
showLesson(0);
function showCase(){
 const c=clinical[$('caseChoice').selectedIndex];
 const url=new URL(location.href);
 if(url.searchParams.has('geCase')){
  url.searchParams.set('geCase',c.pattern);
  history.replaceState(history.state,'',url);
 }
 const panels=c.panels.map(([name,file,x,y,z])=>[name,file,c.caption,x,y,z]);
 viewer('caseViewer',panels,c.source,0,schematic(c));
 compareCase(c);
 $('caseSource').append(el('p','Выделенные панели · '+c.panels.map(p=>p[0]).join(' / ')+'. Полная динамика и карты GE не представлены.'));
 if(c.source[2]==='BY-NC')$('caseSource').append(el('p','Только некоммерческое использование с указанием авторства.'));
 $('caseMarks').setAttribute('aria-pressed',true);
 $('caseMarks').textContent='Скрыть разметку';
 $('caseNotes').replaceChildren(el('strong',c.name),...['Решающий признак','Ограничение','Что проверить'].map((key,i)=>{
   const p=el('p');p.append(el('b',key+' · '),[c.sign,c.caution,c.check][i]);return p;
 }));
}
clinical.forEach((c,i)=>$('caseChoice').add(new Option(['Симметричный фон','Сосуд и ROI','Кисты','Фиброаденома','Инвазивная карцинома','Усиление без узла · NME','Аденоз'][i])));
const requestedCase=clinical.findIndex(c=>c.pattern===new URLSearchParams(location.search).get('geCase'));
if(requestedCase>=0)$('caseChoice').selectedIndex=requestedCase;
$('caseChoice').onchange=showCase;
$('geApply').onclick=()=>{
 const index=clinical.findIndex(c=>c.pattern===$('geApply').dataset.pattern);
 if(index>=0){$('caseChoice').selectedIndex=index;showCase()}
};
$('caseNext').onclick=()=>{
 $('caseChoice').selectedIndex=($('caseChoice').selectedIndex+1)%clinical.length;
 showCase();window.scrollTo(0,0);
};
$('caseMarks').onclick=()=>{
 const hidden=$('caseViewer').querySelector('figure').classList.toggle('plain');
 $('caseMarks').textContent=hidden?'Показать разметку':'Скрыть разметку';
 $('caseMarks').setAttribute('aria-pressed',!hidden);
};
$('caseJump').onclick=()=>$('caseNotes').scrollIntoView({block:'center'});

// Inputs are intentionally empty. Clinical examples never supply patient measurements.
const questions={
 bpe:['Усиление двустороннее, следует рисунку паренхимы. Что описать первым?',
  ['Степень и симметрию фона','Сегментарное NME','Количество железистой ткани как степень усиления'],0,
  ['Фон оценивают преимущественно по первой постконтрастной фазе.','Для NME нужна отдельная зона усиления, отличимая от фона.','Объём железистой ткани и её контрастное усиление — разные характеристики.']],
 mass:['Узел яркий на T2 и ДВИ, ИКД не снижен. Как оценить диффузию?',
  ['Ограничение доказано','Убедительного ограничения нет','Узел точно доброкачественный'],1,
  ['Одной яркости на ДВИ недостаточно. Сверь ИКД в той же ткани.','Возможен вклад T2. Сопоставь контуры, внутреннее усиление и качество ДВИ.','Отсутствие снижения ИКД не исключает злокачественность.']],
 nme:['Усиление выделяется на фоне паренхимы, повторяет границы сегмента, отдельного узла нет. Как описать?',
  ['Узел с нечёткими краями','Симметричный фон','Сегментарное NME'],2,
  ['Края образования оценивают, когда есть объёмный компонент.','Распределение отличается от окружающего фона. Сверь обе железы.','Укажи внутренний рисунок и протяжённость по доступным срезам.']],
 limited:['Между фазами ROI сместилась со стенки в полость. Сигнал резко снизился. Что указать, если совмещение невозможно?',
  ['Есть вымывание','Кинетика недостоверна','Усиление отсутствует'],1,
  ['Измерены разные ткани. Снижение сигнала не доказывает вымывание.','Опиши причину и предел оценки. Сохрани достоверные морфологические признаки.','Низкий сигнал полости не характеризует усиление стенки.']]
};
function quiz(id){
 const [question,answers,right,why]=questions[id],box=$('writeQuiz');
 const feedback=el('p');feedback.setAttribute('role','status');
 const group=el('div');
 answers.forEach((text,i)=>group.append(button(text,()=>{
   [...group.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
   feedback.textContent=(i===right?'Верно. ':'Проверь ещё раз. ')+why[i];
 })));
 box.replaceChildren(el('b','Самопроверка · учебная ситуация'),el('p',question),group,feedback,
   link($('writeBack').textContent,$('writeBack').getAttribute('href')));
}
const form=$('writeForm');
const shortLabels={
 Depth:['Передняя','Средняя','Задняя'],
 Margin:['Чёткие','Нечёткие','Спикулы'],
 Shape:['Овальная','Дольчатая','Округлая','Неправильная'],
 T2:['Высокий','Не повышен'],
 Diff:['Ограничение есть','Явного ограничения нет','Оценка ограничена'],
 Late:['Рост','Плато','Вымывание'],
 PatternMass:['Однородное','Неоднородное','Тёмные перегородки','Толстый ободок'],
 PatternNme:['Однородный','Неоднородный','Сгруппированный','Группы колец'],
 Sym:['Симметричное','Асимметричное','Больше справа','Больше слева'],
 Cause:['Смещение между фазами','Нет нативной фазы','Нет отсроченной фазы','Артефакты жироподавления','Редкие временные точки'],
 Impact:['Кинетику усиления','Позднюю динамику','Скорость начального усиления','Наличие внутреннего усиления']
};
function field(id,label,items,max){
 const wrap=el('label',label),input=el(items?'select':'input');
 input.name=id;input.id='wr'+id;
 if(items){
   input.add(new Option('—',''));
   const names=shortLabels[id==='Pattern'?($('writeType').value==='mass'?'PatternMass':'PatternNme'):id];
   items.forEach((value,i)=>input.add(new Option(names?.[i]||value,value)));
 }else{
   input.type='text';input.inputMode=id==='Distance'?'numeric':'decimal';
   input.maxLength=max;
 }
 wrap.append(input);form.append(wrap);
}
function reportForm(){
 const id=$('writeType').value;
 form.replaceChildren();
 if(id==='bpe'){
   field('Level','Степень',['минимальное','слабое','умеренное','выраженное']);
   field('Sym','Симметрия',['симметричное','асимметричное','преобладает справа','преобладает слева']);
 }else if(id==='limited'){
   field('Cause','Причина',['смещения между фазами','отсутствия нативной фазы','отсутствия отсроченной фазы','артефактов подавления жира','недостаточного временного разрешения']);
   field('Impact','Что оценить нельзя',['кинетику контрастного усиления','отсроченное изменение сигнала','начальную скорость усиления','наличие внутреннего усиления']);
 }else{
   field('Side','Молочная железа',['правая','левая']);
   field('Clock','Часы',Array.from({length:12},(_,i)=>String(i+1)));
   field('Depth','Треть железы',['в передней трети','в средней трети','в задней трети']);
   field('Distance','До соска, см',null,3);
   form.append(el('b',id==='mass'?'Размеры, мм':'Протяжённость, мм'));
   const dimensions=el('div',null,'measurements');
   for(const [key,title] of [['X','Первый'],['Y','Второй'],['Z','Третий']]){
     field(key,title,null,6);dimensions.append(form.lastElementChild);
   }
   form.append(dimensions);
   if(id==='mass'){
     field('Shape','Форма',['овальной','дольчатой','округлой','неправильной']);
     field('Margin','Контуры',['чёткими','нечёткими','спикулированными']);
     field('Pattern','Усиление',['однородное','неоднородное','с тёмными внутренними перегородками','по типу толстого ободка']);
     field('T2','Сигнал на T2',['повышен','не повышен']);
   }else{
     field('Spread','Распределение',['фокальное','линейное','сегментарное','регионарное','диффузное']);
     field('Pattern','Внутренний рисунок',['однородный','неоднородный','сгруппированный','сгруппированный кольцевидный']);
   }
   field('Diff','ДВИ и ИКД',['есть признаки ограничения диффузии','убедительных признаков ограничения диффузии нет','оценка диффузии ограничена']);
   field('Early','Раннее усиление',['медленное','среднее','быстрое']);
   field('Late','Отсроченная фаза',['продолженный рост','плато','вымывание']);
 }
 quiz(id);preview();
}
function fragment(){
 const id=$('writeType').value,v=Object.fromEntries(new FormData(form));
 const join=a=>a.filter(Boolean).join(', ');
 if(id==='bpe')return v.Level||v.Sym?'Фоновое паренхиматозное усиление '+join([v.Level,v.Sym])+'.':'';
 if(id==='limited'){
   if(!v.Cause||!v.Impact)return '';
   if(v.Cause==='недостаточного временного разрешения'&&v.Impact==='наличие внутреннего усиления')
     throw Error('Редкие фазы сами по себе не исключают оценки наличия усиления. Уточни ограничение.');
   if(v.Cause==='отсутствия отсроченной фазы'&&!['кинетику контрастного усиления','отсроченное изменение сигнала'].includes(v.Impact))
     throw Error('Отсутствие поздней фазы не препятствует оценке раннего усиления само по себе.');
   return 'Из-за '+v.Cause+' достоверно оценить '+v.Impact+' не удаётся.';
 }
 if(v.Distance&&!/^\d{1,3}$/.test(v.Distance))throw Error('Расстояние до соска укажи в целых сантиметрах.');
 const dims=[v.X,v.Y,v.Z].filter(Boolean);
 if(dims.some(x=>!/^\d{1,3}([.,]\d{1,2})?$/.test(x)||Number(x.replace(',','.'))<=0))
   throw Error('Размер должен быть положительным числом в миллиметрах.');
 if(!v.Side||!(v.Shape||v.Margin||v.Spread||v.Pattern))return '';
 const place=join([v.Side==='правая'?'В правой молочной железе':'В левой молочной железе',
   v.Clock&&'на '+v.Clock+' ч',v.Depth,v.Distance&&'на расстоянии '+Number(v.Distance)+' см от соска']);
 const size=dims.length?dims.map(x=>x.replace('.',',')).join(' × ')+' мм':'';
 const words=[place+' определяется'];
 if(id==='mass'){
   words.push('образование',v.Shape&&v.Shape+' формы',v.Margin&&'с '+v.Margin+' контурами',
     size&&(dims.length===1?'размером ':'размерами ')+size);
 }else words.push(v.Spread,'контрастное усиление без объёмного образования',size&&'протяжённостью '+size);
 const sentences=[words.filter(Boolean).join(' ')];
 if(v.Pattern)sentences.push((id==='mass'?'Внутреннее усиление ':'Внутренний рисунок усиления ')+v.Pattern);
 if(v.T2)sentences.push('Сигнал на T2 '+v.T2);
 if(v.Diff)sentences.push('По данным ДВИ и карты ИКД '+v.Diff);
 if(v.Early)sentences.push('Раннее контрастное усиление '+v.Early);
 if(v.Late)sentences.push('В отсроченную фазу — '+v.Late);
 return sentences.join('. ')+'.';
}
let revision=0;
function preview(){
 revision++;
 $('writeStatus').textContent='';
 $('writeManual').hidden=true;$('writeManual').value='';
 let text='',hint=$('writeType').value==='limited'?'Укажи причину и ограничение.':$('writeType').value==='bpe'?'Выбери степень или симметрию.':'Выбери сторону и хотя бы один морфологический признак.';
 try{text=fragment()}catch(e){hint=e.message}
 $('writePreview').textContent=text||hint;
 $('writeCopy').disabled=!text;
}
form.onsubmit=e=>e.preventDefault();
form.oninput=preview;
$('writeType').onchange=reportForm;
$('writeClear').onclick=reportForm;
$('writeCopy').onclick=async()=>{
 const text=fragment(),key=revision;
 if(!text)return;
 try{
   await navigator.clipboard.writeText(text);
   if(key===revision)$('writeStatus').textContent='Описание скопировано';
 }catch{
   if(key!==revision)return;
   const box=$('writeManual');box.hidden=false;box.value=text;box.focus();box.select();
   $('writeStatus').textContent='Текст выделен для ручного копирования.';
 }
};
function startWriting(origin,id){
 const back=$('writeBack');
 back.href='#'+origin;
 back.textContent=origin==='geCases'?'‹ К исходному кадру':origin==='errors'?'‹ К ошибкам':'‹ К станции';
 $('writeType').value=id;
 reportForm();
 location.hash='geReport';
}
$('caseWrite').onclick=()=>{
 const c=clinical[$('caseChoice').selectedIndex];
 startWriting('geCases',({background:'bpe',nme:'nme',vessel:'limited'})[c.pattern]||'mass');
};
$('errorWrite').onclick=()=>startWriting('errors','limited');
$('geWrite').onclick=()=>startWriting('ge','mass');
reportForm();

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
