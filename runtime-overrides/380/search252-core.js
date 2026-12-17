export function normalize(value) {
  return String(value || '').toLocaleLowerCase('ru').replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const synonyms = [
  ['bi rads','birads','би радс','бирадс'], ['bone rads','bonerads','бон радс','бонрадс'],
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

function searchText(value) {
  return normalize(value)
    .replace(/(^| )((?:pi|bi|vi|li|o|bone|пи|би|ви|ли|о|бон) ?(?:rads|радс)|pi ?rr|пи ?рр|figo|фиго)([0-9])/g,'$1$2 $3')
    .replace(synonymPattern, (_, boundary, term) => boundary + canonicalByTerm.get(term))
    .replace(/\b(bosniak|zabramski) (iii|ii|iv|i|2f)\b/g, (_, name, category) =>
      name + ' ' + romanCategories[category]);
}

// Keep original spelling for specialised case pickers and expand only whole phrases.
export function clinicalQueries(value) {
  const raw=normalize(value), canonical=searchText(raw);
  if(!raw)return [];
  return [...new Set([value,canonical])];
}

const areaNames = new Map([
  ['shoulder', 'Плечо'], ['pelvis', 'Малый таз'], ['male-pelvis', 'Малый таз'], ['female-pelvis', 'Малый таз'], ['Плечевой сустав', 'Плечо'], ['Запястье', 'Кисть и запястье'],
  ['Колено', 'Коленный сустав'], ['Мужской таз', 'Малый таз'], ['Женский таз', 'Малый таз'],
  ['Брюшная полость и таз', 'Брюшная полость · Малый таз'],
  ['Верхняя и нижняя конечности', 'Верхняя конечность · Нижняя конечность'],
]);

export function searchAreas(value = '') {
  return value.split(' · ').filter(Boolean)
    .flatMap(area => (areaNames.get(area) ?? area).split(' · '));
}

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

export function prepare(entries) {
  return entries.map(entry => {
    const area = isBonePage(entry.url) ? bonesArea : entry.area || legacyAreas.get(entry.url?.split(/[?#]/)[0]) || '';
    const original=normalize([entry.title, area, entry.text, ...(entry.aliases ?? [])].join(' '));
    const canonical=searchText(original);
    return {
      ...entry, area,
      nTitle: searchText(entry.title),
      nAliases: (entry.aliases ?? []).map(searchText),
      nText: original===canonical ? canonical : canonical+' '+original,
      // Many old pattern rows were filed under the lower limb only.
      scopes: isBonePage(entry.url) ? [...new Set([bonesArea,...searchAreas(entry.area)])] : searchAreas(area),
    };
  });
}

const resultKinds = {
  module: ['Модуль', 'Тема', 'Клинический модуль', 'clinical', 'Клиническая тема', 'Справочник'],
  pattern: ['Паттерн'],
  case: ['Клинический пример', 'Учебная схема', 'Реальные МРТ', 'МР-сравнение', 'case', 'Клинический разбор', 'Клиническое сравнение', 'Реальные снимки', 'Реальные примеры / критерии'],
  anatomy: ['Анатомический атлас', 'Модель', 'Область', '3D-модель'],
};

const wordScore = (entry, term) => {
  const match = ' ' + term + ' ';
  if (entry.nTitle === term) return 100;
  if ((' ' + entry.nTitle + ' ').includes(match)) return 40;
  if ((' ' + entry.nText + ' ').includes(match)) return 8;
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
    const matches = terms.map(term => wordScore(entry, term));
    if (!exactAlias && matches.includes(0)) return [];
    const score = matches.reduce((total, match) => total + match, 0)
      + (entry.nTitle === normalized ? 500 : 0) + (exactAlias ? 400 : 0) + (entry.kind === 'Паттерн' ? 2 : 0);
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
  ["male-pelvis", "prostate-recurrence.html#assessment", "PI-RR", "рецидив рака простаты", "рецидив РПЖ"],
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
for(const row of shortcuts18)addShortcut(...row);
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
export function directCases(query,region){
  const rows=directIndex.get(shortcutKey(query))||[];
  return rows.filter(r=>!region||r.area===region||r.area==='pelvis'&&['male-pelvis','female-pelvis'].includes(region)
    ||region==='pelvis'&&r.area.endsWith('-pelvis'));
}
