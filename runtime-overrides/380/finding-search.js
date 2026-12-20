import {normalize} from './search252-core.js';
import {regions} from './anatomy-regions.js';

// Each row points to an existing teaching topic. Never combine signs from separate rows.
export const combinations=[
 ["brain","brain-oncology247.html?openDwi21=1","Головной мозг · сопоставить DWI и ИКД",["Высокий DWI","Низкий ИКД"]],
 ["brain","brain-infections.html?condition306=abscess&case306=abscess-gd&panel306=1&infectionCompare=1#infection-comparisons","Кольцевидное усиление · сравнение МР-примеров",["Кольцевидное усиление","Ограничение диффузии"]],
 ["brain","brain-infections.html?condition306=abscess&case306=abscess-gd&panel306=1&infectionCompare=1#infection-comparisons","Кольцевидное усиление · сравнение МР-примеров",["Кольцевидное усиление","Перифокальный отёк"]],
 ["brain","csf-disorders.html?case306=vertex","DESH · борозды у свода",["Расширены желудочки","Узкие борозды у свода"]],
 ["brain","small-vessel.html?condition306=fazekas&case306=pvh2&wmCompare=1&guide419=white-matter-comparisons#white-matter-comparisons","Перивентрикулярные очаги · Fazekas",["Очаги на FLAIR","Перивентрикулярно"]],
 ["brain","small-vessel.html?condition306=fazekas&case306=dwmh2&wmCompare=0&guide419=white-matter-comparisons#white-matter-comparisons","Fazekas · глубокое белое вещество",["Очаги на FLAIR","Глубокое белое вещество"]],
 ["orbits","optic-pathway.html?topic=optic-neuritis&desk18=diff&guide419=diff#diff","Неврит и периневрит · отличия",["Зрительный нерв","Усиление оболочек"]],
 ["orbits","optic-pathway.html?topic=optic-neuritis&desk18=diff&guide419=diff#diff","Неврит и периневрит · отличия",["Зрительный нерв","Усиление нерва"]],
 ["orbits","orbit-muscles.html?topic=ted&desk18=muscleChecks&guide419=muscleChecks#muscleChecks","Глазодвигательные мышцы · толщина",["Глазодвигательные мышцы","Утолщение"]],
 ["temporal-bone","vestibular.html?guide419=real300#real300","Вестибулярная шваннома · Koos I–IV",["Образование","Внутренний слуховой проход"]],
 ["temporal-bone","middle-ear-cholesteatoma.html","Холестеатома · после операции",["После операции","Среднее ухо","Ограничение диффузии"]],
 ["spine","spine-guide.html?post21=abscess#postop","Позвоночник · эпидуральный абсцесс",["Эпидуральная коллекция","После операции"]],
 ["spine","spine-guide.html?post21=disc#postop","Позвоночник · диск или рубец",["Диск","После операции","Рубец"]],
 ["spine","spinal-infection.html?focus252=modic&tab252=features","Modic I и спондилодисцит",["Отёк","Замыкательные пластинки","Изменения диска"]],
 ["spine","dural-av-fistula.html?branch=spine","Перимедуллярные вены · спинальная дуральная АВФ",["Отёк спинного мозга","Расширенные перимедуллярные вены"]],
 ["face-neck","focus21.html?topic=node","Кистозный узел или боковая киста",["Кистозное образование","Боковая поверхность шеи"]],
 ["face-neck","focus21.html?topic=gland","Околоушная железа · два паттерна",["Околоушная железа","Образование","ИКД"]],
 ["face-neck","focus21.html?topic=naso&shot=v2","Носоглотка · периневральное распространение",["Носоглотка","Периневральное распространение"]],
 ["shoulder","shoulder-navigator.html?sign=infra","Плечо · изолированные изменения подостной мышцы",["Отёк","Подостная мышца","Спиногленоидальная вырезка"]],
 ["shoulder","shoulder-navigator.html?sign=infra","Плечо · изолированные изменения подостной мышцы",["Атрофия","Подостная мышца"]],
 ["shoulder","shoulder-navigator.html?sign=line","Плечо · субхондральная линия",["Отёк костного мозга","Субхондральная линия","Головка плечевой кости"]],
 ["shoulder","shoulder-stage9.html?group=sugaya","После шва манжеты · Sugaya I–V",["После шва","Вращательная манжета"]],
 ["elbow","elbow-nerves.html?guide419=topic271-cubital#topic271-cubital","Кубитальный канал",["Локтевой нерв","Кубитальный канал"]],
 ["elbow","elbow-clinical.html?pattern252=5","Дистальный бицепс · пример частичного разрыва",["Частичный разрыв","Дистальный бицепс"]],
 ["elbow","elbow-clinical.html?pattern252=1","Латеральная тендинопатия · разгибатели",["Наружный надмыщелок","Сухожилие разгибателей"]],
 ["wrist","wrist-nerve-atlas.html#median-measure","Срединный нерв · измерение площади",["Срединный нерв","Карпальный канал","Площадь сечения"]],
 ["wrist","wrist-clinical.html#ulnocarpal-impaction","Полулунная кость · локтезапястная импакция",["Отёк","Полулунная кость","Локтезапястная импакция"]],
 ["wrist","wrist-clinical.html#kienbock","Полулунная кость · болезнь Кинбека",["Полулунная кость","Низкий T1"]],
 ["knee","knee-sif.html","SIFK и SIF-ON",["Отёк костного мозга","Субхондральная линия","Мыщелок"]],
 ["knee","knee-navigator.html#case=meniscus-posterior-root-three-planes","Задний корень медиального мениска · три плоскости",["Задний корень","Медиальный мениск","Экструзия"]],
 ["knee","knee.html?guide419=rampClassification335#rampClassification335","RAMP · классификация и схемы",["Задний рог","Медиальный мениск","Менискокапсулярное соединение"]],
 ["knee","knee.html?guide419=zipKnee#zipKnee","ZIP · задний рог латерального мениска",["Задний рог","Латеральный мениск","ZIP"]],
 ["knee","cartilage.html?guide419=anatomy326#anatomy326","Хрящ · глубина и размер дефекта",["Дефект хряща","Глубина"]],
 ["hip","osteonecrosis.html?guide419=stages275#stages275","Остеонекроз головки · ARCO 2019",["Головка бедренной кости","Двойная линия"]],
 ["hip","osteonecrosis.html?guide419=stages275#stages275","Остеонекроз головки · ARCO 2019",["Головка бедренной кости","Коллапс"]],
 ["hip","hip-soft.html#sci","Седалищный нерв",["Седалищный нерв","Эндометриоз","Седалищная вырезка"]],
 ["hip","stress-fractures.html?stress269=neck","Шейка бедра · МР-пример перелома после ЛТ",["Шейка бедра","Перелом","После ЛТ"]],
 ["male-pelvis","prostate-cancer.html?guide419=assessment#assessment","PI-RADS · оценка очага",["Простата","Периферическая зона","Высокий DWI","Низкий ИКД","Низкий T2"]],
 ["male-pelvis","prostate-cancer.html?guide419=assessment#assessment","PI-RADS · оценка очага",["Простата","Переходная зона","Низкий T2","Ограничение диффузии"]],
 ["male-pelvis","prostate-cancer.html?case338=bcg-gp&frame=0#real338","Гранулематозный простатит после БЦЖ",["После БЦЖ","Ограничение диффузии","Простата"]],
 ["male-pelvis","prostate-recurrence.html?guide419=assessment#assessment","PI-RR · местный рецидив",["Ложе простаты","После РПЭ","Раннее усиление"]],
 ["female-pelvis","orads-mri.html?acute21=1#acute21","Острая боль · перекрут придатков",["Яичник","Острая боль","Закрученная ножка"]],
 ["female-pelvis","fibroids.html?guide419=myomaGuide#myomaGuide","Миомы · интерактивная схема FIGO",["Миома","Контакт с эндометрием"]],
 ["female-pelvis","endometriosis.html?tab=cases&endocase=nerve-roots","Эндометриоз · крестцовые корешки",["Эндометриоз","Крестцовые корешки"]],
 ["female-pelvis","cervical-cancer.html?ucase281=cc-6&frame=1#real281","Шейка матки · инвазия параметрия на T2",["Шейка матки","Инвазия параметрия"]],
 ["female-pelvis","orads-mri.html?ovcase=endo&frame=2#real","Эндометриома",["Яичник","Высокий T1","Затенение на T2"]],
 ["female-pelvis","orads-mri.html?ovcase=endo&frame=2#real","Эндометриома",["Яичник","Высокий T1","Низкий T2"]],
 ["abdomen","biliary-mrcp.html?duct21=psc#map21","ПСХ · множественные стриктуры",["Жёлчные протоки","Множественные стриктуры"]],
 ["abdomen","pancreas.html#pdac-aip","ПЖ · очаговый АИП и PDAC",["Поджелудочная железа","Очаг","Обрыв протока"]],
 ["abdomen","bowel79.html?guide419=implants79#implants79","Брюшина · импланты и асцит",["Асцит","Импланты брюшины"]],
 ["abdomen","kidneys.html?guide419=bos456#bos456","Почки · выбор категории Bosniak v2019",["Киста почки","Перегородки","Усиление"]],
 ["abdomen","liver.html?guide419=li-rads#li-rads","Печень · LI-RADS",["Печень","Артериальное усиление","Вымывание"]],
 ["abdomen","pancreas.html?guide419=kyoto#kyoto","IPMN · Киотские критерии",["Киста","Поджелудочная железа","Связь с протоком"]],
 ["breast","breast-mri.html?guide419=texture419#texture419","NME · clumped и clustered-ring",["NME","Сегментарное распределение","Clumped"]],
 ["breast","breast-mri.html?guide419=texture419#texture419","NME · clumped и clustered-ring",["NME","Сегментарное распределение","Clustered-ring"]],
 ["breast","breast-mri.html?guide419=tab-lexicon#tab-lexicon","Кинетика контрастирования",["Раннее усиление","Вымывание"]],
 ["foot","talar-olt.html?case274=r2a#hepple274","Таранная кость · Hepple I–V",["Блок таранной кости","Дефект хряща","Субхондральная киста"]],
 ["foot","ankle-tendons.html?case274=g10#criteria274","Ахилл · уровень и диастаз",["Ахиллово сухожилие","Диастаз"]],
 ["foot","ankle-tendons.html?case274=g16#criteria274","Малоберцовые сухожилия · длина расщепления",["Малоберцовые сухожилия","Продольное расщепление"]],
 ["bones","bone-ssr.html","Солитарный очаг · Bone-RADS",["Солитарный очаг","Кость","Низкий T1","Высокий T2"]],
 ["bones","bone-marrow.html?focus252=edema&tab252=features","Отёк костного мозга · паттерны",["Отёк костного мозга","Субхондральная линия"]],
 ["upper-limb","focus21.html?topic=arm","Верхняя конечность · липома и АЛО на МРТ",["Жировое образование","Область плеча","Перегородки"]],
 ["upper-limb","focus21.html?topic=forearm","Денервация предплечья",["Предплечье","Денервация"]],
 ["lower-limb","knee-nerves.html?nerve=0","Общий малоберцовый нерв · пример интраневрального ганглия",["Малоберцовый нерв","Интраневральный ганглий"]],
 ["lower-limb","focus21.html?topic=leg","Нижняя конечность · липома и АЛО на МРТ",["Жировое образование","Бедро","Перегородки"]],
 ["lower-limb","focus21.html?topic=adductor","Медиальное бедро · денервация",["Отёк","Приводящие мышцы","Денервация"]],
 ["lower-limb","focus21.html?topic=thigh&shot=ham","Хамстринги · отрыв и ретракция",["Хамстринги","Отрыв","Ретракция"]],
 ["pelvis","rectal-post-treatment.html?scenario=postoperative&postCase=rec-02&postCompare=1#cases","Прямая кишка · рубец или рецидив",["Прямая кишка","После операции","Рубец"]],
 ["pelvis","perianal-mri.html?guide419=parksDiagrams#parksDiagrams","Parks · типы I–IV",["Свищ","Сфинктер"]],
 ["pelvis","rectal-cancer.html?tab252=cases&case252=mrf","Прямая кишка · MRF · МР-пример",["Прямая кишка","Мезоректальная фасция"]],
 ["pelvis","rectal-cancer.html?tab252=cases&case252=emvi","Прямая кишка · EMVI · МР-пример",["Прямая кишка","Венозная инвазия"]],
 ["shoulder","shoulder-stage8.html?case=distal&frame=0","Спиногленоидальная вырезка",["Киста","Спиногленоидальная вырезка","Отёк","Подостная мышца"]],
 ["shoulder","shoulder-stage8.html?case=proximal&frame=0","Вырезка лопатки",["Киста","Вырезка лопатки","Надостная и подостная мышцы"]],
];

