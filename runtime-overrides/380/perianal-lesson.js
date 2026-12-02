import {initPanelZoom, createPanelGallery} from './case-panels.js';
import {cases, perianalGallery, perianalCredit} from './perianal-case-gallery.js';
import {parksTypes, jamesGrades, classificationSvg} from './perianal-classifications.js';

const caseIds = {
  'parks-1': ['aggarwal-1', 'aly-1', 'maps-22', 'maps-23', 'maps-24', 'aly-2', 'aly-3'],
  'parks-2': ['aggarwal-3', 'maps-25', 'vo-low', 'vo-high', 'aly-4'],
  'parks-3': ['pham-1'],
  'parks-4': ['zhao-2f'],
  'james-1': ['aggarwal-1'],
  'james-2': ['aly-2', 'aly-3'],
  'james-3': ['aggarwal-3'],
  'james-4': ['aggarwal-4'],
  'james-5': ['aly-5', 'pham-1'],
};

const publishedFigures = {
  'pham-1': {
    title: 'Супрасфинктерный свищ',
    caption: 'По классификации авторов — Parks III / St James 5 / Garg V. Корональные T2, STIR и T1 FS после контрастирования.',
    source: 'Pham и соавт., 2026 · рис. 1',
    url: 'https://link.springer.com/article/10.1186/s12880-026-02616-5/figures/1',
    license: 'CC BY-NC-ND 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
    file: 'pham-1.png',
    size: [685,243],
  },
  'zhao-2f': {
    title: 'Экстрасфинктерный свищ',
    caption: 'На панели F авторы показывают экстрасфинктерный ход на сагиттальной T2 с подавлением жира.',
    source: 'Zhao и соавт., 2023 · рис. 2F',
    url: 'https://e-century.us/files/ajtr/15/5/ajtr0147197.pdf#page=4',
    license: 'CC BY-NC · условия издателя',
    licenseUrl: 'https://e-century.us/web/journal_author_info.php?journal=ajtr',
    file: 'zhao-2.jpg',
    size: [1200, 755],
    panels: [{box:[800,381,400,374], label:'F · сагиттальная T2 FS'}],
  },
  'aggarwal-1': {
    title: 'Простой межсфинктерный свищ',
    caption: 'На STIR и постконтрастных T1 FS ход расположен между сфинктерами. Внутреннее отверстие на 6 часах по данным авторов.',
    source: 'Aggarwal и соавт., 2024 · рис. 1',
    url: 'https://doi.org/10.7759/cureus.53485',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    file: 'aggarwal-1.jpg',
    size: [986,1214],
    panels: [
      {box:[0,0,493,369], label:'A · аксиальная STIR, межсфинктерный ход'},
      {box:[493,0,493,369], label:'B · аксиальная STIR, внутреннее отверстие'},
      {box:[0,369,493,443], label:'C · корональная STIR'},
      {box:[493,369,493,443], label:'D · аксиальная T1 FS после контраста'},
      {box:[0,812,493,402], label:'E · аксиальная DWI'},
    ],
  },
  'aggarwal-3': {
    title: 'Транссфинктерный свищ без осложнений',
    caption: 'Ход справа на корональной STIR и на постконтрастной T1 FS. Проследите пересечение наружного сфинктера.',
    source: 'Aggarwal и соавт., 2024 · рис. 3',
    url: 'https://doi.org/10.7759/cureus.53485',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    file: 'aggarwal-3.jpg',
    size: [986,755],
    panels: [
      {box:[0,0,493,374], label:'A · корональная STIR'},
      {box:[493,0,493,374], label:'B · аксиальная T1 FS после контраста'},
      {box:[0,374,493,381], label:'C · корональная T1 FS после контраста'},
      {box:[493,374,493,381], label:'D · аксиальная DWI'},
    ],
  },
  'aggarwal-4': {
    title: 'Транссфинктерный свищ с вторичной ветвью',
    caption: 'На панелях A–C показан основной ход. На D–E стрелки указывают на заднюю вторичную ветвь. Авторы относят этот случай к St James 4.',
    source: 'Aggarwal и соавт., 2024 · рис. 4',
    url: 'https://doi.org/10.7759/cureus.53485',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    file: 'aggarwal-4.jpg',
    size: [986,1234],
    panels: [
      {box:[0,0,499,411], label:'A · аксиальная STIR, основной ход'},
      {box:[499,0,487,411], label:'B · аксиальная T1 FS после контраста, основной ход'},
      {box:[0,411,499,433], label:'C · аксиальная DWI'},
      {box:[499,411,487,433], label:'D · аксиальная STIR, вторичная ветвь'},
      {box:[0,844,499,390], label:'E · аксиальная T1 FS после контраста, вторичная ветвь'},
    ],
  },
};

const casesById = new Map(cases.map(item => [item.id, item]));

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function renderExample(host, id) {
  const item = casesById.get(id);
  if (item) {
    host.replaceChildren(element('h3', item.title), element('p', item.series),
      perianalGallery(item), element('p', item.finding), element('p', item.check),
      element('p', item.trap), perianalCredit(item));
    return;
  }
  const figure = publishedFigures[id];
  const credit = element('p', '');
  credit.className = 'caseCredit';
  const article = element('a', figure.source);
  article.href = figure.url;
  article.target = '_blank';
  article.rel = 'noopener';
  credit.append(article);
  const [width, height] = figure.size;
  const gallery = createPanelGallery('perianal-cases/' + figure.file, figure.title, {
    width, height,
    panels: figure.panels || [{box:[0,0,width,height], label:'МРТ · оригинал из публикации'}],
  });
  const license = element('a', figure.license);
  license.href = figure.licenseUrl;
  credit.append(' · ', license);
  host.replaceChildren(element('h3', figure.title), gallery, element('p', figure.caption), credit);
}

export function createFistulaLesson() {
  const lesson = document.getElementById('fistulaLesson');
  const examples = document.getElementById('fistulaExamples');
  const diagram = document.getElementById('fistulaDiagram');
  initPanelZoom();

  return model => {
    lesson.hidden = !model;
    examples.replaceChildren();
    diagram.replaceChildren();
    if (!model) return;

    const ids = caseIds[model.key];
    const example = document.createElement('article');
    if (ids.length > 1) {
      const label = element('label', 'Клинический пример');
      const select = document.createElement('select');
      for (const id of ids) {
        const option = element('option', (casesById.get(id) || publishedFigures[id]).title);
        option.value = id;
        select.append(option);
      }
      select.addEventListener('change', () => renderExample(example, select.value));
      label.append(select);
      examples.append(label);
    }
    renderExample(example, ids[0]);
    examples.append(example);

    const [system, number] = model.key.split('-');
    const isParks = system === 'parks';
    const drawing = (isParks ? parksTypes : jamesGrades).find(item => item.number === Number(number));
    diagram.innerHTML = classificationSvg(drawing, isParks ? 'Parks' : 'St James');
    diagram.append(element('figcaption', drawing.note));
  };
}
