import {cases as original} from './prostate-real338-data.js';
import {buildPrimaryCases} from './prostate-primary-stage4.js';
import {postCases} from './prostate-post-stage5.js';
import {rectalCases,media} from './rectal-stage6-data.js';
import {newCases} from './rectal-post-data.js';
import {addedCases,addedLayouts} from './rectal-post-stage7-data.js';
import {layouts as postLayouts} from './rectal-post-layouts338.js';
import {layouts as rectLayouts} from './case-panel-layouts.js';
import {cases as peri} from './perianal-cases-data.js';
import {lessonCases,lessonLayouts} from './perianal-stage8-data.js';
import {layouts as periLayouts} from './perianal-panel-layouts.js';
import {bladderCases,urethraCases} from './urinary-stage9-data.js';
import {normalLevels} from './pelvis-stage10-data.js';

export const filters=[
 ['Контекст',[['primary','Без предшествующего лечения'],['rp','После простатэктомии'],['rt','После лучевой терапии простаты'],['adt','На фоне АДТ'],['crt','После ХЛТ прямой кишки / наблюдение'],['postop','После операции / вмешательства'],['fistula','Свищ / воспаление'],['other','Прочие находки']]],
 ['Локализация',[['pz','Периферическая зона'],['tz','Переходная зона'],['prostate','Простата / ложе / пузырьки'],['rectum','Прямая кишка / мезоректум'],['nodes','Лимфоузлы'],['anal','Сфинктеры / промежность'],['bladder','Мочевой пузырь'],['urethra','Уретра'],['testis','Яичко / придаток / мошонка'],['presacral','Пресакрально / крестец']]],
 ['T2',[['dark','Низкий T2-сигнал'],['liquid','Жидкостный / высокий T2']]],
 ['DWI / ADC',[['restriction','Высокий DWI + низкий ADC'],['dwi-high','Высокий DWI'],['dwi-low','Нет яркого DWI-очага']]],
 ['DCE / контрастирование',[['enhance','Очаговое усиление'],['no-enhance','Нет очагового усиления']]],
 ['Морфология',[['mass','Узел / солидный компонент'],['cyst','Кистозное образование'],['scar','Рубец / фиброз'],['invasion','Инвазия / выход за границу'],['tract','Ход / ветвь'],['collection','Полость / коллекция'],['stenosis','Стеноз'],['growth','Рост при наблюдении']]]
];
const signs=s=>s?s.split(' '):[];
const url=(page,params,hash)=>page+'?'+new URLSearchParams({pelvisOrigin:'male',fromNavigator11:'1',...params})+hash;
const row=(id,title,context,location,positive,negative,description,frames,dest,source)=>({id,title,context,location:signs(location),positive:signs(positive),negative:signs(negative),description,frames,dest,source:source|| (frames.length?'Сведения об источнике в карточке':'Учебный материал без подтверждённого клинического кадра')});
const frame=(file,label,method='МРТ',crop)=>({file,label,method,crop});
const other=/гистолог|макропрепарат|эндоскоп|(?:^|[ ·+/(])(?:ПЭТ|КТ|УЗИ)(?:$|[ ·+/),])|уретрограф|схема|фотограф/i;
const mr=/МРТ|[TТ][12]|STIR|DWI|ADC|DCE|FLAIR|МР[- ]/i;
const method=label=>/не МРТ|не изображение МРТ/i.test(label)?'Другой метод / схема':/разные (пациенты|примеры)|несколько пациентов/i.test(label)?'Смешанная / составная панель':other.test(label)?(mr.test(label)?'Смешанная / составная панель':'Другой метод / схема'):'МРТ';
const panel=(file,layout,p)=>frame(file,p.label,method(p.label),[layout.width,layout.height,...p.box]);
const direct=p=>frame(p.file,p.label||p.caption,p.method||method(p.label||p.caption||''));
const select=(arr,id)=>{const c=arr.find(x=>x.id===id);if(!c)throw Error('Нет карточки '+id);return c};
const prim=buildPrimaryCases(original);
export const cases=[];
function prostate(id,loc,pos,neg=''){
 const c=select(prim,id);cases.push(row('p-'+id,c.title,'primary',loc,pos,neg,c.sign||c.note,c.panels.map(direct),i=>url('prostate-cancer.html',{case338:id,frame:i},'#real338'),c.authors));
}
for(const [id,loc,pos,neg] of [
 ['PZ-1','pz prostate','',''],['PZ-3','pz prostate','',''],['PZ-4','pz prostate','',''],['PZ-5','pz prostate','',''],
 ['TZ-2','tz prostate','',''],['TZ-3','tz prostate','',''],['TZ-4','tz prostate','',''],['TZ-5','tz prostate','',''],
 ['normal-8','prostate','dark',''],['normal-9','prostate','dark',''],['esur-pz2','pz prostate','dark restriction dwi-high no-enhance','enhance'],
 ['esur-pz3','pz prostate','restriction dwi-high no-enhance mass','enhance'],['esur-pz4','pz prostate','restriction dwi-high enhance mass','no-enhance'],
 ['dce-upgrade','pz prostate','restriction dwi-high enhance','no-enhance'],['bph','tz prostate','mass restriction dwi-high enhance',''],['tz-cancer','tz prostate','mass restriction dwi-high enhance',''],
 ['diffuse-prostatitis','pz prostate','dark',''],['pz-cancer','pz prostate','mass dark restriction dwi-high',''],['focal-prostatitis','prostate','restriction dwi-high enhance',''],
 ['svi','prostate','invasion',''],['svi-hemorrhage','prostate','dark','']
])prostate(id,loc,pos,neg);
function post(id,pos,neg=''){
 const c=select(postCases,id),context=c.group==='rp'?'rp':c.group==='rt'?'rt':c.group==='adt'?'adt':'postop';
 // For longitudinal cases, only the post-treatment frames are indexed; original frame numbers retained.
 const start=id.startsWith('pirr-')?4:id==='rt-change'?4:id==='adt-response'?3:0;
 const frames=c.panels.map((p,i)=>({...direct(p),index:i})).slice(start);
 cases.push(row('pp-'+id,c.title,context,'prostate',pos,neg,c.sign||c.tip,frames,i=>url(c.group==='adt'?'prostate-adt.html':'prostate-recurrence.html',{case338:id,frame:i},'#real338'),c.authors));
}
for(const [id,p,n] of [['rp-scar','dark scar',''],['rp-anastomosis','mass enhance dwi-high',''],['pirr-6','enhance',''],['pirr-5','enhance restriction dwi-high',''],['rt-change','no-enhance','enhance'],['pirr-3','enhance restriction dwi-high',''],['adt-response','',''],['anastomotic-stenosis','scar stenosis',''],['lymphocele','',''],['hematoma','',''],['urinoma','',''],['abscess','','']])post(id,p,n);
function rect(id,loc,pos,neg=''){
 const c=select(rectalCases,id),m=media(c);cases.push(row('r-'+id,c.title,'primary',loc,pos,neg,c.finding,m.panels.map(p=>panel(m.path,m.layout,p)),i=>url('rectal-cancer.html',{case252:id,tab252:'cases',frame:i},'#cases'),'Сведения об источнике в карточке'));
}
for(const [id,loc,pos] of [['early-t1','rectum','mass'],['intramural-t2','rectum','mass'],['t3b-depth','rectum','invasion'],['t4b-vesicles','rectum prostate','invasion'],['t3d-mrf','rectum','invasion'],['low-ias','rectum anal',''],['low-eas','rectum anal',''],['lateral','rectum nodes','mass'],['reactive','rectum nodes','mass'],['deposit','rectum','mass'],['mucin-fatplane','rectum anal',''],['emvi-vessels','rectum','invasion']])rect(id,loc,pos);
function postRect(id,context,loc,pos,neg='',start=0){
 const c=[...newCases,...addedCases].find(c=>c.id===id)||select(rectalCases,id);
 const file=c.file.includes('/')?c.file:(newCases.includes(c)?'rectal-post-images/':'rectal-cases/')+c.file;
 const l=addedLayouts[file]||postLayouts[file]||rectLayouts[file];
 const frames=l.panels.map((p,i)=>({...panel(file,l,p),index:i})).slice(start);
 cases.push(row('rr-'+id,c.title,context,loc,pos,neg,c.finding,frames,i=>url('rectal-post-treatment.html',{postCase:id,frame:i},'#cases'),'Сведения об источнике в карточке'));
}
for(const [id,ctx,loc,p,n,start] of [
 ['complete','crt','rectum','scar dark','restriction',1],['residual-dwi','crt','rectum','restriction dwi-high','',1],
 ['comp-04','postop','rectum presacral','collection restriction dwi-high',''],['comp-05','postop','rectum presacral','tract',''],
 ['rec-07','postop','presacral','growth invasion mass','',1],['rec-10','postop','presacral','collection growth enhance',''],
 ['anatomy-15','postop','rectum presacral','scar dark',''],['ww-scar','crt','rectum','scar dark dwi-low','dwi-high',3],
 ['ww-node','crt','rectum nodes','dwi-low','dwi-high',3],['ww-deposits','crt','rectum','mass growth','',8]
])postRect(id,ctx,loc,p,n,start);
function fistula(id,pos,ctx='fistula'){
 const c=select([...peri,...lessonCases],id),file='perianal-cases/'+c.file,l=periLayouts[file]||lessonLayouts[file];
 cases.push(row('f-'+id,c.title,ctx,id==='aly-6'?'presacral anal':'anal',pos,'',c.finding,l.panels.map(p=>panel(file,l,p)),i=>url('perianal-cases.html',{case252:id,frame:i},'#cases'),'Сведения об источнике в карточке'));
}
for(const [id,p,ctx] of [['aly-1','tract'],['aly-2','collection'],['aly-3','tract'],['aly-4','tract'],['aly-5','tract'],['aly-6','tract'],['arkenbosch-1','collection','postop'],['arkenbosch-2','scar','postop'],['maps-26','tract'],['khanduri-5','tract collection'],['aggarwal-1','tract'],['aggarwal-3','tract'],['aggarwal-4','tract'],['zhao-2f','tract']])fistula(id,p,ctx);
for(const c of bladderCases){const pos=['vi4','vi5'].includes(c.id)?'mass invasion':c.id==='extra1dce'?'mass enhance':'mass';cases.push(row('b-'+c.id,c.title,'primary','bladder',pos,'',c.why,c.panels.map(direct),i=>url('virads.html',{urinaryCase:c.id,frame:i},'#examples'),c.source))}
for(const c of urethraCases){const pos=({stricture:'dark scar stenosis',trauma:'tract','anastomosis-scar':'scar dark',anastomosis:'scar stenosis','fistula-abscess':'collection'})[c.id];cases.push(row('u-'+c.id,c.title,c.id.includes('anastomosis')?'rp':'other','urethra',pos,'',c.why,c.panels.map(direct),i=>url('male-urethra.html',{urinaryCase:c.id,frame:i},'#examples'),c.source))}
for(const [id,title,pos,desc] of [
 ['epidermoid','Эпидермоидная киста яичка','cyst no-enhance','Мишеневидная структура с высоким центральным сигналом; центр не усиливается.'],
 ['spermatocele','Сперматоцеле','cyst','Образование придатка; сопоставьте с яичком и средостением.'],
 ['fibrous28','Фиброзная псевдоопухоль · случай 1','dark mass','Резко гипоинтенсивные паратестикулярные узлы.'],
 ['fibrous53','Фиброзная псевдоопухоль · случай 2','dark mass','Низкосигнальные паратестикулярные образования и гидроцеле.'],
 ['adenomatoid','Аденоматоидная опухоль придатка','dark mass','Узел сдавливает яичко, не внедряясь в паренхиму.'],
 ['leiomyoma','Лейомиома стенки мошонки','dark mass','Низкосигнальный узел связан с мясистой оболочкой.']
])cases.push(row('s-'+id,title,'other','testis',pos,'',desc,id==='epidermoid'?[frame('recovery305/epidermoid-0.jpg','A · T1'),frame('recovery305/epidermoid-1.jpg','B · T2'),frame('recovery305/epidermoid-2.jpg','C · T1 после контраста'),frame('recovery305/epidermoid-3.jpg','D · T1 после контраста')]:[frame('recovery305/'+id+'-0.jpg','T2 · исходная панель A')],i=>url('testis-benign.html',{testisCase:id,frame:i},'#case305-'+id),'Сведения об источнике в карточке'));
const pres=(id,title,pos,neg,desc,frames)=>cases.push(row('sac-'+id,title,'other','presacral',pos,neg,desc,frames,i=>url('presacral-masses.html',{presacralCase:id,frame:i},'#presacralCases'),'Сведения об источнике в карточке'));
pres('tailgut','Tailgut-киста','cyst liquid','','Жидкостное образование позади прямой кишки.',[frame('presacral-cases/tailgut.jpg','Сагиттальная T2','МРТ',[700,352,0,0,346,352])]);
pres('epidermoid','Ретроректальная эпидермоидная киста','cyst restriction dwi-high no-enhance','enhance','Тонкая стенка, рестрикция, нет усиления.',[frame('presacral-cases/epidermoid-t2.jpg','Аксиальная T2','МРТ',[800,395,0,0,429,395]),{...frame('presacral-cases/epidermoid-dwi-adc.jpg','DWI высокий сигнал','МРТ',[800,395,0,0,392,395]),index:2},{...frame('presacral-cases/epidermoid-dwi-adc.jpg','ADC снижен','МРТ',[800,395,392,0,408,395]),index:3}]);
pres('meningocele','Переднее крестцовое менингоцеле','cyst liquid','','Сообщение ликворного мешка с позвоночным каналом через передний дефект крестца.',[frame('presacral-cases/meningocele.jpg','Сагиттальная T2 · сообщение с позвоночным каналом','МРТ',[600,3123,0,13,600,746]),frame('presacral-cases/meningocele.jpg','Сагиттальная T1','МРТ',[600,3123,0,787,600,752]),frame('presacral-cases/meningocele.jpg','Сагиттальная T1 после контраста','МРТ',[600,3123,0,1562,600,752]),frame('presacral-cases/meningocele.jpg','Корональная T2','МРТ',[600,3123,0,2340,600,783])]);
pres('red-marrow','Красный костный мозг крестца','','','Снижение сигнала фокуса на opposed-phase; сопоставьте T1 in-phase и opposed-phase.',[frame('bone282/red-marrow-A.jpg','A · T1 GRE in-phase'),frame('bone282/red-marrow-B.jpg','B · T1 GRE opposed-phase')]);
export function normalLinks(c){
 const loc=c?.location||[],family=loc.includes('testis')?'testis':loc.includes('presacral')?'presacral':loc.includes('bladder')?'bladder':loc.includes('urethra')?'urethra':loc.includes('anal')?'floor':'rectum';
 const n=loc.includes('prostate')||loc.includes('pz')||loc.includes('tz')?{profile:'prostate',frames:[['312-contraste_',23],['313-contraste_',71],['314-contraste_',183]]}:loc.includes('nodes')?{profile:'nodes',frames:[['312-contraste_',10],['313-contraste_',73],['314-contraste_',175]]}:family==='urethra'?{profile:'urinary',frames:[['312-contraste_',33],['313-contraste_',70],['314-contraste_',185]]}:normalLevels[family];
 return n.frames.map(([series,f])=>'male-pelvis-mri.html?'+new URLSearchParams({series,frame:f,profile:n.profile,returnNavigator11:'1'}));
}
export function classify(c,selection){
 const [ctx,loc,...groups]=selection;
 if(ctx.length&&!ctx.includes(c.context)||loc.length&&!loc.some(l=>c.location.includes(l)))return null;
 const wanted=groups.flat(),matched=wanted.filter(x=>c.positive.includes(x)),different=wanted.filter(x=>c.negative.includes(x)),unknown=wanted.filter(x=>!matched.includes(x)&&!different.includes(x));
 return {matched,different,unknown,rank:different.length?3:!wanted.length||matched.length===wanted.length?0:matched.length?1:2};
}
