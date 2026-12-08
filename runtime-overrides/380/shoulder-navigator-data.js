// Educational pattern matching, not a validated diagnostic score.
import {cases as cuff} from './cuff-stage3-data.js';
import {cases as biceps} from './biceps-stage6-data.js';
import {cases as labrum} from './labrum267-data.js';
import {cases as joint} from './shoulder-stage7-data.js';
import {cases as other} from './shoulder-stage8-data.js';
import {cases as postop} from './shoulder-stage9-data.js';
export const groups=[
 ['Манжета и бицепс', [['signal','Повышенный сигнал сухожилия'],['partial','Частичный дефект волокон'],['full','Сквозной дефект волокон'],['retract','Ретракция / атрофия'],['biceps','Бицепс смещён из борозды'],['biceps-defect','Дефект / отсутствие волокон бицепса'],['bursal','Жидкость в подакромиальной сумке']]],
 ['Губа и нестабильность',[['upper','Щель верхней губы'],['anterior','Дефект передненижней губы'],['posterior','Дефект задней губы'],['cyst','Паралабральная киста'],['hill','Заднелатеральная импрессия головки'],['reverse','Переднемедиальная импрессия головки'],['glenoid','Дефект костного края гленоида'],['capsule','Дефект / отёк нижней капсулы']]],
 ['Кости, суставы и сумки',[['ac','Изменения АКС / дистальной ключицы'],['marrow','Отёк костного мозга'],['line','Линия перелома / субхондральная линия'],['cartilage','Дефект хряща / остеофиты'],['collapse','Субхондральная деформация / коллапс'],['loose','Внутрисуставные тела'],['thick','Утолщение аксиллярной капсулы'],['interval','Отёк ротаторного интервала'],['effusion','Суставной выпот'],['synovium','Утолщение синовии / эрозии'],['collection','Периартикулярная коллекция'],['calc','Низкосигнальные кальцинаты']]],
 ['Мышцы и послеоперационные изменения',[['supra-infra','Отёк надостной и подостной мышц'],['infra','Изолированный отёк / атрофия подостной'],['teres','Отёк / атрофия малой круглой и/или дельтовидной'],['multimuscle','Многоочаговая мышечная денервация'],['postop','После операции'],['metal','Артефакт / изменения у фиксатора']]]
];
const catalogs={
 cuff:[cuff,'cuff.html','cuffCase'],biceps:[biceps,'biceps-tendon.html','case'],
 labrum:[labrum,'shoulder-labrum.html','labrum267'],joint:[joint,'shoulder-stage7.html','case'],
 other:[other,'shoulder-stage8.html','case'],postop:[postop,'shoulder-stage9.html','case']
};
function ref(key,id,method='Нативная МРТ',preview=true,index=0){
 const [list,page,param]=catalogs[key],c=list.find(x=>x.id===id);
 if(!c)throw Error('Unknown shoulder case: '+key+'/'+id);
 const f=c.frames?.[index];let src=f?.src;
 if(key==='labrum'&&f)src=f.file.startsWith('../')?f.file.slice(3):'labrum267/'+f.file;
 const label=f?.caption||f?.label||'';
 const url=page+'?'+param+'='+id+(key==='labrum'?'&mode='+(f?.mode||'all')+'&frame='+index:key==='cuff'?'&cuffFrame='+index:'&frame='+index);
 return {key,id,title:c.title,url,method,src:preview&&src?src:null,caption:label,
  source:f?.source||(key==='labrum'?(c.credit||(c.source==='slap'?'Boutin, Marder, 2018':'Pouliart и соавт., 2016'))+' · '+(c.license||'CC BY 4.0'):c.source)||'',sign:c.sign||c.tip||'',trap:c.trap||'',hasFrames:!!c.frames?.length};
}
const bone=(id,title,src,caption,source)=>({key:'bone',id,title,url:'shoulder-instability.html?bone='+id,method:'Нативная МРТ',src,caption,source,hasFrames:true});
function p(id,title,signs,check,refs,priority=false){return {id,title,signs:signs.split(' '),check,refs,priority}}
export const patterns=[
 p('tendinosis','Тендинопатия или эффект магического угла','signal','Оценить морфологию, длинное TE и вторую плоскость; повышение сигнала без дефекта не равно разрыву.',[ref('cuff','tendinosis'),ref('cuff','magic')]),
 p('partial-cuff','Частичный разрыв манжеты','partial signal bursal','Определить поверхность, глубину и протяжённость дефекта; исключить сквозное сообщение.',[ref('cuff','articular'),ref('cuff','bursal'),ref('cuff','intrasubstance')]),
 p('full-cuff','Полнослойный разрыв манжеты','full retract bursal','Проследить жидкостный дефект через всю толщу; измерить ширину, ретракцию и отдельно оценить мышцы.',[ref('cuff','full'),ref('cuff','combined')]),
 p('delamination','Деламинация и неодинаковая ретракция слоёв','partial full retract','Сравнить суставной и бурсальный слои на соседних срезах.',[ref('cuff','joint-layer'),ref('cuff','bursa-layer'),ref('cuff','mtj')]),
 p('subscap','Разрыв подлопаточного / удерживающего комплекса бицепса','biceps partial full','Проверить верхние волокна подлопаточного, удерживающий комплекс и положение длинной головки на аксиальных кадрах.',[ref('cuff','ssc-sublux'),ref('biceps','pulley-lesion'),ref('biceps','dislocation')]),
 p('biceps-tear','Повреждение длинной головки бицепса','biceps-defect signal','Проследить сухожилие от верхней губы до борозды; отсутствие в борозде бывает при разрыве, вывихе или после операции.',[ref('biceps','partial'),ref('biceps','complete')]),
 p('impingement','Субакромиальный конфликт / бурсальный разрыв','bursal partial ac','Статическая МРТ не доказывает динамический импинджмент; оценить бурсальную поверхность и нижние остеофиты АКС.',[ref('biceps','subacromial'),ref('joint','sas')]),
 p('internal','Задневерхний внутренний импинджмент','partial posterior cyst','Искать типичное сочетание суставных дефектов манжеты и задневерхней губы; важна нагрузка над головой.',[ref('biceps','internal'),ref('biceps','internal','МР-артрография',true,2),ref('labrum','cyst')]),
 p('slap','Повреждение верхней губы (SLAP) или вариант нормы','upper cyst','Оценить направление и форму щели, переход в вещество губы и якорь бицепса; гладкая медиальная борозда может быть вариантом нормы.',[ref('labrum','slap-curve'),ref('labrum','recess-pd'),ref('labrum','buford-pd')]),
 p('anterior-stability','Передняя нестабильность / Bankart','anterior hill glenoid','Оценить передненижний комплекс губы и капсулы, импрессию и костную потерю; при планировании операции КТ может уточнить костный дефект.',[bone('hill','Hill–Sachs','shoulder380/hill.jpg','Аксиальная GRE MEDIC T2 · задняя импрессия','Jana и соавт., рис. 11 · CC BY-NC-SA 3.0'),ref('labrum','bankart-conventional'),ref('labrum','bankart','МР-артрография'),ref('labrum','alpsa','МР-артрография')]),
 p('posterior-stability','Задняя нестабильность / обратный Bankart','posterior reverse glenoid','Проверить заднюю губу, переднемедиальную головку и задний костный край; не путать с нормальной бороздой.',[bone('reverse','Обратный Hill–Sachs','shoulder-followup-mri/posterior-1.png','Аксиальная МРТ · переднемедиальная импрессия','Источник и подпись в клиническом просмотре'),ref('labrum','reverse-bankart'),ref('labrum','polpsa-example')]),
 p('hagl','Отрыв нижней суставно-плечевой связки (HAGL/GAGL)','capsule anterior','Оценить непрерывность нижней капсулы и место прикрепления; J-образный заворот сам по себе неспецифичен.',[ref('labrum','hagl','МР-артрография',true,1),ref('labrum','gagl-example')]),
 p('ac-trauma','Травма акромиально-ключичного сочленения (АКС)','ac marrow','Проверить акромиально-ключичные и клювовидно-ключичные связки; степень Rockwood сопоставлять с рентгенографией и клинической стабильностью.',[ref('joint','ac-tear'),ref('joint','cc-tear')]),
 p('ac-osteo','Дистальный остеолиз ключицы или артроз АКС','ac marrow cartilage','При остеолизе резорбция и отёк несоразмерны остеофитам; при артрозе преобладают остеофиты и сужение щели. Вовлечение акромиона не исключает остеолиз.',[ref('joint','osteo'),ref('joint','oa')]),
 p('capsulitis','Адгезивный капсулит','thick interval capsule','Оценить аксиллярную капсулу и ротаторный интервал; диагноз сопоставить с ограничением пассивной наружной ротации.',[ref('joint','axillary'),ref('joint','interval')]),
 p('fracture','Перелом / скрытый перелом','marrow line glenoid','Искать низкосигнальную линию на T1 и кортикальный дефект; КТ уточняет геометрию, при острой травме учитывайте рентгенографию.',[ref('other','fracture'),ref('other','bony','МРТ · пример сопутствующего повреждения',false)]),
 p('ac-inflammatory','Воспалительный артрит АКС','ac synovium effusion marrow','При утолщении синовии и эрозиях оценить системную артропатию; отёк обеих поверхностей возможен и при DCO. При подозрении на инфекцию нужна срочная оценка.',[ref('joint','ac-inflammatory','Схема, критерии · норма'),ref('joint','osteo')]),
 p('ac-septic','Септический артрит АКС — исключить срочно','ac collection synovium effusion marrow','При коллекции, периартикулярном отёке, остеомиелите или соответствующей клинике — срочная оценка и пункция/посев по показаниям; МРТ не исключает инфекцию.',[ref('joint','ac-septic'),ref('joint','ac-inflammatory','Схема, критерии · норма')],true),
 p('on','Остеонекроз / субхондральный перелом','line collapse marrow','Оценить форму субхондральной границы на T1, стабильность поверхности и коллапс; не ставить остеонекроз по отёку.',[ref('other','on'),ref('other','osteochondral','Нативная МРТ · субхондральный перелом',true,1)]),
 p('cartilage','Хондральный дефект / артроз','cartilage loose collapse','Раздельно оценить хрящ обеих поверхностей, субхондральную кость и остеофиты.',[ref('other','cartilage'),ref('other','oa')]),
 p('bodies','Свободные тела / синовиальный хондроматоз','loose effusion calc','Проверить завороты, количество тел и минерализацию; рентгенография или КТ уточняет кальцификацию.',[ref('other','loose')]),
 p('proximal','Надлопаточный нерв: проксимальное поражение','supra-infra retract cyst','Сопоставить распределение мышечного отёка с целостностью сухожилий; проверить надлопаточную вырезку.',[ref('other','proximal')]),
 p('distal','Надлопаточный нерв: спиногленоидальная вырезка','infra cyst posterior','При изолированной денервации подостной проверить спиногленоидальную вырезку и заднюю губу.',[ref('other','distal'),ref('labrum','cyst')]),
 p('axillary','Подмышечный нерв / четырёхстороннее отверстие','teres','Оценить малую круглую и дельтовидную мышцы, ход нерва и анамнез вывиха; изолированная атрофия малой круглой неспецифична.',[ref('other','axillary')]),
 p('plexus','Плексопатия или невралгическая амиотрофия','multimuscle supra-infra teres','При мультифокальном мышечном поражении проверить распределение нервов и сплетение; сопоставить с ЭНМГ.',[ref('other','plexus')]),
 p('effusion','Неспецифический выпот / реактивные изменения','effusion bursal','Жидкость без доказанного утолщения синовии не равна синовиту; проверить манжету и завороты.',[ref('other','effusion'),ref('other','bicepsfluid')]),
 p('arthritis','Воспалительный эрозивный артрит','synovium effusion marrow','Оценить эрозии, синовию и костный мозг; МРТ не определяет этиологию изолированно.',[ref('other','ra')]),
 p('septic','Инфекция сустава или окружающих тканей — исключить срочно','collection synovium effusion marrow','При клиническом подозрении (лихорадка, острое воспаление, послеоперационный контекст) срочная оценка и аспирация по показаниям; МРТ не исключает инфекцию.',[ref('other','septic','МРТ · инфекция'),ref('postop','infection','МРТ с контрастированием')],true),
 p('crystals','Кристаллическая артропатия / кальцифицирующая тендинопатия','calc bursal synovium','Минерализация может быть плохо видна на МРТ; сопоставить с УЗИ, рентгенографией или КТ.',[ref('other','cppd')]),
 p('tgct','Теносиновиальная гигантоклеточная опухоль / пролиферация синовии','synovium loose','Искать узловое низкосигнальное утолщение и эффект магнитной восприимчивости; отличать от сгустков и кальцинатов.',[ref('other','tgct')]),
 p('postop-cuff','Шов манжеты: заживление против повторного разрыва','postop full retract signal','Уточнить дату и вид операции; повышенный сигнал после шва сам по себе не доказывает повторный разрыв. Оценить непрерывность и Sugaya.',[ref('postop','intact'),ref('postop','retear'),ref('postop','sugaya-v')]),
 p('postop-labrum','После шва губы: рубец против повторного разрыва','postop upper anterior posterior','Сопоставить с типом операции; нативная МРТ ограничена, артрография в отдельных ситуациях уточняет дефект.',[ref('postop','slap-retear','МР-артрография'),ref('postop','bankart-retear','МР-артрография')]),
 p('postop-biceps','Тенодез / тенотомия против несостоятельности','postop biceps-defect metal','Сначала уточнить факт тенотомии или тенодеза и новое место фиксации; пустая борозда не всегда патологична.',[ref('postop','tenodesis'),ref('postop','tenodesis-failure','МР-артрография')]),
 p('postop-hardware','Фиксаторы, артефакты и костный блок Latarjet','postop metal glenoid','Оценить ткань за пределами артефакта; STIR помогает при неоднородном подавлении жира, КТ — для костного блока и фиксаторов.',[ref('postop','artifact'),ref('postop','latarjet','КТ',false),ref('postop','hardware')])
];
export const allSigns=new Set(groups.flatMap(g=>g[1].map(x=>x[0])));
export function match(selected){
 const chosen=new Set([...selected].filter(x=>allSigns.has(x)));
 if(!chosen.size)return [];
 return patterns.map(p=>({...p,matched:p.signs.filter(s=>chosen.has(s))}))
 .filter(p=>p.matched.length&&(!p.signs.includes('postop')||chosen.has('postop')||chosen.has('metal')))
 .filter(p=>!['ac-inflammatory','ac-septic'].includes(p.id)||chosen.has('ac'))
 .filter(p=>!p.priority||chosen.has('collection')||(chosen.has('synovium')&&(chosen.has('effusion')||chosen.has('marrow'))))
 .sort((a,b)=>Number(b.priority)-Number(a.priority)||b.matched.length-a.matched.length);
}
