// Stage 5: published MRI panels, not reconstructed DICOM or patient segmentation.
export const vascularPages=['stroke','vascular-malformations','venous-aneurysm-sah','rcvs306','pacns306','moyamoya306','vascular-mimics306'];
export const isVascularPage=page=>vascularPages.includes(page);
const S='stroke',M='vascular-malformations',V='venous-aneurysm-sah',R='rcvs306',P='pacns306',Y='moyamoya306',X='vascular-mimics306';
const item=(page,id,index=0)=>({page,id,index});
const group=(title,note,items)=>({title,note,items});
const same='Сопоставление опубликованных панелей по подписям источника; не зарегистрированная МР-серия.';
const separate='Сопоставление отдельных опубликованных примеров, не динамика одного пациента.';
const arterial=group('Обратимые сужения, васкулит и моямоя',separate+' Оценивать динамику просвета, стенку и коллатерали в клиническом контексте.',[item(R,'rcvs7',0),item(P,'biopsy2',0),item(X,'rcvs14',2),item(Y,'moya1',2)]);
export const vascularComparisons={
 [S]:[
 group('Водораздельный инфаркт · FLAIR, ДВИ и ИКД',same,[item(S,'ischemia-1'),item(S,'ischemia-2'),item(S,'ischemia-3')]),
 group('Гематома · ДВИ и ИКД не только при ишемии',same+' Сгусток тоже может ограничивать диффузию.',[item(S,'hyper-2'),item(S,'hyper-3'),item(S,'hyper-4')]),
 group('Гематомы · T1 в пяти стадиях',separate+' Сигнал не датирует кровь с точностью до суток.',[item(S,'hyper-0'),item(S,'acute-0'),item(S,'early-0'),item(S,'late-0'),item(S,'chronic-0')]),
 group('Гематомы · T2 в пяти стадиях',separate,[item(S,'hyper-1'),item(S,'acute-1'),item(S,'early-1'),item(S,'late-1'),item(S,'chronic-1')]),
 group('Геморрагическая трансформация инфаркта',same,[item(S,'ht-flair'),item(S,'ht-gre'),item(S,'ht-t1')]),
 group('Артериальный и венозный инфаркт',separate+' Распределение поражения и сосудистая визуализация важнее отдельного сигнала.',[item(S,'ischemia-1'),item(V,'pattern-7-1')])
 ],
 [M]:[
 group('Кавернома II типа · T1, T2, T2*',same,[item(M,'ccm2-0'),item(M,'ccm2-1'),item(M,'ccm2-2')]),
 group('Кавернома IV типа · GRE, SWI и T2',same+' Изолированные мелкие фокусы неспецифичны.',[item(M,'ccm4-00'),item(M,'ccm4-01'),item(M,'ccm4-10')]),
 group('Телеангиэктазия моста · T2, усиление и SWI',same,[item(M,'tel-00'),item(M,'tel-02'),item(M,'tel-11')]),
 group('Венозная аномалия развития · T1 и GRE',same,[item(M,'dva-t1'),item(M,'dva-gre')]),
 group('АВМ и дуральная фистула',separate+' Шунтирование и венозный дренаж требуют ангиографической оценки.',[item(M,'avm-contrast'),item(M,'davf-1')])
 ],
 [V]:[
 group('Тромб латерального синуса · мультипараметрическая МРТ',same,[item(V,'lateral-0'),item(V,'lateral-1'),item(V,'lateral-2'),item(V,'lateral-3')]),
 group('Тромб или арахноидальная грануляция',separate+' Дефект наполнения оценивают по форме, исходным срезам и другим сериям.',[item(V,'mrv-2'),item(V,'granulation-0'),item(V,'granulation-1')]),
 group('Глубокие вены · SWI и нативная T1',same,[item(V,'deep-0'),item(V,'deep-1'),item(V,'deep-2')]),
 group('Глубокий венозный инфаркт',same,[item(V,'pattern-7-0'),item(V,'pattern-7-1')]),
 group('Аневризма или инфундибулум',separate+' Ветвь, шейка и исходные срезы важнее одной MIP.',[item(V,'aneurysm',0),item(V,'infundibulum',0),item(V,'infundibulum',4)]),
 group('Конвекситальное САК · исходно и контроль', 'Динамика одного наблюдения по подписи источника: исходная и контрольная FLAIR, затем поздняя SWI.',[item(V,'csah',0),item(V,'csah',3),item(V,'csah',4)])
 ],
 [R]:[group('Обратимость сужений · серийная ангиография','Панели одного опубликованного наблюдения.',[item(R,'rcvs7',0),item(R,'rcvs7',1)]),arterial],
 [P]:[group('Первичный ангиит · биопсийно подтверждённый пример',same,[item(P,'biopsy2',0),item(P,'biopsy2',1)]),arterial],
 [Y]:[group('Моямоя · стадии Suzuki I–VI','Шесть раздельных ангиографических примеров по авторам, не динамика одного пациента. Не определять стадию по одному рутинному МР-кадру.',Array.from({length:6},(_,i)=>item(Y,'moya1',i))),arterial],
 [X]:[group('Обратимые сужения и сохраняющаяся бляшка','Одно опубликованное наблюдение; сопоставление исходной МРА, контроля и стенки.',[item(X,'rcvs10',0),item(X,'rcvs10',1),item(X,'rcvs10',2)]),group('Диссекция · просвет и стенка',same,[item(X,'rcvs12',0),item(X,'rcvs12',1)]),group('Моямоя · отсутствие ожидаемой обратимости','Динамика одного наблюдения в публикации.',[item(X,'rcvs14',0),item(X,'rcvs14',1),item(X,'rcvs14',2)]),arterial]
};
const reports={
 rcvs9:['На исходной ТОФ-МРА множественные сужения сегментов M1, A1 и A2. Через три месяца просвет артерий нормализовался.','Обратимые мультифокальные сужения интракраниальных артерий. В данном клиническом контексте картина соответствует синдрому обратимой церебральной вазоконстрикции.'],
 pacns5:['На постконтрастных Т1-ВИ с подавлением сигнала крови визуализируется усиление стенки правой средней мозговой артерии.','Изменения стенки правой средней мозговой артерии совместимы с артериитом. Изолированное усиление стенки неспецифично.'],
 moya1:['На представленных ангиограммах разных пациентов показаны изменения терминальных отделов внутренних сонных артерий и различная выраженность базальных коллатералей.','Сопоставление ангиографических стадий I–VI по Suzuki при болезни моямоя. Это разные наблюдения.'],
 rcvs10:['На исходной МРА множественные сужения интракраниальных артерий. Через шесть месяцев большинство из них уменьшилось, локальный стеноз правой внутренней сонной артерии сохраняется.','Обратимая вазоконстрикция в сочетании со стойким очаговым стенозом правой внутренней сонной артерии.'],
 rcvs14:['На МРА окклюзия дистального отдела левой внутренней сонной артерии. В динамике присоединился стеноз правой внутренней сонной артерии. Обратимости изменений не отмечено.','Прогрессирующая стеноокклюзирующая артериопатия, подозрительная на болезнь моямоя. Динамика нетипична для обратимой вазоконстрикции.'],
 'series-watershed':['В левой лобно-теменной области в водораздельной зоне имеются изменения на FLAIR и ограничение диффузии (ДВИ↑, ИКД↓).','МР-паттерн острого водораздельного инфаркта. Механизм по иллюстрациям не установлен.'],
 'series-hyper':['В левой лобной доле представлен очаг крови с T2-гиперинтенсивным центром, повышенной ДВИ и сниженной ИКД; периферия со снижением сигнала на SWI.','Сверхострая гематома в опубликованном случае PRES, не артериальный инфаркт.'],
 'series-ht':['В зоне территориального инфаркта определяются изменения FLAIR и продукты крови на GRE.','Геморрагическая трансформация инфаркта; уточнить распространённость по полной серии.'],
 'series-ccm2':['Неоднородный очаг с периферическим тёмным ободком на T2 и эффектом магнитной восприимчивости.','Кавернозная мальформация II типа согласно источнику.'],
 'series-tel':['Парамедианный очаг моста с контрастным усилением и потерей сигнала на SWI.','Капиллярная телеангиэктазия в опубликованном случае.'],
 'series-lateral':['Изменения сигнала правого латерального синуса на T1, T2*, FLAIR и ДВИ.','Тромбоз правого латерального синуса по данным публикации. Сопоставить с венографией.'],
 'series-mrv':['В правом латеральном синусе нарушено заполнение на MIP; на исходных срезах определяется дефект.','Признаки тромбоза синуса по данным публикации.'],
 'ischemia-2':['В левой лобно-теменной области в зоне смежного кровоснабжения повышен сигнал на ДВИ; на сопоставленной карте ИКД сигнал снижен.','МР-паттерн острого водораздельного инфаркта по данным публикации. Механизм и точную давность по этим кадрам не определять.'],
 'ht-flair':['В зоне территориального инфаркта на FLAIR выявляются изменения вещества мозга; на GRE того же примера видны продукты крови.','Ишемический инфаркт с геморрагической трансформацией по данным источника. Подтип и масс-эффект по полному исследованию.'],
 'ccm2-1':['На T2 очаг с неоднородным внутренним сигналом и тёмным периферическим ободком.','Паттерн кавернозной мальформации II типа по Zabramski в опубликованном примере.'],
 'dva-t1':['Радиальные медуллярные вены сходятся к общему венозному коллектору с глубоким дренажем.','Венозная аномалия развития (ВАР, DVA) по данным источника.'],
 'tel-02':['В парамедианных отделах моста определяется контрастирующийся очаг; в сопоставленных панелях есть потеря сигнала на кровечувствительной серии.','Признаки капиллярной телеангиэктазии моста в данном опубликованном наблюдении.'],
 'lateral-0':['Сигнал от правого латерального синуса повышен на T1 и изменён на других представленных сериях.','Подозрение на тромбоз правого латерального синуса; для оценки просвета сопоставить венографию.'],
 'granulation-0':['В просвете синуса определяется округлый локальный дефект наполнения.','Арахноидальная грануляция в опубликованном примере; не приравнивать любой дефект к этому варианту.'],
 'pattern-7-1':['Изменения левого таламуса и хвостатого ядра с продуктами крови на SWI в опубликованном примере.','Геморрагический венозный инфаркт при тромбозе глубоких вен по данным источника.'],
 'aneurysm':['На МРА определяется сосудистое выпячивание, связь с устьем передней хориоидальной артерии на отдельных проекциях неясна.','Аневризма по данным публикации. Шейка и отходящая ветвь требуют анализа исходных срезов и уточняющей визуализации.'],
 'infundibulum':['В зоне передней соединительной артерии определяется небольшое расширение с отходящей ветвью по данным специальных серий источника.','Инфундибулярное расширение в данном наблюдении; неоднозначный результат обычной TOF требует уточнения.'],
 'csah':['Локальный бороздовый FLAIR-сигнал исчезает на контроле; на поздней SWI заметен поверхностный сидероз.','Конвекситальное субарахноидальное кровоизлияние в случае обратимой вазоконстрикции по публикации.'],
 'rcvs7':['Представлена серийная МР-ангиография с изменением сосудистых сужений по данным авторов.','Синдром обратимой церебральной вазоконстрикции (RCVS) в опубликованном случае; по одной МРА диагноз не устанавливается.'],
 'biopsy2':['Представлены МР-иллюстрации пациента с первичным ангиитом ЦНС.','Первичный ангиит ЦНС подтверждён биопсией в источнике, не самим изображением.'],
 'rcvs12':['Локальное расширение левого A2; на высокоразрешающей МРТ стенки виден интимальный лоскут по данным авторов.','Диссекция в опубликованном случае; не считать гистологически верифицированной.'],
};
export function vascularReport(page,entry){
 if(!isVascularPage(page))return null;
 if(entry.report&&entry.zType)return entry.report;
 if(reports[entry.id])return reports[entry.id];
 return null;
}
export function vascularPractical(page,entry){
 if(page===S)return 'GE 1,5 Т: ДВИ с картой ИКД, FLAIR/T2, SWAN; МРА/КТА по инсультному маршруту. Не задерживать экстренную оценку ради дополнительных серий, не датировать ишемию или кровь по одному сигналу.';
 if(page===M)return 'GE 1,5 Т: T1/T2, FLAIR, SWAN с просмотром исходников; 3D T1 с контрастом и ангиографические серии по задаче. Размер каверномы измерять по анатомическим сериям, не по блумингу. При подозрении на шунт отрицательная TOF не исключает фистулу.';
 if(page===V)return 'GE 1,5 Т: T1/T2, FLAIR, ДВИ/ИКД и SWAN; МР-венография или КТ-венография при подозрении на тромбоз. Отсутствие сигнала потока на TOF не равно тромбу. Отрицательная рутинная МРТ не исключает острое САК.';
 return 'GE 1,5 Т: 3D TOF с исходными срезами, ДВИ/ИКД, FLAIR, SWAN. Высокоразрешающая МРТ сосудистой стенки — отдельная методика при доступности и диагностическом качестве. Не считать обычную T1 с контрастом эквивалентом исследования стенки.';
}
export const vascularRelated={
 [S]:[['Болезнь мелких сосудов','small-vessel.html'],['Венозный тромбоз','venous-aneurysm-sah.html?condition306=sinus#neuro306'],['Мальформации','vascular-malformations.html']],
 [M]:[['Дуральная фистула · подробный модуль','dural-av-fistula.html'],['Каверномы · все типы Zabramski','vascular-malformations.html?condition306=cavernoma#zabramski-photos'],['Гематомы','stroke.html?condition306=blood-super#neuro306']],
 [V]:[['Дуральная фистула','dural-av-fistula.html'],['Субарахноидальное кровоизлияние','brain-clinical299.html#sah'],['Артериальный инсульт','stroke.html?condition306=ischemia#neuro306']],
 ...Object.fromEntries([R,P,Y,X].map(p=>[p,[['Сравнение артериопатий','vascular-mimics306.html'],['RCVS · обратимая вазоконстрикция','rcvs306.html'],['Первичный ангиит ЦНС','pacns306.html'],['Моямоя','moyamoya306.html'],['Артериальные заболевания','brain-clinical299.html#arterial']].filter(([,href])=>href!==p+'.html')]))
};
const glyph={
 ischemia:['#f5c27c','<path d="M24 6C7 2 3 18 8 34c3 9 12 9 16 4 4 5 13 5 16-4C45 18 41 2 24 6zM24 6v32"/><path d="m10 13 12 10-13 7z" fill="currentColor"/>'],
 blood:['#fa9c99','<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="8" fill="currentColor"/>'],
 transformation:['#edb27d','<path d="M7 8v32l34-16z"/><circle cx="20" cy="24" r="5" fill="currentColor"/>'],
 cavernoma:['#e9a5af','<circle cx="24" cy="24" r="17"/><circle cx="18" cy="20" r="6"/><circle cx="29" cy="23" r="7"/><circle cx="21" cy="31" r="5"/>'],
 dva:['#8bbcff','<path d="M24 41V25L7 8m17 17L16 6m8 19L33 6m-9 19L42 8"/>'],
 telangiectasia:['#eea1a1','<rect x="12" y="7" width="24" height="34" rx="10"/><path d="M18 20l6-4 6 4-6 5 6 5m-12-10 6 5-6 5"/>'],
 avm:['#f89d92','<path d="M5 12h10l6 12-6 12H5m38-24H33l-6 12 6 12h10"/><circle cx="24" cy="24" r="7"/>'],
 davf:['#b9b5ff','<path d="M6 10h36M8 37l13-17 14 12M21 20V10"/><circle cx="21" cy="10" r="4"/>'],
 sinus:['#88b8ff','<path d="M7 11h34v12H7zM24 23v17"/><rect x="18" y="12" width="11" height="10" rx="3" fill="currentColor"/>'],
 cortical:['#87c8ff','<path d="M8 38c2-24 20-34 32-27M14 22l10 8 13-9"/><path d="M14 22l10 8" stroke-width="5"/>'],
 deep:['#84c9f0','<path d="M7 9l17 13L41 9M24 22v19"/><path d="M24 22v10" stroke-width="6"/>'],
 saccular:['#ffa88b','<path d="M6 27h36M6 35h36"/><path d="M20 27v-5a8 8 0 1 1 8 0v5"/>'],
 infundibulum:['#f6c58d','<path d="M6 33h36M6 25h13l5-10 5 10h13m-18-10V6"/>'],
 sah:['#f2a0a0','<path d="M5 34c0-15 7-24 19-24s19 9 19 24M12 29l9-6 7 7 9-9" stroke-width="3"/>'],
 arterial:['#f7bd84','<path d="M5 14h9l5 6h10l5-6h9M5 34h9l5-6h10l5 6h9"/>'],
 all:['#a7b9ca','<rect x="8" y="8" width="14" height="14" rx="3"/><rect x="26" y="8" width="14" height="14" rx="3"/><rect x="8" y="26" width="14" height="14" rx="3"/><rect x="26" y="26" width="14" height="14" rx="3"/>']
};
const phaseGlyphs={'blood-super':['#efa3a5',4],'blood-acute':['#f0959c',8],'blood-early':['#f4b494',11],'blood-late':['#f9ce94',13],'blood-chronic':['#b7a4da',15]};
for(const [id,[color,r]] of Object.entries(phaseGlyphs))glyph[id]=[color,'<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="'+r+'" stroke-dasharray="3 2"/>'];
glyph.rcvs=['#f6c18b','<path d="M5 12c9 0 7 12 15 12S27 12 35 12h8M5 36c9 0 7-12 15-12s7 12 15 12h8"/>'];
glyph.pacns=['#ef9fa9','<path d="M7 11h34M7 37h34"/><circle cx="15" cy="24" r="5"/><circle cx="33" cy="24" r="5"/>'];
glyph.moya=['#efc27e','<path d="M24 41V26L12 15 6 7m18 19 12-11 6-8M12 15l8-8m16 8-8-8M24 26l-8-18m8 18 8-18"/>'];
glyph.dissection=['#f1a386','<path d="M6 14h36M6 34h36M18 14l14 20"/>'];
glyph.atheroma=['#f5c879','<path d="M6 14h36M6 34h36M13 14q11 22 22 0" fill="none"/>'];
function glyphKey(id){if(glyph[id])return id;if(id==='rcvs10')return 'atheroma';if(id==='rcvs12')return 'dissection';if(id==='rcvs14'||id==='moya1')return 'moya';if(id==='biopsy2'||id==='pacns5')return 'pacns';if(id.startsWith('rcvs'))return 'rcvs';return id.startsWith('blood-')?'blood':id==='combined'?'dva':id==='venous'?'sinus':/sah$/.test(id)?'sah':glyph[id]?id:'arterial';}
function svg(id){const [c,g]=glyph[glyphKey(id)];return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="11" fill="#101d2b"/><g color="'+c+'" stroke="'+c+'" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+g+'</g></svg>';}
export const vascularIcon=id=>'data:image/svg+xml,'+encodeURIComponent(svg(id));
const schematic={
 ischemia:'Условная зона поражения в веществе мозга. Бассейн устанавливают по реальному распределению и сосудистой анатомии.',
 cavernoma:'Условно: неоднородное ядро и периферический ободок. Не маска пациента и не классификация по одному кадру.',
 dva:'Условно: радиальные вены и общий коллектор. Не ангиограмма.',
 telangiectasia:'Условный локальный сосудистый очаг в мосту. МР-сигнал и сторона не закодированы.',
 avm:'Условное артериовенозное сообщение через nidus (сосудистый клубок).',
 davf:'Условное сообщение с венозным синусом. Направление реального дренажа определяют ангиографически.',
 sinus:'Условный внутрисинусный дефект. Тромб, грануляцию и артефакт потока различают по совокупности серий.',
 cortical:'Условное поражение кортикальной вены, не схема конкретного пациента.',
 deep:'Условная глубокая венозная система и участок тромбоза.',
 saccular:'Условное мешотчатое выпячивание с шейкой.',
 infundibulum:'Условное воронкообразное расширение с ветвью из вершины.',
 sah:'Условная бороздовая локализация крови. Не определяет причину САК.',
 blood:'Условная гематома. Цвет схемы не соответствует МР-сигналу или стадии.',
 transformation:'Условный инфаркт с геморрагическим компонентом.',
 arterial:'Условное сужение просвета. Не различает механизм стеноза и не является МРА.'
};
export function appendVascularScheme(parent,page,entry,condition){
 const id=entry?.condition||condition;if(!isVascularPage(page)||id==='all'||!id)return false;
 const figure=document.createElement('figure'),img=document.createElement('img'),caption=document.createElement('figcaption');
 figure.className='whiteMatterScheme vascularScheme';img.src=vascularIcon(id);img.alt='Условная схема сосудистого паттерна';img.width=190;img.height=190;img.style.maxWidth='190px';
 caption.textContent=schematic[glyphKey(id)]||(id.startsWith('blood-')?schematic.blood:schematic.arterial);
 figure.append(img,caption);parent.append(figure);return true;
}

