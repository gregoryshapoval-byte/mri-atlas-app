import {topicKey,variants,attachmentURL} from './topic-routes23.js';
export function normalize(value) {
  return String(value || '').toLowerCase().replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const synonyms = [
  ['bi rads','birads','би радс','бирадс','бирaдс','би рaдс'], ['bone rads','bonerads','бон радс','бонрадс'],
  ['figo','фиго'], ['псад','psad','psa density','плотность пса','плотность psa','плотности пса'],
  ['ршм','рак шейки матки','рака шейки матки'], ['рпк','рак прямой кишки','рака прямой кишки'],
  ['рпж','рак предстательной железы','рак простаты','рака простаты'],
  ['рмж','рак молочной железы','рака молочной железы','рак мж'],
  ['mrf','мезоректальная фасция','мезоректальной фасции','мрф'],
  ['dwi','дви','диффузионно взвешенные изображения'], ['adc','икд','измеряемый коэффициент диффузии'],
  ['dce','дкэ','динамическое контрастирование'], ['flair','флаир','флейр'],
  ['нтг','нормотензивная гидроцефалия','нормотензивной гидроцефалии','nph'],
  ['davf','давф','дуральная ав фистула','дуральная артериовенозная фистула'],
  ['fazekas','фазекас','фазекаса','фазекасу'], ['chiari','киари'],
  ['palmer','пальмер','палмер','пальмера','пальмеру'], ['atzei','атцей'],
  ['hepple','хеппл','хеппле','хепл'], ['sugaya','сугая','сугайя'],
  ['goutallier','гуталье','гутальер'], ['outerbridge','аутербридж','аутербриджа'],
  ['castellvi','кастеллви','кастельви'], ['ramp','рамп','ramp lesion','рамп повреждение'],
  ['зкс','pcl','задняя крестообразная связка','задней крестообразной связки','задняя крестообразная'],
  ['мкс','mcl','медиальная коллатеральная связка','медиальной коллатеральной связки'],
  ['aitfl','передняя нижняя межберцовая связка','передней нижней межберцовой связки'],
  ['cfl','пяточно малоберцовая связка','пяточно малоберцовой связки'],
  ['ptfl','зтмс','задняя таранно малоберцовая связка'],
  ['olt','охп блока таранной кости','остеохондральное повреждение блока таранной кости'],
  ['atfl','птмс','передняя таранно малоберцовая связка','передней таранно малоберцовой связки'],
  ['druj','дллс','дистальный лучелоктевой сустав','дистального лучелоктевого сустава'],
  ['акс','акромиально ключичный сустав','акромиально ключичного сочленения','акромиально ключичного сустава'],
  ['дгб','сгдб','сухожилие длинной головки бицепса','сухожилия длинной головки бицепса'],
  ['разрыв','разрыва','разрывом'], ['полный','полного'], ['частичный','частичного'],
  ['ограничение диффузии','с ограничением диффузии','ограничением диффузии','ограничения диффузии','рестрикция диффузии','рестрикцией диффузии'],
  ['smart', 'смарт'], ['rifil', 'рифил'], ['hope', 'хоуп'], ['pi rr', 'pirr', 'пи рр','пирр'],
  ['уортин', 'уортина', 'warthin'], ['фнг', 'fnh', 'фокальная нодулярная гиперплазия'],
  ['гцр', 'hcc', 'гепатоцеллюлярный рак'], ['bme','окм','отек костного мозга','отека костного мозга','отеком костного мозга'],
  ['пкс', 'acl','передняя крестообразная связка','передней крестообразной связки', 'передняя крестообразная'], ['vi rads','virads','ви радс','вирадс'], ['tfcc','тфхк','треугольный фиброзно хрящевой комплекс','треугольного фиброзно хрящевого комплекса', 'треугольный фиброзно хрящевой'],
  ['лзс', 'запястье'], ['пвп', 'периваскулярные пространства'], ['si', 'кпс', 'сакроилиит'],
  ['li rads', 'ли радс', 'lirads', 'лирадс'], ['o rads', 'о радс', 'orads', 'орадс'],
  ['pi rads', 'pirads', 'пи радс', 'пирадс'], ['pi qual', 'piqual', 'пи квал', 'пиквал'],
  ['schizas', 'шизас', 'шизасу', 'шизаса'], ['modic', 'модик', 'модику', 'модика'],
  ['emvi', 'mremvi', 'mr emvi', 'эмви', 'экстрамуральная венозная инвазия'], ['bankart', 'банкарт'],
  ['bosniak', 'босняк', 'босниак'], ['zabramski', 'забрамски', 'забрамский', 'забрамскому'],
  ['sifk', 'сифк','субхондральный недостаточностный перелом коленного сустава'], ['sif on', 'сиф он'],
  ['bpe', 'бпе','фоновое паренхиматозное усиление'], ['nme', 'нме','немассовое усиление','немассового усиления','non mass enhancement'], ['ciss', 'цисс'], ['fiesta', 'фиеста'],
  ['lr', 'лр'],
];
const canonicalByTerm = new Map(
  synonyms.flatMap(([canonical, ...variants]) => variants.map(variant => [variant, canonical]))
);
const synonymPattern = new RegExp(
  '(^| )(' + [...canonicalByTerm.keys()].sort((a, b) => b.length - a.length).join('|') + ')(?= |$)', 'g'
);
const romanCategories = {i: '1', ii: '2', iii: '3', iv: '4', '2f': 'iif'};

function searchText(value) { return canonicalize(normalize(value)); }
function canonicalize(normalized) {
  return normalized
    .replace(/(^| )((?:pi|bi|vi|li|o|bone|пи|би|ви|ли|о|бон) ?(?:rads|радс)|pi ?rr|пи ?рр|figo|фиго)([0-9])/g,'$1$2 $3')
    .replace(synonymPattern, (_, boundary, term) => boundary + canonicalByTerm.get(term))
    .replace(/\b(bosniak|zabramski) (iii|ii|iv|i|2f)\b/g, (_, name, category) =>
      name + ' ' + romanCategories[category]);
}

// Keep original spelling for specialised case pickers and expand only whole phrases.
// Use whole queries only. Qualifiers, prior surgery and negations must not be stripped.
export function queryPrompt(value){
 const key=searchText(value);
 if(['свищ','свищи'].includes(key))return 'Где проходит свищ?';
 if(['разрыв atfl','разрыв птмс','птмс','atfl'].includes(key))return 'ПТМС · сравните степень повреждения';
 if(key==='неврит')return 'Зрительный нерв · сначала МР-примеры, затем справочные материалы';
 return '';
}
const routes19=[
 ['orbits','Орбиты','optic-pathway.html?topic=optic-neuritis&frame=2','Зрительный нерв · неврит, МР-примеры',['неврит','неврит зрительного нерва']],
 ['pelvis','Малый таз','perianal-mri.html','Перианальный свищ · ход и сфинктеры',['свищ','свищи']],
 ['pelvis','Малый таз','perianal-cases.html?variant=anovaginal&pelvisOrigin=female#vaginal','Ановагинальный свищ',['свищ','свищи']],
 ['pelvis','Малый таз','perianal-cases.html?variant=rectovaginal&pelvisOrigin=female#vaginal','Ректовагинальный свищ',['свищ','свищи']],
 ['pelvis','Малый таз','rectal-post-treatment.html?scenario=postoperative&postCase=comp-04&postCompare=1#cases','После операции · зона анастомоза',['свищ','свищи']],
 ['foot','Голеностоп и стопа','ankle-ligaments.html?case274=partial','ПТМС · частичный разрыв',['разрыв ATFL','разрыв ПТМС','ATFL','ПТМС']],
 ['foot','Голеностоп и стопа','ankle-ligaments.html?case274=lateral-complete','Полный разрыв латеральных связок',['разрыв ATFL','разрыв ПТМС','ATFL','ПТМС']],
 ['spine','Позвоночник','disc-nerve.html','Диски и корешки · локализация грыжи',
  ['парамедианная грыжа','парамедианная грыжа диска','парамедиальная грыжа','парамедианная протрузия','парамедианная экструзия','грыжа парамедианная','субартикулярная грыжа','парацентральная грыжа']],
 ['spine','Позвоночник','disc-nerve.html','Смежная тема · фасеточные суставы и латеральный рецессус',
  ['фасеточный синдром','фасеточная артропатия','дугоотростчатые суставы','фасеточные суставы','спондилоартроз']],
 ['wrist','Кисть и запястье','wrist-tfcc-normal.html','ТФХК · нормальная анатомия',
  ['триангулярный фиброхрящ','треугольный фиброхрящ','треугольный фиброзно хрящевой комплекс','триангулярный фиброхрящевой комплекс']],
 ['wrist','Кисть и запястье','wrist-clinical.html','ТФХК · повреждения и имитаторы',
  ['триангулярный фиброхрящ','треугольный фиброхрящ','повреждение триангулярного фиброхряща','разрыв триангулярного фиброхряща']],
].map(([id,area,url,title,keys])=>[id,area,url,title,keys.map(searchText)]);
// Reviewed anatomy destinations are shared by the home search and each regional menu.
// Match complete short queries only. A diagnostic qualifier must not be discarded.
const normalRoutes=[];
function anatomy(id,area,url,title,aliases,kind='Анатомический атлас'){
 normalRoutes.push({id,area,url,title,kind,keys:aliases.split('|').map(normalize)});
}
for(const [id,area,url,words] of [
 ['brain','Головной мозг','brain.html?set=multiplanar','головного мозга|мозга|гм'],
 ['orbits','Орбиты','orbits-anatomy.html','орбит|орбиты'],
 ['temporal-bone','Височная кость','temporal-bone-t1.html','височной кости|височных костей'],
 ['face-neck','Лицо и шея','face-neck-mri.html','шеи|лица и шеи'],
 ['spine','Позвоночник','spine-mri.html','позвоночника|поясничного отдела'],
 ['shoulder','Плечо','shoulder-mri.html','плеча|плечевого сустава'],
 ['elbow','Локтевой сустав','elbow-mri.html','локтя|локтевого сустава'],
 ['wrist','Кисть и запястье','wrist-mri.html','запястья|лучезапястного сустава|лзс'],
 ['wrist','Кисть и запястье','hand-mri.html','кисти'],
 ['hip','Тазобедренный сустав','hip-mri.html','тбс|тазобедренного сустава'],
 ['knee','Коленный сустав','knee-mri.html','колена|коленного сустава'],
 ['foot','Голеностоп и стопа','foot-mri.html','голеностопа|голеностопного сустава|стопы'],
 ['abdomen','Брюшная полость','abdomen-mri.html','живота|брюшной полости'],
 ['female-pelvis','Женский таз','female-pelvis-mri.html','женского таза|таза|малого таза'],
 ['male-pelvis','Мужской таз','male-pelvis-mri.html','мужского таза|таза|малого таза'],
 ['upper-limb','Верхняя конечность','upper-limb-mri.html','верхней конечности'],
 ['lower-limb','Нижняя конечность','lower-limb-mri.html','нижней конечности'],
 ['bones','Кости и костный мозг','bone-normal.html','костного мозга']
]){
 const keys=words.split('|').flatMap(w=>['анатомия '+w,'мр анатомия '+w,'нормальная анатомия '+w,'мрт '+w+' норма','анатомия мрт '+w]);
 keys.push(area+' норма','норма '+area,'анатомия '+area);
 if(id==='foot')keys.push('голеностоп норма','мрт голеностоп норма','норма голеностоп');
 anatomy(id,area,url,area+' · нормальная анатомия',keys.join('|'));
}
anatomy('spine','Позвоночник','spine-mri.html?series=625-contraste_t2&frame=8&structure=1545','Студенистое (пульпозное) ядро · T2','пульпозное ядро|студенистое ядро|пульпозное ядро диска|ядро межпозвонкового диска|nucleus pulposus');
anatomy('knee','Коленный сустав','knee-mri.html?series=653-contraste_dp&frame=55&structure=1703','Латеральный мениск · PD-SPIR','латеральный мениск|наружный мениск|анатомия латерального мениска');
anatomy('knee','Коленный сустав','knee-mri.html?series=653-contraste_dp&frame=74&structure=1708','Медиальный мениск · PD-SPIR','медиальный мениск|внутренний мениск|анатомия медиального мениска');
const elbowBags='сумки локтя|сумки локтевого сустава|бурсы локтя|бурсы локтевого сустава|локтевые сумки';
anatomy('elbow','Локтевой сустав','elbow-mri.html?series=642-contraste_dpfs&frame=24&structure=2387','Подкожная сумка локтевого отростка',elbowBags+'|сумка локтевого отростка|локтевая сумка');
anatomy('elbow','Локтевой сустав','elbow-mri.html?series=642-contraste_dpfs&frame=47&structure=2390','Двуглаволучевая сумка',elbowBags+'|двуглаволучевая сумка|бицепиторадиальная сумка');
const hipBags='сумки тбс|бурсы тбс|сумки тазобедренного сустава|бурсы тазобедренного сустава|сумки бедра';
anatomy('hip','Тазобедренный сустав','hip-mri.html?series=632-contraste_dpfs&frame=27&structure=2416','Вертельные сумки средней ягодичной мышцы',hipBags+'|вертельные сумки|вертельная сумка');
anatomy('hip','Тазобедренный сустав','hip-mri.html?series=632-contraste_dpfs&frame=23&structure=2423','Подвздошно-гребенчатая сумка',hipBags+'|подвздошно гребенчатая сумка|подвздошно гребешковая сумка');
for(const [sex,area,series,frame] of [['female','Женский таз',629,10],['male','Мужской таз',312,12]]){
 const add=(name,word,aliases)=>anatomy(sex+'-pelvis',area,sex+'-pelvis-mri.html?layers=spaces&series='+series+'-contraste_&frame='+frame+(word?'&space262='+word:''),area+' · '+name,aliases);
 add('фасции и пространства','','фасции таза|пространства таза|фасции малого таза|пространства малого таза|тазовые фасции|фасции и пространства таза|фасции и пространства малого таза|фасции '+(sex==='female'?'женского':'мужского')+' таза');
 add('мезоректум','mesorectum','мезоректум|мезоректальная клетчатка');
 add('мезоректальная фасция','mrf','анатомия мезоректальной фасции|фасция мезоректума');
}
const female=(url,title,keys,kind)=>anatomy('female-pelvis','Женский таз',url,title,keys,kind);
female('female-pelvis-mri.html?layers=esur&series=629-contraste_&frame=10','Компартменты на МРТ · ESUR','компартменты|компартменты таза|компартменты малого таза|компартменты эндометриоза|компартменты esur|карта эндометриоза|компартменты женского таза|эндометриоз компартменты');
female('female-pelvis-clinical.html?vagcase=gartner&frame=0#cysts','Киста гартнерова хода','киста гартнерова хода|киста гартнера|гартнера|гартнерова киста|киста гарнера|гартнеров ход|киста гартнеровского хода','Клинический пример');
female('endometriosis.html?tab=cases&endocase=nerve-roots','Эндометриоз · корешки S3–S4','сплетение s3 s4|крестцовое сплетение s3 s4|эндометриоз s3 s4','Клинический пример');
anatomy('pelvis','Малый таз','perianal-cases.html#stage8Classification','Свищи · Parks, St James и Garg','свищ st james|свищи st james|st james|st james свищ|свищ ст джеймс|классификация st james','Классификация');
const schwannoma='невринома|шваннома|контрастирование невриномы|контрастирование шванномы|невринома с контрастом';
anatomy('temporal-bone','Височная кость','vestibular.html#real300','Вестибулярная шваннома · МР-примеры Koos',schwannoma+'|невринома слухового нерва','Клинический пример');
anatomy('orbits','Орбиты','orbit-tumors.html?topic=schwannoma','Шваннома орбиты',schwannoma+'|невринома орбиты','Клинический пример');
anatomy('abdomen','Брюшная полость','abdomen-mri.html?layers=spaces&slice=16','Фасции и пространства живота','фасции живота|пространства живота|фасции брюшной полости|забрюшинные пространства|фасции и пространства живота');
anatomy('abdomen','Брюшная полость','abdomen-mri.html?layers=spaces&space262=renal-fascia&slice=16','Почечная фасция','фасции почек|почечная фасция|почечные фасции|фасция герота');
anatomy('abdomen','Брюшная полость','abdomen-mri.html?layers=spaces&space262=lesser&slice=12','Сальниковая сумка','сальниковая сумка|bursa omentalis');
function anatomyMatches(value,scope){
 const q=normalize(value);
 return normalRoutes.filter(r=>r.keys.includes(q)&&(!scope||scope===r.area||scope===r.id||
  (['Малый таз','pelvis'].includes(scope)&&r.id.endsWith('-pelvis'))||
  (r.id==='pelvis'&&['male-pelvis','female-pelvis'].includes(scope))||
  (r.url==='vestibular.html#real300'&&['brain','Головной мозг'].includes(scope))))
 .map(({title,kind,area,url})=>({title,kind,area,url,normalOnly:true}));
}
export function routesForQuery(value,scope=''){
 const curated=anatomyMatches(value,scope);
 if(curated.length)return curated;
 // MRF also has staging and case routes. Retain them alongside the two normal series.
 const fascia=searchText(value)===searchText('MRF')?anatomyMatches('фасция мезоректума',scope):[];
 if(fascia.length){
  const cases=directCases(value,scope).map(hit=>({...hit,area:'Малый таз'}));
  return [...cases,...fascia];
 }
 const male=scope==='male-pelvis';
 if(['male-pelvis','female-pelvis'].includes(scope))scope='pelvis';
 const key=searchText(value);
 const ligament=/^(?:нет (?:признаков )?разрыв |без (?:признаков )?разрыв )(пкс|зкс)$|^(пкс|зкс) (?:целая|сохранена|без разрыв|не повреждена)$/.exec(key);
 if(ligament){
  if(scope&&!['knee','Коленный сустав'].includes(scope))return [];
  const name=ligament[1]||ligament[2];
  return [{title:name.toUpperCase()+' · сравнить с нормой',kind:'Анатомический ориентир',area:'Коленный сустав',url:'knee-navigator.html#case=cruciate-'+(name==='пкс'?'acl':'pcl')+'-normal',normalOnly:true}];
 }
 return routes19.filter(([id,area,url,,aliases])=>(!male||!url.includes('pelvisOrigin=female'))&&(!scope||scope===area||scope===id)&&aliases.includes(key))
   .map(([,area,url,title])=>({area,url,title,kind:'Быстрый переход'}));
}
export function clinicalQueries(value) {
  const raw=normalize(value), canonical=searchText(raw);
  if(!raw)return [];
  return [...new Set([value,canonical])];
}

import {searchAreas} from './search-areas421.js';
export {searchAreas};

// Only fill reviewed legacy routes. Keep published records and explicit scopes intact.
const legacyAreas = new Map([
  ['cuff-model.html', 'Плечо'],
  ['perianal-cases.html', 'Малый таз'],
  ...[
    'brain-metastases-followup', 'brain-metastases', 'brain-oncology247', 'brain-tumor-cases',
    'cns-lymphoma', 'craniopharyngioma', 'diffuse-gliomas', 'ependymal', 'glioblastoma',
    'glioneuronal', 'hemangioblastoma', 'meningioma', 'multiple-sclerosis', 'neurocytoma',
    'pilocytic', 'sellar', 'vestibular',
  ].map(name => [name+'.html', 'Головной мозг']),
]);

export const bonesArea = 'Кости и костный мозг';
export const isBonePage = url => /^bone-(marrow|lesions)\.html(?:[?#]|$)/.test(url);

export function scopesFor(entry){
 const bone=isBonePage(entry.url);
 if(bone)return [...new Set([bonesArea,...searchAreas(entry.area)])];
 return searchAreas(entry.area||legacyAreas.get(entry.url?.split(/[?#]/)[0])||'');
}

export function prepare(entries) {
  return entries.map(entry => {
    const area = isBonePage(entry.url) ? bonesArea : entry.area || legacyAreas.get(entry.url?.split(/[?#]/)[0]) || '';
    const original=normalize([entry.title, area, entry.text, ...(entry.aliases ?? [])].join(' '));
    const canonical=canonicalize(original);
    return {
      ...entry, area,
      nTitle: searchText(entry.title),
      nAliases: (entry.aliases ?? []).map(searchText),
      nText: original===canonical ? canonical : canonical+' '+original,
      // Many old pattern rows were filed under the lower limb only.
      scopes: scopesFor(entry),
    };
  });
}

const resultKinds = {
  module: ['Модуль', 'Тема', 'Клинический модуль', 'clinical', 'Клиническая тема', 'Справочник'],
  pattern: ['Паттерн'],
  case: ['Клинический пример', 'Учебная схема', 'Реальные МРТ', 'МР-сравнение', 'case', 'Клинический разбор', 'Клиническое сравнение', 'Реальные снимки', 'Реальные примеры / критерии'],
  anatomy: ['Анатомический атлас', 'Модель', 'Область', '3D-модель'],
};

// Avoid allocating a padded copy of the complete clinical text for every term.
function whole(text, term) {
  for(let i=text.indexOf(term);i!==-1;i=text.indexOf(term,i+1)){
    const end=i+term.length;
    if((!i||text[i-1]===' ')&&(end===text.length||text[end]===' '))return true;
  }
  return false;
}
const wordScore = (entry, term) => {
  if (entry.nTitle === term) return 100;
  if (whole(entry.nTitle,term)) return 40;
  if (whole(entry.nText,term)) return 8;
  if (/[а-я]/.test(term) && entry.nTitle.includes(term)) return 4;
  if (term.length >= 6 && /^[а-я]+$/.test(term) && entry.nText.includes(term.slice(0, -2))) return 1;
  return 0;
};

export function search(entries, query, kind = 'all', area = '') {
  const normalized = searchText(query);
  if (!normalized) return [];
  const terms = [...new Set(normalized.split(' '))];
  const ranked = entries.flatMap(entry => {
    if (kind !== 'all' && !resultKinds[kind]?.includes(entry.kind)) return [];
    if (area && !entry.scopes.includes(area)) return [];
    const exactAlias = entry.nAliases.includes(normalized);
    let points=0;
    for(const term of terms){
      const match=wordScore(entry,term);
      if(!match&&!exactAlias)return [];
      points+=match;
    }
    // In these reviewed modules the curated alias leads to the comparison or
    // classification. Keep older single examples in the same results below it.
    const aliasWeight=/^(wrist-clinical|wrist-interosseous|perianal-mri)\.html[?#]/.test(entry.url)?600:400;
    const score = points
      + (entry.nTitle === normalized ? 500 : 0) + (exactAlias ? aliasWeight : 0) + (entry.kind === 'Паттерн' ? 2 : 0);
    return [{...entry, score}];
  }).sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'ru'));
  // Keep both legacy IDs for saved items. Only collapse identical destinations after ranking.
  const seen = new Set();
  return ranked.filter(entry => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}


// Exact shortcuts supplement the full-text catalogue. Never drop a qualifier or a negation.
const shortcuts18 = [
  ["foot", "ankle-ligaments.html?case274=g8", "Сочетанная травма латеральных и медиальных связок"],
  ["foot", "ankle-ligaments.html?case274=g6", "Сохранные латеральные связки", "PTFL", "ЗТМС", "CFL норма", "интактная ПТМС"],
  ["foot", "ankle-ligaments.html?case274=syndesmosis-anterior", "Разрыв передней нижней межберцовой связки", "AITFL", "разрыв AITFL", "разрыв синдесмоза"],
  ["foot", "ankle-ligaments.html?case274=synd-normal", "Синдесмоз в норме"],
  ["foot", "ankle-ligaments.html?case274=deltoid-normal#deltoid3d", "Дельтовидная связка 3D", "3D дельтовидной связки", "дельтовидная связка 3д"],
  ["foot", "ankle-ligaments.html?case274=deltoid-normal", "Дельтовидная связка в норме", "дельтовидная связка", "пучки дельтовидной связки", "дельтовидная связка анатомия"],
  ["foot", "ankle-ligaments.html?case274=spring-normal", "Подошвенная пяточно-ладьевидная связка в норме", "spring ligament", "пружинная связка"],
  ["foot", "ankle-ligaments.html?case274=sinus-contact", "Латеральное соударение и пазуха предплюсны"],
  ["foot", "ankle-tendons.html?case274=achilles-partial", "Частичный разрыв ахиллова сухожилия", "частичный разрыв ахилла", "надрыв ахилла", "разрыв ахилла"],
  ["foot", "ankle-tendons.html?case274=td-postop", "Ахиллово сухожилие после операции"],
  ["foot", "heel-pain.html?case274=hp-stress", "Стрессовый перелом пяточной кости", "стресс перелом пятки"],
  ["foot", "ankle-ligaments.html?case274=partial", "Частичный разрыв передней таранно-малоберцовой связки", "частичный разрыв ATFL", "частичный разрыв ПТМС", "неполный разрыв ПТМС", "надрыв ATFL", "разрыв ПТМС", "ATFL"],
  ["foot", "ankle-ligaments.html?case274=sprain", "Повреждение без видимого разрыва · голеностоп", "растяжение ПТМС"],
  ["foot", "ankle-ligaments.html?case274=chronic", "Рубцовые изменения · голеностоп", "рубец ПТМС", "хроническая травма ATFL"],
  ["foot", "ankle-ligaments.html?case274=avulsion", "Авульсия у синдесмоза", "перелом Вагстаффа"],
  ["foot", "ankle-ligaments.html?case274=sinus-injury", "Подтаранные связки", "синдром пазухи предплюсны", "sinus tarsi"],
  ["foot", "ankle-ligaments.html?case274=deltoid-superficial-partial", "Поверхностный слой дельтовидной связки", "разрыв дельтовидной связки", "поверхностная часть дельтовидной связки"],
  ["foot", "ankle-ligaments.html?case274=lateral-complete", "Разрыв латеральных связок", "ATFL", "полный разрыв ПТМС", "разрыв ATFL", "разрыв ПТМС", "полный разрыв ATFL", "разрыв CFL", "разрыв пяточно-малоберцовой связки"],
  ["foot", "ankle-ligaments.html?case274=g7", "Повреждение синдесмоза", "синдесмоз", "дистальный межберцовый синдесмоз", "высокое растяжение голеностопа"],
  ["foot", "ankle-ligaments.html?case274=deltoid-deep-partial", "Частичный разрыв дельтовидной связки", "глубокий слой дельтовидной связки", "разрыв дельтовидной связки", "глубокая часть дельтовидной связки"],
  ["foot", "ankle-ligaments.html?case274=g13", "Разрыв подошвенной пяточно-ладьевидной связки", "разрыв spring ligament", "разрыв пружинной связки"],
  ["foot", "ankle-tendons.html?case274=g16", "Продольное расщепление короткого малоберцового сухожилия", "сплит короткой малоберцовой", "продольный разрыв короткой малоберцовой", "split peroneus brevis", "сплит разрыв сухожилия короткой малоберцовой мышцы"],
  ["foot", "ankle-tendons.html?case274=g15", "Повреждение верхнего удерживателя · голеностоп", "вывих малоберцовых сухожилий", "подвывих сухожилий малоберцовых мышц"],
  ["foot", "ankle-tendons.html?case274=g17", "Разрыв длинного малоберцового сухожилия"],
  ["foot", "ankle-tendons.html?case274=g12", "Тендинопатия задней большеберцовой мышцы", "тендинопатия ЗББМ", "дисфункция сухожилия задней большеберцовой мышцы", "PTTD"],
  ["foot", "ankle-tendons.html?case274=g10", "Полный разрыв ахиллова сухожилия", "разрыв ахилла", "полный разрыв ахилла", "диастаз ахилла"],
  ["foot", "ankle-tendons.html?case274=td-achilles", "Тендинопатия средней части ахиллова сухожилия", "тендинопатия ахилла", "тендиноз ахиллова сухожилия"],
  ["foot", "ankle-tendons.html?case274=td-paratenon", "Паратенонит ахиллова сухожилия"],
  ["foot", "ankle-tendons.html?case274=td-flex", "Теносиновит длинного сгибателя большого пальца", "теносиновит FHL"],
  ["foot", "ankle-tendons.html?case274=td-ant", "Разрыв сухожилия передней большеберцовой мышцы"],
  ["foot", "ankle-tendons.html?case274=td-ext", "Теносиновит длинного разгибателя пальцев"],
  ["foot", "ankle-tendons.html?case274=td-angle", "Эффект магического угла · голеностоп", "магический угол голеностоп"],
  ["foot", "heel-pain.html?case274=hp-bursae", "Подкожный пяточный бурсит"],
  ["foot", "heel-pain.html?case274=hp-insertion", "Инсерционная тендинопатия без разрыва"],
  ["foot", "heel-pain.html?case274=hp-haglund", "Деформация Хаглунда", "Хаглунд", "синдром Хаглунда"],
  ["foot", "heel-pain.html?case274=hp-fascia", "Подошвенная фасциопатия", "плантарный фасциит", "подошвенный фасциит", "фасциоз подошвенной фасции"],
  ["foot", "ankle-tendons.html?case274=g9", "Добавочные мышцы и карта сухожилий"],
  ["foot", "heel-pain.html?case274=g10", "Инсерционная тендинопатия и частичный разрыв", "разрыв ахилла у прикрепления"],
  ["foot", "heel-pain.html?case274=g19", "Разрыв подошвенной фасции", "разрыв подошвенного апоневроза"],
  ["foot", "heel-pain.html?case274=g20", "Ганглий и смещение нерва", "ганглий тарзального канала"],
  ["foot", "ankle-impingement.html?case274=lavery3", "Задний импинджмент · треугольная кость", "задний импинджмент голеностопа", "os trigonum", "треугольная кость"],
  ["foot", "ankle-impingement.html?case274=stieda", "Отросток Стайды или os trigonum", "отросток Штиды"],
  ["foot", "ankle-impingement.html?case274=im-pm", "Заднемедиальный импинджмент"],
  ["foot", "ankle-impingement.html?case274=im-anterior", "Передний костный импинджмент", "передний импинджмент голеностопа"],
  ["foot", "ankle-impingement.html?case274=im-al", "Переднелатеральный импинджмент"],
  ["foot", "ankle-impingement.html?case274=im-am", "Переднемедиальный импинджмент"],
  ["foot", "ankle-impingement.html?case274=g14", "Подмалоберцовый и таранно-пяточный конфликт"],
  ["foot", "ankle-impingement.html?case274=g13", "Пазуха предплюсны · вальгус"],
  ["foot", "ankle-impingement.html?case274=arthritis", "Артрит и синовит · детский пример · голеностоп"],
  ["foot", "ankle-impingement.html?case274=tgct", "Теносиновиальная гигантоклеточная опухоль · голеностоп", "ТГКО голеностопа", "ПВНС голеностопа"],
  ["foot", "ankle-impingement.html?case274=bodies", "Синовиальный хондроматоз и тела · голеностоп"],
  ["foot", "ankle-impingement.html?case274=mass", "Мягкотканное образование или ганглий · голеностоп"],
  ["foot", "ankle-impingement.html?case274=tibial#shot-4", "Тарзальный канал · большеберцовый нерв", "тарзальный канал", "синдром тарзального канала", "тарзальный туннельный синдром"],
  ["foot", "ankle-impingement.html?case274=medial#shot-3", "Медиальный подошвенный нерв"],
  ["foot", "ankle-impingement.html?case274=lateral#shot-3", "Латеральный подошвенный нерв"],
  ["foot", "ankle-impingement.html?case274=baxter#shot-3", "Нерв Бакстера · нижний пяточный", "нерв Бакстера", "нейропатия Бакстера", "невропатия нерва Бакстера", "атрофия мышцы отводящей мизинец стопы", "Baxter"],
  ["foot", "ankle-impingement.html?case274=common#shot-3", "Общий малоберцовый нерв"],
  ["foot", "ankle-impingement.html?case274=deep-fib#shot-3", "Глубокий малоберцовый нерв"],
  ["foot", "ankle-impingement.html?case274=super-fib#shot-3", "Поверхностный малоберцовый нерв"],
  ["foot", "ankle-impingement.html?case274=sural#shot-3", "Икроножный нерв"],
  ["foot", "talar-olt.html?case274=r2a#hepple274", "Hepple I–V", "Hepple", "классификация Hepple", "стадии Hepple"],
  ["foot", "talar-olt.html?case274=r2a", "Hepple I", "Hepple 1", "Hepple тип 1"],
  ["foot", "talar-olt.html?case274=r2cd", "Hepple IIA", "Hepple 2a", "Hepple 2а", "Hepple IIа"],
  ["foot", "talar-olt.html?case274=olt-iib", "Hepple IIB · схема и МРТ IIA", "Hepple 2b", "Hepple 2б", "Hepple IIб", "Hepple IIB"],
  ["foot", "talar-olt.html?case274=r2e", "Hepple III", "Hepple 3", "Hepple тип 3", "отделенный фрагмент без смещения таранной кости"],
  ["foot", "talar-olt.html?case274=r2f", "Hepple IV", "Hepple 4", "смещенный фрагмент таранной кости"],
  ["foot", "talar-olt.html?case274=g4", "Hepple V", "Hepple 5", "субхондральная киста блока таранной кости"],
  ["foot", "talar-olt.html?case274=g5", "Стабильность и измерения · голеностоп", "OLT", "ОХП блока таранной кости", "остеохондральное повреждение блока таранной кости", "измерить OLT", "стабильность OLT"],
  ["foot", "talar-olt.html?case274=g1", "Недостаточностный перелом таранной кости", "субхондральный перелом головки таранной кости"],
  ["foot", "talar-olt.html?case274=cartilage", "Хрящ блока в динамике"],
  ["foot", "talar-olt.html?case274=bruise", "Контузия или скрытый перелом · голеностоп"],
  ["foot", "talar-olt.html?case274=reactive", "Реактивный отёк пятки"],
  ["foot", "talar-olt.html?case274=navicular", "Стрессовый перелом ладьевидной кости"],
  ["foot", "talar-olt.html?case274=stress", "Стрессовые переломы · голеностоп"],
  ["foot", "talar-olt.html?case274=infarct", "Остеонекроз и перелом таранной кости · голеностоп"],
  ["foot", "talar-olt.html?case274=ossicle", "Добавочная кость или перелом · голеностоп"],
  ["foot", "talar-olt.html?case274=bridge", "Таранно-пяточная коалиция", "талокальканеальная коалиция"],
  ["foot", "talar-olt.html?case274=anteriorBridge", "Пяточно-ладьевидная коалиция", "кальканеонавикулярная коалиция"],
  ["foot", "talar-olt.html?case274=ankleOA", "Голеностопный артроз или конфликт"],
  ["foot", "talar-olt.html?case274=subOA", "Подтаранный артроз или конфликт"],
  ["foot", "ankle-tendons.html?case274=g10#report274", "шаблон разрыва ахилла"],
  ["foot", "talar-olt.html?case274=g5#report274", "описание OLT"],
  ["foot", "ankle-tendons.html?case274=g10#criteria274", "измерения ахилла"],
  ["foot", "ankle-ligaments.html?case274=lateral-complete#report274", "описание разрыва ПТМС"],

  ["knee", "knee-navigator.html#case=cruciate-acl-partial", "Частичный разрыв ПКС", "частичное повреждение ПКС", "неполный разрыв передней крестообразной связки", "разрыв ПКС"],
  ["knee", "knee-navigator.html#case=cruciate-acl-complete", "Полный разрыв ПКС", "тотальный разрыв ПКС", "полный разрыв передней крестообразной связки", "разрыв ПКС"],
  ["knee", "knee-navigator.html#case=cruciate-pcl-partial", "Частичный разрыв ЗКС", "частичное повреждение ЗКС", "неполный разрыв ЗКС"],
  ["knee", "knee-navigator.html#case=collateral-mcl-partial", "Частичный разрыв МКС", "повреждение медиальной коллатеральной связки", "неполный разрыв МКС"],
  ["knee", "knee-navigator.html#case=meniscus-posterior-root-three-planes", "Задний корень медиального мениска", "разрыв заднего корня медиального мениска", "отрыв заднего корня", "дефект корня мениска"],
  ["knee", "knee-navigator.html#case=meniscus-ramp", "RAMP", "рамп повреждение", "менискокапсулярное повреждение", "разрыв менискокапсулярного соединения"],
  ["knee", "knee-navigator.html#case=meniscus-bucket-handle", "Ручка лейки", "разрыв по типу ручки лейки", "смещенный фрагмент мениска"],
  ["knee", "knee-navigator.html#case=meniscus-zip-lateral", "ZIP", "zip lesion", "зип повреждение"],
  ["knee", "knee-navigator.html#case=subchondral-sifk", "SIFK", "недостаточностный перелом мыщелка", "субхондральный перелом колена"],
  ["knee", "knee-navigator.html#case=subchondral-sif-on", "SIF-ON", "субхондральный перелом с остеонекрозом", "сиф он"],
  ["knee", "knee-navigator.html#case=motion-6", "Вывих надколенника", "латеральный вывих надколенника", "вывих пателлы"],
  ["knee", "knee-navigator.html#case=spaces-0", "Киста Бейкера", "подколенная киста", "киста подколенной ямки"],
  ["knee", "knee-navigator.html#case=post-node", "Синдром циклопа", "циклоп после пластики ПКС", "узел циклоп"],
  ["knee", "cartilage.html#anatomy326", "Дефект хряща", "повреждение хряща", "измерить дефект хряща", "хондральный дефект"],
  ["knee", "cartilage.html#compare326", "Outerbridge", "аутербридж", "степень хондромаляции"],
  ["knee", "knee-sif.html#reports325", "SIFK описание", "шаблон SIFK", "как описать SIFK"],
  ["shoulder", "shoulder-labrum.html?labrum267=bankart-conventional&mode=mri&frame=0", "Bankart", "повреждение Банкарта", "разрыв передненижней губы"],
  ["shoulder", "shoulder-labrum.html?labrum267=slap-curve&mode=mri&frame=0", "SLAP", "разрыв верхней губы", "слап повреждение"],
  ["shoulder", "shoulder-instability.html?bone=hill&frame=0", "Hill Sachs", "Хилл Сакс", "дефект Хилла Сакса"],
  ["shoulder", "shoulder-stage8.html?case=distal&frame=0", "Спиногленоидальная вырезка", "изолированный отек подостной мышцы", "киста спиногленоидальной вырезки"],
  ["shoulder", "shoulder-stage8.html?case=proximal&frame=0", "Вырезка лопатки", "киста вырезки лопатки", "отек надостной и подостной мышц"],
  ["shoulder", "shoulder-stage7.html?case=osteo&frame=0", "Остеолиз ключицы", "остеолиз дистального конца ключицы", "остеолиз АКС"],
  ["shoulder", "shoulder-stage7.html?case=oa&frame=0", "Артроз АКС", "остеоартроз АКС", "артроз акромиально ключичного сочленения"],
  ["shoulder", "shoulder-stage7.html?case=axillary&frame=0", "Адгезивный капсулит", "замороженное плечо", "капсулит плечевого сустава"],
  ["shoulder", "cuff.html?cuffCase=full&cuffFrame=0", "Полнослойный разрыв манжеты", "полнослойный разрыв надостной мышцы", "сквозной разрыв манжеты"],
  ["shoulder", "cuff.html?cuffCase=goutallier&cuffFrame=0", "Goutallier", "жировая инфильтрация манжеты", "гуталье"],
  ["wrist", "wrist-clinical.html#central", "Центральная перфорация ТФХК", "центральный разрыв TFCC", "Palmer 1A"],
  ["wrist", "wrist-clinical.html#fovea", "Фовеальный отрыв ТФХК", "разрыв фовеального прикрепления", "глубокий пучок TFCC"],
  ["wrist", "wrist-clinical.html#palmer", "Palmer", "классификация Пальмера", "типы повреждения ТФХК"],
  ["wrist", "wrist-clinical.html#atzei", "Atzei", "классификация Атцей", "атцей"],
  ["wrist", "wrist-druj.html#position", "Нестабильность ДЛЛС", "дистальный лучелоктевой сустав", "подвывих головки локтевой кости"],
  ["wrist", "wrist-nerve-atlas.html#carpal-tunnel", "Карпальный канал", "синдром запястного канала", "компрессия срединного нерва"],
  ["wrist", "wrist-nerve-atlas.html#guyon-normal", "Канал Гийона", "локтевой нерв на запястье", "нерв в канале Гийона"],
  ["wrist", "wrist-tendon-atlas.html#de-quervain", "Болезнь де Кервена", "теносиновит первого канала", "де кервен"],
  ["brain", "brain-tumors.html", "Глиома", "глиальные опухоли", "опухоль головного мозга"],
  ["brain", "brain-metastases-module.html", "Метастазы", "метастазы в головной мозг", "мтс головного мозга"],
  ["brain", "brain-metastases.html?case306=met-1-10", "Перифокальный отёк при метастазе", "отек", "отек белого вещества", "перифокальный отек"],
  ["brain", "csf-disorders.html?case306=edema1", "Интерстициальный отёк", "отек", "перивентрикулярный отек", "трансэпендимальный отек"],
  ["brain", "csf-disorders.html?case306=nph", "Нормотензивная гидроцефалия", "НТГ", "DESH"],
  ["brain", "chiari.html?case306=chiari-1", "Киари", "опущение миндалин мозжечка", "мальформация Арнольда Киари"],
  ["brain", "small-vessel.html?case306=dwmh2", "Fazekas", "лейкоареоз", "фазекас 2"],
  ["brain", "demyelination.html?case306=ms-pv", "Рассеянный склероз", "РС", "перивентрикулярные очаги демиелинизации"],
  ["brain", "dural-av-fistula.html", "Дуральная АВ фистула", "ДАВФ", "дуральная артериовенозная фистула"],
  ["brain", "glioma-followup.html?case306=pseudo&panel306=2", "Псевдопрогрессирование", "глиома после лечения", "прогрессирование или лучевые изменения"],
  ["orbits", "optic-pathway.html?topic=optic-neuritis&frame=2", "Неврит зрительного нерва", "ретробульбарный неврит", "оптический неврит"],
  ["orbits", "optic-pathway.html?topic=perineuritis", "Периневрит", "периневрит зрительного нерва", "усиление оболочек зрительного нерва"],
  ["orbits", "orbit-muscles.html?topic=ted", "Эндокринная офтальмопатия", "тиреоидная орбитопатия", "утолщение глазодвигательных мышц"],
  ["orbits", "orbit-muscles.html?topic=myositis", "Орбитальный миозит", "миозит прямой мышцы", "миозит орбиты"],
  ["orbits", "orbit-tumors.html?topic=sheath-meningioma", "Менингиома оболочки зрительного нерва", "менингиома зрительного нерва", "ONSM"],
  ["orbits", "orbit-vascular.html?topic=ccf", "Каротидно кавернозное соустье", "ККС", "расширение верхней глазной вены"],
  ["orbits", "orbit-inflammation.html?topic=cellulitis", "Флегмона орбиты", "орбитальный целлюлит", "воспаление клетчатки орбиты"],
  ["orbits", "orbit-lacrimal.html?topic=dacryoadenitis", "Дакриоаденит", "воспаление слезной железы", "увеличение слезной железы"],
  ["male-pelvis", "prostate-cancer.html#assessment", "PI-RADS", "РПЖ", "рак простаты", "рак предстательной железы"],
  ["male-pelvis", "prostate-cancer.html#primaryVolume", "Плотность ПСА", "PSAD", "объем простаты", "плотность PSA"],
  ["male-pelvis", "prostate-cancer.html?tab252=report#primaryStaging", "Стадирование РПЖ", "экстрапростатическое распространение", "инвазия семенных пузырьков"],
  ["male-pelvis", "prostate-recurrence.html", "PI-RR"],
  ["male-pelvis", "prostate-recurrence.html#assessment", "Критерии PI-RR", "PI-RR", "рецидив рака простаты", "рецидив РПЖ"],
  ["male-pelvis", "prostate-adt.html?case338=adt-response&frame=3#real338", "Простата на фоне гормонотерапии", "РПЖ после ГТ", "андрогенная депривация"],
  ["pelvis", "rectal-cancer.html?tab252=staging#staging", "Стадирование РПК", "рак прямой кишки", "мезоректальная фасция", "MRF"],
  ["pelvis", "rectal-cancer.html?case252=t3b-depth&tab252=cases&frame=0#cases", "mrT3b", "mr T3b", "РПК T3b", "прямая кишка T3b"],
  ["pelvis", "rectal-cancer.html?tab252=nodes#emviTool", "EMVI", "венозная инвазия РПК", "mrEMVI"],
  ["pelvis", "rectal-cancer.html?tab252=nodes#nodeTool", "Лимфоузлы РПК", "мезоректальные лимфоузлы", "узлы мезоректума"],
  ["pelvis", "rectal-post-treatment.html#classifications", "Рестадирование РПК", "mrTRG", "РПК после ХЛТ"],
  ["pelvis", "virads.html#u9rules", "VI-RADS", "рак мочевого пузыря", "вирадс"],
  ["pelvis", "perianal-cases.html?case252=aly-1&frame=0#cases", "Межсфинктерный свищ", "интерсфинктерный свищ", "свищ Parks"],
  ["female-pelvis", "cervical-cancer.html?stageGuide=1#ccGuide", "Рак шейки матки", "РШМ", "FIGO шейка матки"],
  ["female-pelvis", "endometrial-cancer.html#ec-stages", "Рак эндометрия", "FIGO 2023", "рак тела матки"],
  ["female-pelvis", "endometrial-cancer.html#ec8-assessment", "Инвазия миометрия", "глубина инвазии миометрия", "измерить инвазию миометрия"],
  ["female-pelvis", "fibroids.html#myomaGuide", "Миома", "тип миомы FIGO", "лейомиома матки"],
  ["female-pelvis", "orads-mri.html#score", "O-RADS MRI", "образование придатков", "опухоль яичника"],
  ["female-pelvis", "adenomyosis.html?caseAdeno=diffuse", "Аденомиоз", "диффузный аденомиоз", "утолщение переходной зоны матки"],
  ["female-pelvis", "orads-mri.html?ovcase=endo&frame=2#real", "Эндометриома", "эндометриоидная киста", "эндометриома яичника"],
  ["female-pelvis", "endometriosis.html?endocase=esur-rectum&tab=cases", "Глубокий эндометриоз", "эндометриоз кишки", "инфильтративный эндометриоз"],
  ["breast", "breast-staging.html#breastT", "Стадирование РМЖ", "рак молочной железы", "РМЖ", "TNM МЖ"],
  ["breast", "breast-mri.html#lexicon", "Кинетика", "кривая накопления контраста", "кинетика усиления"],
  ["breast", "breast-mri.html#breastClock", "Циферблат", "локализация по часам", "условный циферблат"],
  ["breast", "breast-mri.html#birads", "BI-RADS", "бирадс", "категории BI-RADS"],
  ["breast", "breast-staging.html#nodes", "Лимфоузлы МЖ", "подмышечные лимфоузлы", "аксильные лимфоузлы"],
  ["breast", "breast-staging.html#extent", "Размер опухоли МЖ", "размах поражения", "измерение опухоли молочной железы"],
];
const directIndex=new Map();
const shortcutKey=s=>searchText(s).replace(/^(bi rads 4) ([abcабсв])$/,'$1$2')
  .replace(/^(bi rads 4)[а]$/,'$1a').replace(/^(bi rads 4)[бв]$/,'$1b').replace(/^(bi rads 4)с$/,'$1c')
  .replace(/^o rads (?:mri|мрт) /,'o rads ');
function addShortcut(area,url,title,...keys){
  for(const key of new Set([title,...keys].map(shortcutKey))){
    if(!directIndex.has(key))directIndex.set(key,[]);
    directIndex.get(key).push({area,url,title,kind:'Быстрый переход'});
  }
}
import {guideRows} from './guide-data419.js';
for(const row of guideRows)addShortcut(...row);
for(const row of shortcuts18)addShortcut(...row);
addShortcut('face-neck','neck-nodes.html?guide419=neck-features#neck-features','Лимфоузлы шеи','лимфоузлы','лимфатические узлы');
addShortcut('spine','schizas.html','Центральный стеноз · Schizas','стеноз');
addShortcut('spine','disc-nerve.html?guide419=tab-foramen#tab-foramen','Фораминальный стеноз · Lee','стеноз');
addShortcut('male-pelvis','perianal-mri.html?guide419=parksDiagrams#parksDiagrams','Перианальный свищ · Parks','свищ','свищи');
addShortcut('abdomen','liver-lesions.html?case252=hemangioma&tab252=cases','Гемангиома печени','гемангиома в печени','гемангиома');
addShortcut('face-neck','salivary-glands.html','Околоушная железа · слюнные железы','околоушная железа','околоушные железы','околоушной железы');
addShortcut('upper-limb','wrist-nerve-atlas.html#carpal-tunnel','Срединный нерв · карпальный канал','срединный нерв','срединный','карпальный канал','запястный канал');
addShortcut('lower-limb','hip-soft.html#sci','Седалищный нерв · тазобедренная область','седалищный нерв','седалищный');
for(const n of ['0','1','2','3','4','4A','4B','4C','5','6']){
  addShortcut('breast','breast-mri.html?birads='+n+'#birads','BI-RADS '+n);
}
for(let n=1;n<=5;n++){
  if(n>=2)addShortcut('female-pelvis','orads-mri.html?cat252='+n+'#ov-guide','O-RADS MRI '+n,'O-RADS '+n);
  addShortcut('pelvis','virads.html?urinaryCase=vi'+n+'&frame=0#examples','VI-RADS '+n);
  const [id,frame]=[null,['rp-low-1',0],['rp-low-2',0],['rp-low-3',0],['pirr-6',4],['pirr-5',5]][n];
  addShortcut('male-pelvis','prostate-recurrence.html?case338='+id+'&frame='+frame+'#real338','PI-RR '+n+' · после РПЭ','PI-RR '+n);
  const pz=({2:'esur-pz2',3:'esur-pz3',4:'esur-pz4'})[n]||'PZ-'+n;
  for(const zone of n===1?['PZ']:['PZ','TZ']){
    addShortcut('male-pelvis','prostate-cancer.html?case338='+(zone==='PZ'?pz:'TZ-'+n)+'&frame=0#real338',
      'PI-RADS '+n+' · '+(zone==='PZ'?'Периферическая зона':'Переходная зона'),'PI-RADS '+n,'PI-RADS '+n+' '+zone);
  }
}
addShortcut('male-pelvis','prostate-recurrence.html?case338=pirr-3&frame=5#real338','PI-RR 5 · после ЛТ','PI-RR 5');
for(const [id,roman] of variants.slice(0,7)){
 const n=id.slice(9),labels=[];
 for(const prefix of ['ramp','рамп'])for(const code of [roman,n,n.replace('a','а').replace('b','б')])
  labels.push(prefix+' '+code,prefix+' тип '+code,prefix+' '+code+' тип');
 addShortcut('knee',attachmentURL(id),'RAMP '+roman,...labels);
}
addShortcut('knee',attachmentURL('ramp-repair-followup',1),'RAMP · после шва','рамп после шва','ramp после шва');
export function directCases(query,region){
  const key=shortcutKey(query);
  let rows=directIndex.get(key)||[];
  // Suggest only an unambiguous completion of the final word, never a diagnosis from a fragment alone.
  if(!rows.length && key.length>=10 && / [а-яa-z]{4,}$/.test(key) && !/^(нет|без|не) /.test(key)){
    const candidates=new Map();
    for(const [alias,items] of directIndex){
      if(!alias.startsWith(key)||!/^([а-яa-z]+)$/.test(alias.slice(key.length)))continue;
      for(const item of items)candidates.set(item.url,item);
      if(candidates.size>1)break;
    }
    if(candidates.size===1)rows=[...candidates.values()];
  }
  const seen=new Set();
  return rows.filter(r=>!region||r.area===region||r.area==='pelvis'&&['male-pelvis','female-pelvis'].includes(region)
    ||region==='pelvis'&&r.area.endsWith('-pelvis')).filter(r=>{
    const url=topicKey(r.url);
    if(seen.has(url))return false;
    seen.add(url);return true;
  });
}
