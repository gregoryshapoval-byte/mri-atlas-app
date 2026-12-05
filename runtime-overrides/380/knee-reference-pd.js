import {attachSliceGestures, meniscalPoints, renderSliceLegend} from './knee-slice-controls.js';
import {comparisons, kneeOnly, modelReference, planes} from './knee-reference-pd-data.js';

const query = new URLSearchParams(location.search);
const sectionId = 'knee-reference-pd';
const page = location.pathname.split('/').pop().replace(/\.html$/, '');

let atlasRequest;
async function read(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(path);
  return response.json();
}
function loadAtlas() {
  atlasRequest ??= Promise.all([read('knee-mri-data.json'), read('knee-mri-labels.json')])
    .catch(error => {
      atlasRequest = null;
      throw error;
    });
  return atlasRequest;
}

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href) {
  const node = el('a', text);
  node.href = href;
  return node;
}

function imageBox() {
  const box = el('div', '', 'knee-reference-image');
  const img = el('img');
  img.decoding = 'async';
  box.append(img);
  return [box, img];
}

function setImage(img, src, width, height, [x, y, cropWidth, cropHeight = cropWidth], alt) {
  img.parentElement.style.aspectRatio = cropWidth + ' / ' + cropHeight;
  img.style.width = (width / cropWidth * 100) + '%';
  img.style.height = (height / cropHeight * 100) + '%';
  img.style.left = (-x / cropWidth * 100) + '%';
  img.style.top = (-y / cropHeight * 100) + '%';
  img.alt = alt;
  if (img.getAttribute('src') !== src) img.src = src;
}

function imageColumn(image, title, plane, openImage) {
  const figure = el('figure');
  const [box, img] = imageBox();
  setImage(img, image.file, image.width, image.height, image.crop, title + ' · ' + plane.toLowerCase());
  box.classList.add('knee-reference-case-image');
  const zoom = el('button', '', 'knee-reference-zoom');
  zoom.type = 'button';
  zoom.setAttribute('aria-label', 'Увеличить · ' + title);
  zoom.append(box);
  zoom.onclick = () => openImage(image, title);
  const caption = el('figcaption');
  caption.append(el('strong', title), el('p', plane + ' ' + image.sequence), link(image.citation, image.source));
  figure.append(zoom, caption);
  return figure;
}

