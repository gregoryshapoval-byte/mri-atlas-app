import {compareObservations} from './navigator-common.js';
// Explicit quotes only. Topic labels are not evidence about an individual panel.
export const shoulderScopes=[
 ['cuff','Манжета / субакромиальная сумка',['tendinosis','partial-cuff','full-cuff','delamination','subscap','impingement','internal']],
 ['biceps','Длинная головка бицепса',['subscap','biceps-tear','impingement','postop-biceps']],
 ['labrum','Губа / нестабильность',['slap','anterior-stability','posterior-stability','hagl','internal']],
 ['ac','Акромиально-ключичный сустав',['ac-trauma','ac-osteo','ac-inflammatory','ac-septic','impingement']],
 ['capsule','Капсула и сумки',['capsulitis','hagl','effusion','impingement']],
 ['bone','Кости и хрящ',['fracture','on','cartilage','bodies','ac-osteo']],
 ['nerve','Нервы / денервация',['proximal','distal','axillary','plexus']],
 ['inflammation','Синовия / воспаление / инфекция',['arthritis','septic','ac-inflammatory','ac-septic','crystals','tgct','effusion']],
 ['postop','После операции',['postop-cuff','postop-labrum','postop-biceps','postop-hardware']]
];
export const shoulderQuotes=[
 ['full','absent','сигнал без видимой сквозной щели'],
 ['full','present','сквозной дефект'],['full','present','жидкость в сквозном дефекте'],
 ['partial','present','частичный разрыв мышечно-сухожильного перехода'],
 ['partial','present','суставного частичного разрыва манжеты'],
 ['marrow','present','выраженный отёк дистальной ключицы и прилежащего акромиона'],
 ['cartilage','present','глубокий передний дефект хряща гленоида'],
 ['cartilage','present','диффузное истончение хряща, остеофит головки'],
 ['thick','present','утолщение и гиперинтенсивность аксиллярной капсулы'],
 ['collection','present','жидкостная коллекция с распространением от зоны АКС'],
 ['collection','present','абсцесс подостной мышцы'],
 ['effusion','present','значительный выпот'],
 ['effusion','present','жидкость в аксиллярном кармане'],
 ['synovium','present','выпот, синовия и эрозия'],
 ['loose','present','множественные гипоинтенсивные тела в выпоте'],
 ['infra','present','денервационный отёк подостной'],
 ['teres','present','атрофия малой круглой мышцы']
];
export const wristFields=[
 {id:'sl-dorsal',label:'Дефект тыльного пучка ладьевидно-полулунной связки'},
 {id:'lt-volar',label:'Дефект ладонного пучка полулунно-трёхгранной связки'},
 {id:'tfcc-peripheral',label:'Периферический дефект треугольного фиброзно-хрящевого комплекса (ТФХК)'},
 {id:'ecu-shift',label:'Смещение сухожилия локтевого разгибателя запястья (ECU)'},
 {id:'ecu-defect',label:'Дефект сухожилия локтевого разгибателя запястья'},
 {id:'tendon-fluid',label:'Жидкость во влагалище сухожилия'},
 {id:'epl-tear',label:'Полный разрыв длинного разгибателя большого пальца'},
 {id:'scaphoid-line',label:'Линия перелома ладьевидной кости'},
 {id:'lunate-t1',label:'Диффузно низкий T1-сигнал полулунной кости'},
 {id:'lunate-contact',label:'Контактные кисты / отёк локтевого края полулунной кости'},
 {id:'thenar-edema',label:'Отёк мышц тенара'},
 {id:'ganglion',label:'Ганглий (по подписи примера)'},
 {id:'synovium',label:'Усиление утолщённой синовии'},
 {id:'post-scar',label:'Послеоперационный рубец'},
 {id:'sl-interval',label:'Расширенный ладьевидно-полулунный интервал'},
 {id:'sl-gap',label:'Дефект в ладьевидно-полулунном интервале'},
 {id:'dorsal-ic',label:'Отёк тыльной межзапястной связки'},
 {id:'lt-tear',label:'Разрыв полулунно-трёхгранной связки'},
 {id:'tfcc-central',label:'Центральная перфорация диска ТФХК'},
 {id:'tfcc-thin',label:'Истончение диска ТФХК'},
 {id:'tfcc-foveal',label:'Отрыв глубокого прикрепления ТФХК'},
 {id:'druj-dorsal',label:'Тыльное положение головки локтевой кости'},
 {id:'scaphoid-nonunion',label:'Несращение ладьевидной кости'},
 {id:'scaphoid-enhance',label:'Усиление проксимального фрагмента ладьевидной кости'},
 {id:'median-flat',label:'Уплощение срединного нерва'},
 {id:'thenar-fat',label:'Жировая атрофия тенара'},
 {id:'erosion',label:'Эрозивные изменения костей'},
 {id:'cartilage-thin',label:'Истончение суставного хряща'}
];
export const wristQuotes=[
 ['sl-dorsal','absent','сохранный тыльный пучок; S — ладьевидная, L — полулунная кость'],
 ['sl-dorsal','present','небольшой дефект тыльного пучка'],
 ['lt-volar','absent','сохранный ладонный пучок полулунно-трёхгранной связки'],
 ['tfcc-peripheral','present','периферический дефект TFCC'],
 ['tfcc-peripheral','present','периферический разрыв, случай 1'],
 ['tfcc-peripheral','present','периферический разрыв, случай 2'],
 ['ecu-shift','present','подвывих и теносиновит локтевого разгибателя'],
 ['ecu-shift','present','небольшое смещение, частичное повреждение и теносиновит локтевого разгибателя'],
 ['ecu-shift','present','смещение ECU'],
 ['ecu-shift','present','Смещение сухожилия и жидкость'],
 ['ecu-defect','present','продольный дефект локтевого разгибателя запястья'],
 ['tendon-fluid','present','жидкость во влагалище'],
 ['epl-tear','present','полного разрыва длинного разгибателя большого пальца'],
 ['scaphoid-line','present','линия перелома в ладьевидной кости'],
 ['lunate-t1','present','Диффузно низкий T1 полулунной кости'],
 ['lunate-contact','present','контактные кисты и отёк локтевого края полулунной кости'],
 ['thenar-edema','present','отёк мышц тенара'],
 ['ganglion','present','жидкостный тыльный ганглий'],
 ['ganglion','present','Ганглий (звёздочка) рядом с крючком'],
 ['synovium','present','усиление утолщённой синовии'],
 ['post-scar','present','послеоперационный рубец'],
 ['sl-interval','present','широкий межкостный интервал'],
 ['sl-interval','present','расширенный ладьевидно-полулунный интервал'],
 ['sl-gap','present','Выраженный дефект на уровне ладьевидно-полулунного интервала'],
 ['dorsal-ic','present','отёк и нечёткость тыльной межзапястной связки'],
 ['lt-tear','present','Разрыв полулунно-трёхгранной связки'],
 ['tfcc-central','present','центральная перфорация'],
 ['tfcc-thin','present','истончение диска ТФХК'],
 ['tfcc-thin','present','Истончение диска и локтезапястная импакция'],
 ['tfcc-foveal','present','Palmer 1B · отрыв глубокого прикрепления'],
 ['druj-dorsal','present','тыльное положение головки локтевой кости относительно вырезки'],
 ['scaphoid-nonunion','present','несращение ладьевидной кости'],
 ['scaphoid-enhance','present','Однородное усиление проксимального фрагмента'],
 ['scaphoid-enhance','present','Усиление преимущественно по ладонному краю проксимального фрагмента'],
 ['scaphoid-enhance','absent','Проксимальный фрагмент без усиления'],
 ['median-flat','present','уплощение срединного нерва у крючка'],
 ['thenar-fat','present','уменьшение объёма мышц тенара с жировой атрофией'],
 ['erosion','present','выраженные эрозивные изменения при ревматоидном артрите'],
 ['cartilage-thin','present','истончение хряща лучевой кости'],
 ['cartilage-thin','present','тыльная часть хряща полулунной ямки истончена'],
 ['ganglion','present','многокамерный ладонный ганглий'],
 ['ganglion','present','очерченные внутрикостные ганглии полулунной кости']
];
const hasQuote=(caption,quote)=>String(caption||'').includes(quote);
function evidence(caption,rules,allowed){
 const records=allowed?rules.filter(([, ,quote])=>hasQuote(caption,quote)).map(([id,value,quote])=>({id,value,quote})):[];
 return {positive:[...new Set(records.filter(r=>r.value==='present').map(r=>r.id))],negative:[...new Set(records.filter(r=>r.value==='absent').map(r=>r.id))],records};
}
// No evidence from a non-MR modality, unresolved montage, or labels referring to multiple patients.
// A source-described single patient panel is eligible even if a theme also has other patients.
export function wristEvidence(f){
 const cap=f.caption||'';
 return evidence(cap,wristQuotes,['mri','mra','normal'].includes(f.kind)&&!/два разных пациента|не один пациент|несколько пациентов|не МРТ|панели не следует считать динамикой одного пациента/i.test(cap));
}
export function shoulderEvidence(r){
 return evidence(r.caption,shoulderQuotes,!!r.src&&!/КТ|Схема|Составная/.test(r.method)&&!/Пациент отличается|не один пациент|разные пациенты/i.test(r.caption||''));
}
export function panelKey(f){return [f.src||f.file,f.caption||f.label,f.method,(f.crop||[]).join(',')].join('|');}
export function uniquePanels(rows){const map=new Map();for(const row of rows){const k=panelKey(row.f);if(!map.has(k))map.set(k,{...row,alternatives:[]});else map.get(k).alternatives.push(row);}return [...map.values()];}
export function panelMatches(e,present,absent){return compareObservations(e.positive,e.negative,present,absent);}
export function scopeShoulder(patterns,scope,includeUrgent=false){const ids=shoulderScopes.find(g=>g[0]===scope)?.[2];return ids?patterns.filter(p=>ids.includes(p.id)||includeUrgent&&p.priority):patterns;}
