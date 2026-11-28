import {liverDiagram} from './abdominal-case-diagrams.js';
import {cases, sources} from './liver-cases-data.js';
import {layouts} from './case-panel-layouts.js';
import {hemangiomaSource, hemangiomaUpdates} from './liver-hemangiomas.js';

const byId = Object.fromEntries(cases.map(item => [item.id, item]));
const source = (name, doi) => ({name, href: 'https://doi.org/' + doi});
const moosavi = source('Moosavi, Shenoy-Bhangle, Tsai, Reuf, Mortele · 2020', '10.1186/s13244-020-00894-3');
const vernuccio = source('Vernuccio, Gagliano, Cannella, Ba-Ssalamah, Tang, Brancatelli · 2020', '10.1186/s13244-020-00928-w');

function published(id, indices, title, finding) {
  const item = byId[id];
  const file = 'liver-cases/' + item.file;
  const {width, height, panels} = layouts[file];
  return {
    title, finding, file, width, height, figure: item.figure,
    source: source(sources[item.source].short, sources[item.source].doi),
    scheme: liverDiagram(id, item.feature),
    details: 'liver-lesions.html?case252=' + id + '&tab252=cases',
    panels: indices.map(index => panels[index])
  };
}

function newCase(name, title, finding, reference, figure, width, height, panels) {
  return {
    title, finding, source: reference, figure, width, height, scheme: liverDiagram(name), file: 'liver-mri/' + name + '.jpg',
    details: 'liver.html#case-' + name,
    panels: panels.map(([label, box]) => ({label, box}))
  };
}

const hemangioma = published('hemangioma', [0, 1, 2, 3], 'Типичная гемангиома',
  'На T2 выраженно яркая. В динамике видны прерывистые периферические узелки с заполнением к центру по типу сосудистого пула.');
const cyst = published('cyst', [1, 3], 'Простая киста',
  'Однородный жидкостный сигнал на T2 и отсутствие усиливающихся элементов. Усиление в этом опубликованном случае показано на КТ.');
const fnh = newCase('fnh', 'Фокальная нодулярная гиперплазия', 'ФНГ по гистологии. После артериального усиления образование удерживает гадоксетат в HBP.',
  moosavi, 2, 778, 435, [
    ['a · T2', [0, 0, 259, 216]], ['b · T1 opposed-phase', [259, 0, 259, 216]], ['c · Артериальная фаза', [0, 216, 259, 219]],
    ['d · Портальная фаза', [259, 216, 259, 219]], ['e · Гепатобилиарная фаза', [518, 216, 260, 219]]
  ]);
const adenoma = newCase('adenoma-hbp', 'Аденома с накоплением в HBP', 'Аденома по гистологии. Слабое неоднородное удержание гадоксетата может имитировать ФНГ.',
  moosavi, 3, 778, 399, [
    ['a · T2', [0, 0, 259, 195]], ['b · T1 opposed-phase', [259, 0, 259, 195]], ['c · Артериальная фаза', [0, 195, 259, 204]],
    ['d · Интерстициальная фаза по источнику', [259, 195, 259, 204]], ['e · Гепатобилиарная фаза', [518, 195, 260, 204]]
  ]);
const hcc = published('hcc', [0, 1], 'ГЦР с непериферическим вымыванием',
  'Сопоставьте неободковое артериальное гиперусиление с портальной фазой. Для категории LI-RADS проверьте применимость алгоритма и размер.');
const icc = published('icc', [0, 1, 2, 3], 'Внутрипечёночная холангиокарцинома',
  'Сопоставьте ободковое артериальное усиление с усилением центральной стромы в более поздней фазе.');
const metastasis = published('metastasis', [0, 1, 2, 3, 4, 5], 'Некротические колоректальные метастазы',
  'Усиливается жизнеспособная периферия, а не жидкостный центр. DWI интерпретируйте с ADC, отдельно по центру и периферии.');