function normalColumn(item, manifest, labelData, container, startAt) {
  const {normal} = item;
  const [plane, id] = planes[normal.plane];
  const frames = new Map(manifest.series.find(series => series.id === id).frames
    .filter(frame => frame.sourceFrame >= normal.first && frame.sourceFrame <= normal.last)
    .map(frame => [frame.sourceFrame, frame]));
  const figure = el('figure');
  const caption = el('figcaption');
  caption.append(el('strong', 'Норма · наша серия'), el('p', plane + ' PD с подавлением жира'), el('p', normal.area));
  const [box, img] = imageBox();
  const dots = el('div', '', 'knee-reference-dots');
  dots.setAttribute('aria-hidden', 'true');
  box.append(dots);
  box.style.aspectRatio = normal.crop[2] + ' / ' + (normal.crop[3] ?? normal.crop[2]);
  box.classList.add('knee-slice-stage');
  const controls = el('div', '', 'knee-reference-controls');
  const previous = el('button', '‹');
  const next = el('button', '›');
  previous.type = next.type = 'button';
  previous.setAttribute('aria-label', 'Предыдущий срез нормы');
  next.setAttribute('aria-label', 'Следующий срез нормы');
  const slider = el('input');
  slider.type = 'range';
  slider.min = normal.first;
  slider.max = normal.last;
  slider.value = frames.has(startAt) ? startAt : normal.start;
  slider.setAttribute('aria-label', 'Срез нормы');
  controls.append(previous, slider, next);
  const position = el('output', '', 'knee-reference-position');
  const toggleLabel = el('label', '', 'knee-reference-toggle');
  const toggle = el('input');
  toggle.type = 'checkbox';
  toggle.checked = true;
  toggleLabel.append(toggle, ' Точки');
  const key = el('ol', '', 'knee-reference-key');
  key.setAttribute('aria-label', 'Подписи точек на МРТ');
  const atlasLink = link('Срез в полном атласе', 'knee-mri.html');
  const hint = el('p', 'Листайте пальцем по МР-снимку ↑↓ · двойное касание — масштаб. Серым — нет метки на срезе.', 'knee-slice-hint');
  figure.append(caption, controls, position, toggleLabel, box, hint, key, atlasLink);

  function togglePoints() {
    dots.hidden = key.hidden = !toggle.checked;
  }

  function render() {
    const number = Number(slider.value);
    const frame = frames.get(number);
    const [left, top, width, height = width] = normal.crop;
    const points = [...(labelData.slices[frame.annotation]?.points ?? []),
      ...meniscalPoints(number, Number(id.split('-')[0]), Object.keys(normal.labels).map(Number))]
      .filter(({structure, x, y}) =>
        Object.hasOwn(normal.labels, structure) && x >= left && x <= left + width && y >= top && y <= top + height);
    setImage(img, frame.src, frame.width, frame.height, normal.crop, plane + ' PD с подавлением жира, кадр ' + number);
    previous.disabled = number === normal.first;
    next.disabled = number === normal.last;
    position.textContent = number + ' · ' + normal.first + '–' + normal.last;
    slider.setAttribute('aria-valuetext', 'Кадр ' + number);
    renderSliceLegend(dots, key, points, normal.labels, normal.crop, 'knee-reference-dot', 'knee-reference-dot-approximate');
    const route = new URLSearchParams({series: id, frame: number, kneeReference: page, kneeCase: item.id, kneePanel: container.id});
    if (points.length) route.set('structure', points[0].structure);
    atlasLink.href = 'knee-mri.html?' + route;
  }

  attachSliceGestures(box, slider, render);
  slider.oninput = render;
  previous.onclick = () => { slider.stepDown(); render(); };
  next.onclick = () => { slider.stepUp(); render(); };
  toggle.onchange = togglePoints;
  img.onerror = () => { dots.replaceChildren(); key.replaceChildren(el('li', 'Не удалось открыть срез нормы.')); };
  render();
  return figure;
}

function mount(container, items) {
  const body = el('div', '', 'knee-reference-body');
  body.setAttribute('aria-live', 'polite');
  body.textContent = 'Загружаю серию нормы…';
  container.append(body);
  loadAtlas().then(([manifest, labels]) => {
    body.removeAttribute('aria-live');
    body.textContent = '';
    const pickerLabel = el('label', 'Сравнить ');
    pickerLabel.className = 'knee-reference-picker';
    const picker = el('select');
    for (const item of items) {
      const option = el('option', item.title);
      option.value = item.id;
      picker.append(option);
    }
    if (items.some(item => item.id === query.get('kneeCase'))) picker.value = query.get('kneeCase');
    pickerLabel.append(picker);
    if (items.length > 1) body.append(pickerLabel);
    const view = el('div', '', 'knee-reference-view');
    body.append(view);
    const dialog = el('dialog', '', 'knee-reference-dialog');
    const heading = el('h3');
    const close = el('button', 'Закрыть');
    close.type = 'button';
    close.onclick = () => dialog.close();
    const [preview, previewImage] = imageBox();
    const full = link('Весь исходный рисунок', '#');
    const top = el('div', '', 'knee-reference-dialog-top');
    top.append(heading, close);
    dialog.append(top, preview, full);
    body.append(dialog);
    dialog.setAttribute('aria-label', 'Увеличенный МР-срез');
    dialog.addEventListener('close', () => previewImage.removeAttribute('src'));

    function openImage(image, title) {
      heading.textContent = title;
      setImage(previewImage, image.file, image.width, image.height, image.crop, title);
      full.href = image.file;
      dialog.showModal();
    }

    function show(startAt) {
      const item = items.find(entry => entry.id === picker.value);
      const [plane] = planes[item.normal.plane];
      const normal = normalColumn(item, manifest, labels, container, startAt);
      view.replaceChildren();
      if (item.image) {
        const pair = el('div', '', 'knee-reference-pair');
        const imageTitle = item.id === 'graft-tear' ? 'Разорванный трансплантат' : item.title;
        pair.append(item.control ? imageColumn(item.control, 'Интактный трансплантат', plane, openImage) : normal,
          imageColumn(item.image, imageTitle, plane, openImage));
        view.append(pair, el('p', item.sign, 'knee-reference-sign'));
      }
      if (!item.image || item.control) {
        const viewer = el('div', '', 'knee-reference-single');
        viewer.append(normal);
        view.append(viewer);
      }
      if (item.note) view.append(el('p', item.note, 'knee-reference-note'));
      if (item.image) view.append(el('p', 'Примеры взяты из разных исследований. Напряжённость поля опубликованного кадра в этом сравнении не подтверждена.', 'knee-reference-note'));
    }

    picker.onchange = () => show();
    show(query.has('kneeFrame') ? Number(query.get('kneeFrame')) : undefined);
  }).catch(() => {
    body.textContent = 'Не удалось загрузить встроенную серию. ';
    body.append(link('Открыть МР-атлас колена', 'knee-mri.html'));
  });
}

