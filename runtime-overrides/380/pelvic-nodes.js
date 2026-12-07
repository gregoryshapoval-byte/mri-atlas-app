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
export const maleNodalProfiles = {
  prostate: ['Простата', ['internal','external','obturator','presacral','common','interiliac'], 'Тазовые цепочки и верхний уровень. Размер и морфология не исключают микрометастазы. Общие подвздошные и более высокие узлы оценивать отдельно.'],
  rectum: ['Прямая кишка', ['mesorectal','superiorRectal','presacral','lateralSacral','internal','obturator','external','common','sigmoid'], 'Мезоректальные и латеральные станции описывать раздельно; первичное стадирование и рестадирование не смешивать. ESGAR 2026: при первичном стадировании для внутренних подвздошных и запирательных узлов порог короткой оси ≥7 мм, при 5–7 мм учитывать морфологию.'],
  bladder: ['Мочевой пузырь', ['perivesical','internal','external','obturator','presacral','common'], 'Отдельно указать узлы истинного таза и общие подвздошные. При подтверждённом метастатическом поражении общих подвздошных — N3 по TNM мочевого пузыря.'],
  anal: ['Анальный канал / промежность', ['mesorectal','internal','external','obturator','deepInguinal','superficialInguinal'], 'Проверить паховые и тазовые цепочки; принадлежность к регионарным станциям зависит от первичной опухоли и её локализации.'],
  testis: ['Яичко · верхние цепочки', ['common','interiliac','deepInguinal','superficialInguinal'], 'Основной забрюшинный уровень не входит в эту МР-серию; откройте обзорную КТ. Паховые зоны показаны как ориентир, не как типичный первичный путь оттока.'],
};
export const femaleNodalProfiles={
 cervix:['Шейка матки',['parametrial','obturator','internal','external','presacral','common','paraaortic'],'Тазовые и парааортальные станции описывать отдельно. Отсутствие увеличенных узлов на МРТ не исключает микрометастазы.'],
 endometrium:['Эндометрий',['obturator','internal','external','common','presacral','paraaortic'],'Проверить тазовые и верхние забрюшинные цепочки; окончательная оценка зависит от патологии и стадии.'],
 ovary:['Яичники / трубы',['external','internal','obturator','common','paraaortic','interaortocaval','paracaval'],'Проверить верхние забрюшинные цепочки и брюшину/сальник; МРТ малого таза не охватывает все пути распространения.'],
 vulva:['Вульва / влагалище',['deepInguinal','superficialInguinal','obturator','internal','external'],'Для вульвы особенно важны пахово-бедренные цепочки, для влагалища — локализация первичного очага (верхние/нижние отделы).'],
 rectum:['Прямая кишка',['mesorectal','superiorRectal','presacral','lateralSacral','internal','obturator','external','common'],'Мезоректальные и латеральные станции описывать раздельно; не переносить пороги на другие опухоли.'],
 bladder:['Мочевой пузырь',['perivesical','internal','external','obturator','presacral','common'],'Отдельно указывать станции истинного таза и общие подвздошные.']
};
const isLandmark=kind=>kind==='landmark'||kind==='reference';
export function nodalCoverage(data, series, selected=null, laterality='both', style='all') {
  return series.map(s => {
    const entries=(data[s.id]||[]).filter(([id,side,keys,kind])=>
      (!selected||selected.has(id))&&(laterality==='both'||side==='M'||side===laterality)&&
      (style==='all'||(style==='landmark')===isLandmark(kind)));
    const frames=s.frames.filter(f=>entries.some(([, ,keys])=>keys[0][0]<=f.sourceFrame&&f.sourceFrame<=keys.at(-1)[0]));
    return {id:s.id,plane:s.plane,total:s.frames.length,frames:frames.map(f=>f.sourceFrame)};
  });
}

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

