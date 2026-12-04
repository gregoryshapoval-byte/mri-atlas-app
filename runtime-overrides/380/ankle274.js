import {anklePages} from './ankle274-data.js';
import {ankleTopics, newCases} from './ankle-console-data.js';
import {data as ligaments} from './ankle-ligaments-data.js';
import {data as tendons} from './ankle-tendons-data.js';
import {data as talar} from './talar-olt-data.js';
import {data as impingement} from './ankle-impingement-data.js';
import {data as heel} from './heel-pain-data.js';

const page = location.pathname.split('/').pop().replace(/\.html$/, '');
const config = anklePages[page];
const schemeData = {'ankle-ligaments': ligaments, 'ankle-tendons': tendons, 'talar-olt': talar, 'ankle-impingement': impingement, 'heel-pain': heel};
const photoNotes = {
  'g6': 'На выбранных уровнях прослеживаются волокна отмеченных связок. В исходном исследовании выявлены стресс-перелом большеберцовой кости и выпот.',
  'g10': 'Ахиллово сухожилие полностью прервано на 7 см проксимальнее пяточного прикрепления. Между концами сухожилия виден жидкостный диастаз.',
  'achilles-partial': 'Ахиллово сухожилие утолщено у пяточного прикрепления, часть волокон прервана. В ретрокальканеальной сумке жидкость.',
  'heel-pain': 'Ахиллово сухожилие утолщено у пяточного прикрепления, часть волокон прервана. Ретрокальканеальная сумка растянута жидкостью. Видны реактивные изменения пяточного бугра.',
};

const footSlices = {
  'ankle-ligaments': {
    'Латеральные связки': ['541-contraste_dp', 20, 9830, 'передняя и задняя таранно-малоберцовые связки'],
    'Дистальный межберцовый синдесмоз': ['541-contraste_dp', 8, 1689, 'передняя и задняя нижние межберцовые связки'],
    'Дельтовидная связка': ['543-contraste_dp', 124, 9827, 'задний таранно-большеберцовый пучок'],
    'Подошвенная пяточно-ладьевидная связка': ['543-contraste_dp', 119, 1746, 'подошвенная пяточно-ладьевидная связка'],
  },
  'ankle-tendons': {
    'Малоберцовые сухожилия': ['541-contraste_dp', 23, 2357, 'малоберцовые сухожилия и верхний удерживатель'],
  },
  'talar-olt': {
    'Стадии Hepple': ['543-contraste_dp', 124, 1344, 'купол таранной кости'],
  },
  'ankle-impingement': {
    'Задний': ['542-contraste_dp', 70, 1349, 'задний отросток таранной кости'],
  },
};
const specificFootSlices = {
  'deltoid-superficial-partial': ['541-contraste_dp', 20, 9825, 'поверхностный слой дельтовидной связки'],
  'deltoid-normal': ['541-contraste_dp', 20, 9825, 'ориентиры слоёв дельтовидной связки'],
};

function normalLink(topicName, id) {
  const target = specificFootSlices[id] ?? footSlices[page]?.[topicName];
  const query = new URLSearchParams({ ankleModule: page, ankleCase: id });
  if (!target) return link('МР-анатомия', 'foot-mri.html?' + query);
  const [series, frame, structure, landmark] = target;
  query.set('series', series);
  query.set('frame', String(frame));
  query.set('structure', String(structure));
  const anchor = link('Срез нормы', 'foot-mri.html?' + query);
  anchor.setAttribute('aria-label', 'Срез нормы · ' + landmark);
  return anchor;
}

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

function link(text, href) {
  const anchor = el('a', text);
  anchor.href = href;
  return anchor;
}

function frame(file, label, box, lazy = false) {
  const viewport = el('span', null, 'a274-frame');
  const img = el('img');
  const error = el('span', 'Снимок не загрузился. Повторите выбор примера.', 'a274-image-error');
  error.hidden = true;
  error.setAttribute('role', 'status');
  img.alt = label;
  img.loading = lazy ? 'lazy' : 'eager';
  if (box) {
    viewport.dataset.box = box.join(',');
    viewport.style.aspectRatio = box[2] + '/' + box[3];
  }
  function failed() {
    viewport.classList.add('a274-failed');
    img.hidden = true;
    error.hidden = false;
  }
  img.addEventListener('error', failed, {once: true});
  img.addEventListener('load', () => {
    if (box) {
      const [x, y, width, height] = box;
      if (x + width > img.naturalWidth || y + height > img.naturalHeight) {
        failed();
        return;
      }
      img.style.left = (-x / width * 100) + '%';
      img.style.top = (-y / height * 100) + '%';
      img.style.width = (img.naturalWidth / width * 100) + '%';
      img.style.height = (img.naturalHeight / height * 100) + '%';
    }
    viewport.classList.add('a274-ready');
  }, {once: true});
  viewport.append(img, error);
  img.src = file;
  return viewport;
}