const names=new Map(regions.map(r=>[r.id,r.name]));
const aliases={
 'Высокий DWI':['dwi высокий','гиперинтенсивный на dwi','высокий сигнал на dwi','dwi повышен','яркий dwi'],
 'Низкий ИКД':['икд низкий','сниженный икд','икд снижен','снижение икд','низкий сигнал на икд'],
 'Ограничение диффузии':['рестрикция диффузии','рестрикция','ограничена диффузия','ограничением диффузии','ограничение на dwi'],
 'Кольцевидное усиление':['кольцевое усиление','кольцевидное накопление контраста','кольцо','кольцевидное ку'],
 'Перифокальный отёк':['отек вокруг очага'],
 'Расширены желудочки':['вентрикуломегалия','расширение желудочков'],
 'Очаги на FLAIR':['очаги flair','flair очаги'],
 'Отёк костного мозга':['окм','bme','отеком костного мозга','костномозговой отек'],
 'Субхондральная линия':['субхондральная полоса','субхондральная линия перелома','линия перелома субхондрально','линия субхондрально'],
 'Мыщелок':['мыщелка','мыщелок бедра','мыщелке'],
 'Головка бедренной кости':['головка бедра','головки бедра','головки бедренной кости','гбк'],
 'Надостная и подостная мышцы':['надостной и подостной мышц'],
 'Вырезка лопатки':['вырезки лопатки','вырезке лопатки'],
 'Подостная мышца':['подостной мышцы','подостной','подостная'],
 'Спиногленоидальная вырезка':['спиногленоидальной вырезки','спиногленоидальной вырезке'],
 'Седалищный нерв':['седалищного нерва','седалищном нерве'],
 'Седалищная вырезка':['седалищной вырезки','седалищной вырезке'],
 'Эндометриоз':['эндометриоза','эндометриозе'],
 'Задний корень':['заднего корня'],'Медиальный мениск':['медиального мениска'],
 'Периферическая зона':['пз','pz','периферической зоне','периферической зоны'],
 'Переходная зона':['тз','tz','переходной зоне','переходной зоны'],
 'Простата':['предстательная железа','простаты','простате','предстательной железе'],
 'Яичник':['яичника','яичнике'],'Затенение на T2':['t2 shading','shading','затенение t2','шейдинг'],
 'NME':['нме','немассовое усиление','необъемное усиление','non mass enhancement'],
 'Сегментарное распределение':['сегментарное','сегментарный','сегментарно'],
 'Clustered-ring':['кластерные кольца'],'Clumped':['глыбки','глыбчатое'],
 'После операции':['послеоперационный','послеоперационные изменения'],
 'После ЛТ':['после лучевой терапии'],'После РПЭ':['после простатэктомии'],
 'После БЦЖ':['после bcg','бцж'],'Вымывание':['washout','вымывание контраста'],
 'Печень':['печени'],'Артериальное усиление':['артериальное гиперусиление','aphe'],
 'Поджелудочная железа':['пж','поджелудочной железы'],
 'Мезоректальная фасция':['mrf','мрф'],'Венозная инвазия':['emvi'],
 'Внутренний слуховой проход':['всп','внутреннего слухового прохода'],
 'Замыкательные пластинки':['замыкательных пластинок'],'Отёк':['отеком'],
 'Локтевой нерв':['локтевого нерва'],'Срединный нерв':['срединного нерва'],
 'Кистозное образование':['кистозный узел'],'Солитарный очаг':['одиночный очаг']
};
for(const sequence of ['T1','T2'])for(const [adj,signal] of [['Высокий','гиперинтенсивный'],['Низкий','гипоинтенсивный']]){
 aliases[adj+' '+sequence]=[sequence+' '+adj,adj+' сигнал на '+sequence,signal+' на '+sequence,signal+' сигнал на '+sequence];
}
const key=s=>normalize(s.toLowerCase().replace(/[тt]([12])(?:ви|wi)?/gu,'t$1').replace(/дви/gu,'dwi')
 .replace(/adc/g,'икд').replace(/↑/g,' высокий ').replace(/↓/g,' низкий '));
