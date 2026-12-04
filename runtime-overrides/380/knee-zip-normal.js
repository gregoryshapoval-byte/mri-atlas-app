import {meniscalLandmarks} from './knee-meniscal-anatomy.js';

const panel = document.getElementById('zipNormalPd');
const section = document.getElementById('zipKnee');
const seriesId = '653-contraste_dp';
const crop = {left: 112, top: 230, size: 236};
const anatomy = new Map([
  [1703, 'Латеральный мениск'],
  [1706, 'Передняя менискобедренная связка Хамфри'],
  [1707, 'Задняя менискобедренная связка Врисберга'],
  [1713, 'Задняя крестообразная связка'],
]);
const neighboringLandmarks = meniscalLandmarks.filter(item => [39412, 39413, 39414, 39417].includes(item.id));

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
      const points = (labels.slices[frame.annotation]?.points ?? [])
        .filter(point => anatomy.has(point.structure))
        .map(point => ({...point, label: anatomy.get(point.structure)}));
      for (const item of neighboringLandmarks) {
        const expected = item.expected.find(([plane, slice]) => plane === 653 && slice === number);
        if (expected) points.push({x: expected[2], y: expected[3], label: item.name, approximate: true});
      }
      const visiblePoints = points.filter(point => point.x >= crop.left && point.x <= crop.left + crop.size &&
        point.y >= crop.top && point.y <= crop.top + crop.size);
      const route = new URLSearchParams({series: seriesId, frame: number, zipReturn: '1'});
      const named = [1707, 1706].find(id => points.some(point => point.structure === id));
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
      layer.replaceChildren();
      caption.replaceChildren();
      status.textContent = '';
      for (const [index, point] of visiblePoints.entries()) {
        const marker = document.createElement('span');
        marker.className = point.approximate ? 'zip-dot zip-dot-approximate' : 'zip-dot';
        marker.style.left = ((point.x - crop.left) / crop.size * 100) + '%';
        marker.style.top = ((point.y - crop.top) / crop.size * 100) + '%';
        marker.textContent = index + 1;
        marker.title = (point.approximate ? '≈ ' : '') + point.label;
        marker.setAttribute('aria-hidden', 'true');
        layer.append(marker);
        const line = document.createElement('li');
        line.textContent = marker.title;
        caption.append(line);
      }
      layer.hidden = caption.hidden = !toggle.checked;
      if (toggle.checked && !visiblePoints.length) status.textContent = 'На этом кадре нет исходной метки выбранной области.';
      image.src = frame.src;
    }

    image.addEventListener('error', () => {
      layer.replaceChildren();
      caption.replaceChildren();
      status.textContent = 'Не удалось открыть этот снимок.';
    });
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