// Keep every legacy entry and its direct links. Add secondary navigation only
// for cases where the source actually identifies the other pattern.
const combinedSeries={
 [S]:[['series-watershed','Водораздельный инфаркт · все четыре панели','ischemia',['ischemia-0','ischemia-1','ischemia-2','ischemia-3']],['series-hyper','Сверхострая гематома · пять серий','blood-super',['hyper-0','hyper-1','hyper-2','hyper-3','hyper-4']],['series-ht','Геморрагическая трансформация · FLAIR/GRE/T1','transformation',['ht-flair','ht-gre','ht-t1']]],
 [M]:[['series-ccm2','Кавернома II типа · T1/T2/T2*','cavernoma',['ccm2-0','ccm2-1','ccm2-2']],['series-tel','Телеангиэктазия моста · шесть панелей','telangiectasia',['tel-00','tel-01','tel-02','tel-10','tel-11','tel-12']]],
 [V]:[['series-lateral','Тромб латерального синуса · четыре серии','sinus',['lateral-0','lateral-1','lateral-2','lateral-3']],['series-mrv','Тромбоз · MIP и исходные венограммы','sinus',['mrv-0','mrv-1','mrv-2','mrv-3']]]
};
export function buildVascularCases(page,cases){
 const map=new Map(cases.map(c=>[c.id,c]));
 const groups=(combinedSeries[page]??[]).flatMap(([id,title,condition,ids])=>{
  const members=ids.map(x=>map.get(x));
  if(members.some(c=>!c||!c.source||c.source!==members[0].source||c.panels.length!==1))return [];
  const {oldAnchor,original,...first}=members[0];
  return [{...first,id,title,condition,conditions:[condition],phase:'Сопоставление опубликованных панелей, не непрерывная DICOM-серия.',note:[...new Set(members.map(c=>c.note).filter(Boolean))].join(' '),panels:members.flatMap(c=>c.panels)}];
 });
 return [...groups,...cases.map(c=>{
  const alternate=page===M&&['tel-02','tel-12'].includes(c.id)?'telangiectasia':page===M&&c.id==='avm-contrast'?'avm':page===M&&c.id.startsWith('dva-cerebellum-')?'dva':page===V&&['granulation-0','granulation-1'].includes(c.id)?'venous':null;
  return alternate?{...c,conditions:[...new Set([...(c.conditions??[]),alternate])]}:c;
 })];
}
export const vascularFeatured={
 [S]:{ischemia:'series-watershed','blood-super':'series-hyper',transformation:'series-ht'},
 [M]:{cavernoma:'series-ccm2',dva:'dva-t1',telangiectasia:'series-tel',avm:'avm-native',davf:'davf-1'},
 [V]:{sinus:'series-lateral',cortical:'direct-0',deep:'deep-0',saccular:'aneurysm',infundibulum:'infundibulum',csah:'csah',venous:'granulation-0'}
};