const tokens=new Map();
function add(label,terms){
 for(const term of terms)tokens.set(key(term),label);
}
for(const [, , ,signs] of combinations)for(const s of signs)add(s,[s,...aliases[s]||[]]);
const areas={brain:['гм','мозг'],knee:['колено'],hip:['тбс'],breast:['мж','молочная железа'],
 wrist:['лзс','запястье'],elbow:['локоть'],foot:['голеностоп'],abdomen:['живот'],bones:['кости']};
for(const [id,name] of names)add('@'+id,[name,...areas[id]||[]]);
const maxLen=Math.max(...Array.from(tokens.keys(),x=>x.split(' ').length));
const inScope=(id,region)=>!region||id===region||region==='pelvis'&&id.endsWith('-pelvis')||id==='pelvis'&&region.endsWith('-pelvis');

// Specific cases require their clinical context even inside an anatomical section.
// The picker can still offer an incomplete row while the user is adding signs.
export const prerequisites=new Map([
 ['middle-ear-cholesteatoma.html',['Среднее ухо','После операции']],
 ['prostate-cancer.html?case338=bcg-gp&frame=0#real338',['После БЦЖ']],
 ['prostate-recurrence.html?guide419=assessment#assessment',['После РПЭ']],
 ['orads-mri.html?ovcase=endo&frame=2#real',['Яичник']],
 ['stress-fractures.html?stress269=neck',['После ЛТ']],
 ['shoulder-stage8.html?case=distal&frame=0',['Киста']],
 ['shoulder-stage8.html?case=proximal&frame=0',['Киста']],
 ['bone-ssr.html',['Солитарный очаг']],
 ['kidneys.html?guide419=bos456#bos456',['Киста почки']],
 ['liver.html?guide419=li-rads#li-rads',['Печень']],
 ['pancreas.html?guide419=kyoto#kyoto',['Поджелудочная железа']],
 ['pancreas.html#pdac-aip',['Поджелудочная железа']],
 ['rectal-post-treatment.html?scenario=postoperative&postCase=rec-02&postCompare=1#cases',['Прямая кишка','После операции']],
 ['spine-guide.html?post21=disc#postop',['Диск','После операции']],
 ['focus21.html?topic=arm',['Область плеча']],
 ['focus21.html?topic=leg',['Бедро']],
 ['focus21.html?topic=thigh&shot=ham',['Хамстринги']],
]);
const missingFor=(url,signs)=>(prerequisites.get(url)||[]).filter(s=>!signs.includes(s));
function clarification(groups){
 const alternatives=[...new Set(groups.map(g=>g.join(' + ')))];
 return 'Уточните контекст, если он подтверждён. Добавьте к запросу «'+alternatives.join('» или «')+'».';
}

