import {projectPoint} from './brain-screen-labels.js';

const groups = {
  common: ['Общие подвздошные', '#f1528a'],
  external: ['Наружные подвздошные', '#ff6457'],
  internal: ['Внутренние подвздошные', '#65dc89'],
  obturator: ['Запирательные', '#64c8ff'],
  mesorectal: ['Мезоректальные', '#f6e46d'],
  superiorRectal: ['Верхние прямокишечные', '#ffac50'],
  presacral: ['Пресакральные', '#bd89fa'],
  lateralSacral: ['Латеральные крестцовые', '#8e79f2'],
  perivesical: ['Паравезикальные', '#4cdbc4'],
  parametrial: ['Парацервикальные / параметриальные', '#ff9acc'],
  deepInguinal: ['Глубокие паховые', '#678dff'],
  superficialInguinal: ['Поверхностные паховые', '#cdbaff'],
  interiliac: ['Межподвздошные', '#ff987d'],
  promontory: ['Узлы мыса', '#a98af8'],
  superiorGluteal: ['Верхние ягодичные', '#a0e986'],
  inferiorGluteal: ['Нижние ягодичные', '#77cfaa'],
  sigmoid: ['Сигмовидные', '#f6bc7c'],
  inferiorMesenteric: ['Нижнебрыжеечные', '#eec45b'],
  paraaortic: ['Парааортальные', '#d069d7'],
  interaortocaval: ['Межаортокавальные', '#a8e66e'],
  paracaval: ['Паракавальные', '#4bd0a1'],
};
const lateral = ['internal', 'obturator'];
const ns = 'http://www.w3.org/2000/svg';

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function interpolate(frames, frame) {
  const exact = frames.find(([n]) => n === frame);
  if (exact) return exact[1];
  const next = frames.findIndex(([n]) => n > frame);
  if (next < 1) return null;
  const [a, before] = frames[next - 1], [b, after] = frames[next];
  const weight = (frame - a) / (b - a);
  return before.map((ring,j) => ring.map(([x,y], i) => [
    x + (after[j][i][0] - x) * weight,
    y + (after[j][i][1] - y) * weight,
  ]));
}

