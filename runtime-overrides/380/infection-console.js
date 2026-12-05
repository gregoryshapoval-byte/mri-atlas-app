// Stage 6: teaching patterns and existing publication panels; no patient segmentation.
export const infectionPage='brain-infections';
export const isInfectionPage=p=>p===infectionPage;
const I=infectionPage;
const item=(id,index=0,page=I)=>({page,id,index});
const group=(title,note,...items)=>({title,note,items});
const same='Панели одного опубликованного примера по исходным подписям; не зарегистрированная серия.';
const diff='Разные опубликованные примеры; не динамика одного пациента.';
export const infectionComparisons=[
 group('Абсцесс: T2, ДВИ, ИКД, T1 с контрастом',same,item('abscess-t2'),item('abscess-dwi'),item('abscess-adc'),item('abscess-gd')),
 group('Кольцевидное усиление: абсцесс, глиобластома, тумефактивная демиелинизация',diff+' Сопоставить центр, стенку и расположение рестрикции.',item('abscess-gd'),item('gbm-gd'),item('tdl-gd')),
 group('Истинное ограничение: полость абсцесса, солидная лимфома, край демиелинизации',diff,item('abscess-dwi'),item('abscess-adc'),item('lymphoma-dwi'),item('lymphoma-adc'),item('tdl-dwi'),item('tdl-adc')),
 group('Церебрит и сформированный абсцесс',diff+' На ДВИ при церебрите нет парной карты ИКД в опубликованной фигуре.',item('completion-cerebritis'),item('abscess-gd')),
 group('Вентрикулит: исходные и контрольные кадры','Третьи и 93-и сутки одного случая, по подписи источника.',item('completion-ventriculitis',0),item('completion-ventriculitis',2),item('completion-ventriculitis',4)),
 group('Эмпиема: парафальцинное скопление и рецидив','Одно наблюдение в динамике; ДВИ/ИКД в данной фигуре нет.',item('completion-empyema',0),item('completion-empyema',1),item('completion-empyema',2)),
 group('Менингит: нативная FLAIR, постконтрастная FLAIR и T1',same+' Бороздовый сигнал неспецифичен.',item('completion-meningitis',0),item('completion-meningitis',1),item('completion-meningitis',2)),
 group('Лептоменингеальное и пахименингеальное усиление',diff,item('completion-meningitis',1),item('inflammation-pachy',0)),
 group('Энцефалит: медиальная височная область и островок','Опубликованные кадры острой фазы.',item('hsv-temporal'),item('hsv-insula')),
 group('Энцефалит: поздние структурные изменения','Острая фаза и поздний контроль по подписям источника; интервалы не выводятся по МРТ.',item('hsv-temporal'),item('hsv-late')),
 group('Токсоплазмоз и лимфома',diff+' Изолированный признак диффузии не определяет этиологию.',item('toxo-gd'),item('toxo-dwi'),item('toxo-adc'),item('lymphoma-gd'),item('lymphoma-adc')),
 group('Туберкулёмы: T2, ДВИ, ИКД и усиление',same,item('tb-t2'),item('tb-dwi'),item('tb-adc'),item('tb-gd')),
 group('ПМЛ и воспалительный вариант IRIS',diff+' Не считать последовательными стадиями одного пациента.',item('pml-flair'),item('pml-gd'),item('iris-flair'),item('iris-gd')),
 group('ПМЛ: активный край и центр',same,item('pml-flair'),item('pml-dwi'),item('pml-adc')),
 group('Грибковый и пиогенный абсцесс',diff+' Центральная рестрикция не определяет возбудителя.',item('completion-fungal',3),item('completion-fungal',4),item('abscess-dwi'),item('abscess-adc')),
 group('Нейроцистицеркоз: контроль одного очага','Опубликованная динамика, последовательности уточнены только там, где известны.',item('completion-ncc',0),item('completion-ncc',1),item('completion-ncc',2))
];
const specs=[
 ['infection-abscess','Абсцесс · четыре серии',['abscess-t2','abscess-dwi','abscess-adc','abscess-gd']],
 ['infection-hsv','Энцефалит · острые изменения',['hsv-temporal','hsv-insula']],
 ['infection-toxo','Токсоплазмоз · четыре серии',['toxo-t2','toxo-dwi','toxo-adc','toxo-gd']],
 ['infection-tb','Туберкулёмы · четыре серии',['tb-t2','tb-dwi','tb-adc','tb-gd']],
 ['infection-pml','ПМЛ · четыре серии',['pml-flair','pml-dwi','pml-adc','pml-gd']],
 ['infection-iris','ПМЛ-IRIS · FLAIR и контраст',['iris-flair','iris-gd']],
 ['infection-lymphoma','Имитатор: лимфома · три серии',['lymphoma-dwi','lymphoma-adc','lymphoma-gd']],
 ['infection-tdl','Имитатор: тумефактивная демиелинизация',['tdl-dwi','tdl-adc','tdl-gd']]
];
export function buildInfectionCases(cases,library){
 const grouped=specs.map(([id,title,ids])=>{
  const parts=ids.map(key=>cases.find(c=>c.id===key));
  if(parts.some(c=>!c)||parts.some(c=>c.source!==parts[0].source||c.phase!==parts[0].phase))throw Error('Infection panel source mismatch: '+id);
  return {...parts[0],id,title,note:parts.map(c=>c.note).filter(Boolean).join(' '),panels:parts.flatMap(c=>c.panels)};
 });
 const pachy=library['brain-mimics331'].cases.find(c=>c.id==='exp34-import-pachy');
 return [...grouped,...cases,...(pachy?[{...pachy,id:'inflammation-pachy',condition:'pachy',canonicalLink:'brain-mimics331.html?case306=exp34-import-pachy#neuro306'}]:[])];
}
export const infectionFeatured={abscess:'infection-abscess',hsv:'infection-hsv',toxo:'infection-toxo',tb:'infection-tb',pml:'infection-pml',mimics:'infection-lymphoma',pachy:'inflammation-pachy'};
export function infectionConditions(conditions,cases){
 return [...conditions.map(c=>({...c,title:({hsv:'Герпетический энцефалит (HSV)',pml:'Прогрессирующая мультифокальная лейкоэнцефалопатия (ПМЛ)',tb:'Туберкулёз ЦНС',ncc:'Нейроцистицеркоз',mimics:'Имитаторы инфекций'})[c.id]||c.title})),
 {id:'autoimmune',title:'Аутоиммунный энцефалит',count:0,reference:'<h3>Лимбический паттерн</h3><p>Двусторонний медиально-височный T2/FLAIR-сигнал поддерживает лимбический энцефалит в клиническом контексте. Нормальная МРТ не исключает аутоиммунный энцефалит. Односторонние изменения неспецифичны; оценивать инфекционные, пери-/постиктальные и опухолевые альтернативы. Этиология требует клинико-лабораторного сопоставления.</p><p>Собственного верифицированного МР-примера здесь пока нет. <a href="https://pubmed.ncbi.nlm.nih.gov/26906964/">Graus и соавт., 2016</a>.</p>'},
 {id:'pachy',title:'Гипертрофический пахименингит',count:cases.find(c=>c.id==='inflammation-pachy')?.panels.length||0,reference:'<h3>Дуральный паттерн</h3><p>Фокальное или диффузное утолщение и усиление твёрдой оболочки. Оценивать протяжённость, кость, синусы и черепные нервы; отличать от менингиомы, метастаза и внутричерепной гипотензии. МРТ не устанавливает IgG4-этиологию.</p>'}];
}
const reports={
 'infection-abscess':['Полостное образование с перифокальным отёком, периферическим контрастным усилением, повышением ДВИ и снижением ИКД в центре.','МР-паттерн абсцесса в опубликованном наблюдении. Срочно оценить полный объём, масс-эффект и отношение к желудочкам.'],
 'infection-hsv':['В переднемедиальной височной области слева, включая гиппокамп и ункус, а также островок и лобно-базальные отделы, определяется повышенный FLAIR-сигнал.','Энцефалитический паттерн; в источнике подтверждён герпетический энцефалит. МРТ самостоятельно не определяет этиологию.'],
 'hsv-late':['Кистозные изменения и утрата объёма в ранее поражённой височной области.','Поствоспалительные структурные изменения по опубликованному наблюдению.'],
 'infection-toxo':['Множественные очаги с перифокальным отёком, в том числе в базальных ядрах, с кольцевидным усилением; ДВИ неоднородна.','В опубликованном случае — токсоплазмоз; дифференцировать с лимфомой и другими кольцевидными очагами.'],
 'infection-tb':['Несколько групп очагов с неоднородным T2-сигналом и контрастным усилением; в данном случае выраженная рестрикция не описана.','Туберкулёмы по данным источника. По рутинной МРТ этиология не доказана.'],
 'infection-pml':['Асимметричное субкортикальное и глубокое поражение белого вещества; повышенная ДВИ по краю, более свободная диффузия в центре; выраженного усиления нет в данном примере.','ПМЛ в опубликованном наблюдении. МР-паттерн требует подтверждения в клиническом контексте.'],
 'infection-iris':['Распространённые изменения белого вещества с контрастированием границ очагов.','В источнике — воспалительный вариант ПМЛ (IRIS); усиление само по себе не доказывает синдром восстановления иммунитета.'],
 'infection-lymphoma':['В солидном компоненте очага сигнал ДВИ повышен, ИКД снижен; интенсивное контрастное усиление.','Солидное гиперцеллюлярное образование; по публикации морфологически подтверждённая лимфома.'],
 'infection-tdl':['Периферические изменения диффузии с более свободной диффузией в центре и незамкнутым кольцом усиления.','Паттерн тумефактивной демиелинизации в опубликованном примере; не исключает опухоль либо инфекцию без остальных данных.'],
 'completion-cerebritis':['На опубликованных ДВИ видны изменения коры и содержимого желудочков; карты ИКД нет.','В источнике инфекционный церебрит с вентрикулитом; оценить полный протокол.'],
 'completion-ventriculitis':['В боковых желудочках определяется гиперинтенсивное на ДВИ содержимое; на контроле на 93-и сутки его объём уменьшается по описанию авторов.','Вентрикулит с положительной динамикой по опубликованным кадрам; состояние ликворных путей оценивать по полной серии.'],
 'completion-meningitis':['Бороздовый сигнал после контрастирования более заметен на FLAIR, чем на постконтрастной T1, по данным источника.','Лептоменингеальный паттерн в случае асептического менингоэнцефалита. Неспецифичен.'],
 'completion-empyema':['Тонкое парафальцинное скопление слева и фронтальный синусит; на позднем кадре крупное рецидивное внеаксиальное скопление.','Субдуральная эмпиема с рецидивом в опубликованном наблюдении. ДВИ/ИКД в фигуре не представлены.'],
 'completion-empyema-enhancement':['Внеаксиальное скопление слева с усилением прилежащих оболочек.','По источнику субдуральная эмпиема; само усиление неспецифично.'],
 'completion-ncc':['Одиночный очаг с перифокальным отёком и уменьшением при последующем наблюдении.','Нейроцистицеркоз в опубликованном случае; этиология по одному кольцевидному очагу не устанавливается.'],
 'completion-fungal':['Полостное образование с центральным ограничением диффузии в опубликованном наблюдении.','Абсцесс; грибковая этиология подтверждена в источнике, не по распределению рестрикции.'],
 'inflammation-pachy':['Утолщение и контрастирование твёрдой оболочки с низким FLAIR-сигналом и изменениями диффузии по публикации.','Гипертрофический пахименингит в опубликованном IgG4-ассоциированном случае; дифференцировать с дуральной опухолью.']
};
export const infectionReport=entry=>reports[entry.id]||null;
export const infectionAnatomy=entry=>entry.condition==='hsv'?'hippocampus':entry.condition==='ventriculitis'?'lateral':entry.condition==='pachy'||entry.condition==='empyema'?'dura':undefined;
export const infectionRelated={ [I]:[['Кольцевидные имитаторы','brain-mimics331.html?condition306=abscess'],['Тумефактивная демиелинизация','demyelination.html?condition306=tdl'],['Лимфома ЦНС','cns-lymphoma.html'],['Венозный тромбоз','venous-aneurysm-sah.html'],['Дуральные опухоли','meningioma.html'],['Клинические сравнения энцефалитов','brain-clinical299.html#encephalitis']]};
export function infectionPractical(entry){
 const base='GE Signa Voyager 1,5 Т: T2/FLAIR, ДВИ и ИКД, SWAN, T1 до и после контраста при наличии показаний. Оценивать полную серию, не только изображение из публикации.';
 const c=entry.condition;
 if(['abscess','fungal','cerebritis','empyema','ventriculitis'].includes(c))return base+' Проверить полость, стенку, желудочки и масс-эффект; при подозрении на гнойное осложнение срочно передать результат. ДВИ/ИКД и T1 ± контраст при абсцессе рекомендованы ESCMID 2024.';
 if(['meningitis','pachy'].includes(c))return base+' Постконтрастная 3D T1 с мультипланарными реконструкциями; постконтрастная FLAIR дополнительно, с сопоставлением нативной. Нормальная МРТ не исключает менингит.';
 if(c==='hsv')return base+' Уточнить распространение на островок, гиппокамп и кору, оценить диффузию и кровь. При подозрении на острый энцефалит срочно передать результат.';
 return base+' Сопоставить положение рестрикции и распределение усиления. Не определять этиологию по одному признаку.';
}
const glyphs={
 abscess:['#f8c66d','<circle cx="24" cy="24" r="13"/><circle cx="24" cy="24" r="8" fill="currentColor" opacity=".45"/><circle cx="24" cy="24" r="18" stroke-dasharray="2 4"/>','Кольцо — капсула, центр — полость, пунктир — отёк.'],
 cerebritis:['#f2a487','<path d="M7 30Q4 7 24 10T41 25Q45 39 23 37Z" stroke-dasharray="4 3"/><path d="M13 19l18 12m-16 2 15-17"/>','Нечёткий внутримозговой паттерн без сформированной полости.'],
 empyema:['#f3b977','<path d="M8 38Q-1 12 24 5Q49 12 40 38Q32 15 24 15Q16 15 8 38Z" fill="currentColor" fill-opacity=".35"/>','Внеаксиальное скопление вдоль полушария; не форма конкретного пациента.'],
 ventriculitis:['#7bccf3','<path d="M9 11l11 16-5 11m24-27L28 27l5 11M15 38h8m2 0h8"/><path d="M16 32h5m6 0h5" stroke-width="5"/>','Условные желудочки и зависимое содержимое.'],
 meningitis:['#f6a8ca','<path d="M7 34Q1 14 15 10l6 12 5-13q19-2 15 25M10 36q6-9 12 0m4 0q6-9 12 0" stroke-width="3"/>','Выделены борозды и мягкие оболочки.'],
 hsv:['#f7a48c','<path d="M24 7v34M21 10Q3 6 6 29Q10 42 21 38M27 10Q45 6 42 29Q38 42 27 38"/><ellipse cx="16" cy="32" rx="5" ry="8" fill="currentColor"/>','Акцент на медиальной височной области.'],
 tb:['#d7b3f7','<circle cx="15" cy="16" r="8"/><circle cx="32" cy="23" r="7"/><circle cx="17" cy="34" r="5"/>','Условные узелки; сигнал и усиление вариабельны.'],
 toxo:['#edbb76','<circle cx="15" cy="17" r="8"/><circle cx="33" cy="31" r="9"/><circle cx="18" cy="15" r="2" fill="currentColor"/>','Множественные кольцевидные очаги; не специфический признак.'],
 fungal:['#e9a6a4','<circle cx="24" cy="24" r="16"/><path d="M24 8l-3 13 9 6-6 13m-16-16 13-3"/>','Условная неоднородная полость, не признак конкретного возбудителя.'],
 pml:['#80cfc1','<path d="M24 5v38M20 10Q4 4 6 29Q9 40 20 39M28 10Q44 4 42 29Q39 40 28 39"/><path d="M8 18q13 0 12 17l-9-3Z" fill="currentColor" opacity=".6"/>','Асимметричное субкортикальное поражение; край и центр оцениваются отдельно.'],
 ncc:['#a9d4f3','<circle cx="24" cy="24" r="13"/><circle cx="30" cy="20" r="3" fill="currentColor"/>','Условная киста с эксцентричным узелком; в конкретном примере он может не определяться.'],
 mimics:['#c3b0eb','<circle cx="15" cy="19" r="10"/><path d="M40 16a10 10 0 1 0 0 18" stroke-dasharray="3 2"/>','Замкнутое и незамкнутое кольцо: только ориентиры дифференциальной диагностики.'],
 autoimmune:['#f3a9bc','<path d="M24 7v34M21 10Q3 6 6 29Q10 42 21 38M27 10Q45 6 42 29Q38 42 27 38"/><ellipse cx="16" cy="32" rx="5" ry="8" fill="currentColor"/><ellipse cx="32" cy="32" rx="5" ry="8" fill="currentColor"/>','Условный двусторонний лимбический паттерн; МРТ может быть нормальной.'],
 pachy:['#f4d187','<path d="M5 34Q2 7 24 7T43 34M24 7v25" stroke-width="5"/>','Условное дуральное утолщение, не диагноз.']
};
export function infectionIcon(id){
 const [color,marks]=glyphs[id]||glyphs.mimics;
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" color="'+color+'"><rect width="48" height="48" rx="9" fill="#17232f"/><g fill="none" stroke="'+color+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+marks+'</g></svg>');
}
export function appendInfectionScheme(parent,entry,condition){
 const id=entry?.condition||condition;
 if(!glyphs[id])return false;
 const f=document.createElement('figure'),img=document.createElement('img'),cap=document.createElement('figcaption');
 img.src=infectionIcon(id);img.alt='Условная схема паттерна';img.width=180;img.height=180;img.style.maxWidth='100%';img.style.objectFit='contain';img.style.margin='auto';
 cap.textContent=glyphs[id][2]+' Учебная схема, не МРТ и не маска пациента.';f.append(img,cap);parent.append(f);return true;
}