// Do not infer a positive finding from unparsed words, polarity, numbers or missing criteria.
export function matchFindings(raw,region=''){
 const explicit=/\S\s*\+\s*\S/.test(raw)&&!/^([тt]1|[тt]2)\s*\+\s*[сc]$/iu.test(raw.trim());
 const miss={explicit,rows:[],signs:[],region};
 if(raw.length>320||/[-–—]\s*(?:$|\+)/.test(raw)||/[!?±−<>]/.test(raw)||/(?:^|\s)[-–—]/.test(raw)||/\+\s*(?:\+|$)|^\s*\+/.test(raw))return miss;
 const words=key(raw).split(' ');
 const selected=new Set();
 let scope='';
 for(let i=0;i<words.length;){
  let j=Math.min(words.length,i+maxLen),label;
  for(;j>i;j--){label=tokens.get(words.slice(i,j).join(' '));if(label)break}
  if(!label){
   if(['с','в','на','и','у','из'].includes(words[i])){i++;continue}
   return miss;
  }
  if(label.startsWith('@')){
   if(scope&&scope!==label.slice(1))return miss;
   scope=label.slice(1);
  }else selected.add(label);
  i=j;
 }
 const signs=[...selected];
 if(signs.length<2)return miss;
 const seen=new Set(),rows=[],pending=[];
 for(const [area,url,title,set] of combinations){
  if(seen.has(url)||!inScope(area,region)||!inScope(area,scope)||!signs.every(s=>set.includes(s)))continue;
  seen.add(url);
  const missing=missingFor(url,signs);
  if(missing.length){pending.push(missing);continue}
  // Only an explicit endometriosis query should skip the normal anatomy view.
  const pathology=url==='hip-soft.html#sci'&&selected.has('Эндометриоз');
  rows.push({area,url:pathology?'hip-soft.html?case421=sci#sci':url,title,kind:'По признакам · '+signs.join(' + '),remaining:set.length-signs.length});
 }
 rows.sort((a,b)=>a.remaining-b.remaining);
 const prompt=!rows.length&&pending.length?clarification(pending):'';
 return {explicit:explicit||!!prompt,signs,rows,prompt,region:scope||region};
}

