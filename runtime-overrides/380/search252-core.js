export function normalize(value) {
  return String(value || '').toLocaleLowerCase('ru').replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const synonyms = [
  ['smart', 'смарт'], ['rifil', 'рифил'], ['hope', 'хоуп'], ['pi rr', 'pirr', 'пи рр'],
  ['уортин', 'уортина', 'warthin'], ['фнг', 'fnh', 'фокальная нодулярная гиперплазия'],
  ['гцр', 'hcc', 'гепатоцеллюлярный рак'], ['bme', 'отек костного мозга'],
  ['пкс', 'acl', 'передняя крестообразная'], ['vi rads','virads','ви радс','вирадс'], ['tfcc','тфхк', 'треугольный фиброзно хрящевой'],
  ['лзс', 'запястье'], ['пвп', 'периваскулярные пространства'], ['si', 'кпс', 'сакроилиит'],
  ['li rads', 'ли радс', 'lirads', 'лирадс'], ['o rads', 'о радс', 'orads', 'орадс'],
  ['pi rads', 'pirads', 'пи радс', 'пирадс'], ['pi qual', 'piqual', 'пи квал', 'пиквал'],
  ['schizas', 'шизас', 'шизасу', 'шизаса'], ['modic', 'модик', 'модику', 'модика'],
  ['emvi', 'mremvi', 'mr emvi', 'эмви', 'экстрамуральная венозная инвазия'], ['bankart', 'банкарт'],
  ['bosniak', 'босняк', 'босниак'], ['zabramski', 'забрамски', 'забрамский', 'забрамскому'],
  ['sifk', 'сифк'], ['sif on', 'сиф он'],
  ['bpe', 'бпе'], ['nme', 'нме'], ['ciss', 'цисс'], ['fiesta', 'фиеста'],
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
    .replace(synonymPattern, (_, boundary, term) => boundary + canonicalByTerm.get(term))
    .replace(/\b(bosniak|zabramski) (iii|ii|iv|i|2f)\b/g, (_, name, category) =>
      name + ' ' + romanCategories[category]);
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
    return {
      ...entry, area,
      nTitle: searchText(entry.title),
      nAliases: (entry.aliases ?? []).map(searchText),
      nText: searchText([entry.title, area, entry.text, ...(entry.aliases ?? [])].join(' ')),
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
  const terms = normalized.split(' ');
  const ranked = entries.flatMap(entry => {
    if (kind !== 'all' && !resultKinds[kind]?.includes(entry.kind)) return [];
    if (area && !entry.scopes.includes(area)) return [];
    const exactAlias = entry.nAliases.includes(normalized);
    const matches = terms.map(term => wordScore(entry, term));
    if (!exactAlias && matches.includes(0)) return [];
    const score = matches.reduce((total, match) => total + match, 0)
      + (exactAlias ? 400 : 0) + (entry.kind === 'Паттерн' ? 2 : 0);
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
