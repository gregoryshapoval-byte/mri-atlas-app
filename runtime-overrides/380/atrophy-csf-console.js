// Clinical stage 7. Publication panels are not registered or complete patient series.
export const stage7Pages=['atrophy','csf-disorders','brain-cysts','chiari'];
export const isStage7Page=p=>stage7Pages.includes(p);
const A='atrophy',H='csf-disorders',C='brain-cysts',K='chiari';
const ref=(page,id,index=0)=>({page,id,index});
const group=(title,note,items)=>({title,note,items});
const sep='Отдельные опубликованные примеры, не динамика одного пациента.';
const same='Панели опубликованного наблюдения по подписям; не зарегистрированная серия.';
const rs=(p,ids)=>ids.map(id=>ref(p,id));
export const stage7Comparisons={
 [A]:[
 group('MTA 0–4 · все степени',sep+' Оценка правой и левой стороны отдельно.',rs(A,['mta0','mta-asym0','mta2','mta3','mta4'])),
 group('MTA · асимметрия',sep,rs(A,['mta-asym0','mta-asym1','mta-asym2'])),
 group('GCA 0–3 · борозды и объём извилин',sep,rs(A,['gca0','gca1','gca2','gca3'])),
 group('Koedam 0–3 · задняя атрофия',sep+' Полная оценка проводится в трёх ориентациях.',rs(A,['pa0','pa1','pa2','pa3'])),
 group('Медиальная височная и задняя атрофия',sep+' Это сравнение локализаций, не специфический диагноз болезни Альцгеймера.',rs(A,['mta3','pa3'])),
 group('Атипичный паркинсонизм · MSA и PSP',sep+' Признаки поддерживают клиническую гипотезу.',[ref(A,'stage7-msa',0),ref(A,'stage7-msa',1),ref(A,'stage7-psp',0),ref(A,'stage7-psp',1)]),
 group('Атрофия ex vacuo и DESH',sep,[ref(H,'exvacuo'),ref(H,'nph')])],
 [H]:[
 group('Нормотензивная гидроцефалия и ex vacuo',sep+' Сравнить верхние борозды, сильвиевы щели и каллозальный угол.',rs(H,['nph','exvacuo','desh-trufisp'])),
 group('НТГ · индекс Эванса и каллозальный угол','Опубликованные ориентиры измерения, не автоматическая оценка пациента.',rs(H,['evans','angle'])),
 group('DESH · высокая конвекситальная поверхность и сильвиевы щели','Сопоставление признаков по публикации; наличие одного признака недостаточно.',rs(H,['vertex','sylvian','desh-trufisp'])),
 group('Водопровод · норма и обструкция',sep,rs(H,['aqueduct0','aqueduct1','aqueduct2'])),
 group('Перивентрикулярный сигнал: отёк или шапочки',sep+' Не считать каждый FLAIR-сигнал трансэпендимальным отёком.',rs(H,['edema0','edema1','edema2'])),
 group('Внутричерепная гипотензия · мозг и оболочки',same+' Исходные кадры и поздний контроль из публикации.',[ref(H,'stage7-sih',0),ref(H,'stage7-sih',1),ref(H,'stage7-sih',3)]),
 group('Внутричерепная гипертензия · пустое седло и орбиты',sep+' Case 11 и Case 12 — разные пациенты.',[ref(H,'stage7-iih11'),ref(H,'stage7-iih12',0),ref(H,'stage7-iih12',1)]),
 group('Киста и блок водопровода',sep,[ref(H,'aqueduct1'),ref(C,'exp34-pineal-cyst',1)])],
 [C]:[
 group('Арахноидальная киста · три плоскости',same,rs(C,['arach-ax','arach-cor','arach-sag'])),
 group('Арахноидальная и эпидермоидная киста',sep+' Сопоставить FLAIR и ДВИ/ИКД полного исследования.',rs(C,['arach-ax','epid-flair','epid-dwi'])),
 group('Эпидермоид · FLAIR и ДВИ',same+' ИКД в этой паре не представлен.',rs(C,['epid-flair','epid-dwi'])),
 group('Пинеальная киста · сдавление водопровода',same,[0,1,2].map(i=>ref(C,'exp34-pineal-cyst',i))),
 group('Коллоидная киста · T1/T2',same,rs(C,['colloid-t1','colloid-t2'])),
 group('Киста Ратке · внутрикистозный узел',same,[0,1,2].map(i=>ref(C,'exp34-import-rathke',i))),
 group('Липома, дермоид и диссеминация жира',sep,[ref(C,'exp34-lipoma',0),ref(C,'exp34-lipoma',1),ref(C,'dermoid'),ref(C,'dermoid-rupture')]),
 group('Ликворные полости: ПВП, нейроглиальная киста, порэнцефалия',sep,rs(C,['pvs','neuroglial','porencephaly'])),
 group('ПВП · сочетание серий',same,[0,1,3,4,5].map(i=>ref(C,'exp34-pvs',i)))],
 [K]:[
 group('Киари I и измерение по линии Мак-Рея',sep+' Опущение измеряется перпендикулярно линии, не вертикально по экрану.',[ref(K,'chiari-1',0),ref(K,'chiari-1',1),ref(K,'chiari-measure-a'),ref(K,'chiari-measure-b')]),
 group('Киари 1,5 · положение ствола и obex',sep+' Две пациентки, не динамика.',[ref(K,'chiari-15a',0),ref(K,'chiari-15a',1),ref(K,'chiari-15b',0),ref(K,'chiari-15b',1)]),
 group('Киари I и приобретённое опущение',sep,[ref(K,'chiari-1'),ref(K,'chiari-sih',1),ref(K,'chiari-iih-12',0)]),
 group('Гипотензия · исходно и после устранения утечки','Один пациент; постдекомпрессионный кадр не использовать для обычного измерения Мак-Рея.',[ref(K,'chiari-sih',1),ref(K,'chiari-sih',2),ref(K,'chiari-sih',3)]),
 group('Гипертензия · два примера',sep,[ref(K,'chiari-iih-11'),ref(K,'chiari-iih-12',0),ref(K,'chiari-iih-12',1)])]
};
export const stage7Featured={
 [A]:{mta:'mta-asym0',gca:'gca0',pa:'pa0',parkinson:'stage7-psp'},
 [H]:{nph:'nph',obstruction:'aqueduct1',communicating:'edema1',evans:'evans',angle:'angle',low:'stage7-sih',high:'stage7-iih12'},
 [C]:{arachnoid:'stage7-arach',epidermoid:'stage7-epid',colloid:'stage7-colloid',rathke:'exp34-import-rathke',pineal:'exp34-pineal-cyst',fat:'exp34-lipoma'},
 [K]:{chiari:'chiari-1',chiari15:'chiari-15a',measure:'chiari-measure-a',mimics:'chiari-sih'}
};
export function buildChiariCases(original){
 const cases=[];
 function add(id,condition,index,title,indices){
  const entry=original[index];
  const item={id,condition,title,authors:entry.credit,source:entry.source,original:'chiari-real/'+entry.original,license:'CC BY 4.0 · кадрирование и учебный слой MRI Atlas',license_url:'https://creativecommons.org/licenses/by/4.0/',panels:indices.map(n=>{const p=entry.panels[n];return {file:'chiari-real/'+p.file,label:p.caption.match(/\b(?:SAG|COR|AX) T[12]\b/)?.[0]||'Кадр '+(n+1),note:p.caption,overlay:p.overlay};})};
  cases.push(item);return item;
 }
 add('chiari-1','chiari',1,'Асимметрия миндалин и сиринкс',[0,1]);
 add('chiari-15a','chiari15',2,'Пациентка 27 лет · низкий obex и сиринкс',[0,1]);
 add('chiari-15b','chiari15',2,'Пациентка 57 лет · низкий obex',[2,3]);
 add('chiari-measure-a','measure',0,'Киари 1,5 · линия Мак-Рея и перпендикуляр',[0]);
 add('chiari-measure-b','measure',0,'Киари I · линии Мак-Рея и Чемберлена',[1]);
 const lo=add('chiari-sih','mimics',3,'Внутричерепная гипотензия · случай с утечкой ликвора',[0,1,2]);
 lo.panels.push({file:'neuro353/chiari-sih-e.webp',label:'E · контроль · сагиттально',note:'После устранения утечки восстановились ликворные пространства перед стволом.'});
 add('chiari-iih-11','mimics',4,'Внутричерепная гипертензия · пустое седло (Case 11)',[0]);
 const hi=add('chiari-iih-12','mimics',4,'Внутричерепная гипертензия · признаки в орбитах (Case 12)',[1]);
 hi.panels.unshift({file:'neuro353/chiari-iih-c.webp',label:'C · T2 · сагиттально',note:'Опущение миндалин мозжечка.'});
 return cases;
}
export async function loadChiariCases(){
 const response=await fetch('chiari-real/cases.json');if(!response.ok)throw Error('Chiari case list unavailable');return buildChiariCases(await response.json());
}
export function stage7Cases(page,cases,library,chiari=[]){
 if(page===A){const source=library['brain-clinical299'].cases;
 return [...cases,...[['msa-real','stage7-msa'],['psp','stage7-psp']].map(([from,id])=>({...source.find(c=>c.id===from),id,condition:'parkinson',canonicalLink:'brain-clinical299.html?case306='+from+'#neuro306'}))];}
 if(page===H)return [...cases,...[['chiari-sih','stage7-sih','low'],['chiari-iih-11','stage7-iih11','high'],['chiari-iih-12','stage7-iih12','high']].flatMap(([from,id,condition])=>{const c=chiari.find(x=>x.id===from);return c?[{...c,id,condition,canonicalLink:'chiari.html?case306='+from+'#cases'}]:[];})];
 if(page===C){const specs=[['stage7-arach','Арахноидальная киста · три плоскости',['arach-ax','arach-cor','arach-sag']],['stage7-epid','Эпидермоид · FLAIR и ДВИ',['epid-flair','epid-dwi']],['stage7-colloid','Коллоидная киста · T1 и T2',['colloid-t1','colloid-t2']],['stage7-rathke','Киста Ратке · две плоскости',['rathke-t1','rathke-t2']]];
 const groups=specs.map(([id,title,ids])=>{const parts=ids.map(i=>cases.find(c=>c.id===i));if(parts.some(p=>!p||p.source!==parts[0].source))throw Error('Panel attribution mismatch '+id);return {...parts[0],id,title,note:[...new Set(parts.map(x=>x.note))].join(' '),panels:parts.flatMap(x=>x.panels)};});
 return [...groups,...cases];}
 return cases;
}
export function stage7Conditions(page,conditions,cases){
 if(page===A)return [...conditions,{id:'parkinson',title:'Атипичный паркинсонизм · MSA / PSP',reference:'<h3>Мультисистемная атрофия и прогрессирующий надъядерный паралич</h3><p>Оценить скорлупу, мост, мозжечок, средний мозг и верхние мозжечковые ножки. Изолированный симптом и нормальная МРТ не устанавливают и не исключают диагноз. Сопоставить с клиникой.</p>'}];
 return conditions;
}
const reports={
 'stage7-msa':['На T2/FLAIR в опубликованном примере представлены изменения скорлупы.','Изменения при мультисистемной атрофии с паркинсонизмом по данным авторов; изолированный МР-признак неспецифичен.'],
 'stage7-psp':['Уменьшение объёма среднего мозга на сагиттальном T1 и аксиальные изменения контура покрышки.','Паттерн прогрессирующего надъядерного паралича по опубликованному случаю.'],
 nph:['Вентрикуломегалия с расширенными сильвиевыми пространствами и тесными бороздами высокой конвекситальной поверхности.','МР-паттерн DESH, поддерживающий подозрение на нормотензивную гидроцефалию при соответствующей клинике.'],
 exvacuo:['Расширение боковых желудочков и корковых ликворных пространств, каллозальный угол относительно широкий.','Паттерн расширения ликворных пространств ex vacuo по опубликованному примеру.'],
 aqueduct1:['Расширение желудочков проксимальнее водопровода, расширение карманов III желудочка.','Признаки обструктивной гидроцефалии на уровне водопровода в источнике.'],
 aqueduct2:['Представлен другой пример акведуктальной обструкции на сагиттальной высокоразрешающей T2.','Обструктивная гидроцефалия в опубликованном наблюдении; уточнить уровень и причину по полной серии.'],
 edema0:['Вентрикуломегалия без выраженного перивентрикулярного отёка в данном кадре.','Гидроцефалия в опубликованном примере; компенсацию определять с учётом клиники и динамики.'],
 edema1:['Вентрикуломегалия с перивентрикулярным повышением FLAIR-сигнала.','Гидроцефалия с интерстициальным отёком по данным авторов; при клиническом ухудшении результат требует срочной оценки.'],
 edema2:['Перивентрикулярные гиперинтенсивные шапочки на FLAIR.','Неспецифический перивентрикулярный сигнал в отдельном примере, не доказательство декомпенсации.'],
 'stage7-arach':['Крупная экстрааксиальная ликвороподобная полость в левой передней/средней черепной ямке с масс-эффектом.','Арахноидальная киста по данным источника. Размеры и воздействие на соседние структуры оценивать по полной серии.'],
 'stage7-epid':['Супра-/параселлярная кистозная структура слева с высоким сигналом на ДВИ.','Эпидермоид по данным источника; для подтверждения ограничения сопоставить ИКД, которого в наборе нет.'],
 'stage7-colloid':['T1-гиперинтенсивное и T2-гипоинтенсивное образование у передневерхнего отдела III желудочка; желудочки расширены.','Коллоидная киста по публикации; оценить отверстия Монро и признаки обструкции.'],
 'stage7-rathke':['Кистозное образование селлярной области с внутрикистозным узелком.','Киста кармана Ратке по данным источника; оценить хиазму и гипофиз.'],
 'exp34-pineal-cyst':['Кистозное образование пинеальной области с тонким периферическим усилением и компрессией водопровода; расширение желудочков.','Пинеальная киста с гидроцефалией в публикации.'],
 'exp34-lipoma':['T1-гиперинтенсивное образование пинеальной области с подавлением сигнала на жироподавленной серии.','Пинеальная липома по данным источника.'],
 'dermoid-rupture':['T1-яркие капли содержимого в бороздах, соответствующие диссеминированному жировому компоненту по данным авторов.','Разрыв дермоидной кисты в опубликованном наблюдении; оценить сопутствующие осложнения.'],
 porencephaly:['Ликвороподобная полость слева затылочно, сообщающаяся с желудочком.','Порэнцефалическая полость в источнике.'],
 'exp34-pvs':['Ликворные пространства передней височной области с окружающими изменениями; по источнику стабильны три года.','Расширенные периваскулярные пространства в опубликованном примере.'],
 'exp34-import-rathke':['Супраселлярная киста с внутрикистозным неусиливающимся узелком, воронка смещена влево.','Киста Ратке по опубликованному случаю.'],
 'chiari-1':['Асимметричное каудальное положение миндалин мозжечка; по публикации максимальное опущение 19 мм относительно линии Мак-Рея. Небольшая сирингомиелическая полость.','Мальформация Киари I с сиринксом в опубликованном наблюдении.'],
 'chiari-15a':['По авторам миндалины ниже линии Мак-Рея на 7 мм, obex на 3 мм; представлен сиринкс.','Мальформация Киари 1,5 по классификации авторов.'],
 'chiari-15b':['По авторам миндалины и obex ниже линии Мак-Рея на 4 мм.','Киари 1,5 по классификации авторов; глубина эктопии не заменяет оценку ствола.'],
 'chiari-sih':['Диффузное пахименингеальное усиление и каудальное смещение структур мозга; после устранения утечки восстановление ликворных пространств перед стволом.','Спонтанная внутричерепная гипотензия в опубликованном наблюдении.'],
 'chiari-iih-11':['Опущение миндалин и пустое седло на сагиттальной T2.','Косвенные признаки ВЧГ в опубликованном случае; неспецифичны.'],
 'chiari-iih-12':['Опущение миндалин, извитость зрительных нервов и расширение их ликворных влагалищ у одной пациентки.','Косвенные признаки ВЧГ в опубликованном случае; диагноз требует клинического подтверждения.']
};
export function stage7Report(page,entry){
 const id=({'stage7-sih':'chiari-sih','stage7-iih11':'chiari-iih-11','stage7-iih12':'chiari-iih-12'})[entry.id]||entry.id;
 if(reports[id])return reports[id];
 if(page===A&&['mta','gca','pa'].includes(entry.condition)){
  return [entry.note+' Оценка приведена по подписи авторов, а не повторному измерению одного кадра.',entry.title+'. Интерпретация зависит от возраста, распределения атрофии и клинического контекста.'];
 }
 return null;
}
export function stage7Anatomy(page,e){
 if(page===A&&e.condition==='parkinson')return e.id==='stage7-msa'?'putamen':'midbrain';
 if(page===A)return ({mta:'hippocampus',pa:'parietal',gca:e.id==='gca2'?'frontal':e.id==='gca3'?'temporal':null})[e.condition];
 if(page===H)return ['nph','exvacuo','evans','angle'].includes(e.condition)?'lateral':e.condition==='obstruction'?'aqueduct':e.condition==='low'?'dura':e.condition==='high'?'optic':undefined;
 if(page===C)return ({rathke:'pituitary',colloid:'third',pineal:'pineal',fat:e.id==='exp34-lipoma'?'pineal':null,pvs:'temporal',porencephaly:null,arachnoid:'temporal',mega:'cisterna'})[e.condition];
 if(page===K)return e.id==='chiari-sih'?'dura':e.id==='chiari-iih-12'?'optic':'tonsil';
 return undefined;
}
export const stage7Related={
 [A]:[['Ликворные нарушения','csf-disorders.html'],['Болезнь мелких сосудов','small-vessel.html'],['Клинические сравнения нейродегенерации','brain-clinical299.html#parkinson']],
 [H]:[['Киари и приобретённая эктопия','chiari.html'],['Атрофия','atrophy.html'],['Кисты','brain-cysts.html']],
 [C]:[['Ликворные нарушения','csf-disorders.html'],['Селлярная область','sellar.html'],['Киари','chiari.html']],
 [K]:[['Ликворные нарушения','csf-disorders.html'],['Внутричерепная гипотензия','csf-disorders.html?condition306=low#neuro306'],['Внутричерепная гипертензия','csf-disorders.html?condition306=high#neuro306']]
};
export function stage7Practical(page,entry){
 if(page===A)return 'GE 1,5 Т: изотропная 3D T1 с корональными реконструкциями через гиппокампы, FLAIR, ДВИ/ИКД, SWAN. Шкалы MTA, GCA и Koedam оценивают морфологию, не этиологию. Сопоставлять с возрастом, клиникой и предыдущими исследованиями.';
 if(page===H)return 'GE 1,5 Т: 3D T1 для воспроизводимых реконструкций, T2/FLAIR и ДВИ; тонкая heavily T2 (FIESTA или 3D Cube) для водопровода. При НТГ оценить диспропорцию пространств, индекс Эванса и угол в стандартной плоскости. При подозрении на гипотензию — оценить постконтрастную 3D T1 и спинальный отдел по клинической задаче. МРТ не измеряет давление напрямую.';
 if(page===K)return 'GE 1,5 Т: срединный и парасагиттальные T1/T2, корональная реконструкция для асимметрии, T2 шейного отдела и при необходимости остальных отделов спинного мозга. Измерять перпендикулярно Мак-Рею, оценивать тесноту, obex, сиринкс и приобретённое опущение; не ставить диагноз только по мм.';
 return 'GE 1,5 Т: T1, T2, FLAIR, ДВИ/ИКД; при подозрении на жир — подавление жира/Dixon, при показаниях контрастная T1. Тонкие T2 для цистерн, водопровода и отверстий Монро. Оценивать локализацию, содержимое, стенку, узел, масс-эффект и ликворные пути.';
}
const glyphs={
 mta:['#c8a5f1','<ellipse cx="13" cy="30" rx="7" ry="5"/><ellipse cx="35" cy="30" rx="7" ry="5"/><path d="M8 18q9-9 12 5m20-5q-9-9-12 5M24 5v34"/>','Гиппокампы, хориоидальные щели и височные рога.'],
 gca:['#b7d5f3','<path d="M8 37Q1 15 15 10l4 16 5-19 5 19 4-16Q47 15 40 37" stroke-width="3"/>','Ширина борозд и объём извилин.'],
 pa:['#c6b4ef','<path d="M24 7v34M21 9Q4 7 6 28q4 12 15 11M27 9q17-2 15 19-4 12-15 11"/><path d="M9 25l9 8m21-8-9 8" stroke-width="5"/>','Задняя поясная, предклинье и теменная кора.'],
 parkinson:['#f5c389','<path d="M15 7h18l-3 17 7 9-8 8H19l-8-8 7-9z"/><path d="M18 17h12"/><circle cx="24" cy="32" r="5"/>','Морфология среднего мозга, моста и глубоких ядер.'],
 ad:['#f2a8c4','<ellipse cx="15" cy="32" rx="7" ry="5"/><ellipse cx="33" cy="32" rx="7" ry="5"/><path d="M9 11l12 7m18-7-12 7"/>','Медиально-височные и задние отделы; паттерн не этиологический диагноз.'],
 ftld:['#efad8a','<path d="M24 7v34M20 12q-16-11-14 12 1 16 14 15M28 12q16-11 14 12-1 16-14 15"/><path d="M10 11l9 9m19-9-9 9" stroke-width="5"/>','Лобные и передние височные отделы.'],
 vascular:['#87c8e9','<path d="M24 7v34M10 12l8 10-6 12m26-22-8 10 6 12"/><circle cx="17" cy="31" r="3"/><circle cx="31" cy="17" r="3"/>','Сосудистые повреждения оцениваются вместе с атрофией.'],
 nph:['#7ecbe9','<path d="M9 10Q24 4 39 10M8 32l8-9-2-11m26 20-8-9 2-11M5 28l5 7m33-7-5 7" stroke-width="4"/>','Диспропорция: тесные верхние борозды, расширенные желудочки и сильвиевы щели.'],
 exvacuo:['#a9bded','<path d="M7 8l7 7m10-9v9m17-7-7 7M9 29l9-9-3-9m24 18-9-9 3-9M8 39l8-7m24 7-8-7" stroke-width="3"/>','Сочетанное расширение борозд и желудочков.'],
 obstruction:['#81cfe9','<path d="M12 8h24l-3 16H15zM24 24v7m0 5v7"/><path d="M19 32h10" stroke="#f3ac93" stroke-width="4"/>','Расширение выше уровня блока; схема водопровода.'],
 communicating:['#9bc9f2','<path d="M10 8h28l-6 19-8 10-8-10zM6 40q18 8 36 0"/>','Расширение ликворных пространств; исключить локальный блок.'],
 evans:['#f1cd87','<ellipse cx="24" cy="24" rx="20" ry="16"/><path d="M15 17l9 9 9-9M6 28h36m-27-11h18"/>','A — максимальная ширина передних рогов; B — внутренний диаметр черепа на том же срезе.'],
 angle:['#e8c77d','<path d="M10 12l14 23 14-23M16 22q8-7 16 0"/><circle cx="24" cy="35" r="2"/>','COR через заднюю комиссуру перпендикулярно линии AC–PC.'],
 low:['#a6b9f1','<path d="M6 12Q24 1 42 12l-6 20H12Z"/><path d="M24 13v29m-7-7 7 7 7-7" stroke-width="4"/>','Каудальное смещение мозга, оболочки и венозные признаки.'],
 high:['#b8a6ed','<circle cx="14" cy="17" r="9"/><circle cx="34" cy="17" r="9"/><path d="M9 25l10 15m20-15L29 40" stroke-width="4"/>','Косвенные орбитальные признаки; давление по МРТ не измеряется.'],
 chiari:['#edbb82','<path d="M7 27h34M11 6q12 2 12 15v17l-6-8M31 8v34" stroke-width="3"/>','Линия Мак-Рея, положение миндалин и краниовертебральный переход.'],
 chiari15:['#edab90','<path d="M7 24h34M14 7q11 6 9 15v17M31 7v34"/><circle cx="31" cy="31" r="3"/>','Отдельно оценивают миндалины и obex.'],
 measure:['#f5ce75','<path d="M5 15l38 6M24 18l-4 25m0-5 8 1"/><circle cx="5" cy="15" r="2"/><circle cx="43" cy="21" r="2"/>','Перпендикуляр к линии Мак-Рея, а не вертикаль экрана.'],
 mimics:['#c1a7ec','<path d="M5 17h38M12 6l8 12 3 21m12-33-8 14 3 19" stroke-width="3"/>','Первичное и приобретённое опущение требуют различения.']
};
const cysts={arachnoid:['#9ad5ed','<path d="M6 9Q34 0 42 24Q34 47 6 39Q20 24 6 9Z"/>','Внеаксиальная полость, оттесняет кору.'],pineal:['#b8b3eb','<path d="M8 12h24l-8 12v15"/><circle cx="32" cy="21" r="7"/>','Пинеальная область рядом с водопроводом.'],pvs:['#7cd4ca','<path d="M14 5v38M32 5v38"/><circle cx="14" cy="15" r="6"/><circle cx="32" cy="29" r="7"/>','Ликворные пространства по ходу сосудов.'],fissure:['#a3caed','<ellipse cx="24" cy="32" rx="13" ry="6"/><ellipse cx="24" cy="19" rx="10" ry="5"/>','Хориоидальная щель над гиппокампом.'],mega:['#92c7ed','<path d="M10 9q16-12 28 8l-8 13H14Z"/><path d="M6 33q18 15 36 0"/>','Ретроцеребеллярное ликворное пространство; оценивать червь и масс-эффект.'],epidermoid:['#abdbec','<path d="M7 24q-4-12 9-13 5-10 14 0 17-3 11 13 5 13-12 12-10 9-15-1-10 3-7-11Z"/>','Дольчатая полость, сопоставить FLAIR, ДВИ и ИКД.'],colloid:['#e4c981','<path d="M9 8l15 14L39 8M24 22v20"/><circle cx="24" cy="17" r="7" fill="currentColor" fill-opacity=".4"/>','Передневерхний отдел III желудочка и отверстия Монро.'],dermoid:['#efbd84','<circle cx="20" cy="25" r="12"/><circle cx="34" cy="9" r="3"/><circle cx="39" cy="19" r="2"/>','Жировой компонент и возможные диссеминированные капли.'],neuroglial:['#a6d0ed','<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="9"/>','Внутримозговая гладкая полость.'],porencephaly:['#a8c9ed','<path d="M10 9h15l-2 17 15 13H12l8-13z"/>','Полость на месте утраченной ткани, возможна связь с желудочком.'],rathke:['#b5b0ed','<path d="M10 17v20h28V17M10 37h28"/><ellipse cx="24" cy="22" rx="11" ry="8"/><circle cx="25" cy="25" r="3"/>','Селлярная киста и условный внутрикистозный узел.'],fat:['#efc982','<circle cx="24" cy="24" r="15" fill="currentColor" fill-opacity=".3"/><path d="M14 24h20m-10-10v20"/>','Сопоставить нативную T1 с подавлением жира.']};
function glyph(id,page){return (page===C?cysts[id]:glyphs[id])||glyphs.mimics;}
export function stage7Icon(id,page){const [color,marks]=glyph(id,page);return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" color="'+color+'"><rect width="48" height="48" rx="8" fill="#17232f"/><g fill="none" stroke="'+color+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+marks+'</g></svg>');}
// Educational diagrams: labels and orientation, not synthetic MR images.
const svgData=body=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="250" viewBox="0 0 420 250"><rect width="420" height="250" rx="12" fill="#15232f"/><g fill="#e8f1f7" font-family="sans-serif" font-size="13">'+body+'</g></svg>');
const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+t+'</text>';
function detailedScheme(page,id,entry){
 if(page===A&&id==='mta'){
  const match=entry?.phase?.match(/(\d)\/(\d)/),grades=match?[Number(match[1]),Number(match[2])]:[1,3];
  let body=txt(210,23,'Условная корональная схема · MTA');
  for(const [n,g] of grades.entries()){
   const x=n?305:115;
   body+='<path d="M'+(x-70)+' 115Q'+(x-70)+' 45 '+x+' 57Q'+(x+70)+' 45 '+(x+70)+' 115v68H'+(x-70)+'Z" fill="#425667" stroke="#91a8ba"/>';
   body+='<path d="M'+(x-40)+' 101Q'+x+' '+(65-g*3)+' '+(x+40)+' 101L'+(x+35)+' '+(116+g*6)+'Q'+x+' '+(137+g*4)+' '+(x-35)+' '+(116+g*6)+'Z" fill="#82d0ed"/>';
   body+='<ellipse cx="'+x+'" cy="'+(141+g*3)+'" rx="'+(35-g*3)+'" ry="'+(24-g*3)+'" fill="#d3a6ed" stroke="#f0dafa"/>';
   body+=txt(x,205,(n?'Слева':'Справа')+' · MTA '+g);
  }
  body+= '<circle cx="70" cy="230" r="6" fill="#82d0ed"/>'+txt(138,234,'Ликворные щели')+'<circle cx="251" cy="230" r="6" fill="#d3a6ed"/>'+txt(312,234,'Гиппокамп');
  return svgData(body);
 }
 if(page===A&&['gca','pa'].includes(id)){
  const grade=Number(entry?.id?.match(/(\d)$/)?.[1]??2),gap=grade*7+4;
  let body=txt(210,24,id==='gca'?'Корковая атрофия · условная схема':'Задняя атрофия · условная схема');
  for(let j=0;j<4;j++){const x=65+j*84;body+='<path d="M'+(x-28+gap/2)+' 160V100q'+(28-gap/2)+' -48 '+(56-gap)+' 0v60" fill="#9bb0c8" stroke="#d6e4ee" stroke-width="2"/>';}
  body+='<path d="M47 179h326" stroke="#82d0ed" stroke-width="5" stroke-dasharray="5 6"/>'+txt(210,201,'Увеличение ликворных промежутков')+txt(210,224,'Степень '+grade+' · не измерение');
  return svgData(body);
 }
 if(page===K&&['chiari','chiari15','measure','mimics'].includes(id)){
  const body=txt(210,22,'Сагиттальная условная схема')+'<path d="M38 50Q120 33 180 58Q225 96 178 154L146 173Q95 174 46 143Z" fill="#536b7b" stroke="#a6bbca"/><path d="M235 61Q207 109 217 143L238 219H267L253 148Q244 124 271 86Z" fill="#8496aa" stroke="#ced7e0"/><path d="M155 143Q183 142 186 165L174 199Q151 187 151 165Z" fill="#d4a8ec" stroke="#f1d4ff"/><path d="M115 184L290 163" stroke="#8bd7f3" stroke-width="3"/><circle cx="115" cy="184" r="4" fill="#8bd7f3"/><circle cx="290" cy="163" r="4" fill="#8bd7f3"/><path d="M172 198L169 177L181 176L182 187" fill="none" stroke="#f6cb7e" stroke-width="2.5"/>'+txt(85,204,'Opisthion')+txt(322,155,'Basion')+txt(312,201,'Мак-Рей')+txt(104,123,'Мозжечок')+txt(320,87,'Ствол')+'<path d="M283 89l-30 16M125 121l28 23" stroke="#ccd9e5" fill="none"/>'+txt(210,236,'Перпендикуляр до нижнего полюса миндалины');
  return svgData(body);
 }
 return null;
}
export function appendStage7Scheme(parent,page,entry,condition){
 const id=entry?.condition||condition;if(id==='all')return false;
 const figure=document.createElement('figure'),img=document.createElement('img'),caption=document.createElement('figcaption');
 const detail=detailedScheme(page,id,entry);img.src=detail||stage7Icon(id,page);img.alt='Условная схема';figure.className='whiteMatterScheme';img.width=detail?420:180;img.height=detail?250:180;img.style.maxWidth=detail?'100%':'180px';img.style.objectFit='contain';img.style.margin='auto';
 caption.textContent=glyph(id,page)[2]+' Условная схема, не МРТ и не сегментация.';figure.append(img,caption);parent.append(figure);return true;
}
