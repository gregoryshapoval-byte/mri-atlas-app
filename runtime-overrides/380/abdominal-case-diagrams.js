import {figures as liverFigures} from './liver-lesions-figures.js';
import {data as liverData} from './liver-lesions-data.js';
import {data as cystData} from './pancreatic-cysts-data.js';
import {data as solidData} from './pancreatic-solid-data.js';
import {data as diffuseData} from './diffuse-liver-data.js';

const clinicalFeatures = new Map(
  [cystData, solidData, diffuseData].flatMap(data => [...data.local, ...data.spread].map(feature => [feature.id, feature]))
);
const liverFeatures = new Map(liverData.features.map(feature => [feature.id, feature]));

function diagram(src, caption, legend) {
  return {src, caption, legend};
}

function custom(name, caption) {
  return diagram('abdominal-schemes/' + name + '.svg', caption);
}

function featureDiagram(id, caption) {
  const folder = id.startsWith('pc-') ? 'abdomen229/' : 'abdomen230/';
  const feature = clinicalFeatures.get(id);
  return diagram(folder + id + '.svg', caption || feature.title, feature.legend);
}

const restriction = custom('restriction', 'Высокий сигнал на DWI оценивают вместе с ИКД. Низкий ИКД поддерживает истинную рестрикцию, высокий может соответствовать T2 shine-through.');
const collections = custom('collections', 'Псевдокиста содержит жидкость. При WON в полости есть нежидкостный некротический детрит.');
const acute = custom('acute', 'Сопоставьте сохранённое усиление и отёк с участком паренхимы, который не усиливается.');
const groove = custom('groove', 'Зона изменений между головкой железы и ДПК. В стенке ДПК могут быть кисты.');
const noduleMucin = custom('mucin', 'Узелок и муцин на условной схеме. Усиление проверяют по сопоставимым T1 до и после контраста.');

const liverOverrides = {
  'hemangioma-dwi': restriction,
  sclerosed: custom('hemangioma-course', 'В опубликованном случае за шесть лет уменьшились размер и T2-сигнал гемангиомы.'),
  'adenoma-hbp': custom('adenoma-hbp', 'Пример аденомы с неоднородным удержанием контраста в гепатобилиарную фазу.'),
  'fat-sparing': featureDiagram('ld-focal', 'При сохранённой паренхиме на opposed-phase падает сигнал фоновой печени. Проверьте форму участка и ход сосудов.'),
  cirrhosis: featureDiagram('ld-cirrhosis', 'Морфологические ориентиры цирроза. Регенераторные узлы видны в гепатобилиарную фазу на МРТ выше.'),
  'icc-hbp': custom('icc-hbp', 'Артериальный ободок и мишеневидная структура в HBP. Центральная зона может удерживать контраст.'),
  'hcc-dynamic': custom('hcc-hbp', 'Артериальное гиперусиление, портальное вымывание и удержание гадобената в HBP у одного очага.'),
  nodule: custom('hcc-nodule', 'Внутренний узел усиливается в артериальную фазу. В опубликованном примере портальное вымывание отсутствует.'),
  motion: custom('motion', 'Сравните резкость контуров в соседних артериальных субфазах.'),
  hydatid: custom('hydatid', 'Множественные дочерние пузыри формируют внутреннюю архитектуру эхинококковой кисты.'),
  mucinous: custom('mucinous-met', 'Яркое содержимое на T2 и усиливающаяся периферия. На исходных кадрах ИКД отсутствует.'),
  'mucin-shine': restriction,
  residual: restriction
};

const liverByCase = {
  fnh: 'fnh', 'fnh-hbp': 'fnh', 'fnh-vessels': 'fnh',
  hemangioma: 'hemangioma', giant: 'hemangioma',
  cyst: 'cyst', hcc: 'hcc', icc: 'icc', abscess: 'abscess',
  metastasis: 'metastases'
};

export function liverDiagram(id, feature = liverByCase[id]) {
  if (Object.prototype.hasOwnProperty.call(liverOverrides, id)) return liverOverrides[id];
  const model = liverFeatures.get(feature);
  if (!model) return null;
  return diagram('data:image/svg+xml,' + encodeURIComponent(liverFigures[feature]), model.title, model.legend);
}

const pancreasByCase = {
  bd: 'pc-bd', multifocal: 'pc-bd', md: 'pc-md', mixed: 'pc-md',
  scn: 'pc-scn', mcn: 'pc-mcn', nodule: 'pc-nodule',
  stone: 'ps-duct', spn: 'ps-spn',
  'pdac-head': 'ps-pdac', 'aip-focal': 'ps-focal', 'aip-rim': 'ps-aip',
  'aip-mrcp': 'ps-aip', 'aip-diffuse': 'ps-aip'
};
const pancreasOverrides = {
  pseudo: collections, won: collections, mucin: noduleMucin,
  pnet: custom('cystic-net', 'Сравните жидкостный центр на T2 с усиливающимся периферическим компонентом на артериальной фазе.'),
  'acute-edema': acute, 'acute-necrosis': acute, groove, 'groove-cystic': groove,
  chronic: custom('chronic', 'Неровный ГПП с участками расширения, стриктурами и внутрипротоковыми конкрементами.'),
  'pdac-tail': restriction, 'aip-diffusion': restriction, 'dwi-false': restriction, 'dwi-miss': restriction,
  'scn-macro': featureDiagram('pc-scn', 'Типичная микрокистозная архитектура SCN. На МРТ выше показан макрокистозный вариант.')
};

export function pancreasDiagram(id) {
  if (Object.prototype.hasOwnProperty.call(pancreasOverrides, id)) return pancreasOverrides[id];
  if (!Object.prototype.hasOwnProperty.call(pancreasByCase, id)) return null;
  return featureDiagram(pancreasByCase[id]);
}

export function appendAbdominalDiagram(parent, model) {
  if (!model) return;
  const doc = parent.ownerDocument;
  if (!doc.querySelector('link[data-abdominal-diagrams]')) {
    const styles = doc.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = 'abdominal-case-diagrams.css';
    styles.dataset.abdominalDiagrams = '';
    doc.head.append(styles);
  }
  const figure = doc.createElement('figure');
  figure.className = 'abdominal-case-diagram';
  const img = doc.createElement('img');
  img.src = model.src;
  img.alt = '';
  img.loading = 'lazy';
  const caption = doc.createElement('figcaption');
  caption.textContent = 'Схема · ' + model.caption;
  figure.append(img, caption);
  if (model.legend?.length) {
    const list = doc.createElement('ol');
    for (const note of model.legend) {
      const entry = doc.createElement('li');
      entry.textContent = note;
      list.append(entry);
    }
    caption.append(list);
  }
  parent.append(figure);
}