export const noCombination='Нет темы со всеми признаками. Уберите один признак или выберите другое сочетание.';
export function installFindingPicker(input,before,region='',resetFilters=()=>{}){
 const make=(tag,text='')=>{const el=document.createElement(tag);el.textContent=text;return el};
 const root=make('details'),head=make('summary','Сочетание МР-признаков'),body=make('div');
 root.className='findingPicker21';
 const style=make('style',`
 .findingPicker21{box-sizing:border-box;min-width:0;margin:4px 0;color:#e3f2f7}
 .findingPicker21 summary{cursor:pointer;min-height:44px;padding:11px 10px;box-sizing:border-box;background:#152c38;border:1px solid #335360;border-radius:10px;font:600 15px/1.35 system-ui;color:#9be7da}
 .findingPicker21[open]{background:#10232e;border-radius:10px}
 .findingPicker21>div{padding:9px;display:grid;gap:7px;grid-template-columns:minmax(0,1fr)}
 .findingPicker21 select,.findingPicker21 button{box-sizing:border-box;min-width:0;max-width:100%;min-height:44px;padding:8px;font:15px/1.3 system-ui;background:#1a3542;color:#deeff6;border:1px solid #426577;border-radius:9px;white-space:normal;overflow-wrap:anywhere}
 .findingPicker21 select{width:100%;font-size:16px}
 .findingPicker21 button[aria-pressed=true],.findingPicker21 .submit21{background:#96e1d3;color:#0b252a;font-weight:600}
 .findingPicker21 button:disabled{opacity:.52}
 .findingPicker21 .choices21{display:flex;flex-wrap:wrap;gap:5px}
 .findingPicker21 p{margin:0;color:#bed3dd;font:14px/1.4 system-ui}
 `);
 document.head.append(style);
 const select=make('select'),line=make('p'),choices=make('div'),apply=make('button'),clear=make('button','Сбросить'),actions=make('div');
 choices.className=actions.className='choices21';
 select.setAttribute('aria-label','Область для подбора');
 select.append(new Option('Выберите область',''));
 for(const [id,name] of names)select.append(new Option(name,id));
 apply.className='submit21';apply.type=clear.type='button';
 line.setAttribute('aria-live','polite');
 actions.append(apply,clear);
 if(!region)body.append(select);
 body.append(line,choices,actions);root.append(head,body);before.before(root);
 let selected=[];
 function draw(){
  const area=region||select.value;
  const rows=combinations.filter(([id,,,signs])=>area&&inScope(id,area)&&selected.every(s=>signs.includes(s)));
  const options=new Set([...selected,...rows.flatMap(r=>r[3])]);
  choices.replaceChildren();
  for(const name of options){
   const b=make('button',name);b.type='button';
   b.setAttribute('aria-pressed',String(selected.includes(name)));
   b.onclick=()=>{
    selected=selected.includes(name)?selected.filter(x=>x!==name):[...selected,name];
    draw();Array.from(choices.children).find(c=>c.textContent===name)?.focus({preventScroll:true});
   };
   choices.append(b);
  }
  const ready=rows.filter(r=>!missingFor(r[1],selected).length);
  const count=new Set(ready.map(r=>r[1])).size;
  apply.disabled=selected.length<2||!count;
  line.textContent=!area?'Или введите в поиске «высокий DWI + низкий ИКД».':!selected.length?'Выберите минимум два признака.':selected.length===1?'Добавьте ещё один признак.':'Выбрано признаков · '+selected.length;
  if(selected.length>=2&&!count&&rows.length)line.textContent=clarification(rows.map(r=>missingFor(r[1],selected)));
  apply.textContent=apply.disabled?'Показать темы':'Показать темы · '+count;
 }
 select.onchange=()=>{selected=[];draw()};
 clear.onclick=()=>{selected=[];draw()};
 apply.onclick=()=>{
  if(apply.disabled)return;
  resetFilters();root.open=false;
  input.value=(region?'':names.get(select.value)+' · ')+selected.join(' + ');
  input.dispatchEvent(new Event('input',{bubbles:true}));
  root.scrollIntoView({block:'start'});
 };
 input.addEventListener('input',()=>{root.open=false});
 root.ontoggle=()=>{
  if(!root.open)return;
  const state=matchFindings(input.value,region);
  selected=state.rows.length||state.prompt&&state.region?state.signs:[];
  if(!region)select.value=state.region||state.rows[0]?.area||'';
  draw();
 };
 return root;
}
