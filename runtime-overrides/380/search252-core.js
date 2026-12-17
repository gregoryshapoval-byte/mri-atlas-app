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