function makeGallery() {
  const dialog = el('dialog', null, 'a274-zoom');
  const close = el('button', 'Закрыть', 'a274-close');
  const title = el('h2');
  const body = el('div');
  const desc = el('p');
  let opener;
  close.type = 'button';
  close.onclick = () => dialog.close();
  dialog.append(close, title, body, desc);
  dialog.addEventListener('close', () => opener?.focus());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  document.body.append(dialog);

  return (file, label, caption, box, index = 0) => {
    const figure = el('figure');
    const button = el('button', null, 'a274-image');
    button.type = 'button';
    button.setAttribute('aria-label', 'Увеличить — ' + label);
    button.append(frame(file, label, box, index > 0));
    button.onclick = () => {
      opener = button;
      title.textContent = label;
      desc.textContent = caption;
      body.replaceChildren(frame(file, label, box));
      dialog.showModal();
    };
    figure.append(button, el('figcaption', caption));
    return figure;
  };
}

function getCases(schemes) {
  const photos = new Map([...config.photos, ...(newCases[page] ?? [])].map(photo => [photo.id, photo]));
  return ankleTopics[page].map(([label, rows]) => ({
    label,
    cases: rows.map(([id, schemeIds, conclusion, indices, title, originalId = id]) => {
      const photo = photos.get(originalId);
      const diagrams = schemeIds.map(key => schemes.get(key));
      return {
        id, photo, diagrams, conclusion,
        title: title ?? photo?.title ?? diagrams[0].title,
        panels: indices ? indices.map(index => photo.panels[index]) : photo?.panels,
      };
    }),
  }));
}