export function preparePelvicNodes(moduleName, getPanels, seriesManifest = [], jumpTo = null) {
  const toolbar = document.querySelector('.toolbar');
  if (!toolbar) return null;
  const styles = element('link');
  styles.rel = 'stylesheet';
  styles.href = 'pelvic-nodes.css';
  document.head.append(styles);
  const query = new URLSearchParams(location.search);
  const male = moduleName === 'male-pelvis-mri';
  const female=moduleName==='female-pelvis-mri', detailed=male||female, clinicalProfiles=female?femaleNodalProfiles:maleNodalProfiles;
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
  const profiles=element('div'); profiles.className='pelvicNodesControls';
  const profileNote=element('p');
  const style=element('select'); style.setAttribute('aria-label','Тип разметки лимфоузлов');
  for(const [value,label] of [['all','Поля + ориентиры'],['territory','Только учебные поля'],['landmark',female?'Только анатомические ориентиры':'Только исходные ориентиры']]){
    const option=element('option',label);option.value=value;style.append(option);
  }
  const jumps=element('div');jumps.className='pelvicNodesControls';
  const coverage=element('p');coverage.className='pelvicNodesCoverage';
  const focus=element('select');focus.setAttribute('aria-label','Группа для перехода');
  const first=element('option','Выбранные группы');first.value='';focus.append(first);
  if(detailed){
    for(const [id,[label]] of Object.entries(clinicalProfiles)){
      const button=element('button',label);button.type='button';button.dataset.profile=id;
      button.addEventListener('click',()=>selectClinical(id));profiles.append(button);
    }
    const caption=element('p','По клинической задаче (области поиска, не N-категория)');
    section.append(caption,profiles,profileNote);
    controls.append(style);
    jumps.append(focus);
    for(const s of seriesManifest){
      const b=element('button',s.plane);b.type='button';b.dataset.plane=s.id;
      b.addEventListener('click',()=>{
        const item=coverageRows().find(row=>row.id===s.id);
        if(!item?.frames.length)return;
        const viewer=getPanels()[0];
        const current=viewer?.series?.id===s.id?viewer.series.frames[viewer.index]?.sourceFrame:null;
        const target=current==null?item.frames[Math.floor(item.frames.length/2)]:item.frames.find(n=>n>current)??item.frames[0];
        jumpTo?.(s.id,target);
      });
      jumps.append(b);
    }
  }
  const list = element('div');
  list.className='pelvicNodesGroups';
  const status = element('p');
  status.className = 'pelvicNodesStatus';
  status.setAttribute('role','status');
  const help = element('p','Учебная топография. Контуры обозначают области поиска лимфоузлов. Пунктир показывает ориентировочную разметку.');
  section.append(controls);
  if(detailed){
    section.append(coverage,jumps);
    const stations=element('details');
    stations.append(element('summary','Выбор отдельных цветовых групп'),list);
    section.append(stations);
    help.textContent='Цветные пунктирные поля — условные области поиска; маленькие сплошные кольца — исходные точечные ориентиры, не контуры реальных узлов. Околопрямокишечные и аноректальные исходные метки не равнозначны границам мезоректума. Отсутствие разметки не означает отсутствия узлов. Срединные и не латерализованные ориентиры появляются при выборе любой стороны.';
  }
  if(!detailed)section.append(list);
  if(female)help.textContent='Пунктирные поля — условные территории поиска; ромбы без заливки — исходные сосудистые или топографические ориентиры, НЕ лимфоузлы. На SAG сторона не назначена. Неразмеченные территории и верхние цепочки проверяйте отдельно. Никакой автоматической N-категории.';
  section.append(help);
  if(detailed){
    const compare=element('details');compare.className='pelvicNodesCompare';
    compare.append(element('summary','Норма и патология · реальные МР-примеры'));
    const intro=element('p','Норма — текущий атлас; ниже самостоятельные клинические наблюдения опухолей, не тот же пациент. Нажмите на изображение для полного разбора.');
    compare.append(intro);
    const examples=[
      ['lateral','staging-15.png','Мезоректальный + правый обтураторный','Неровность и неоднородность, раздельное описание станций.'],
      ['reactive','staging-10.png','Крупный узел без подтверждённого метастаза','10 мм по короткой оси, после операции pN0. Размер сам по себе недостаточен.'],
      ['deposit','staging-16.png','Узел или опухолевый депозит?','Неровный очаг подозрителен на депозит; отдельная округлая структура — вероятный узел.']
    ];
    if(female)examples.unshift(
      ['cc-9','uterine281/cc-9-a.jpg','Шейка · левый запирательный узел','Подозрительная станция, местное распространение отдельно.','cervical-cancer.html?ucase281=cc-9'],
      ['cc-10','uterine281/cc-10-a.jpg','Шейка · верхние цепочки','Подозрительные парааортальные / преаортальные узлы.','cervical-cancer.html?ucase281=cc-10'],
      ['ec-nodes','uterine281/ec-nodes-E.jpg','Эндометрий · тазовые узлы','Размер метастатического депозита определён патологически, не по диаметру узла.','endometrial-cancer.html?ucase281=ec-nodes']);
    for(const [id,file,title,note,url] of examples){
      const link=element('a');link.href=(url||'rectal-cancer.html?case252='+id)+'&pelvisOrigin='+(female?'female':'male');
      const img=element('img');img.src=url?file:'rectal-cases/'+file;img.loading='lazy';img.alt=title;
      const body=element('span');body.append(element('strong',title),element('span',note));link.append(img,body);compare.append(link);
    }
    section.append(compare);
  }
  if(female){overview.href+='&pelvisOrigin=female';const sources=element('details');sources.append(element('summary','Ограничения и источники'),element('p','Описывайте станцию, сторону, короткую ось, форму, границы, неоднородность и сравнение с предыдущими исследованиями. Нормальный размер не исключает поражение.'));for(const [label,url] of [['ESGO/ESTRO/ESP · шейка 2023','https://doi.org/10.1136/ijgc-2023-004429'],['ESGO/ESTRO/ESP · эндометрий 2025','https://doi.org/10.1016/S1470-2045(25)00167-6'],['ESGO · вульва 2023','https://doi.org/10.1136/ijgc-2023-004486'],['Европейский консенсус по стадированию','https://pmc.ncbi.nlm.nih.gov/articles/PMC10958454/']]){const a=element('a',label);a.href=url;a.target='_blank';a.rel='noopener';sources.append(a,element('br'));}section.append(sources);}
  if (!overviewOnly) section.append(overview);
  section.append(status);
  (toolbar.closest('.viewerTop') || toolbar).after(section);

  let active = ['all','esgar'].includes(query.get('nodes'));
  let esgar = query.get('nodes') === 'esgar';
  let selection = null, data = null, pending = null, revision = 0, clinical = null;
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
    const unavailable = series.plane + ': для выбранных зон нет разметки на этом срезе';
    if (state.frame === frame && state.revision === revision) return state.message;
    state.frame = frame;
    state.revision = revision;
    state.shapes = [];
    state.svg.replaceChildren();
    const entries = data[series.id] || [];
    let count = 0; const visible = new Set();
    for (const [id, laterality, frames, kind] of entries) {
      if(detailed && style.value!=='all' && (style.value==='landmark')!==isLandmark(kind))continue;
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
      if(kind==='landmark'){shape.dataset.kind='landmark';shape.setAttribute('fill-opacity',String(Number(opacity.value)*0.0038));}
      if(kind==='reference'){shape.dataset.kind='reference';shape.setAttribute('fill-opacity','0');}
      visible.add(id);
      state.svg.append(shape);
      state.shapes.push({rings,shape});
      count++;
    }
    state.present = count>0;
    transform(viewer);
    state.message = count ? (detailed ? series.plane+': '+Array.from(visible,id=>male&&id==='mesorectal'?'Мезоректальные / околопрямокишечные':groups[id][0]).join(', ') : '') : unavailable;
    return state.message;
  }

  function coverageRows(){
    if(!data)return [];
    const id=focus.value;
    const chosen=id?new Set([id]):selection;
    return nodalCoverage(data,seriesManifest,chosen,side.value,style.value);
  }
  function updateCoverage(){
    if(!detailed||!data)return;
    const rows=coverageRows();
    coverage.textContent='Покрытие: '+rows.map(r=>r.plane+' '+r.frames.length+'/'+r.total).join(' · ')+'. Кнопка плоскости — следующий размеченный срез.';
    for(const button of jumps.querySelectorAll('button')){
      const row=rows.find(r=>r.id===button.dataset.plane);
      button.disabled=!row?.frames.length;
    }
  }
  function selectClinical(id){
    clinical=id;esgar=false;selection=new Set(clinicalProfiles[id][1]);focus.value='';updateButtons();
  }
  function updateButtons() {
    revision++;
    for (const button of list.querySelectorAll('button')) {
      button.setAttribute('aria-pressed',String(selection === null || selection.has(button.dataset.group)));
    }
    preset.setAttribute('aria-pressed',String(esgar));
    all.setAttribute('aria-pressed',String(selection === null));
    if(detailed){
      for(const button of profiles.querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.dataset.profile===clinical));
      profileNote.textContent=clinical?clinicalProfiles[clinical][2]:'';profileNote.hidden=!clinical;
      updateCoverage();
    }
    statusForPanels();
  }

  function selectPreset(useEsgar) {
    esgar = useEsgar; clinical=null;focus.value='';
    selection = useEsgar ? new Set(lateral) : null;
    updateButtons();
  }
  if (esgar) selection = new Set(lateral);
  all.addEventListener('click',() => selectPreset(false));
  preset.addEventListener('click',() => selectPreset(true));
  if(detailed){
    style.addEventListener('change',()=>{revision++;updateCoverage();statusForPanels();});
    focus.addEventListener('change',()=>{
      if(focus.value){selection=new Set([focus.value]);clinical=null;esgar=false;}
      updateButtons();
    });
  }
  for(const [control,event] of [[side,'change'],[opacity,'input']]) {
    control.addEventListener(event,() => {revision++;updateCoverage();statusForPanels();});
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
          if(male&&!available.has(id))continue;
          if (overviewOnly && !available.has(id)) continue;
          const button = element('button',male&&id==='mesorectal'?'Мезоректальные / околопрямокишечные':title);
          button.type = 'button';
          button.dataset.group = id;
          button.style.setProperty('--nodal-color',color);
          button.disabled = !available.has(id);
          if (button.disabled) button.title = 'Зона не размечена в этой серии атласа';
          button.addEventListener('click',() => {
            esgar = false;clinical=null;focus.value='';
            if (selection === null) selection = new Set([id]);
            else if (selection.has(id)) selection.delete(id);
            else selection.add(id);
            updateButtons();
          });
          list.append(button);
          if(detailed&&available.has(id)){const option=element('option',button.textContent);option.value=id;focus.append(option);}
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
