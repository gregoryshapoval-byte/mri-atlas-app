// Stage 8. Clinical teaching and diagnosis only. Source images are not registered DICOM.
export const stage8Pages=['epilepsy','brain-trauma','toxic-hypoxic','nvc310','neurofibromatosis','brain-clinical299'];
export const isStage8Page=p=>stage8Pages.includes(p);
const E='epilepsy',T='brain-trauma',H='toxic-hypoxic',N='nvc310',F='neurofibromatosis',R='brain-clinical299';
const r=(page,id,index=0)=>({page,id,index});
const g=(title,note,items)=>({title,note,items});
const arr=(page,id,indices)=>indices.map(i=>r(page,id,i));
const sep='Разные опубликованные примеры, не динамика одного пациента.';
const same='Кадры одного опубликованного случая по подписи источника; не зарегистрированная серия.';
export const stage8Comparisons={
 [E]:[
 g('Гиппокампальный склероз и неполная инверсия',sep+' Объём и T2/FLAIR-сигнал важнее одной формы.',[r(E,'PMC8813621-F4'),r(E,'hippocampal-inversion311')]),
 g('Кортикальная дисплазия · четырёхсерийная оценка',same,arr(E,'PMC8813621-F3',[0,1,2,3])),
 g('Гетеротопия серого вещества · T2 и T1',same,arr(E,'PMC8813621-F2',[0,1,2])),
 g('Дисплазия, DNET и ганглиоглиома',sep+' Сопоставить кору, границу серого/белого вещества и узловой компонент.',[r(E,'PMC8813621-F3'),r(E,'PMC8813621-F7'),r(E,'stage8-ganglio')]),
 g('Височное энцефалоцеле и гиппокампальный склероз',sep+' Возможна двойная патология.',[r(E,'temporal-encephalocele311'),r(E,'PMC8813621-F4')]),
 g('Пери-иктальные изменения · динамика','4-е и 26-е сутки одного опубликованного наблюдения.',arr(E,'periictal-evolution311',[0,1])),
 g('Туберы и гипоталамическая гамартома',sep,[r(E,'cortical-tubers311'),r(E,'exp34-hamartoma',0),r(E,'exp34-hamartoma',1)]),
 g('Деструктивный глиоз и кортикальная дисплазия',sep,[r(E,'gliosis-scar311'),r(E,'PMC8813621-F3',0)])],
 [T]:[
 g('Геморрагический ушиб · SWI и FLAIR',same,arr(T,'contusion-swi312',[0,1,2])),
 g('Субдуральная и эпидуральная гематома · МРТ',sep,[r(T,'subdural-mr312',0),r(T,'subdural-mr312',2),r(T,'epidural-mr312',0),r(T,'epidural-mr312',1)]),
 g('Субдуральная и эпидуральная гематома · КТ',sep+' КТ не является МР-серией.',[r(T,'subdural-ct312'),r(T,'epidural-ct312')]),
 g('Аксональное повреждение · FLAIR, T2, ДВИ, ИКД',same,arr(T,'PMC7192808-F5',[0,1,2,3])),
 g('Аксональное повреждение · мозолистое тело и ствол',sep, [r(T,'PMC7192808-F5',0),r(T,'tai-stem312',0),r(T,'tai-stem312',3)]),
 g('САК и внутрижелудочковая кровь · FLAIR',sep+' Сигнал ликвора неспецифичен.',[r(T,'traumatic-sah312',0),r(T,'traumatic-ivh312',0)]),
 g('Вторичные изменения ствола и инфаркты',sep+' МРТ и КТ обозначены отдельно.',[r(T,'PMC7192808-F9',0),r(T,'herniation-infarcts312',2),r(T,'herniation-infarcts312',3)]),
 g('Последствия · зона утраты вещества',same,arr(T,'PMC7192808-F4',[0,1]))],
 [H]:[
 g('Гипоксически-ишемический паттерн · ДВИ и ИКД',same,arr(H,'hie-day4',[0,1,2])),
 g('Отсроченные изменения белого вещества · исходно и контроль','Одно наблюдение, с сохранённой хронологией авторов.',arr(H,'dphl',[0,2,3,4,6,7])),
 g('Сливное и менее сливное поражение белого вещества',sep,[r(H,'dphl',4),r(H,'dphl-patchy',0),r(H,'dphl-patchy',1)]),
 g('Пограничная ишемия · FLAIR, ДВИ, ИКД',same,arr(H,'stage8-watershed',[0,1,2])),
 g('Паттерн Вернике · FLAIR, T2 и усиление',same,arr(H,'PMC4433303-f01',[0,1,2,3])),
 g('Осмотическая демиелинизация · мост',same,arr(H,'PMC4433303-f03',[0,1])),
 g('Печёночная энцефалопатия · T1',same,arr(H,'PMC4433303-f02',[0,1,2,3])),
 g('Симметричные глубокие ядра: T1 и диффузия',sep+' По локализации одной этиологии не устанавливают.',[r(H,'PMC4433303-f02',2),r(H,'PMC4433303-f04',1),r(H,'PMC4433303-f04',2)])],
 [N]:[
 g('V нерв · контакт или деформация',sep+' Контакт сам по себе не устанавливает конфликт.',[r(N,'v-contact-fiesta'),r(N,'v-indentation',0),r(N,'v-indentation',1),r(N,'v-indentation',2)]),
 g('V нерв · трёхплоскостная оценка',same,arr(N,'v-indentation',[0,1,2])),
 g('VII нерв · контакт и деформация',sep,[r(N,'vii-contact',0),r(N,'vii-contact',1),r(N,'vii-deformity',0),r(N,'vii-deformity',1)]),
 g('VII нерв · бессимптомные находки',sep+' Даже морфологическое вдавление может быть бессимптомным.',[r(N,'asym-contact'),r(N,'asym-indent'),r(N,'vii-deformity',0)]),
 g('VII и VIII · анатомия и сегменты', 'Опубликованные реконструкции, не диагноз конфликта VIII.',[r(N,'vii-recon',0),r(N,'vii-recon',1),r(N,'vii-segments')]),
 g('VIII нерв · сопоставление CISS и TOF',same+' Контакт не доказывает симптомность.',arr(N,'stage8-viii',[0,1]))],
 [F]:[
 g('NF1 · FASI или опухоль зрительного пути',sep,[r(F,'optic-glioma',1),r(F,'typical-fasi',1),r(F,'typical-fasi',5)]),
 g('Атипичный FASI · T2 и T1 в динамике','Три срока одного опубликованного наблюдения; отдельные окна исходной фигуры.',arr(F,'fasi-follow-up',[1,2,3,4,5,6])),
 g('NF1 · орбита и клиновидная кость',sep+' Костная анатомия показана также на КТ.',[r(F,'plexiform-neurofibroma'),r(F,'sphenoid-dysplasia')]),
 g('NF2-ассоциированный спектр · внутричерепные и спинальные узлы','Сопоставление опубликованных фигур; не считать самостоятельной оценкой генотипа.',[r(F,'vestibular-bilateral',1),r(F,'vestibular-bilateral',2),r(F,'vestibular-bilateral',3),r(F,'spinal-schwannoma',2)]),
 g('NF1 и NF2 · разные клинические проявления',sep,[r(F,'optic-glioma'),r(F,'plexiform-neurofibroma'),r(F,'vestibular-bilateral')])],
 [R]:[
 g('Наследственные артериопатии · CADASIL, HTRA1, COL4A1',sep,[r(R,'cadasil',0),r(R,'carasil',0),r(R,'htra1',0),r(R,'col4a1',0)]),
 g('Наследственные артериопатии · кровечувствительные серии',sep,[r(R,'carasil',8),r(R,'col4a1',4),r(R,'htra1',2)]),
 g('БКЯ · ДВИ, ИКД и FLAIR','Опубликованные изображения одного пациента, исходно и при контроле.',arr(R,'cjd-adc',[0,1,2,3,4,5])),
 g('Атипичный паркинсонизм · средний мозг и скорлупа',sep,[r(R,'psp',0),r(R,'psp',1),r(R,'msa-real',0),r(R,'msa-real',1)]),
 g('Отсроченная лейкоэнцефалопатия','Один случай, исходное исследование и ухудшение.',arr(R,'hie',[0,2,3,4,6,7]))]
};
const nfRows=[
 ['optic-glioma','optic','Глиома зрительного пути и FASI','Аксиальная T2 · глиома и отдельные очаги','Глиома зрительного пути с распространением к своду, отдельные очаги в мосту и ножке мозжечка.','https://pmc.ncbi.nlm.nih.gov/articles/PMC12062527/','Chong, 2025, рис. 4','CC BY-NC 4.0','by-nc'],
 ['typical-fasi','fasi','FASI в типичных зонах','Аксиальная T2 · A–F','Очаги в мозжечке, его ножках, стволе, гиппокампах и базальных ядрах по опубликованной фигуре.','https://pmc.ncbi.nlm.nih.gov/articles/PMC8070534/','Russo et al., 2021, рис. 1','CC BY 4.0','by'],
 ['fasi-follow-up','fasi','Атипичный FASI · динамика','T2 и T1 после контраста · три срока','Усиливающийся очаг в валике мозолистого тела временно увеличился и регрессировал через год.','https://pmc.ncbi.nlm.nih.gov/articles/PMC8070534/','Russo et al., 2021, рис. 2','CC BY 4.0','by'],
 ['plexiform-neurofibroma','plexiform','Орбитальная плексиформная нейрофиброма','T1 FS, T1 FS после контраста, T2 FS','Правое орбитопальпебральное поражение с распространением к височной ямке.','https://pmc.ncbi.nlm.nih.gov/articles/PMC12663824/','Qajia et al., 2025, рис. 2','CC BY-NC-ND 4.0','by-nc-nd'],
 ['sphenoid-dysplasia','sphenoid','Дисплазия большого крыла клиновидной кости','КТ + T2 МРТ · аксиально и коронально','Слева расширение орбиты, дисплазия большого крыла клиновидной кости.','https://pmc.ncbi.nlm.nih.gov/articles/PMC8070534/','Russo et al., 2021, рис. 7','CC BY 4.0','by'],
 ['vestibular-bilateral','nf2vest','Двусторонние вестибулярные шванномы, V нервы и менингиома','Аксиальная T1 после контраста · A–C','Двусторонние вестибулярные и тройничные шванномы, парасагиттальная менингиома.','https://pmc.ncbi.nlm.nih.gov/articles/PMC12062535/','Kim, Park и Nakagawa, 2025, рис. 1','CC BY-NC 4.0','by-nc'],
 ['spinal-schwannoma','nf2spine','Вестибулярные и спинальная шванномы','МРТ · внутричерепной и спинальный узлы','Двусторонние вестибулярные шванномы и интрадуральный экстрамедуллярный узел C4–C6.','https://pmc.ncbi.nlm.nih.gov/articles/PMC12062535/','Kim, Park и Nakagawa, 2025, рис. 2','CC BY-NC 4.0','by-nc']
];
export const nfCases=nfRows.map(([id,condition,title,label,note,source,authors,license,l])=>({id,condition,title,note,source,authors,license,license_url:'https://creativecommons.org/licenses/'+l+'/4.0/',panels:[{file:'neurofibromatosis/'+id+'.jpg',label,note,modality:id==='sphenoid-dysplasia'?'CT + MRI':'MRI'}]}));
// Keep every complete published figure; additional windows only reference it.
// The no-derivatives plexiform figure remains intact.
const nfWindows={
 'optic-glioma':[
 [[0,3,496,564],'Панель 1 · AX T2','Образование зрительного пути по подписи авторов.'],
 [[500,0,497,567],'Панель 2 · AX T2','Отдельные изменения в области ствола.'],
 [[1000,0,500,567],'Панель 3 · AX T2','Отдельные изменения в области ножек мозжечка.']
 ],
 'typical-fasi':[
 [[10,12,478,614],'A · AX T2','Стрелка оригинала.'],
 [[490,12,485,614],'B · AX T2','Стрелки оригинала.'],
 [[978,12,509,614],'C · AX T2','Стрелки оригинала.'],
 [[10,627,478,605],'D · AX T2','Стрелки оригинала.'],
 [[490,627,485,605],'E · AX T2','Стрелки оригинала.'],
 [[978,627,509,605],'F · AX T2','Стрелки оригинала.']
 ],
 'fasi-follow-up':[
 [[14,12,481,568],'A · T2','Первый срок в фигуре.'],
 [[496,12,496,568],'B · T2','Промежуточный срок.'],
 [[994,12,493,568],'C · T2','Контроль.'],
 [[14,585,481,543],'A · T1 после контраста','Первый срок в фигуре.'],
 [[496,585,496,543],'B · T1 после контраста','Промежуточный срок.'],
 [[994,585,493,543],'C · T1 после контраста','Контроль.']
 ],
 'vestibular-bilateral':[
 [[0,0,211,251],'A · T1 после контраста','Двусторонние вестибулярные шванномы.'],
 [[217,0,209,251],'B · T1 после контраста','Шванномы тройничных нервов.'],
 [[432,0,211,251],'C · T1 после контраста','Парасагиттальная менингиома.']
 ],
 'spinal-schwannoma':[
 [[0,0,403,481],'A · МРТ головного мозга','Двусторонние вестибулярные шванномы.'],
 [[416,0,310,481],'B · МРТ шейного отдела','Интрадуральный экстрамедуллярный узел по источнику.']
 ]
};
for(const c of nfCases){
 const windows=nfWindows[c.id];if(!windows)continue;
 c.original=c.panels[0].file;
 c.panels.push(...windows.map(([box,label,note])=>({file:c.original,box,label,note,modality:'MRI'})));
}
const nfTopics=[
 ['optic','NF1 · глиома зрительного пути','Указать сторону, сегменты зрительного пути и распространение. Динамика сопоставляется с офтальмологическими данными.'],
 ['fasi','NF1 · фокальные области изменённого сигнала (FASI)','Оценивать типичные зоны и динамику; FASI не входят в диагностические критерии NF1. Стойкое усиление, рост или масс-эффект требуют пересмотра трактовки.'],
 ['plexiform','NF1 · плексиформная нейрофиброма','Указать протяжённость и связь с нервами, соседними структурами, отдельный подозрительный узел. МРТ не устанавливает гистологический класс.'],
 ['sphenoid','NF1 · костная дисплазия','МРТ оценивает соседние мягкие ткани, тонкая КТ уточняет костную анатомию.'],
 ['nf2vest','NF2 · внутричерепные шванномы и менингиомы','Двусторонние вестибулярные шванномы — диагностически значимый паттерн; проверить внутренние слуховые проходы, мостомозжечковые углы и остальные нервы.'],
 ['nf2spine','NF2 · спинальные опухоли','Различать интра- и экстрамедуллярные узлы; оценить компрессию и распространение.'],
 ['other-schwann','Другие формы шванноматоза','LZTR1-, SMARCB1-ассоциированные формы и мозаичный NF2 различают по клинике и молекулярным данным. Собственного отдельного МР-примера здесь нет.']
];
export const nfConditions=nfTopics.map(([id,title,reference])=>({id,title,reference:'<p>'+reference+'</p>'}));
const vContact={id:'v-contact-fiesta',condition:'v-contact',title:'V нерв · контакт без деформации на FIESTA',authors:'Kumar и соавт., рис. 1',source:'https://doi.org/10.25259/SNI_1021_2024',license:'CC BY-NC-SA 4.0',license_url:'https://creativecommons.org/licenses/by-nc-sa/4.0/',panels:[{file:'nvc310/v-contact-fig1.png',label:'FIESTA · аксиальная и корональная реконструкции',note:'Белые стрелки указывают на V нервы. Ход и калибр нервов в зонах контакта сохранены.',modality:'MRI'}]};
export function buildStage8Cases(page,cases,library){
 if(page===E){const original=library.glioneuronal.cases.find(c=>c.id==='ganglio');return [...cases,{...original,id:'stage8-ganglio',condition:'leat',canonicalLink:'glioneuronal.html?case306=ganglio#neuro306'}];}
 if(page===H){const orig=['ischemia-1','ischemia-2','ischemia-3'].map(id=>library.stroke.cases.find(c=>c.id===id));if(orig.some(c=>!c||c.source!==orig[0].source))throw Error('Watershed source mismatch');return [...cases,{...orig[0],id:'stage8-watershed',condition:'watershed',title:'Водораздельный инфаркт · FLAIR, ДВИ, ИКД',panels:orig.flatMap(c=>c.panels),canonicalLink:'stroke.html?case306=ischemia-1#neuro306'}];}
 if(page===N)return [...cases,vContact,{
 id:'stage8-viii',condition:'viii',title:'VIII нерв · контакт с AICA на CISS и TOF',
 source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11814022/#Fig3',authors:'Dieterich и Brandt, 2025, рис. 3A–B',license:'CC BY 4.0',license_url:'https://creativecommons.org/licenses/by/4.0/',
 note:'Контакт в цистернальном сегменте правого VIII нерва; на TOF соответствующая петля передней нижней мозжечковой артерии (AICA).',
 canonicalLink:'temporal-bone-conflicts.html#viii-conflict',panels:[
 {file:'temporal-bone/viii-conflict-ciss.webp',label:'A · 3D CISS',note:'Контакт в цистернальном сегменте правого VIII нерва.',modality:'MRI'},
 {file:'temporal-bone/viii-conflict-tof.webp',label:'B · TOF',note:'Соответствующая петля правой AICA.',modality:'MRI'}]}];
 return cases;
}
export function stage8Conditions(page,conditions){
 const names={heterotopia:'Гетеротопия серого вещества',leat:'Эпилепсия-ассоциированные опухоли',himal:'Неполная инверсия гиппокампа',tai:'Травматическое аксональное повреждение (АП)',atl:'Острая токсическая лейкоэнцефалопатия',ods:'Осмотический демиелинизирующий синдром',ammonia:'Гипераммониемическая энцефалопатия',co:'Отравление угарным газом',metro:'Метронидазол-ассоциированная энцефалопатия',pres:'Синдром обратимой задней энцефалопатии (PRES)'};
 const result=conditions.map(c=>({...c,title:names[c.id]||c.title}));
 if(page===N)result.push({id:'viii',title:'VIII нерв · вестибулярный контакт',reference:'<p>Проверить оба мостомозжечковых угла и внутренние слуховые проходы, ход VIII нерва и исключить иные причины. Контакт сосуда сам по себе неспецифичен. Представлена опубликованная пара CISS и TOF; она демонстрирует контакт, а не доказывает его клиническую значимость.</p>'},{id:'ix',title:'IX нерв · языкоглоточный нерв',reference:'<p>Тонкая 3D T2 и ангиографические серии помогают оценить цистернальный сегмент; клиническая корреляция обязательна. Собственного подтверждённого примера нет.</p>'});
 return result;
}
export const stage8Featured={
 [E]:{hs:'PMC8813621-F4',fcd:'PMC8813621-F3',leat:'PMC8813621-F7',heterotopia:'PMC8813621-F2'},
 [T]:{contusion:'contusion-swi312',sdh:'subdural-mr312',edh:'epidural-mr312',tai:'PMC7192808-F5',herniation:'PMC7192808-F9'},
 [H]:{dphl:'dphl',hie:'hie-day4',watershed:'stage8-watershed'},
 [N]:{'v-compression':'v-indentation','v-contact':'v-contact-fiesta','vii-contact':'vii-contact','vii-deformity':'vii-deformity',viii:'stage8-viii'},
 [F]:{optic:'optic-glioma',fasi:'typical-fasi',nf2vest:'vestibular-bilateral'},
 [R]:{genetic:'cadasil',cjd:'cjd-adc',parkinson:'psp',hypoxia:'hie'}
};
const reports={
 'PMC8813621-F2':['Узлы, изоинтенсивные серому веществу, в правой перивентрикулярной и субкортикальной областях.','Узловая гетеротопия серого вещества в опубликованном случае.'],
 'PMC8813621-F3':['Утолщение коры левой лобной доли с нечёткостью границы серого и белого вещества.','МР-паттерн фокальной кортикальной дисплазии; гистологический тип по МРТ не устанавливается.'],
 'PMC8813621-F4':['Уменьшение объёма левого гиппокампа и повышение сигнала на корональной FLAIR.','Признаки левостороннего гиппокампального склероза по опубликованному наблюдению.'],
 'PMC8813621-F7':['Кортикальное многокистозное образование левой теменной доли, FLAIR-ободок, без усиления по источнику.','Эпилепсия-ассоциированное образование; в публикации DNET.'],
 'temporal-encephalocele311':['Признаки левостороннего височного энцефалоцеле и изменений ипсилатерального гиппокампа по авторской фигуре.','Височное энцефалоцеле в сочетании с гиппокампальным склерозом по источнику.'],
 'periictal-evolution311':['Левополушарные изменения и контралатеральные изменения мозжечка с частичным регрессом на контрольных кадрах.','Пери-иктальные изменения в опубликованном наблюдении; необходим клинический и ЭЭГ-контекст.'],
 'cortical-tubers311':['Кортикальные туберы, радиальные полосы и субэпендимальные узлы на представленных сериях.','МР-паттерн туберозного склероза в опубликованном случае.'],
 'gliosis-scar311':['Дефект ткани и перифокальный глиоз в левой лобно-теменной области, локальное расширение прилежащего желудочка.','Постдеструктивные изменения; эпилептогенность требует клинической корреляции.'],
 'hippocampal-inversion311':['Условие оценки формы гиппокампа и направления коллатеральной борозды по авторской фигуре.','Неполная инверсия гиппокампа — вариант развития, не самостоятельное доказательство эпилептогенности.'],
 'exp34-hamartoma':['Образование серого бугра без усиления по данным источника.','Гипоталамическая гамартома в опубликованном примере.'],
 'PMC7192808-F4':['Левая лобная зона утраты вещества с глиозом.','Посттравматическая энцефаломаляция в опубликованном случае.'],
 'PMC7192808-F5':['Очаговые изменения мозолистого тела, в валике повышение ДВИ и снижение ИКД.','Травматическое аксональное повреждение с вовлечением мозолистого тела по источнику.'],
 'PMC7192808-F9':['T2/FLAIR-гиперинтенсивный очаг правой ножки мозга по опубликованным кадрам.','Вторичное повреждение ножки мозга в контексте дислокации в источнике.'],
 'contusion-swi312':['Геморрагический передневисочный кортикальный очаг справа на SWI с изменениями FLAIR.','Геморрагический ушиб правой височной доли в опубликованном случае.'],
 'subdural-mr312':['Серповидное внеаксиальное скопление слева; отдельно гематома мягких тканей.','Субдуральная гематома по источнику. Оценить полный объём и масс-эффект.'],
 'epidural-mr312':['Двояковыпуклое внеаксиальное скопление справа височно-теменно, на T2 различима прилежащая твёрдая оболочка.','Эпидуральная гематома в опубликованном примере.'],
 'traumatic-sah312':['Локальный высокий FLAIR-сигнал в левой охватывающей цистерне.','Травматическое САК по источнику; FLAIR-сигнал сам по себе неспецифичен.'],
 'traumatic-ivh312':['Небольшие участки повышенного FLAIR-сигнала в затылочных рогах.','Внутрижелудочковая кровь по опубликованному случаю; сопоставить с другими сериями.'],
 'tai-stem312':['Геморрагические очаги среднего мозга и моста; на FLAIR локальные изменения.','Аксональное повреждение с вовлечением ствола в опубликованном примере.'],
 'tai-vo312':['На разных МР-последовательностях представлены изменения белого вещества и валика; показана также исходная КТ.','Травматическое аксональное повреждение по источнику.'],
 'PMC4433303-f01':['Периакведуктальные и паравентрикулярные изменения, усиление мамиллярных тел на опубликованных сериях.','Паттерн энцефалопатии Вернике в источнике.'],
 'PMC4433303-f02':['Симметричный высокий нативный T1-сигнал глубоких ядер.','Изменения при хронической печёночной энцефалопатии по публикации; не измеряют тяжесть функционального нарушения.'],
 'PMC4433303-f03':['Центральный повышенный T2-сигнал моста с относительным сохранением периферии.','Осмотический демиелинизирующий синдром в опубликованном наблюдении.'],
 'PMC4433303-f04':['Симметричные изменения скорлупы с ограничением диффузии.','Токсико-метаболический паттерн по опубликованному случаю; этиологию по одному МР-признаку не устанавливают.'],
 'dphl':['Сопоставлены исходные и контрольные FLAIR, T2, ДВИ и ИКД при неврологическом ухудшении по источнику.','Отсроченная постгипоксическая лейкоэнцефалопатия в опубликованном наблюдении.'],
 'dphl-patchy':['Менее сливные изменения белого вещества на T2 и карте ИКД.','Вариант постгипоксической лейкоэнцефалопатии по источнику.'],
 'hie-day4':['В наборе представлены FLAIR, ДВИ и ИКД на 4-е сутки после остановки кровообращения.','Глобальное гипоксически-ишемическое поражение по источнику; прогноз не определяют по одиночному кадру.'],
 'stage8-watershed':['Водораздельные изменения на FLAIR с ограничением диффузии на сопоставленных ДВИ/ИКД.','Водораздельный инфаркт по источнику; механизм уточняется клинически.'],
 'stage8-viii':['Контакт сосуда с правым VIII нервом в цистернальном сегменте на CISS; соответствующая петля AICA на TOF.','Нейроваскулярный контакт VIII нерва; клиническая значимость по МРТ не устанавливается.'],
 'v-contact-fiesta':['В зоне сосудистого контакта V нерва сохранены ход и калибр.','Нейроваскулярный контакт без видимой деформации в представленном примере.'],
 'v-indentation':['Вдавление V нерва на трёх реконструкциях по авторской оценке.','Морфологическая компрессия V нерва в источнике; шкала авторов не универсальна.'],
 'vii-contact':['Контакт передней нижней мозжечковой артерии с VII нервом без описанной деформации.','Контакт VII нерва. Клиническая значимость не устанавливается одной МРТ.'],
 'vii-deformity':['Контакт позвоночной артерии с деформацией и смещением VII нерва.','Морфологическая компрессия VII нерва по опубликованному примеру.'],
 'asym-contact':['Контакт позвоночной артерии и VII нерва у обследуемого без гемифациального спазма.','Бессимптомный контакт в опубликованной выборке.'],
 'asym-indent':['Вдавление левого цистернального сегмента VII нерва в бессимптомной выборке по источнику.','Морфологический контакт с вдавлением, не самостоятельный диагноз гемифациального спазма.'],
 'optic-glioma':['Изменение зрительного пути с распространением к своду; отдельные T2-очаги ствола и ножки мозжечка.','Глиома зрительного пути и FASI в опубликованном случае NF1.'],
 'typical-fasi':['Множественные T2-очаги в типичных зонах по опубликованной фигуре.','Фокальные области изменённого сигнала (FASI) по источнику; не отдельный критерий NF1.'],
 'fasi-follow-up':['Очаг в валике с временным усилением и увеличением, затем регрессом через год по источнику.','Атипичный FASI в опубликованном случае; не считать любое усиливающееся образование FASI.'],
 'plexiform-neurofibroma':['Правое орбитопальпебральное поражение с распространением к височной ямке.','Плексиформная нейрофиброма в опубликованном случае.'],
 'sphenoid-dysplasia':['Расширение левой орбиты, изменение большого крыла клиновидной кости на представленных КТ и МРТ.','Дисплазия клиновидной кости по источнику.'],
 'vestibular-bilateral':['Двусторонние вестибулярные и тройничные шванномы, парасагиттальная менингиома на контрастной T1.','Паттерн NF2-ассоциированной шванноматозной болезни по публикации.'],
 'spinal-schwannoma':['Двусторонние вестибулярные образования и интрадуральный экстрамедуллярный узел C4–C6.','Множественные шванномы по опубликованному наблюдению.']
};
export const stage8Report=(page,e)=>reports[e.id]||null;
export const stage8Related={
 [E]:[['Нормальная анатомия гиппокампа','brain.html?set=multiplanar&series=ax&frame=80&point=6760'],['Глионейрональные опухоли','glioneuronal.html'],['Корковые образования','brain-cortical330.html'],['Энцефалит','brain-infections.html?condition306=hsv']],
 [T]:[['Инсульты и кровь','stroke.html'],['Ликворные нарушения','csf-disorders.html']],
 [H]:[['Инсульты','stroke.html'],['Демиелинизация','demyelination.html'],['Клинические сравнения','brain-clinical299.html#hypoxia']],
 [N]:[['Вестибулярная шваннома','vestibular.html'],['Нейрофиброматоз','neurofibromatosis.html'],['Артериальная анатомия','brain.html?set=vascular&series=arteries3d'],['VII/VIII в височной кости','temporal-bone-conflicts.html']],
 [F]:[['Вестибулярная шваннома','vestibular.html'],['Менингиома','meningioma.html'],['Вазоневральные конфликты','nvc310.html'],['Демиелинизация','demyelination.html']],
 [R]:[['Атрофия','atrophy.html'],['Мелкие сосуды','small-vessel.html'],['Гипоксические изменения','toxic-hypoxic.html'],['Эпилептогенные изменения','epilepsy.html']]
};
export function stage8Anatomy(page,e){
 if(page===E)return ({hs:'hippocampus',himal:'hippocampus',heterotopia:'lateral',encephalocele:'temporal',fcd:'frontal',scar:'frontal'})[e.condition];
 if(page===T)return e.id==='PMC7192808-F5'?'callosal':e.id==='tai-stem312'?'midbrain':e.id==='contusion-swi312'?'temporal':e.id==='subdural-mr312'||e.id==='epidural-mr312'?'dura':undefined;
 if(page===H)return ({ods:'pons',methanol:'putamen',wernicke:'mammillary',liver:'pallidum',watershed:'frontal'})[e.condition];
 if(page===N)return e.condition.startsWith('v-')?'trigeminal':e.condition==='viii'?'vestibulocochlear':e.condition==='ix'?'glossopharyngeal':'facial';
 if(page===F)return ({optic:'optic',fasi:e.id==='fasi-follow-up'?'splenium':undefined,nf2vest:'cpa'})[e.condition];
 if(page===R)return e.id==='psp'?'midbrain':e.id==='msa-real'?'putamen':undefined;
}
export function stage8Practical(page){
 if(page===E)return 'GE 1,5 Т: изотропные 3D T1 и 3D FLAIR, высокоразрешающая косая корональная T2 перпендикулярно оси гиппокампа, ДВИ/ИКД и SWAN по задаче. HARNESS-MRI — ориентир качества; при подозрении на малозаметную дисплазию и отрицательной МРТ рассмотреть экспертное исследование 3 Т. МРТ не определяет эпилептогенность без ЭЭГ и клиники.';
 if(page===T)return 'В острой травме КТ — первичный метод по клиническим показаниям; МРТ не должна задерживать неотложную помощь. GE 1,5 Т: ДВИ/ИКД, FLAIR, T2, SWAN и T1. Проверять полный объём кровоизлияния, масс-эффект и вторичные изменения; отсутствие микрокровоизлияний не исключает аксональное повреждение.';
 if(page===H)return 'GE 1,5 Т: T2/FLAIR, ДВИ/ИКД, T1 и SWAN; сопоставить распределение, симметрию, клинику, лабораторные данные и динамику. Не устанавливать вещество, дозу, тяжесть или прогноз только по МР-паттерну.';
 if(page===N)return 'GE 1,5 Т: тонкая изотропная 3D FIESTA, многоплоскостные реконструкции вдоль и поперёк нерва; TOF МРА по задаче, тонкая постконтрастная T1 при показаниях. Указать сторону, сегмент, сосуд если различим, контакт/смещение/деформацию. Даже деформация не устанавливает симптомный конфликт без клиники.';
 if(page===F)return 'GE 1,5 Т: 3D T1, T2/FLAIR, ДВИ/ИКД; при задаче на зрительный путь — тонкая орбитальная T2 с подавлением жира; для внутренних слуховых проходов — 3D FIESTA и тонкая T1 с контрастом по показаниям. Оценить размер, протяжённость и динамику опухолей. МРТ не заменяет клинические и генетические критерии.';
 return 'GE 1,5 Т: сопоставить T1/T2, FLAIR, ДВИ/ИКД и SWAN; сравнить локализацию и динамику. Этиология редкого заболевания определяется в клиническом контексте, не по одиночному кадру.';
}
Object.assign(reports,{
 'cjd-real':['На ДВИ представлены исходные корковые изменения и контрольные кадры через два дня по публикации.','Нарастание корковых изменений в опубликованном наблюдении БКЯ; этиология требует клинического подтверждения.'],
 'cjd-adc':['Сопоставлены ДВИ, ИКД и FLAIR на двух исследованиях.','МР-паттерн в опубликованном случае БКЯ, не самостоятельный этиологический диагноз.'],
 'cadasil':['Изменения сигнала на FLAIR в передних височных отделах и наружных капсулах.','Паттерн наследственной артериопатии в опубликованном примере CADASIL.'],
 'col4a1':['T2-изменения в мосту и белом веществе, ДВИ-изменения, продукты крови на SWI по авторской фигуре.','МР-проявления COL4A1-ассоциированной артериопатии по источнику.'],
 'carasil':['Представлены изменения белого вещества на T2/FLAIR и геморрагические маркеры на SWI.','Наследственная артериопатия в опубликованном случае CARASIL; необходим клинико-генетический контекст.'],
 'htra1':['Представлены T2, FLAIR и SWI при гетерозиготном варианте HTRA1.','МР-проявления наследственной артериопатии по источнику.'],
 'psp':['Уменьшение объёма среднего мозга на сагиттальном T1 и изменение контура покрышки.','Паттерн прогрессирующего надъядерного паралича по публикации.'],
 'msa-real':['Изменения скорлупы на T2 и FLAIR по исходной фигуре.','Паттерн мультисистемной атрофии в опубликованном наблюдении.'],
 'hie':['Сопоставлены исходное исследование и контроль при неврологическом ухудшении.','Отсроченная постгипоксическая лейкоэнцефалопатия по публикации.']
});
// Menu glyphs are original, deliberately schematic, not representations of patient scans.
const glyphs={
 hs:['#c8b0f0','<ellipse cx="15" cy="31" rx="7" ry="5"/><ellipse cx="33" cy="31" rx="4" ry="3"/><path d="M7 19q8-9 15 0m4 0q8-9 15 0"/>'],
 fcd:['#efaa86','<path d="M6 29q3-18 9-8l5 12 7-19 6 14 9-11"/><path d="M24 29l-2 13h9z" fill="currentColor" fill-opacity=".4"/>'],
 leat:['#e8a4c8','<circle cx="18" cy="23" r="8"/><circle cx="30" cy="19" r="6"/><circle cx="29" cy="31" r="7"/>'],
 scar:['#a7bce6','<path d="M5 10h38l-10 13-9-6-9 22H5z"/>'],
 encephalocele:['#e8bb86','<path d="M6 27h15m10 0h11M12 7q19 2 19 20v9l-5 6-6-9V20"/>'],
 heterotopia:['#bca9ed','<path d="M5 9l19 19L43 9"/><circle cx="13" cy="17" r="4"/><circle cx="35" cy="17" r="4"/>'],
 pmg:['#c5aff2','<path d="M5 32q3-18 6 0t6 0t6 0t6 0t6 0t6 0"/>'],
 schiz:['#84c8eb','<path d="M5 9h14l5 24 5-24h14v30H5z"/>'],
 tuber:['#dca7cd','<path d="M24 6v36M6 25h36"/><circle cx="12" cy="14" r="5"/><circle cx="35" cy="32" r="5"/>'],
 hamartoma:['#dba7ca','<path d="M9 12h30L28 27v10"/><circle cx="28" cy="31" r="6"/>'],
 periictal:['#e9aa84','<path d="M5 24h10l4-13 8 26 5-13h11"/>'],
 himal:['#bda9ed','<ellipse cx="15" cy="25" rx="10" ry="5"/><ellipse cx="34" cy="25" rx="5" ry="10"/>'],
 contusion:['#ed9c91','<path d="M6 9q18-5 36 0v28q-18 11-36 0z"/><circle cx="12" cy="17" r="6" fill="currentColor"/>'],
 sdh:['#f1a89c','<path d="M8 41Q-1 7 24 5Q42 7 39 15Q16 7 8 41Z" fill="currentColor" opacity=".5"/>'],
 edh:['#f3aa92','<path d="M8 40Q-2 11 20 6Q36 23 8 40Z" fill="currentColor" opacity=".5"/>'],
 sah:['#f1adbc','<path d="M6 37l5-22 7 10 6-20 6 20 7-10 5 22" stroke-width="3"/>'],
 tai:['#f4ac88','<path d="M6 24h36M24 8v32" stroke-dasharray="4 4"/><circle cx="12" cy="16" r="3"/><circle cx="24" cy="25" r="3"/><circle cx="36" cy="32" r="3"/>'],
 ivh:['#f4b0aa','<path d="M7 8l17 18L41 8m-17 18v15"/><circle cx="18" cy="27" r="4"/><circle cx="30" cy="27" r="4"/>'],
 hygroma:['#8bcee9','<path d="M8 41Q-1 7 24 5Q42 7 39 15Q16 7 8 41Z" fill="currentColor" opacity=".4"/>'],
 swelling:['#efbe88','<path d="M24 7q-20-4-20 18t20 17q20 5 20-17T24 7zM24 8v32"/>'],
 herniation:['#eaa98d','<path d="M5 12h38M24 13v28m-9-9 9 9 9-9"/>'],
 ischemia:['#91caee','<path d="M7 12l13 12-13 12M41 12L28 24l13 12" fill="currentColor" fill-opacity=".35"/>'],
 vascular:['#e2a3ac','<path d="M9 38l14-15-1-14m1 14 15-11m-8 5 5 16"/>'],
 sequelae:['#b6c2db','<path d="M5 8h38v32H5z"/><path d="M6 8l15 17-5 15H6z" fill="currentColor" opacity=".4"/>'],
 hie:['#de9fc1','<path d="M24 7Q6 3 6 24t18 17q18 4 18-17T24 7zM24 7v34"/><ellipse cx="15" cy="24" rx="4" ry="9"/><ellipse cx="33" cy="24" rx="4" ry="9"/>'],
 watershed:['#8bcaf1','<path d="M24 5v38M9 12l8 8-5 12m27-20-8 8 5 12" stroke-width="4"/>'],
 dphl:['#bca4e9','<path d="M24 7v34M9 8q22 15 2 31M39 8q-22 15-2 31" stroke-width="5"/>'],
 atl:['#9cc7ef','<path d="M24 6v36M8 14l11 8-8 13m29-21-11 8 8 13"/>'],
 co:['#b0a4e5','<circle cx="15" cy="24" r="7"/><circle cx="33" cy="24" r="7"/>'],
 methanol:['#f1c08e','<ellipse cx="14" cy="24" rx="5" ry="13"/><ellipse cx="34" cy="24" rx="5" ry="13"/>'],
 opioid:['#a8c4eb','<path d="M7 16q8-8 16 5t18-5M8 31q8-8 15 5t16-5"/>'],
 metro:['#85ced6','<path d="M6 34q5-15 15-8m21 8q-5-15-15-8"/><circle cx="15" cy="28" r="4"/><circle cx="33" cy="28" r="4"/>'],
 hypoglycemia:['#a8bde7','<path d="M24 7v34M9 10l10 12-8 15m28-27-10 12 8 15"/>'],
 ammonia:['#c7a5eb','<path d="M9 12l10 12-8 12m28-24-10 12 8 12"/>'],
 liver:['#efd285','<circle cx="14" cy="24" r="5" fill="currentColor"/><circle cx="34" cy="24" r="5" fill="currentColor"/>'],
 ods:['#7fc8ee','<ellipse cx="24" cy="24" rx="17" ry="13"/><path d="M17 20h14l-7 10z" fill="currentColor"/>'],
 wernicke:['#dbb0ee','<path d="M24 7v34"/><circle cx="18" cy="19" r="4"/><circle cx="30" cy="19" r="4"/><circle cx="18" cy="32" r="3"/><circle cx="30" cy="32" r="3"/>'],
 pres:['#85c9ec','<path d="M24 7v34M7 30l10 8m24-8-10 8" stroke-width="5"/>'],
 optic:['#f2cc84','<path d="M6 8l18 16L42 8M24 24v16"/><circle cx="24" cy="24" r="6" fill="currentColor" opacity=".5"/>'],
 fasi:['#bd9ee9','<circle cx="15" cy="18" r="4"/><circle cx="31" cy="14" r="3"/><circle cx="24" cy="32" r="5"/>'],
 plexiform:['#e8be7e','<path d="M7 4l17 21 17 18M24 25l17-15M24 25L11 42"/><circle cx="24" cy="25" r="8"/>'],
 sphenoid:['#a7c5e6','<path d="M7 13l17 12 17-12-5 23H12z"/><path d="M24 25l12 11" stroke-width="4"/>'],
 nf2vest:['#f4c68e','<path d="M24 7v34M8 13l12 12m20-12L28 25"/><circle cx="13" cy="21" r="6"/><circle cx="35" cy="21" r="6"/>'],
 nf2spine:['#9ac6ec','<rect x="16" y="5" width="16" height="38" rx="8"/><circle cx="35" cy="29" r="6"/>'],
 'other-schwann':['#cab1ed','<path d="M9 5l30 38"/><circle cx="15" cy="13" r="6"/><circle cx="32" cy="33" r="6"/>'],
 genetic:['#b1a6ee','<path d="M8 5c30 12 2 26 32 38M40 5C10 17 38 31 8 43M14 12h20M14 24h20M14 36h20"/>'],
 cjd:['#9dc4eb','<path d="M24 6v36M7 13q9-6 13 2m21-2q-9-6-13 2M8 26l12 9m20-9-12 9"/>'],
 parkinson:['#e7bf87','<path d="M15 6h18l-3 18 7 10-8 8H19l-8-8 7-10z"/>'],
 hypoxia:['#d6a8ec','<path d="M5 24h10l5-13 8 25 5-12h10"/>'],
 default:['#a7c4e5','<path d="M24 7v34M20 10Q3 6 6 29Q11 42 20 38M28 10Q45 6 42 29Q37 42 28 38"/><circle cx="24" cy="25" r="4"/>']
};
function glyph(id,page){
 if(page===N){const deform=id.includes('compression')||id.includes('deformity');return ['#f6cc81',deform?'<path d="M5 24h15l6 7 8-7h9" stroke-width="4"/><path d="M23 5v21" stroke="#efa39a" stroke-width="5"/>':'<path d="M5 26h38" stroke-width="4"/><path d="M24 5v18" stroke="#efa39a" stroke-width="5"/>'];}
 return glyphs[id]||glyphs.default;
}
export function stage8Icon(id,page){
 const [c,body]=glyph(id,page);return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" color="'+c+'"><rect width="48" height="48" rx="8" fill="#17232f"/><g fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+body+'</g></svg>');
}
function nfDiagram(id){
 const base='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 250"><rect width="420" height="250" rx="12" fill="#15232f"/>';
 const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+t+'</text>';
 let body='',title='';
 if(id==='optic'||id==='fasi'){
  title=id==='optic'?'Зрительный путь · условная схема':'Типичные зоны FASI · условная схема';
  body='<path d="M208 44C120 25 80 72 80 130s60 97 128 81l2-10 2 10c68 16 128-31 128-81S300 25 212 44l-2 12z" fill="#465c6e" stroke="#9bb0c3"/><path d="M210 60v142" stroke="#1a2835" stroke-width="3"/>';
  if(id==='optic')body+='<circle cx="137" cy="76" r="16" fill="#b3cde1"/><circle cx="283" cy="76" r="16" fill="#b3cde1"/><path d="M137 91l73 55 73-55M210 146l-48 44m48-44 48 44" fill="none" stroke="#e7cf77" stroke-width="9"/><ellipse cx="210" cy="146" rx="19" ry="14" fill="#e9a28b" opacity=".85"/>';
  else body+='<circle cx="173" cy="115" r="10" fill="#ccabea"/><circle cx="247" cy="115" r="10" fill="#ccabea"/><circle cx="208" cy="157" r="10" fill="#ccabea"/><circle cx="173" cy="182" r="8" fill="#ccabea"/><circle cx="246" cy="182" r="8" fill="#ccabea"/>';
 }else if(id==='nf2vest'){
  title='Множественные внутричерепные опухоли';
  body='<ellipse cx="210" cy="124" rx="139" ry="91" fill="#40586a" stroke="#92aabe"/><path d="M210 48v151" stroke="#23313c" stroke-width="3"/><path d="M210 146l-85 22m85-22 85 22" stroke="#ead183" stroke-width="6"/><circle cx="127" cy="168" r="21" fill="#dfae8a"/><circle cx="293" cy="168" r="20" fill="#dfae8a"/><path d="M192 49q19-20 38 0l-7 33h-24z" fill="#bfa8e8"/>';
 }else if(id==='nf2spine'){
  title='Спинальные узлы · условная локализация';
  body='<rect x="173" y="42" width="74" height="181" rx="30" fill="#758fa5"/><rect x="183" y="43" width="54" height="181" rx="22" fill="#c5d8e7"/><ellipse cx="248" cy="144" rx="26" ry="36" fill="#e8b481"/><path d="M248 144h91" stroke="#d9e6ef" stroke-width="2"/>';
 }else return null;
 body+='<g fill="#e7eff5" font-family="sans-serif" font-size="13">'+txt(210,25,title)+txt(210,239,'Учебные ориентиры, не МРТ пациента')+(id==='nf2spine'?txt(338,136,'Узел'):id==='nf2vest'?txt(210,206,'Двусторонние узлы ММУ'):id==='optic'?txt(210,202,'Хиазма и зрительные тракты'):txt(210,210,'Отмечены условные зоны сигнала'))+'</g>';
 return base+body+'</svg>';
}
function nerveDiagram(id,entry){
 const deformed=id.includes('compression')||id.includes('deformity')||entry?.id==='asym-indent';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 210"><rect width="420" height="210" rx="12" fill="#15232f"/><path d="M26 60q70-40 90 30v75q-40 25-90-5z" fill="#728898"/><path d="'+(deformed?'M108 108h89l26 27 32-27h135':'M108 108h282')+'" stroke="#eac76d" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M218 22q17 31 5 77" stroke="#e68c84" stroke-width="16" fill="none" stroke-linecap="round"/><g fill="#eaf2f7" font-family="sans-serif" font-size="13" text-anchor="middle"><text x="64" y="147">Ствол</text><text x="324" y="95">Нерв</text><text x="258" y="40">Сосуд</text><text x="210" y="190">'+(deformed?'Контакт с отклонением контура':'Контакт без видимой деформации')+'</text></g></svg>';
}
export function appendStage8Scheme(parent,page,entry,condition,figures={}){
 const id=entry?.condition||condition;if(id==='all')return false;
 const realScheme=figures[id]||(page===N?nerveDiagram(id,entry):page===F?nfDiagram(id):null);
 const f=document.createElement('figure'),im=document.createElement('img'),cap=document.createElement('figcaption');
 f.className='whiteMatterScheme';im.src=realScheme?'data:image/svg+xml,'+encodeURIComponent(realScheme):stage8Icon(id,page);
 im.alt='Условная схема';im.width=realScheme?420:180;im.height=realScheme?280:180;im.style.maxWidth=realScheme?'100%':'180px';im.style.objectFit='contain';
 cap.textContent='Условная схема признака, не сегментация и не МР-снимок.'+(page===N?' Контакт и деформация оцениваются в клиническом контексте.':'');
 f.append(im,cap);parent.append(f);return true;
}
