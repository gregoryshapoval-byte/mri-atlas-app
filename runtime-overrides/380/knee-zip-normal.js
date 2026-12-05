import {attachSliceGestures, meniscalPoints, renderSliceLegend} from './knee-slice-controls.js';
import {meniscalLandmarks} from './knee-meniscal-anatomy.js';

const panel = document.getElementById('zipNormalPd');
const section = document.getElementById('zipKnee');
const seriesId = '653-contraste_dp';
const crop = {left: 112, top: 230, size: 236};
const anatomy = Object.fromEntries(meniscalLandmarks
  .filter(item => [1706, 1707, 39412, 39413, 39414, 39417].includes(item.id))
  .map(item => [item.id, item.name]));

async function read(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(path);
  return response.json();
}

async function mount() {
  const knob = panel.querySelector('input[type=range]');
  const toggle = panel.querySelector('#zipNormalToggle');
  const image = panel.querySelector('img');
  const layer = panel.querySelector('.zip-normal-points');
  const status = panel.querySelector('#zipNormalStatus');
  const output = panel.querySelector('#zipNormalFrame');
  const full = panel.querySelector('#zipNormalFull');
  const previous = panel.querySelector('[data-zip-step="-1"]');
  const next = panel.querySelector('[data-zip-step="1"]');
  const caption = document.createElement('ol');
  caption.className = 'zip-normal-key';
  status.before(caption);
  status.textContent = 'Загружаю PD-серию…';

  try {
    const [manifest, labels] = await Promise.all([read('knee-mri-data.json'), read('knee-mri-labels.json')]);
    const frames = manifest.series.find(series => series.id === seriesId).frames
      .filter(frame => frame.sourceFrame >= Number(knob.min) && frame.sourceFrame <= Number(knob.max));
    const framesByNumber = new Map(frames.map(frame => [frame.sourceFrame, frame]));
    if (frames.length !== Number(knob.max) - Number(knob.min) + 1) throw new Error('PD frames');

    function render() {
      const number = Number(knob.value);
      const frame = framesByNumber.get(number);
      const points = [...(labels.slices[frame.annotation]?.points ?? []).filter(point => Object.hasOwn(anatomy, point.structure)),
        ...meniscalPoints(number, 653, Object.keys(anatomy).map(Number))];
      const visiblePoints = points.filter(point => point.x >= crop.left && point.x <= crop.left + crop.size &&
        point.y >= crop.top && point.y <= crop.top + crop.size);
      const route = new URLSearchParams({series: seriesId, frame: number, zipReturn: '1'});
      const named = [1707, 1706, 39412, 39413, 39414, 39417].find(id => visiblePoints.some(point => point.structure === id));
      if (named) route.set('structure', named);
      full.href = 'knee-mri.html?' + route;
      full.textContent = named ? 'Открыть этот срез в атласе с меткой' : 'Открыть этот срез в атласе';
      output.textContent = number + ' · ' + knob.min + '–' + knob.max;
      previous.disabled = number === Number(knob.min);
      next.disabled = number === Number(knob.max);
      image.style.width = (frame.width / crop.size * 100) + '%';
      image.style.height = (frame.height / crop.size * 100) + '%';
      image.style.left = (-crop.left / crop.size * 100) + '%';
      image.style.top = (-crop.top / crop.size * 100) + '%';
      image.alt = 'Сагиттальная PD с подавлением жира, кадр ' + number;
      renderSliceLegend(layer, caption, visiblePoints, anatomy, [crop.left, crop.top, crop.size], 'zip-dot', 'zip-dot-approximate');
      layer.hidden = caption.hidden = !toggle.checked;
      status.textContent = '≈ — область поиска; серым — нет метки на текущем срезе.';
      image.src = frame.src;
    }

    image.addEventListener('error', () => {
      layer.replaceChildren();
      caption.replaceChildren();
      status.textContent = 'Не удалось открыть этот снимок.';
    });
    attachSliceGestures(image.parentElement, knob, render);
    knob.disabled = false;
    knob.oninput = render;
    toggle.onchange = render;
    previous.onclick = () => { knob.stepDown(); render(); };
    next.onclick = () => { knob.stepUp(); render(); };
    render();
  } catch {
    status.textContent = 'Не удалось открыть встроенную PD-серию. Полный просмотрщик доступен по ссылке ниже.';
  }
}

if (panel && section) {
  if (section.open) mount();
  else section.addEventListener('toggle', function onOpen() {
    if (!section.open) return;
    section.removeEventListener('toggle', onOpen);
    mount();
  });
}