export function preparePelvicNodes(moduleName, getPanels) {
  const toolbar = document.querySelector('.toolbar');
  if (!toolbar) return null;
  const styles = element('link');
  styles.rel = 'stylesheet';
  styles.href = 'pelvic-nodes.css';
  document.head.append(styles);
  const query = new URLSearchParams(location.search);
  const toggle = element('button','Зоны лимфоузлов');
  toggle.type = 'button';
  toolbar.append(toggle);
  const section = element('section');
  section.className = 'pelvicNodes';
  section.setAttribute('aria-label','Зоны лимфоузлов');
  const controls = element('div');
  controls.className = 'pelvicNodesControls';
  const overview = element('a','Верхние цепочки и общие подвздошные на обзорной КТ');
  overview.href = 'abdomen-pelvis-ct.html?nodes=all&series=2-contraste_&frame=47';
  const preset = element('button','Латеральные по ESGAR');
  preset.type = 'button';
  const all = element('button','Все группы');
  all.type = 'button';
  const side = element('select');
  side.setAttribute('aria-label','Сторона лимфатических зон');
  for (const [value, label] of [['both','Обе стороны'], ['R','Справа'], ['L','Слева']]) {
    const option = element('option', label);
    option.value = value;
    side.append(option);
  }
  const opacity = element('input');
  opacity.type = 'range';
  opacity.min = '10';
  opacity.max = '60';
  opacity.value = '32';
  opacity.setAttribute('aria-label','Непрозрачность полей');
  const opacityLabel = element('label','Непрозрачность ');
  opacityLabel.append(opacity);
  const overviewOnly = moduleName === 'abdomen-pelvis-ct';
  controls.append(all);
  if (!overviewOnly) controls.append(preset);
  controls.append(side,opacityLabel);
  const list = element('div');
  list.className='pelvicNodesGroups';
  const status = element('p');
  status.className = 'pelvicNodesStatus';
  status.setAttribute('role','status');
  const help = element('p','Учебная топография. Контуры обозначают области поиска лимфоузлов. Пунктир показывает ориентировочную разметку.');
  section.append(controls,list,help);
  if (!overviewOnly) section.append(overview);
  section.append(status);
  (toolbar.closest('.viewerTop') || toolbar).after(section);

  let active = ['all','esgar'].includes(query.get('nodes'));
  let esgar = query.get('nodes') === 'esgar';
  let selection = null, data = null, pending = null, revision = 0;
  const renderers = new WeakMap();

  function statusForPanels() {
    if (!active || !data) return;
    const results = getPanels().map(panel => render(panel));
    status.textContent = results.filter(Boolean).join(' • ');
    toggle.setAttribute('aria-pressed',String(active));
  }

  function record(viewer) {
    let state = renderers.get(viewer);
    if (state) return state;
    const svg = document.createElementNS(ns,'svg');
    svg.classList.add('pelvicNodesOverlay');
    svg.setAttribute('aria-hidden','true');
    const anchor = viewer.stage.querySelector('svg');
    viewer.stage.insertBefore(svg,anchor || null);
    state = {svg, shapes:[], frame:null, revision:-1, present:false};
    renderers.set(viewer,state);
    return state;
  }

  function transform(viewer) {
    const state = renderers.get(viewer);
    if (!active || !state?.frame) return;
    const {clientWidth:w,clientHeight:h} = viewer.stage;
    if (!w || !h) return;
    state.svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    for (const {rings,shape} of state.shapes) {
      const commands = rings.map(ring => 'M' + ring.map(([x,y]) => {
        const {sx,sy} = projectPoint({x,y},state.frame,viewer,w,h);
        return `${sx},${sy}`;
      }).join('L') + 'Z');
      shape.setAttribute('d',commands.join(''));
    }
  }

  function render(viewer) {
    if (!active || !data) {
      const previous=renderers.get(viewer);
      if(previous) {
        previous.svg.replaceChildren();
        previous.revision=-1;
      }
      return '';
    }
    const state = record(viewer);
    const frame = viewer.ann?.displayedFrame;
    const series = viewer.ann?.displayedSeries;
    if(!frame || !series)return '';
    const unavailable = series.plane + ': для выбранных зон нет контура на этом срезе';
    if (state.frame === frame && state.revision === revision) return state.present ? '' : unavailable;
    state.frame = frame;
    state.revision = revision;
    state.shapes = [];
    state.svg.replaceChildren();
    const entries = data[series.id] || [];
    let count = 0;
    for (const [id, laterality, frames] of entries) {
      if (selection?.has(id) === false || (side.value !== 'both' && laterality !== 'M' && laterality !== side.value)) continue;
      const rings = interpolate(frames,frame.sourceFrame);
      if (!rings) continue;
      const shape = document.createElementNS(ns,'path');
      shape.setAttribute('fill-rule','evenodd');
      shape.setAttribute('fill',groups[id][1]);
      shape.setAttribute('stroke',groups[id][1]);
      shape.setAttribute('fill-opacity',String(Number(opacity.value)/100));
      shape.dataset.nodalGroup = id;
      shape.dataset.side = laterality;
      state.svg.append(shape);
      state.shapes.push({rings,shape});
      count++;
    }
    state.present = count>0;
    transform(viewer);
    return count ? '' : unavailable;
  }

  function updateButtons() {
    revision++;
    for (const button of list.querySelectorAll('button')) {
      button.setAttribute('aria-pressed',String(selection === null || selection.has(button.dataset.group)));
    }
    preset.setAttribute('aria-pressed',String(esgar));
    all.setAttribute('aria-pressed',String(selection === null));
    statusForPanels();
  }

  function selectPreset(useEsgar) {
    esgar = useEsgar;
    selection = useEsgar ? new Set(lateral) : null;
    updateButtons();
  }
  if (esgar) selection = new Set(lateral);
  all.addEventListener('click',() => selectPreset(false));
  preset.addEventListener('click',() => selectPreset(true));
  for(const [control,event] of [[side,'change'],[opacity,'input']]) {
    control.addEventListener(event,() => {revision++;statusForPanels();});
  }

  async function load() {
    if (data || pending) return pending;
    status.textContent = 'Загружаем контуры…';
    pending = (async () => {
      try {
        const response = await fetch('pelvic-nodes.json');
        if (!response.ok) throw new Error('nodal data');
        data = (await response.json())[moduleName];
        const available = new Set(Object.values(data).flatMap(entries => entries.map(([id]) => id)));
        for (const [id,[title,color]] of Object.entries(groups)) {
          if (id === 'parametrial' && moduleName !== 'female-pelvis-mri') continue;
          if (overviewOnly && !available.has(id)) continue;
          const button = element('button',title);
          button.type = 'button';
          button.dataset.group = id;
          button.style.setProperty('--nodal-color',color);
          button.disabled = !available.has(id);
          if (button.disabled) button.title = 'Зона не размечена в этой серии атласа';
          button.addEventListener('click',() => {
            esgar = false;
            if (selection === null) selection = new Set([id]);
            else if (selection.has(id)) selection.delete(id);
            else selection.add(id);
            updateButtons();
          });
          list.append(button);
        }
        updateButtons();
      } catch {
        status.textContent = 'Не удалось загрузить контуры лимфатических зон.';
      } finally {
        pending = null;
      }
    })();
    return pending;
  }

  function refresh() {
    section.hidden = !active;
    toggle.setAttribute('aria-pressed',String(active));
    if (active) {
      if (data) statusForPanels();
      else void load();
    } else {
      for (const panel of getPanels()) render(panel);
    }
  }
  toggle.addEventListener('click',() => {active = !active;refresh();});
  refresh();
  return {render:statusForPanels, transform};
}
