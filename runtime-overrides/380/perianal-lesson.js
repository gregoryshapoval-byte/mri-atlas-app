import {worked423} from './case-pairs423.js';
import {publishedFigures} from './perianal-stage8-figures.js';
import {makeScanHint, reportExample} from './perianal-report-examples.js';
import {initPanelZoom, createPanelGallery} from './case-panels.js';
import {cases, perianalGallery, perianalCredit} from './perianal-case-gallery.js';
import {trainingCases} from './perianal-training-models.js';
import {parksTypes, jamesGrades, classificationSvg} from './perianal-classifications.js';
import {clinicalFrameSummary} from './perianal-frame-summary.js';

const exampleIds = {
  'parks-1': ['aggarwal-1', 'aly-1', 'maps-22', 'maps-23', 'maps-24', 'aly-2', 'aly-3'],
  'parks-2': ['aggarwal-3', 'vo-low', 'vo-high', 'maps-25', 'aly-4'],
  'parks-3': ['pham-1'],
  'parks-4': ['zhao-2f'],
  'james-1': ['aggarwal-1'],
  'james-2': ['aly-2', 'aly-3'],
  'james-3': ['aggarwal-3'],
  'james-4': ['aggarwal-4', 'khanduri-5', 'maps-26'],
  'james-5': ['pham-1', 'aly-5'],
};

// Keep the classification keys for old links. The menu presents each clinical variant once.
export const fistulaMenu = [
  {id:'inter', label:'Межсфинктерный', choices:[
    ['parks-1','aggarwal-1','Простой'],
    ['parks-1','aly-1','Простой · слева сзади'],
    ['parks-1','maps-22','Простой · левый задний, с разметкой'],
    ['parks-1','maps-23','Простой · задний срединный'],
    ['parks-1','maps-24','С двумя кожными выходами'],
    ['james-2','aly-3','С восходящей ветвью'],
    ['james-2','aly-2','С межсфинктерным абсцессом'],
  ]},
  {id:'trans', label:'Транссфинктерный', choices:[
    ['parks-2','aggarwal-3','Без осложнений'],
    ['parks-2','vo-low','Низкий'],
    ['parks-2','vo-high','Высокий'],
    ['parks-2','maps-25','Передний'],
    ['parks-2','aly-4','С межсфинктерной ветвью'],
    ['james-4','aggarwal-4','С ветвью в седалищно-анальной ямке'],
    ['james-4','khanduri-5','С абсцессом в седалищно-анальной ямке'],
    ['james-4','maps-26','С передней подковой'],
  ]},
  {id:'supra', label:'Супрасфинктерный', choices:[['parks-3','pham-1','Супрасфинктерный']]},
  {id:'extra', label:'Экстрасфинктерный', choices:[['parks-4','zhao-2f','Экстрасфинктерный']]},
  {id:'levator', label:'Через леватор', choices:[['james-5','aly-5','Транслеваторный ход']]},
];

const lowerCrossing = {
  title: 'Низкое пересечение наружного сфинктера',
  tract: [[311,539], [299,539], [292,543], [276,548], [263,561], [245,576]],
  schematic: 'M110 190 L136 190 L185 202 L196 232',
  note: 'Проследите, где ход пересекает нижнюю часть наружного сфинктера.',
};
const upperCrossing = {
  title: 'Высокое пересечение наружного сфинктера',
  tract: [[311,486], [299,486], [286,493], [274,503], [262,526], [245,555]],
  schematic: 'M110 126 L136 126 L175 143 L196 232',
  note: 'Проследите верхнее пересечение наружного сфинктера. Отдельно оцените отношение к леватору.',
};

