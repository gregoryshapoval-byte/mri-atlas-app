// Curated longitudinal panel maps: no inferred scan dates, no image registration.
export const isFollowupPage=page=>page==='glioma-followup'||page==='brain-metastases-followup';
export const followupGroups=[
 {id:'asl-tumor-series',condition:'recurrence',title:'После СРХ · жизнеспособная опухоль · 8 дней',ids:['asl-00','asl-01','asl-02','asl-03'],source:'https://doi.org/10.1093/noajnl/vdaf091'},
 {id:'asl-necrosis-series',condition:'necrosis',title:'После СРХ · лучевой некроз · 799 дней',ids:['asl-10','asl-11','asl-12','asl-13'],source:'https://doi.org/10.1093/noajnl/vdaf091'},
 {id:'cbv-progression-series',condition:'comparison',conditions:['recurrence'],title:'На иммунотерапии · прогрессирование · 1 год',ids:['cbv-00','cbv-01','cbv-02'],source:'https://doi.org/10.1186/s13244-025-02125-z'},
 {id:'cbv-treatment-series',condition:'comparison',title:'На иммунотерапии · постлечебные изменения · 5 месяцев',ids:['cbv-10','cbv-11','cbv-12'],source:'https://doi.org/10.1186/s13244-025-02125-z'}
];
const panel=(file,label,note)=>({file:'neuro353/'+file+'.webp',label,note,modality:'MRI'});
const histology=(id,condition,title,source,authors,note,panels)=>({
 id,condition,title,source,authors,note,panels,phase:'Одно контрольное исследование · сроки на панелях не указаны',
 license:'CC BY 4.0 · ранее выделенные панели оригинала',license_url:'https://creativecommons.org/licenses/by/4.0/',
 trap:'Гистологический исход относится к опубликованному наблюдению. Отдельная МР-карта не определяет исход нового случая.'
});
const gliomaDOI='https://doi.org/10.3390/diagnostics12030718';
const metsDOI='https://doi.org/10.1007/s11060-026-05761-7';
export const histologyCases={
 'glioma-followup':[
 histology('hist-glioma-necrosis','necrosis','Лучевой некроз · подтверждён гистологически',gliomaDOI,'Jajodia et al., 2022 · рис. 1A–E','Краевое узловое усиление с фокусами сниженного ИКД, без повышенной перфузии по авторам.',[
 panel('glioma-1-4','D · T1 после контраста · аксиально','Узловое усиление у края послеоперационной полости.'),
 panel('glioma-1-1','A · FLAIR · аксиально','Перифокальный отёк.'),
 panel('glioma-1-2','B · ДВИ · аксиально','Фокусы высокого сигнала.'),
 panel('glioma-1-3','C · ИКД · аксиально','Фокусы сниженного ИКД.'),
 panel('glioma-1-5','E · Перфузия · аксиально','Повышение перфузии авторами не описано.')]),
 histology('hist-glioma-recurrence','progression','Рецидив глиомы · подтверждён гистологически',gliomaDOI,'Jajodia et al., 2022 · рис. 1F–J','Неоднородное усиление и участки повышенной перфузии; гистологически рецидив опухоли.',[
 panel('glioma-2-4','I · T1 после контраста · аксиально','Новое неоднородное усиление.'),
 panel('glioma-2-1','F · FLAIR · аксиально','Выраженный перифокальный отёк.'),
 panel('glioma-2-2','G · ДВИ · аксиально','Точечные фокусы ограничения диффузии по авторам.'),
 panel('glioma-2-3','H · ИКД · аксиально','Карта того же исследования.'),
 panel('glioma-2-5','J · Перфузия · аксиально','Участки повышенной перфузии.')])
 ],
 'brain-metastases-followup':[
 histology('hist-mets-necrosis','necrosis','После СРХ · гистологически подтверждённый некроз',metsDOI,'Park et al., 2026 · рис. 2A','Левовисочный очаг, аденокарцинома лёгкого, 67 лет; гистология — лучевой некроз.',[
 panel('radnec-1','T1 после контраста · аксиально','Левовисочный очаг после СРХ.'),
 panel('radnec-2','CBV · аксиально','Гиперваскулярная часть минимальна по авторам.'),
 panel('radnec-3','ИКД · аксиально','Карта того же очага.')]),
 histology('hist-mets-recurrence','recurrence','После СРХ · гистологически подтверждённый рецидив',metsDOI,'Park et al., 2026 · рис. 3A','Левовисочный очаг, рак молочной железы, 58 лет; гистология — рецидив.',[
 panel('recmets-1','T1 после контраста · аксиально','Левовисочный очаг после СРХ.'),
 panel('recmets-2','CBV · аксиально','Гиперваскулярный компонент.'),
 panel('recmets-3','ИКД · аксиально','Карта того же очага.')])
 ]
};
export function buildFollowupCases(page,cases){
 const groups=page==='brain-metastases-followup'?followupGroups.map(g=>{
  const members=g.ids.map(id=>cases.find(c=>c.id===id));
  if(members.some(c=>!c||c.source!==g.source))return null;
  return {...members[0],id:g.id,condition:g.condition,conditions:g.conditions||[],title:g.title,oldAnchor:undefined,
    phase:'Один пациент · несколько контрольных дат',panels:members.flatMap(m=>m.panels.map(p=>({...p,label:m.phase.split(' · ')[0]+' · '+p.label}))),
    trap:'Срок и исход относятся к этому опубликованному случаю, а не к универсальному критерию ответа.'};
 }).filter(Boolean):[];
 const phases={
  pseudo:'До операции → около 4 недель после ХЛТ → 6 месяцев',
  progression:'После операции → около 4 недель после ХЛТ → 6 месяцев',
  'completion-radiation-necrosis':'Через 26 месяцев после лечения · позднее исследование',
  'completion-mixed':'Через 3 года после лечения · разные участки, не временная динамика',
  'completion-pseudoresponse':'До терапии → после 6 циклов бевацизумаба',
  'completion-postop-ischemia':'Послеоперационный период · точные интервалы серий не указаны',
  'completion-bevacizumab-necrosis':'На фоне бевацизумаба · точный срок не указан',
  'completion-resection-baseline':'До операции → интраоперационно → после операции'
 };
 const original=cases.map(c=>{
  const g=followupGroups.find(g=>g.ids.includes(c.id));
  if(page==='brain-metastases-followup'&&g&&groups.some(x=>x.id===g.id)){
    return {...c,title:'Отдельный кадр · '+c.title,canonicalLink:'brain-metastases-followup.html?case306='+g.id+'&panel306='+(g.ids.indexOf(c.id)+1)+'#neuro306',canonicalLabel:'Вся серия этого пациента'};
  }
  return phases[c.id]?{...c,phase:phases[c.id]}:c;
 });
 return [...groups,...(histologyCases[page]||[]),...original];
}
const pair=(name,items)=>({name,items});
const t1='T1 после контраста';
const time=(index,label)=>({index,label});
export const timelines={
 pseudo:{kind:'Динамика одного пациента',context:'Правая глубокая теменная область. Дооперационный снимок — контекст, а не формальная исходная точка RANO 2.0. В источнике уменьшение усиления на шестимесячном контроле.',pairs:[
 pair(t1,[time(1,'Около 4 недель после ХЛТ'),time(5,'Контроль через 6 месяцев')])],stages:[time(0,'До операции'),time(1,'Около 4 недель после ХЛТ'),time(5,'Контроль через 6 месяцев')]},
 progression:{kind:'Динамика одного пациента',context:'После правой лобно-теменной резекции. Раннее усиление после химиолучевой терапии нарастало при последующем наблюдении.',pairs:[
 pair(t1,[time(1,'Около 4 недель после ХЛТ'),time(5,'Контроль через 6 месяцев')])],stages:[time(0,'Сразу после операции'),time(1,'Около 4 недель после ХЛТ'),time(5,'Контроль через 6 месяцев')]},
 'completion-pseudoresponse':{kind:'До / после антиангиогенной терапии',context:'Снижение усиления и отёка после шести циклов бевацизумаба при сохраняющихся изменениях T2. Не приравнивать снижение усиления к исчезновению опухоли.',pairs:[
 pair(t1,[time(1,'До бевацизумаба'),time(3,'После 6 циклов')]),pair('T2',[time(0,'До бевацизумаба'),time(2,'После 6 циклов')])],stages:[time(1,'До терапии'),time(3,'После 6 циклов')]},
 'completion-resection-baseline':{kind:'Этапы операции · один пациент',context:'В источнике остаток на интраоперационной серии был дополнительно удалён. Это не формальный контроль ответа по RANO.',pairs:[pair('T2 · три этапа',[time(0,'До операции'),time(1,'Во время операции'),time(2,'После операции')])],stages:[time(0,'До операции'),time(1,'Интраоперационно'),time(2,'После операции')]},
 'completion-mixed':{kind:'Разные участки одного пациента',context:'Через три года после лечения; гистологически некроз в ложе и опухолевый рецидив каудальнее. Это пространственное сравнение, не до/после.',pairs:[
 pair(t1,[time(0,'Участок некроза'),time(2,'Каудальный опухолевый участок')]),pair('Перфузия',[time(1,'Участок некроза'),time(3,'Опухолевый участок')])],stages:[time(0,'Некроз'),time(2,'Рецидив')]},
 'asl-tumor-series':{kind:'Динамика одного пациента',context:'Правовисочный метастаз рака тимуса у женщины 65 лет. При увеличении очага через 8 дней после СРХ высокий CBF; после резекции — жизнеспособная опухоль. Это ранняя контрольная МРТ по клиническим показаниям, не нормативный срок.',pairs:[
 pair(t1,[time(0,'До СРХ'),time(2,'8 дней после СРХ')]),pair('ASL · CBF',[time(1,'До СРХ'),time(3,'8 дней после СРХ')])],stages:[time(0,'До СРХ'),time(2,'Через 8 дней')]},
 'asl-necrosis-series':{kind:'Динамика одного пациента',context:'Левотеменной метастаз рака молочной железы у женщины 42 лет. При росте очага через 799 дней после СРХ CBF снизился; гистология подтвердила некроз.',pairs:[
 pair(t1,[time(0,'До СРХ'),time(2,'799 дней после СРХ')]),pair('ASL · CBF',[time(1,'До СРХ'),time(3,'799 дней после СРХ')])],stages:[time(0,'До СРХ'),time(2,'Через 799 дней')]},
 'cbv-progression-series':{kind:'Динамика одного пациента',context:'Метастаз немелкоклеточного рака лёгкого на фоне пембролизумаба; увеличившийся затылочный очаг с повышенным CBV на позднем исследовании, прогрессирование по источнику.',pairs:[pair(t1,[time(0,'Исходное исследование'),time(1,'Через 1 год')])],stages:[time(0,'Исходно'),time(1,'Через 1 год'),time(2,'Карта CBV · через 1 год')]},
 'cbv-treatment-series':{kind:'Динамика одного пациента',context:'Другой пациент с метастазом немелкоклеточного рака лёгкого на пембролизумабе; увеличившийся мозжечковый очаг без выраженного повышения CBV, постлечебные изменения по источнику.',pairs:[pair(t1,[time(0,'Исходное исследование'),time(1,'Через 5 месяцев')])],stages:[time(0,'Исходно'),time(1,'Через 5 месяцев'),time(2,'Карта CBV · через 5 месяцев')]}
};
export const followupReports={
 pseudo:['На раннем постлучевом исследовании увеличение зоны контрастного усиления в правой глубокой теменной области, ИКД в представленном участке повышен, относительный объём крови невысокий. Через 6 месяцев объём усиления уменьшился.','Динамика по опубликованным исследованиям соответствует псевдопрогрессированию. На раннем контрольном исследовании такой вывод оставался предварительным.'],
 progression:['После резекции правой лобно-теменной глиобластомы на ранней постлучевой МРТ нарастание усиливающейся ткани с фокусами сниженного ИКД и повышенной перфузии. На шестимесячной МРТ дальнейшее увеличение усиливающегося компонента.','МР-динамика в опубликованном наблюдении соответствует прогрессированию опухоли.'],
 'completion-radiation-necrosis':['Через 26 месяцев после лечения появились контрастирующиеся очаги с перифокальным отёком в зоне облучения, с низкой перфузией по представленной карте.','Находки больше соответствуют постлучевым изменениям; в публикации расценены как лучевой некроз. По одному исследованию жизнеспособная опухоль не исключается.'],
 'completion-mixed':['В зоне резекции и каудальнее отмечаются различные контрастирующиеся участки с неодинаковой перфузией: сниженной в ложе и повышенной каудальнее.','Смешанная картина: лучевой некроз и жизнеспособная опухолевая ткань, в данном опубликованном случае подтверждены гистологически.'],
 'completion-pseudoresponse':['После шести циклов бевацизумаба уменьшились контрастное усиление и отёк; сохраняется патологический сигнал на T2.','Снижение усиления не равно полной регрессии опухоли; в источнике описан псевдоответ.'],
 'completion-postop-ischemia':['По краю резекционной полости ограничение диффузии с низким ИКД и усиление в соответствующей зоне на постконтрастной Т1.','Изменения сопоставлять с ранней послеоперационной диффузией; опубликованный пример представляет краевое ишемическое повреждение.'],
 'completion-bevacizumab-necrosis':['Участок выраженного ограничения диффузии без усиления в зоне лечения на фоне неоднородного T2-сигнала.','В источнике изменения расценены как коагуляционный некроз на фоне бевацизумаба. Рестрикция сама по себе не доказывает рецидив.'],
 'completion-resection-baseline':['На предоперационной T2 видна опухолевая ткань; на интраоперационной серии сохраняется остаточный участок, после дополнительной резекции — резекционная полость.','По опубликованным этапам определяется послеоперационная зона после дополнительного удаления остаточной ткани. Оценка формального ответа по этим кадрам не выполняется.'],
 'asl-tumor-series':['До СРХ правовисочный усиливающийся очаг. Через 8 дней он увеличился, на карте ASL сохраняется высокий и более выраженный CBF.','Картина повышает подозрение на сохраняющуюся опухолевую ткань; в опубликованном случае опухоль подтверждена гистологически.'],
 'asl-necrosis-series':['До СРХ левотеменной усиливающийся очаг. Через 799 дней увеличился в размерах, CBF снизился.','Постлучевые изменения вероятны; в опубликованном случае подтверждён лучевой некроз.'],
 'cbv-progression-series':['Через год затылочный контрастирующийся очаг увеличился; на карте перфузии повышен CBV.','В источнике динамика расценена как прогрессирование. Изображения не позволяют самостоятельно установить формальную категорию RANO-BM.'],
 'cbv-treatment-series':['Через пять месяцев мозжечковый усиливающийся очаг увеличился, без значимого повышения CBV по представленной карте.','В источнике изменения расценены как лечебный эффект. При новом наблюдении необходимы клинический контекст и динамика.'],
 'hist-glioma-necrosis':['Узловое усиление у края послеоперационной полости, перифокальный отёк и фокусы сниженного ИКД без описанного повышения перфузии.','В опубликованном случае гистологически подтверждён лучевой некроз.'],
 'hist-glioma-recurrence':['Неоднородное усиление, выраженный перифокальный отёк, фокусы ограничения диффузии и повышения перфузии.','В опубликованном случае гистологически подтверждён опухолевый рецидив.'],
 'hist-mets-necrosis':['Усиливающийся левовисочный очаг после СРХ; гиперваскулярная часть на карте CBV минимальна по авторам.','В данном наблюдении гистологически подтверждён лучевой некроз.'],
 'hist-mets-recurrence':['Усиливающийся левовисочный очаг после СРХ, с гиперваскулярным компонентом на карте CBV.','В данном наблюдении гистологически подтверждён рецидив метастаза.']
};
const outcomes={
 'glioma-followup':[
 {title:'Псевдопрогрессирование / прогрессирование',ids:['pseudo','progression'],labels:['Псевдопрогрессирование · динамическое подтверждение','Прогрессирование · динамическое подтверждение'],choices:[['T1 + КУ · ранний контроль',1,1],['T1 + КУ · через 6 месяцев',5,5],['ИКД · ранний контроль',2,3],['Перфузия · ранний контроль',4,4]]},
 {title:'Лучевой некроз / рецидив · гистология',ids:['hist-glioma-necrosis','hist-glioma-recurrence'],labels:['Некроз · гистология','Рецидив · гистология'],choices:[['T1 + КУ',0,0],['FLAIR',1,1],['ДВИ',2,2],['ИКД',3,3],['Перфузия',4,4]]}],
 'brain-metastases-followup':[
 {title:'После СРХ · некроз / рецидив · гистология',ids:['hist-mets-necrosis','hist-mets-recurrence'],labels:['Некроз · гистология','Рецидив · гистология'],choices:[['T1 + КУ',0,0],['CBV',1,1],['ИКД',2,2]]},
 {title:'После СРХ · две разные динамики ASL',ids:['asl-necrosis-series','asl-tumor-series'],labels:['Некроз · 799 дней после СРХ','Опухоль · 8 дней после СРХ'],choices:[['T1 + КУ · до СРХ',0,0],['T1 + КУ · после СРХ',2,2],['ASL-CBF · после СРХ',3,3]]},
 {title:'На иммунотерапии · рост очага',ids:['cbv-treatment-series','cbv-progression-series'],labels:['Лечебные изменения · 5 месяцев','Прогрессирование · 1 год'],choices:[['T1 + КУ · исходно',0,0],['T1 + КУ · контроль',1,1],['CBV · контроль',2,2]]}]
};
export const outcomeGroups=outcomes;
const e=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn)=>{const b=e('button',text);b.type='button';b.onclick=fn;return b;};
function choices(items,render){
 const select=e('select');select.setAttribute('aria-label','Выбор сравниваемой последовательности');
 items.forEach((item,index)=>{const op=e('option',item);op.value=String(index);select.append(op);});
 select.onchange=()=>render(Number(select.value));return select;
}
export function makeFollowupTimeline(entry,figure,showPanel){
 const meta=timelines[entry.id];if(!meta)return null;
 const details=e('details',null,'followupCompare');details.append(e('summary',meta.kind+' · сопоставление'));
 details.append(e('p',meta.context));
 const stages=e('div',null,'tumorShortcuts');
 meta.stages.forEach(t=>stages.append(button(t.label,()=>showPanel(t.index))));details.append(stages);
 const grid=e('div',null,'followupPair');
 function render(index){const option=meta.pairs[index];grid.replaceChildren(...option.items.map(t=>{const box=e('section');box.append(e('h4',t.label),figure(entry.panels[t.index]));return box;}));}
 details.append(choices(meta.pairs.map(p=>p.name),render),grid);
 details.addEventListener('toggle',()=>{if(details.open&&!grid.childElementCount)render(0);});
 details.append(e('p','Сопоставлены опубликованные панели; геометрия, уровни срезов и шкалы могут различаться.','tumorMuted'));
 return details;
}
export function makeOutcomeComparison(page,cases,figure,openCase){
 const groups=outcomes[page];if(!groups)return null;
 const details=e('details',null,'followupCompare');details.id='followup-outcomes';
 details.append(e('summary','Сравнение исходов · два пациента'));
 details.append(e('p','Это отдельные пациенты, а не динамика одного очага. Оценивайте одноимённые серии вместе с исходными сроками. Шкалы перфузии разных исследований не сопоставляются количественно.','tumorMuted'));
 const control=e('select');control.setAttribute('aria-label','Выбор диагностического сравнения');
 groups.forEach((g,i)=>{const opt=e('option',g.title);opt.value=String(i);control.append(opt);});
 const series=e('div'),grid=e('div',null,'followupPair');
 function group(index){const g=groups[index];if(!g)return;const entries=g.ids.map(id=>cases.find(c=>c.id===id));if(entries.some(c=>!c)){grid.replaceChildren(e('p','Пример недоступен'));return;}
  function render(i){const row=g.choices[i];grid.replaceChildren(...entries.map((entry,n)=>{const item=e('section');item.append(e('h4',g.labels[n]),figure(entry.panels[row[n+1]]),button('Открыть этот кадр',()=>openCase(entry,row[n+1])),e('p',entry.authors||'Опубликованный пример','tumorMuted'));return item;}));}
  series.replaceChildren(choices(g.choices.map(x=>x[0]),render));render(0);
 }
 control.onchange=()=>group(Number(control.value));
 details.selectCase=id=>{
   const legacy=followupGroups.find(g=>g.ids.includes(id));
   const aliases={'completion-radiation-necrosis':'hist-glioma-necrosis','completion-mixed':'hist-glioma-recurrence'};
   const target=legacy?.id||aliases[id]||id;
   const index=groups.findIndex(g=>g.ids.includes(target));
   if(index>=0&&Number(control.value)!==index){
     control.value=String(index);if(details.open)group(index);else{grid.replaceChildren();series.replaceChildren();}
   }
 };
 details.append(control,series,grid);details.addEventListener('toggle',()=>{if(details.open&&!grid.childElementCount)group(Number(control.value));});
 return details;
}
