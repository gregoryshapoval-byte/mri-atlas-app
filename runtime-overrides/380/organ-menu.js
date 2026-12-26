if(typeof window!=='undefined'&&window===window.top&&!/\/(?:region|index|knee|knee-navigator)\.html$/.test(location.pathname))
 import('./related-entry23.js').then(m=>m.installRelated());
import {appendAbdominalDiagram} from './abdominal-case-diagrams.js';

export function initOrganMenu({prefix, sections, galleries, comparisons, patterns, sources, references}) {
  const get = id => document.getElementById(id);
  const control = name => get(prefix + '-' + name);
  function licenseLink(version = '4.0') {
    return link('https://creativecommons.org/licenses/by/' + version + '/', 'CC BY ' + version);
  }
  const dialog = control('zoom');
  const zoomScroll = control('zoom-scroll');
  const scale = control('scale');

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(href, text) {
    const node = element('a', text);
    node.href = href;
    if (href.startsWith('https://')) {
      node.target = '_blank';
      node.rel = 'noopener';
    }
    return node;
  }

  function frame(item, panel, alt = '') {
    const shell = element('span', '', 'liver-frame');
    const img = element('img');
    img.alt = alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = panel?.src || item.file;
    if (panel?.box) {
      const [x, y, width, height] = panel.box;
      shell.classList.add('liver-crop');
      shell.style.aspectRatio = width + ' / ' + height;
      Object.assign(img.style, {
        width: (item.width / width) * 100 + '%',
        height: (item.height / height) * 100 + '%',
        left: (-x / width) * 100 + '%',
        top: (-y / height) * 100 + '%'
      });
    }
    shell.append(img);
    return shell;
  }

  function openImage(item, panel) {
    const caption = panel?.label || 'Исходная композиция';
    control('zoom-title').textContent = item.title;
    control('zoom-caption').textContent = caption;
    const image = frame(item, panel, item.title + ' · ' + caption);
    image.querySelector('img').loading = 'eager';
    zoomScroll.replaceChildren(image);
    scale.value = '1';
    zoomScroll.scrollTo(0, 0);
    dialog.showModal();
  }

  control('zoom-close').onclick = () => dialog.close();
  scale.oninput = () => {
    zoomScroll.firstElementChild.style.width = Number(scale.value) * 100 + '%';
  };
  dialog.addEventListener('close', () => zoomScroll.replaceChildren());

  function credit(item) {
    const p = element('p', '', 'liver-credit');
    const name = item.figure == null ? item.source.name : item.source.name + ' · рис. ' + item.figure;
    p.append(link(item.source.href, name));
    if (item.figure != null || item.source.license) p.append(' · ', licenseLink(item.source.license));
    return p;
  }

  function imagedPanel(item, panel) {
    const figure = element('figure');
    const button = element('button', '', 'liver-image');
    button.type = 'button';
    button.setAttribute('aria-label', 'Увеличить · ' + item.title + ' · ' + panel.label);
    button.append(frame(item, panel));
    button.onclick = () => openImage(item, panel);
    figure.append(button, element('figcaption', panel.label));
    return figure;
  }

  function originalButton(item) {
    const button = element('button', 'Исходная композиция');
    button.type = 'button';
    button.onclick = () => openImage(item);
    return button;
  }

  for (const [id, title, description, preview, index] of sections) {
    const tile = link('#' + id, '');
    tile.className = 'liver-tile';
    const thumbnail = element('div', '', 'liver-tile-preview');
    if (typeof preview === 'string') thumbnail.append(frame({file: preview}));
    else thumbnail.append(frame(preview, preview.panels[index]));
    thumbnail.querySelector('img').loading = 'eager';
    tile.append(thumbnail, element('strong', title), element('small', description));
    control('sections').append(tile);
  }

  function renderCase(item) {
    const card = element('article', '', 'liver-case');
    const destination = new URL(item.details, location.href);
    if (destination.pathname === location.pathname && destination.hash) card.id = destination.hash.slice(1);
    card.append(element('h3', item.title), imagedPanel(item, item.panels[0]));
    const rest = item.panels.slice(1);
    if (rest.length) {
      const more = element('details');
      const grid = element('div', '', 'liver-pair');
      more.append(element('summary', 'Остальные серии'), grid);
      more.addEventListener('toggle', () => {
        if (more.open && !grid.hasChildNodes()) grid.append(...rest.map(panel => imagedPanel(item, panel)));
      });
      card.append(more);
    }
    appendAbdominalDiagram(card, item.scheme);
    card.append(element('p', item.finding));
    const actions = element('div', '', 'liver-links');
    actions.append(originalButton(item));
    if (!card.id) actions.append(link(item.details, 'Полный разбор случая'));
    card.append(actions, credit(item));
    return card;
  }

  for (const [name, items] of Object.entries(galleries)) {
    get(name + '-cases').append(...items.map(renderCase));
  }

  function renderComparison([id, title, finding, sides]) {
    const section = element('details', '', 'liver-comparison');
    section.id = id;
    const pair = element('div', '', 'liver-pair');
    section.append(element('summary', title), element('p', finding), pair);
    const sharedScheme = sides[0][0].scheme?.src && sides[0][0].scheme.src === sides[1][0].scheme?.src;
    for (const [item, ...indices] of sides) {
      const side = element('div');
      side.append(element('h3', item.title));
      for (const index of indices) side.append(imagedPanel(item, item.panels[index]));
      if (!sharedScheme) appendAbdominalDiagram(side, item.scheme);
      side.append(link(item.details, 'Весь пример'), credit(item));
      pair.append(side);
    }
    if (sharedScheme) appendAbdominalDiagram(section, sides[0][0].scheme);
    return section;
  }

  get('comparison-list').append(...comparisons.map(renderComparison));

  const titles = new Map([
    ...sections.map(([id, title]) => [id, title]),
    ...comparisons.map(([id, title]) => [id, title])
  ]);
  const patternSelect = control('pattern');
  patternSelect.append(element('option', 'Выберите признак'));
  patternSelect.firstElementChild.value = '';
  for (const [id, title] of patterns) {
    const option = element('option', title);
    option.value = id;
    patternSelect.append(option);
  }
  patternSelect.onchange = () => {
    const target = control('result');
    target.replaceChildren();
    const pattern = patterns.find(([id]) => id === patternSelect.value);
    if (!pattern) return;
    const [, , advice, routes] = pattern;
    const links = element('div', '', 'liver-links');
    for (const id of routes) links.append(link('#' + id, titles.get(id) || get(id)?.querySelector('h2, h3')?.textContent));
    target.append(element('p', advice), links);
  };

  const sourcesList = control('sources');
  for (const [title, url, version] of sources) {
    const row = element('li');
    row.append(link(url, title), ' · ', licenseLink(version));
    sourcesList.append(row);
  }
  for (const [title, url] of references) {
    const row = element('li');
    row.append(link(url, title));
    sourcesList.append(row);
  }
  sourcesList.after(element('p', 'Исходные файлы сохранены. При показе отдельных серий скрыты соседние панели композиции. Подписи к МР-сериям добавлены в MRI Atlas.'));

  function revealAnchor() {
    const target = get(location.hash.slice(1));
    const activeSection = target?.closest('main > section');
    for (const section of document.querySelectorAll('main > section')) {
      section.hidden = section !== activeSection;
    }
    for (const tile of control('sections').querySelectorAll('a')) {
      if (tile.hash === '#' + activeSection?.id) tile.setAttribute('aria-current', 'location');
      else tile.removeAttribute('aria-current');
    }
    if (!activeSection) return;
    if (target.tagName === 'DETAILS') target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
  }

  window.addEventListener('hashchange', revealAnchor);
  revealAnchor();
}