function matchedVariant(model, id, drawing) {
  const [first, second] = model.targets;
  if (id === 'vo-low' || id === 'vo-high') {
    const variant = id === 'vo-low' ? lowerCrossing : upperCrossing;
    const note = variant.note+' Положение на МРТ нормы условное. В статье низкий и высокий ход разделены по половинам анального канала.';
    return {
      targets: [{...first, title:variant.title, tract:variant.tract, note}],
      drawing: {...drawing, name:variant.title, tract:variant.schematic, note},
    };
  }
  if (model.key === 'james-5') {
    if (id === 'aly-5') {
      const note = 'Учебный пример прохождения через леватор с полостью ниже него. По клиническим кадрам тип Parks остаётся неопределённым.';
      return {
        targets: [{...second, title:'Ход через леватор', note,
          abscess:{cx:228,cy:493,rx:11,ry:9,compartment:'ischioanal'}}],
        drawing: {...drawing, name:'Транслеваторное распространение', tract:parksTypes[3].tract,
          abscess:{cx:197,cy:168,rx:13,ry:10,compartment:'ischioanal'}, note},
      };
    }
    const note = 'Ход поднимается между сфинктерами, огибает лобково-прямокишечную мышцу сверху и спускается снаружи.';
    return {
      targets: [{...first, title:'Ход над леватором', abscess:null, note}],
      drawing: {...drawing, name:'Супрасфинктерный ход', abscess:null, note},
    };
  }
  if (model.key === 'james-2' || id === 'aly-2' || id === 'aly-3') {
    const template = trainingCases.find(item => item.key === 'james-2');
    const abscess = id === 'aly-2';
    const note = abscess ? 'Полость лежит между внутренним и наружным сфинктерами.'
      : 'Восходящая слепая ветвь остаётся в межсфинктерном пространстве.';
    const targets = template.targets.map(target => abscess
      ? {...target, branch:null, note}
      : {...target, abscess:null, branch:target === template.targets[0] ? [[299,515],[296,503],[296,490]] : null,
        note:target === template.targets[0] ? note : 'Аксиальный ориентир межсфинктерного пространства. Восходящая ветвь показана на корональном контрольном срезе.'});
    return {
      targets,
      drawing:{...drawing, name:abscess ? 'Межсфинктерная полость' : 'Восходящая межсфинктерная ветвь',
        abscess:abscess ? jamesGrades[1].abscess : null,
        branch:abscess ? null : 'M136 140 L136 104 L133 87', note},
    };
  }
  if (id === 'aly-4' || id === 'maps-24') {
    const transsphincteric = id === 'aly-4';
    const note = transsphincteric ? 'Основной ход пересекает наружный сфинктер. Слепая ветвь идёт между сфинктерами.'
      : 'Учебный пример раздвоения дистального отдела межсфинктерного хода. Кожные выходы показаны условно на 2D-схеме.';
    const branch = transsphincteric ? [[299,515],[296,502],[296,489]] : [[296,529],[291,548],[280,573]];
    return {
      targets:[{...first, branch, note}],
      drawing:{...drawing, name:transsphincteric ? 'Транссфинктерный ход с межсфинктерной ветвью' : 'Межсфинктерный ход с двумя выходами',
        branch:transsphincteric ? 'M136 140 L136 104 L133 87' : 'M136 207 L132 222 L120 232', note},
    };
  }
  if (id === 'aggarwal-4') {
    return {targets:model.targets.map(target => ({...target, abscess:null,
      note:'При транссфинктерном ходе проверьте вторичную ветвь в седалищно-анальной клетчатке.'})),
      drawing:{...drawing, abscess:null, note:'В этом варианте показана седалищно-анальная вторичная ветвь.'}};
  }
  if (id === 'khanduri-5') {
    const note = 'Найдите переход основного хода через наружный сфинктер, затем полость и ветвь в седалищно-анальной ямке. Оранжевым показана полость.';
    return {targets:model.targets.map(target => ({...target,note})), drawing:{...drawing,note}};
  }
  if (id === 'maps-26') {
    const note = 'Передняя подкова соединяет правую и левую седалищно-анальные ямки ниже леватора. Ход и подкова показаны на аксиальной 2D-схеме.';
    const trans = trainingCases.find(item => item.key === 'parks-2');
    return {
      targets:[{...trans.targets[1],note:'На МРТ нормы отмечен поперечный сегмент основного хода. Обе стороны подковы показаны на 2D-схеме ниже.'}],
      drawing:{...drawing,plane:'axial',name:'Транссфинктерный ход с передней подковой',
        tract:'M110 73 L110 45',branch:'M48 98 Q49 51 84 47 Q110 43 136 47 Q171 51 172 98',
        abscess:null,note},
    };
  }
  return {targets:model.targets, drawing};
}