const mucinous = published('mucinous', [1, 3, 4, 5], 'Муцинозный метастаз',
  'Очень высокий T2-сигнал сочетается с периферическим и дальнейшим прогрессивным усилением.');
const abscess = published('abscess', [0, 2, 3], 'Послеоперационный абсцесс',
  'На DWI и ADC проверьте содержимое полости. Ограничение диффузии в центре поддерживает наличие гноя в подходящем контексте.');
const fatty = newCase('fat-sparing', 'Стеатоз с участком сохранённой паренхимы', 'На opposed-phase фон печени теряет сигнал. Участок в S IV сохраняет сигнал и относительно ярок в HBP.',
  vernuccio, 5, 784, 263, [
    ['a · T1 opposed-phase', [0, 0, 270, 263]], ['b · T1 in-phase', [273, 0, 250, 263]], ['c · Гепатобилиарная фаза', [527, 0, 257, 263]]
  ]);
const cirrhosis = newCase('cirrhosis', 'Цирроз с регенераторными узлами', 'На HBP видны множественные гиперинтенсивные регенераторные узлы в цирротической печени.',
  vernuccio, 15, 709, 561, [['Гепатобилиарная фаза после гадоксетата', [0, 0, 709, 561]]]);
const iccHbp = newCase('icc-hbp', 'Холангиокарцинома · мишень в HBP', 'Мишеневидная гипоинтенсивная периферия и центральное удержание контраста в фиброзной строме.',
  vernuccio, 11, 797, 336, [['a · Артериальная фаза', [0, 0, 395, 336]], ['b · HBP после гадоксетата', [400, 0, 397, 336]]]);
const hccHbp = newCase('hcc-dynamic', 'ГЦР с удержанием контраста в HBP', 'У пациента с HCV-циррозом видны артериальное гиперусиление и портальное вымывание. В HBP опухоль изо- или гиперинтенсивна.',
  vernuccio, 12, 784, 232, [
    ['a · Артериальная фаза', [0, 0, 246, 232]], ['b · Портальная фаза', [250, 0, 260, 232]], ['c · HBP после гадобената', [515, 0, 269, 232]]
  ]);

const nunes = source(hemangiomaSource.short, hemangiomaSource.doi);
function hemangiomaStage(id, title, boxes, labels) {
  return {
    title, file: 'liver-mri/hemangioma-t2.jpg', width: 600, height: 473, source: nunes, figure: 3, scheme: liverDiagram('sclerosed'),
    details: 'liver-lesions.html?case252=' + id + '&tab252=cases',
    panels: labels.map((label, index) => ({label, box: boxes[index]}))
  };
}
const giant = hemangiomaStage('giant', hemangiomaUpdates.giant.title,
  [[0, 0, 291, 281], [0, 286, 291, 187]], ['A · Корональная T2', 'C · Аксиальная T2']);
const hyalinized = hemangiomaStage('sclerosed', hemangiomaUpdates.sclerosed.title,
  [[296, 0, 304, 281], [296, 286, 304, 187]], ['B · Корональная T2 через 6 лет', 'D · Аксиальная T2 через 6 лет']);

export const sections = [
  ['anatomy', 'Нормальная анатомия', 'Сегменты и сосудистые ориентиры', 'menu-thumbs/abdomen-ct.webp'],
  ['benign', 'Доброкачественные образования', 'Гемангиома, ФНГ, аденома, киста', hemangioma, 0],
  ['malignant', 'Злокачественные образования', 'ГЦР, холангиокарцинома, метастазы', hcc, 0],
  ['diffuse', 'Диффузные изменения', 'Стеатоз, железо, фиброз, цирроз', cirrhosis, 0],
  ['li-rads', 'LI-RADS', 'Применимость, признаки и категории', hccHbp, 1],
  ['comparisons', 'Сравнительные галереи', 'Сопоставление реальных МР-кадров', fnh, 4],
  ['navigator', 'Диагностический навигатор', 'Поиск от ведущего МР-признака', metastasis, 2]
];