function init() {
  const main = document.querySelector('main');
  if (!config || !main) return;

  const schemes = new Map(Object.values(schemeData[page]).filter(Array.isArray).flat()
    .filter(item => item?.id && item.legend).map(item => [item.id, item]));
  const topics = getCases(schemes);
  const allCases = topics.flatMap(topic => topic.cases);
  const gallery = makeGallery();

  const section = el('section', null, 'a274');
  section.setAttribute('aria-label', 'Клинический выбор');
  const chooser = el('div', null, 'a274-chooser');
  const topicLabel = el('label', 'Раздел');
  const topic = el('select');
  topic.id = 'ankle-topic';
  topicLabel.append(topic);
  const caseLabel = el('label', 'Пример');
  const picker = el('select');
  picker.id = 'ankle-case';
  caseLabel.append(picker);
  topics.forEach(({label}, index) => topic.add(new Option(label, index)));
  chooser.append(topicLabel, caseLabel);
  const nav = el('nav', null, 'a274-nav');
  nav.setAttribute('aria-label', 'Переходы по примеру');
  const status = el('p', null, 'a274-live');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const display = el('div');
  section.append(chooser, nav, status, display);

  const old = el('details', null, 'a274-reference');
  old.id = 'reference274';
  old.append(el('summary', 'Справочник · протокол, классификации и дополнительные схемы'));
  for (const node of [...main.childNodes]) {
    if (node.nodeType !== 1 || !node.matches('h1,.lead')) old.append(node);
  }
  main.append(section, old);
  const lead = main.querySelector(':scope > .lead');
  if (lead) lead.textContent = 'Выберите раздел и пример';

  function show(selected, updateUrl = false) {
    const group = topics.findIndex(entry => entry.cases.includes(selected));
    const neighbors = topics[group].cases;
    topic.value = group;
    picker.replaceChildren(...neighbors.map(entry => new Option(entry.title, entry.id)));
    picker.value = selected.id;
    const {id, title, photo, panels, diagrams, conclusion} = selected;
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set('case274', id);
      url.hash = '';
      history.replaceState(history.state, '', url);
    }
    status.textContent = title;
    const card = el('article', null, 'a274-case');
    card.id = 'case274-' + id;
    card.append(el('h2', title));
    const shots = el('section');
    shots.id = 'photos274';
    const schemeSection = el('section');
    schemeSection.id = 'scheme274';
    const description = el('section');
    description.id = 'notes274';
    nav.replaceChildren();
    if (photo) nav.append(link('Снимки', '#photos274'));
    if (diagrams.length) nav.append(link('Схема', '#scheme274'));
    nav.append(link('Описание', '#notes274'));
    if (neighbors.length > 1) nav.append(link('Сравнить', '#compare274'));
    nav.append(normalLink(topics[group].label, id));

    if (photo) {
      const note = id === 'g10' && page === 'heel-pain' ? photoNotes[page] :
        photo.id === 'g6' ? photoNotes.g6 : photoNotes[id] ?? photo.sign;
      const credit = photo.credit ?? 'Gorbachova, 2020 · рис. ' + photo.figure + ' · CC BY-NC-ND 4.0';
      (panels.length ? panels : [null]).forEach((panel, index) => {
        const label = panel?.label ?? title;
        const caption = [panel?.label, panel?.sequence ?? photo.sequence, credit].filter(Boolean).join(' · ');
        shots.append(gallery(photo.file, label, caption, panel?.box, index));
        if (index === 0) shots.append(el('p', note, 'a274-key'));
      });
      const original = el('details', null, 'a274-source');
      original.append(el('summary', 'Исходный рисунок целиком'), link('Открыть рисунок', photo.file));
      shots.append(original);
      card.append(shots);
      description.append(el('h3', 'Описание по МР-кадрам'), el('p', note));
      if (photo.trap) description.append(el('p', photo.trap, 'a274-trap'));
    } else {
      card.append(el('p', 'Учебный пример со схемой', 'a274-hint'));
      description.append(el('h3', 'Что оценить на МРТ'), el('p', diagrams[0].good));
      if (diagrams[0].trap) description.append(el('p', diagrams[0].trap, 'a274-trap'));
    }

    if (diagrams.length) {
      schemeSection.append(el('h3', 'Схема и ориентиры'));
      diagrams.forEach((scheme, index) => {
        const block = el(index === 0 ? 'div' : 'details', null, 'a274-diagram');
        if (index > 0) block.append(el('summary', scheme.title));
        const folder = page === 'ankle-ligaments' ? 'ankle-ligaments' : 'hindfoot228';
        block.append(gallery(folder + '/' + scheme.id + '.svg', scheme.title, scheme.title + ' · учебная схема', null, 1));
        const legend = el('ol');
        scheme.legend.forEach(item => legend.append(el('li', item)));
        block.append(legend);
        schemeSection.append(block);
      });
      card.append(schemeSection);
    }
    if (conclusion) description.append(el('h3', photo ? 'Вариант заключения' : 'Учебный вариант заключения'), el('p', conclusion));
    card.append(description);

    if (neighbors.length > 1) {
      const compare = el('section');
      compare.id = 'compare274';
      compare.append(el('h3', 'Сравнить в этом разделе'));
      for (const other of neighbors.filter(entry => entry !== selected)) {
        const choice = el('button', other.title);
        choice.type = 'button';
        choice.onclick = () => {
          show(other, true);
          picker.focus({preventScroll: true});
          chooser.scrollIntoView({block: 'start'});
        };
        compare.append(choice);
      }
      card.append(compare);
    }
    display.replaceChildren(card);
  }

  const sources = el('details', null, 'a274-source');
  sources.append(el('summary', 'Источники снимков'),
    link('Gorbachova, 2020 · CC BY-NC-ND 4.0', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7571512/'));
  if (page === 'ankle-ligaments') {
    sources.append(link('González-Gutiérrez и соавт., 2025 · CC BY 4.0', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12585092/'));
  }
  if (page === 'ankle-impingement') {
    sources.append(link('Gyftopoulos и Woertler, 2021 · CC BY 4.0', 'https://doi.org/10.1007/978-3-030-71281-5_8'));
  }
  for (const src of config.sources ?? []) sources.append(link(src.title, src.url));
  section.append(sources);

  const findCase = id => allCases.find(entry => entry.id === id);
  topic.onchange = () => show(topics[topic.value].cases[0], true);
  picker.onchange = () => show(findCase(picker.value), true);
  function reveal() {
    const url = new URL(location.href);
    const hash = url.hash.slice(1);
    const directCase = hash.startsWith('case274-') && findCase(hash.slice(8));
    if (directCase) show(directCase);
    else if (!display.firstChild) show(findCase(url.searchParams.get('case274')) ?? allCases[0]);
    if (hash === 'reference274' || [...url.searchParams.keys()].some(key => key !== 'case274' && key !== 'from')) old.open = true;
    const target = document.getElementById(hash);
    if (target && old.contains(target)) old.open = true;
    if (directCase) target?.scrollIntoView();
  }
  window.addEventListener('hashchange', reveal);
  reveal();
}

init();