export function fistulaVariants(model) {
  const [classification, number] = model.key.split('-');
  const system = classification === 'parks' ? 'Parks' : 'St James';
  const drawing = (classification === 'parks' ? parksTypes : jamesGrades).find(item => item.number === Number(number));
  return exampleIds[model.key].map(id => ({
    ...model, ...matchedVariant(model,id,drawing), system, variant:id,
    variantLabel:(casesById.get(id) || publishedFigures[id]).title,
  }));
}


const casesById = new Map(cases.map(item => [item.id, item]));

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

export function publishedFistulaGallery(id, indices) {
  const figure = publishedFigures[id];
  const [width, height] = figure.size;
  const panels = figure.panels || [{box:[0,0,width,height], label:'МРТ · оригинал из публикации'}];
  return createPanelGallery('perianal-cases/' + figure.file, figure.title, {
    width, height, panels: indices ? indices.map(index => panels[index]) : panels,
  });
}

export function publishedFistulaCredit(id) {
  const figure = publishedFigures[id];
  const credit = element('p', '');
  credit.className = 'caseCredit';
  const article = element('a', figure.source);
  article.href = figure.url;
  article.target = '_blank';
  article.rel = 'noopener';
  credit.append(article);
  const license = element('a', figure.license);
  license.href = figure.licenseUrl;
  credit.append(' · ', license);
  return credit;
}

function renderExample(host, id) {
  const item = casesById.get(id);
  if (item) {
    host.replaceChildren(element('h3', item.title), makeScanHint(id), element('p', item.series),
      perianalGallery(item), clinicalFrameSummary(id, item.finding), element('p', item.check),
      element('p', item.trap), perianalCredit(item));
    return;
  }
  const figure = publishedFigures[id];
  host.replaceChildren(element('h3', figure.title), makeScanHint(id), publishedFistulaGallery(id),
    clinicalFrameSummary(id, figure.caption), publishedFistulaCredit(id));
}

export function createFistulaLesson() {
  const lesson = document.getElementById('fistulaLesson');
  const examples = document.getElementById('fistulaExamples');
  const diagram = document.getElementById('fistulaDiagram');
  const description = document.getElementById('fistulaWorkedDescription');
  const impression = document.getElementById('fistulaWorkedImpression');
  initPanelZoom();

  return model => {
    delete lesson.dataset.viewer221;delete lesson.viewerReport221;
    lesson.hidden = !model;
    examples.replaceChildren();
    diagram.replaceChildren();
    lesson.dataset.variant = model?.variant ?? '';
    if (!model) return;

    const example = document.createElement('article');
    renderExample(example, model.variant);
    examples.append(example);

    const report = reportExample(model.variant);
    const sample=worked423('fistula',model.variant,{title:model.label||report.title,notice:'По опубликованной иллюстрации. Параметры учебной схемы приведены отдельно.'});
    if(sample.conclusion){
      lesson.dataset.viewer221=model.variant;
      lesson.viewerReport221={id:model.variant,sample};
    }
    const grades = document.createElement('dl');
    grades.className = 'fistulaClassification';
    grades.setAttribute('aria-label','Классификации условного учебного примера, не отдельного опубликованного пациента');
    for (const [key, name] of [['parks', 'Parks'], ['james', 'St James'], ['garg', 'Garg']]) {
      const row = document.createElement('div');
      row.dataset.classification = key;
      row.append(element('dt', name), element('dd', report.classifications[key]));
      grades.append(row);
    }
    diagram.innerHTML = classificationSvg(model.drawing, model.system, {showBadge: false});
    diagram.prepend(grades);
    diagram.prepend(element('p', 'Классификации ниже относятся к условной схеме и примеру описания. Для опубликованного пациента доля сфинктера и клинические факторы могут быть неизвестны.'));
    diagram.append(element('figcaption', model.drawing.note));
    description.textContent = report.description;
    impression.textContent = report.impression;
  };
}
