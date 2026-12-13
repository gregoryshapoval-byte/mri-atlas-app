import {clinicalCaseUrl} from './perianal-clinical-links.js';
import {createPanelGallery} from './case-panels.js';
import {cases, perianalGallery, perianalCredit} from './perianal-case-gallery.js';
import {publishedFistulaGallery, publishedFistulaCredit} from './perianal-lesson.js';

const gargSource = {
  author: 'Garg и соавт., 2022',
  url: 'https://doi.org/10.3748/wjg.v28.i16.1608',
  license: 'CC BY-NC 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/',
};

const pairs = [
  {
    id: 'fistula-pair-opening',
    title: 'Видимое внутреннее отверстие и ход рядом с каналом',
    cue: 'На косоаксиальных Т2 проследите ход до стенки анального канала. Если непрерывное сообщение с просветом не прослеживается, укажите, где ход подходит к каналу, и опишите отверстие как неуверенно определяемое.',
    examples: [
      {
        title: 'Внутреннее отверстие видно',
        publishedId: 'aggarwal-1',
        panels: [1],
        finding: 'На аксиальной STIR (B) стрелкой отмечено заднее внутреннее отверстие на 6 часах.',
      },
      {
        title: 'Ход рядом с каналом, отверстие на МРТ не видно',
        file: 'kemp-opening.jpg',
        size: [750,853],
        panel: 'Аксиальная МРТ · стрелка указывает на короткий ход',
        finding: 'Небольшой срединный ход в промежности спереди от ануса. На МРТ убедительного сообщения с каналом не было видно. Небольшое переднее отверстие подтвердили при операции.',
        source: {
          author: 'Kemp и соавт., 2025', figure: 'рис. 4',
          url: 'https://doi.org/10.7759/cureus.80876',
          license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        },
      },
    ],
  },
  {
    id: 'fistula-pair-high',
    title: 'Высокий транссфинктерный и супрасфинктерный ход',
    cue: 'На корональных срезах проследите отношение хода к верхней части наружного сфинктера и лобково-прямокишечной мышце. Высокий транссфинктерный ход пересекает наружный сфинктер. Супрасфинктерный поднимается между сфинктерами и огибает лобково-прямокишечную мышцу сверху.',
    examples: [
      {
        title: 'Высокий транссфинктерный ход',
        caseId: 'vo-high',
        finding: 'На аксиальных кадрах и сагиттальных вставках авторы показывают высокое пересечение сфинктера. Ход направляется к правой половине мошонки.',
      },
      {
        title: 'Супрасфинктерный ход',
        publishedId: 'pham-1',
        finding: 'На корональных Т2, STIR и постконтрастных Т1 показан высокий компонент хода у лобково-прямокишечной мышцы. Тип Parks III установлен авторами по полному исследованию.',
      },
    ],
  },
  {
    id: 'fistula-pair-levator',
    title: 'Ветвь в толще леватора и распространение выше леватора',
    cue: 'На соседних корональных срезах проследите верхний контур леватора. Для супралеваторного распространения ищите продолжение хода или полости в клетчатку над этим контуром.',
    smart: true,
    examples: [
      {
        title: 'Ветвь в толще леватора · RIFIL',
        file: 'garg-rifil.jpg',
        size: [610,574],
        panel: 'Корональная Т2 · панель C',
        finding: 'Слева ход распространяется латерально вдоль леватора у свода седалищно-анальной ямки. На этом кадре продолжение выше верхнего контура мышцы не показано.',
        source: {...gargSource, figure:'рис. 11C', changes:'Показана корональная панель.'},
      },
      {
        title: 'Распространение выше леватора',
        file: 'garg-supralevator.jpg',
        size: [678,600],
        panel: 'Корональная Т2 · панель C',
        finding: 'Слева, рядом с прямой кишкой, компонент хода находится выше леватора. Авторы описывают его как супралеваторное распространение при высоком транссфинктерном ходе.',
        source: {...gargSource, figure:'рис. 3C', changes:'Показана корональная панель, служебная надпись закрыта.'},
      },
    ],
  },
];

function node(tag, value) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  return element;
}

function link(label, url) {
  const element = node('a', label);
  element.href = url;
  return element;
}

function sourceCredit(source) {
  const credit = node('p');
  credit.className = 'caseCredit';
  const article = link(source.author + ' · ' + source.figure, source.url);
  const license = link(source.license, source.licenseUrl);
  for (const anchor of [article, license]) {
    anchor.target = '_blank';
    anchor.rel = 'noopener';
  }
  credit.append(article, ' · ', license);
  if (source.changes) credit.append(' · ', source.changes);
  return credit;
}

function renderExample(example) {
  const card = node('article');
  card.append(node('h5', example.title));

  let gallery;
  let credit;
  if (example.publishedId) {
    gallery = publishedFistulaGallery(example.publishedId, example.panels);
    credit = publishedFistulaCredit(example.publishedId);
  } else if (example.caseId) {
    const item = cases.find(item => item.id === example.caseId);
    gallery = perianalGallery(item,[0]);
    gallery.append(link('Все срезы этого примера',clinicalCaseUrl(item.id)));
    credit = perianalCredit(item);
  } else {
    const [width,height] = example.size;
    gallery = createPanelGallery('perianal-cases/' + example.file, example.title, {
      width, height, panels:[{box:[0,0,width,height], label:example.panel}],
    });
    credit = sourceCredit(example.source);
  }

  card.append(gallery, node('p', example.finding), credit);
  return card;
}

const root = document.getElementById('fistula-diagnostic-pair-list');
for (const pair of pairs) {
  const section = node('section');
  section.id = pair.id;
  section.className = 'diagnosticPair';
  const cards = node('div');
  cards.className = 'diagnosticPairCards';
  cards.append(...pair.examples.map(renderExample));
  section.append(node('h4', pair.title), node('p', pair.cue), cards);
  if (pair.smart) section.append(link('Схемы RIFIL в SMART', '#smart-rifil'));
  root.append(section);
}