export const galleries = {
  benign: [hemangioma, fnh, adenoma, cyst],
  malignant: [hcc, icc, metastasis],
  diffuse: [fatty, cirrhosis],
  lirads: [hccHbp, iccHbp]
};

export const comparisons = [
  ['hemangioma-metastasis', 'Гемангиома ↔ муцинозный метастаз', 'Оба очага могут быть очень яркими на T2. Сопоставьте прерывистые узелки с сосудистым пулом и усиление по периферии метастаза.', [[hemangioma, 0, 1, 3], [mucinous, 0, 1, 3]]],
  ['hemangioma-course', 'Гемангиома до и после гиалинизации', 'Один и тот же очаг через шесть лет. Сравните уменьшение с 17 до 8 см и снижение сигнала на T2. Ссылки под кадрами открывают контрастную динамику в каждый срок.', [[giant, 0, 1], [hyalinized, 0, 1]]],
  ['fnh-adenoma', 'ФНГ ↔ аденома', 'Оба случая подтверждены гистологически и оба удерживают гадоксетат. Проверьте химический сдвиг по паре IP/OP, T2, кровь и распределение усиления.', [[fnh, 2, 4], [adenoma, 2, 4]]],
  ['hcc-icc', 'ГЦР ↔ холангиокарцинома', 'Оцените неободковое APHE и непериферическое вымывание, а также ободок и позднее усиление фиброзной стромы.', [[hcc, 0, 1], [icc, 1, 3]]],
  ['cyst-metastasis', 'Киста ↔ некротический метастаз', 'На T2 оба образования содержат яркую жидкость. Оцените стенку, усиливающиеся компоненты и отдельно периферию на DWI/ADC.', [[cyst, 0, 1], [metastasis, 0, 2, 4]]],
  ['abscess-metastasis', 'Абсцесс ↔ некротический метастаз', 'На DWI и ADC сопоставьте расположение рестрикции: в содержимом полости или в периферическом жизнеспособном компоненте. Учитывайте клинику и усиление.', [[abscess, 1, 2], [metastasis, 1, 2]]],
  ['fat-tumor', 'Неоднородное распределение жира ↔ объёмное образование', 'При локальном стеатозе теряет сигнал сам участок, при сохранённой паренхиме — окружающая печень. Проследите сосуды и оцените масс-эффект. На снимках показан вариант сохранённой паренхимы и отдельный случай ФНГ.', [[fatty, 0, 1, 2], [fnh, 0, 2, 4]]]
];

export const patterns = [
  ['bright-t2', 'Резко яркий очаг на T2', 'Начните со стенки и типа усиления. При солидном компоненте проверьте его DWI/ADC и динамику.', ['hemangioma-metastasis', 'cyst-metastasis']],
  ['arterial', 'Артериальное гиперусиление', 'Уточните, сплошное усиление или ободковое, затем оцените портальную фазу и применимость LI-RADS.', ['hcc-icc', 'fnh-adenoma', 'li-rads']],
  ['hbp', 'Изменение сигнала в гепатобилиарную фазу', 'Сверьте препарат, время получения, качество усиления печени и исходную T1. Сопоставьте с портальной фазой.', ['fnh-adenoma', 'li-rads']],
  ['diffusion', 'Ограничение диффузии', 'Подтвердите яркую DWI снижением ADC в той же зоне. Опишите, где ограничение сильнее — в центре или по периферии.', ['abscess-metastasis', 'cyst-metastasis']],
  ['chemical-shift', 'Падение сигнала на opposed-phase', 'Сравните участок и фон печени на паре IP/OP, оцените геометрию и ход сосудов. При диффузном процессе используйте валидированную количественную методику.', ['fat-tumor', 'diffuse']],
  ['cirrhosis', 'Цирротическая перестройка или портальная гипертензия', 'Отдельно оцените морфологию, портальные осложнения и очаги. При подозрении на опухолевый тромб ищите усиливающуюся ткань в вене.', ['diffuse', 'li-rads']]
];