function installKneeReferenceReturn() {
  const from = query.get('kneeReference');
  const panel = query.get('kneePanel') === 'knee-ramp-reference' && from === 'knee' ? 'knee-ramp-reference' : sectionId;
  if (!Object.hasOwn(comparisons, from) && from !== 'knee-3d') return;
  const back = document.querySelector('.viewerBack');
  if (!back) return;
  const route = new URLSearchParams();
  if (kneeOnly.has(from)) route.set('from', 'knee');
  if (from === 'knee-3d') route.set('set', 'vascular');
  if (query.has('kneeCase')) route.set('kneeCase', query.get('kneeCase'));
  if (query.has('frame')) route.set('kneeFrame', query.get('frame'));
  back.href = from + '.html?' + route + '#' + panel;
  back.textContent = '‹ К сравнению';
  back.setAttribute('aria-label', 'Вернуться к МР-сравнению');
}

if (page === 'knee-mri' && query.has('kneeReference')) installKneeReferenceReturn();

for (const container of document.querySelectorAll('details[data-knee-reference]')) {
  const items = container.dataset.kneeReference === 'model' ? [modelReference] : comparisons[container.dataset.kneeReference];
  if (!items?.length || (kneeOnly.has(page) && query.get('from') !== 'knee')) continue;
  container.hidden = false;
  const previousReference = container.closest('.k272-reference');
  if (previousReference) {
    const heading = document.querySelector('main > h1');
    if (heading) heading.after(container);
    else previousReference.before(container);
  } else if (page === 'ligaments') {
    const attachment = container.parentElement;
    document.querySelector('#app > div')?.after(container);
    if (!attachment.contains(container)) attachment.remove();
  }
  const ramp = container.closest('#rampClassification335');
  const dialog = container.closest('dialog.viewerInfo');
  const openTarget = () => {
    if (location.hash !== '#' + container.id) return;
    if (ramp) ramp.open = true;
    if (dialog && !dialog.open) dialog.showModal();
    container.open = true;
    requestAnimationFrame(() => container.scrollIntoView({block: 'start'}));
  };
  if (ramp) ramp.addEventListener('toggle', () => { if (ramp.open) container.open = true; }, {once: true});
  if (page !== 'knee' && page !== 'knee-3d') container.open = true;
  if (ramp?.open) container.open = true;
  if (container.open) mount(container, items);
  else container.addEventListener('toggle', function onOpen() {
    if (!container.open) return;
    container.removeEventListener('toggle', onOpen);
    mount(container, items);
  });
  openTarget();
  window.addEventListener('hashchange', openTarget);
}
