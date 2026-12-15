import {cavernomas,typeBar,typeScheme} from './zabramski-view.js';
import {review as foldCase} from './clinical-review.js';
import {brainDesk} from './brain-desk.js';
import {isStage8Page,stage8Icon,stage8Comparisons,appendStage8Scheme} from './brain-stage8-console.js';
import {isStage7Page,stage7Icon,stage7Comparisons,appendStage7Scheme} from './atrophy-csf-console.js';
import {isInfectionPage,infectionIcon,infectionComparisons,appendInfectionScheme} from './infection-console.js';
import {isVascularPage,vascularIcon,vascularComparisons,appendVascularScheme} from './vascular-console.js';
import {isWhiteMatterPage,mountWhiteMatterPatternMenu,makeWhiteMatterComparison,appendWhiteMatterScheme} from './white-matter-console.js';
import {isFollowupPage,makeFollowupTimeline,makeOutcomeComparison} from './followup-console.js';
import {appendTumorScheme,tumorConsoleEnabled,installTumorConsole,makeCaseTools,buildCaseToolbar,casePanelFromLocation,clearCaseToolbar,clinicalPatternIcon} from './tumor-console.js';
import { appendCaseScheme, appendCaseReview } from './case-schemes341.js';

export function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, className) {
  const control = element('button', text, className);
  control.type = 'button';
  return control;
}

export function fold(label, ...children) {
  const details = element('details');
  details.append(element('summary', label), ...children);
  return details;
}

function link(text, href) {
  const anchor = element('a', text);
  anchor.href = href;
  return anchor;
}

function picture(panel) {
  const image = element('img');
  image.alt = panel.label || 'Клинический кадр';
  image.src = panel.file;
  image.decoding = 'async';
  if (!panel.box) return image;
  const [x, y, width, height] = panel.box;
  const crop = element('span', '', 'neuro-view-crop');
  crop.style.aspectRatio = `${width} / ${height}`;
  crop.style.setProperty('--console-ratio',String(width/height));
  function fit() {
    image.style.width = `${100 * image.naturalWidth / width}%`;
    image.style.left = `${-100 * x / width}%`;
    image.style.top = `${-100 * y / height}%`;
    crop.classList.add('neuro-view-cropped');
  }
  image.addEventListener('load', fit, { once: true });
  if (image.complete && image.naturalWidth) fit();
  crop.append(image);
  return crop;
}

export function createFigures() {
  const dialog = element('dialog', '', 'neuro-view-zoom');
  dialog.setAttribute('aria-label', 'Увеличенный снимок');
  const close = button('Закрыть');
  close.autofocus = true;
  const frame = element('div');
  dialog.append(close, frame);
  document.body.append(dialog);
  let opener;
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { frame.replaceChildren(); opener?.focus(); opener=null; });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  function zoom(panel, from, caption) {
    opener = from;
    frame.replaceChildren(picture(panel), caption);
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function figure(panel) {
    const result = element('figure');
    const control = button('', 'neuro-view-image');
    const label = panel.modality === 'CT' && !/^КТ[ ·]/.test(panel.label) ? 'КТ · ' + panel.label : panel.label;
    control.setAttribute('aria-label', 'Увеличить: ' + label);
    const scan = picture(panel);
    let overlay;
    if (panel.overlay) {
      const layer = element('span', '', 'neuro-view-overlay');
      layer.append(scan);
      // Fit the wrapper to the same aspect ratio as the image, so the
      // teaching SVG keeps its coordinates even in a height-limited frame.
      if (panel.box) {
        layer.style.setProperty('--console-ratio', String(panel.box[2] / panel.box[3]));
      } else {
        const fitLayer = () => {
          if (scan.naturalWidth && scan.naturalHeight) {
            layer.style.setProperty('--console-ratio', String(scan.naturalWidth / scan.naturalHeight));
          }
        };
        scan.addEventListener('load', fitLayer, { once: true });
        if (scan.complete) fitLayer();
      }
      // The overlay is supplied by the packaged teaching case, like the legacy viewer.
      layer.insertAdjacentHTML('beforeend', panel.overlay);
      const marks = layer.querySelector('svg');
      overlay = button('Скрыть разметку');
      overlay.setAttribute('aria-pressed', 'true');
      overlay.addEventListener('click', () => {
        const visible = marks.style.display === 'none';
        marks.style.display = visible ? '' : 'none';
        overlay.setAttribute('aria-pressed', String(visible));
        overlay.textContent = visible ? 'Скрыть разметку' : 'Показать разметку';
      });
      control.append(layer);
    } else {
      control.append(scan);
    }
    const caption = element('figcaption');
    caption.append(element('strong', label));
    if (panel.note) caption.append(element('p', panel.note));
    let shown=panel;
    if(panel.targeted){
      const toggle=button('Весь кадр','zFull');
      toggle.style.cssText='min-height:40px;padding:5px 12px;background:#163747;border:1px solid #477082;border-radius:9px;color:#a6f1e4;font:600 14px system-ui';
      toggle.onclick=()=>{
        shown=shown===panel?{...panel,box:null}:panel;
        control.replaceChildren(shown===panel?scan:picture(shown));
        toggle.textContent=shown===panel?'Весь кадр':'К очагу';
      };
      result.append(control,toggle,caption);
    }
    control.addEventListener('click', () => zoom(shown, control, caption.cloneNode(true)));
    if(!panel.targeted)result.append(control, caption);
    if (overlay) result.append(overlay);
    return result;
  }
  return { figure, zoom };
}

export function panelLabel(panel, index) {
  if (panel.sequence?.length) {
    return [].concat(panel.sequence).join(' / ').replaceAll('ADC', 'ИКД');
  }
  // Use series already identified in the caption. Otherwise retain the figure letter.
  const series = (panel.label || '').match(/(?:T1\+C|T1 IR|T1|T2\*|T2|FLAIR|DWI|ADC|ИКД|SWAN|SWI|TOF|ASL|ДСА)(?![\p{L}\d])/giu);
  if (series) return [...new Set(series)].join(' / ').replaceAll('ADC', 'ИКД');
  if (panel.modality === 'CT') return 'КТ';
  const letter = (panel.label || '').match(/^([A-ZА-Я]\d?)(?=\s*[·.,:)–—-])/u);
  return 'Кадр ' + (letter?.[1] ?? (index + 1));
}

const normalize = value => value.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();
const belongs = (entry, id) => id === 'all' || entry.condition === id || entry.conditions?.includes(id);
const option = (title, value) => {
  const item = element('option', title);
  item.value = value;
  return item;
};

export function createPatternReading(reference, criteria) {
  const reading = element('div', '', 'brainPatternReading');
  criteria.replaceWith(reading);
  reading.append(criteria);
  const moduleCriteria = document.querySelector(
    '#details306 :is(.criteria300, #criteria205, #classification, #criteria, #nphCriteria)'
  );
  if (moduleCriteria && !moduleCriteria.id) moduleCriteria.id = 'brain-module-criteria';

  return function showPatternReading(html, { openCriteria = false } = {}) {
    const keepOpen = {
      protocol: Boolean(reading.querySelector('.n306-protocol[open]')),
      report: Boolean(reading.querySelector('.n306-report[open]'))
    };
    reading.replaceChildren(criteria);
    reference.innerHTML = html || '';
    const hasClassification = [...reference.querySelectorAll('h2,h3,h4,summary')]
      .some(heading => /классификац|шкалы|критерии/i.test(heading.textContent));
    if (moduleCriteria && !hasClassification) {
      const navigation = element('nav', '', 'brainModuleSections');
      navigation.setAttribute('aria-label', 'Критерии модуля');
      navigation.append(link('Классификации и шкалы', '#' + moduleCriteria.id));
      reading.append(navigation);
    }
    for (const [kind, title] of [['protocol', 'Протокол МРТ'], ['report', 'Описание и заключение']]) {
      const section = reference.querySelector('details.n306-' + kind);
      if (!section) continue;
      section.querySelector(':scope > summary').textContent = title;
      section.open = keepOpen[kind];
      reading.append(section);
    }
    criteria.hidden = !reference.textContent.trim();
    criteria.open = openCriteria;
    reading.hidden = criteria.hidden && reading.children.length === 1;
  };
}

export function mountViewer(root, page, config, comparisons = []) {
  const cases=page==="vascular-malformations"?cavernomas(config.cases):config.cases;
  const { conditions, conditionAliases = {}, featuredCases = {}, relatedCases = {} } = config;
  const hasScans = id => cases.some(entry => belongs(entry, id) && entry.panels.length);
  const { figure, zoom } = createFigures();
  root.classList.add('neuro-view-viewer');
  const whiteMatter=isWhiteMatterPage(page);
  const vascular=isVascularPage(page);
  const infection=isInfectionPage(page);
  const stage7=isStage7Page(page);
  const stage8=isStage8Page(page);
  const tumor = tumorConsoleEnabled(page)||whiteMatter||vascular||infection||stage7||stage8||['brain-midline329','brain-ventricular328'].includes(page);
  if(tumor)installTumorConsole(root);
  if(tumor){root.classList.add('whiteMatterConsole');if(!document.querySelector('link[data-clinical-patterns]')){const style=element('link');style.rel='stylesheet';style.href='white-matter-console.css';style.dataset.clinicalPatterns='';document.head.append(style);}}
  const heading = element('h2', page==='brain-trauma'?'Реальные МРТ и КТ':'Реальные снимки');
  const controls = element('div', '', 'neuro-view-controls');
  const pattern = element('select');
  pattern.id = 'condition306';
  const selected = element('select');
  selected.id = 'case306';
  for (const [label, field] of [['Паттерн', pattern], ['Случай', selected]]) {
    const control = element('label', label);
    control.append(field);
    controls.append(control);
  }
  pattern.append(...conditions.map(item => {
    const suffix = hasScans(item.id) ? '' : relatedCases[item.id]
      ? ' · снимки в другом модуле'
      : ' · без снимков';
    return option(item.title + suffix, item.id);
  }));
  if (conditions.length > 1) pattern.append(option('Все паттерны', 'all'));
  const refreshPatternMenu=whiteMatter?mountWhiteMatterPatternMenu(controls,pattern,conditions,hasScans):vascular?mountWhiteMatterPatternMenu(controls,pattern,conditions,hasScans,vascularIcon):infection?mountWhiteMatterPatternMenu(controls,pattern,conditions,hasScans,infectionIcon):stage7?mountWhiteMatterPatternMenu(controls,pattern,conditions,hasScans,id=>stage7Icon(id,page)):stage8?mountWhiteMatterPatternMenu(controls,pattern,conditions,hasScans,id=>stage8Icon(id,page)):tumor?mountWhiteMatterPatternMenu(controls,pattern,conditions,hasScans,id=>clinicalPatternIcon(page,id)):null;

  const query = element('input');
  query.type = 'search';
  query.id = 'query306';
  const queryLabel = element('label', 'По названию, серии или подписи');
  queryLabel.append(query);
  const search = fold('Поиск по снимкам', queryLabel);
  search.className = 'neuro-view-search';
  const status = element('div', '', 'neuro-view-note');
  status.id = 'count306';
  status.setAttribute('role', 'status');
  const series = element('div', '', 'neuro-view-series');
  series.setAttribute('role', 'group');
  series.setAttribute('aria-label', 'Серии и кадры');
  const shot = element('div');
  if(tumor)shot.classList.add('tumorShot');
  const context = element('p', '', 'neuro-view-note');
  const gallery = element('div');
  gallery.id = 'gallery306';
  const metadata = element('div');
  gallery.append(context, series, shot, metadata);
  const reference = element('div');
  reference.id = 'reference306';
  const referenceFold = fold('Признаки и критерии', reference);
  root.append(heading, controls, search, status, gallery);

  function credit(entry) {
    const source = element('p');
    if (entry.source) source.append(link(entry.authors || 'Исходная публикация', entry.source));
    else if (entry.authors) source.append(entry.authors);
    if (entry.license) {
      if (source.childNodes.length) source.append(' · ');
      source.append(entry.license_url ? link(entry.license, entry.license_url) : entry.license);
    }
    const details = fold('Источник и исходная фигура', source);
    if (entry.original) {
      const original = button('Открыть исходную фигуру');
      original.addEventListener('click', () => zoom(
        { file: entry.original, label: entry.title }, original, element('p', entry.title)));
      details.append(original);
    }
    return details;
  }

  function comparison(group) {
    const content = element('div');
    const details = fold(group.title, content);
    details.id = group.id;
    details.addEventListener('toggle', () => {
      if (!details.open || content.childElementCount) return;
      for (const { name, example, finding, contextSeries = [] } of group.cases) {
        const card = element('article', '', 'neuro-view-compare-case');
        const pair = element('div', '', 'neuro-view-pair');
        const panels = example.panels.filter(panel => panel.sequence?.some(s => s === 'DWI' || s === 'ADC'));
        pair.append(...panels.map(figure));
        card.append(element('h3', name), pair, element('p', finding));
        const extra = example.panels.filter(panel =>
          panel.sequence?.some(s => (s === 'T1+C' || contextSeries.includes(s)) && s !== 'DWI' && s !== 'ADC'));
        if (extra.length) card.append(fold('Дополнительные серии', ...extra.map(figure)));
        card.append(credit(example));
        content.append(card);
      }
    });
    return details;
  }

  const comparisonBlocks=comparisons.map(comparison);
  const outcome=isFollowupPage(page)?makeOutcomeComparison(page,cases,figure,(entry,index)=>{query.value='';pattern.value=entry.condition;update(entry.id,false,index);save();root.scrollIntoView({block:'start'});}):null;
  if(outcome)comparisonBlocks.unshift(outcome);
  const wmComparison=whiteMatter?makeWhiteMatterComparison(page,config.whiteMatterLibrary??{},cases,figure,(entry,index)=>{query.value='';pattern.value=entry.condition;update(entry.id,false,index);save();root.scrollIntoView({block:'start'});}):null;
  if(wmComparison)comparisonBlocks.unshift(wmComparison);
  const vascularComparison=vascular?makeWhiteMatterComparison(page,config.whiteMatterLibrary??{},cases,figure,(entry,index)=>{query.value='';pattern.value=entry.condition;update(entry.id,false,index);save();root.scrollIntoView({block:'start'});},{groups:vascularComparisons[page],id:'vascular-comparisons',parameter:'vascularCompare',label:'Выбор сосудистого сравнения'}):null;
  if(vascularComparison)comparisonBlocks.unshift(vascularComparison);
  const infectionComparison=infection?makeWhiteMatterComparison(page,config.whiteMatterLibrary??{},cases,figure,(entry,index)=>{query.value='';pattern.value=entry.condition;update(entry.id,false,index);save();root.scrollIntoView({block:'start'});},{groups:infectionComparisons,id:'infection-comparisons',parameter:'infectionCompare',label:'Сравнение инфекций и воспаления'}):null;
  if(infectionComparison)comparisonBlocks.unshift(infectionComparison);
  const stage7Comparison=stage7?makeWhiteMatterComparison(page,config.whiteMatterLibrary??{},cases,figure,(entry,index)=>{query.value='';pattern.value=entry.condition;update(entry.id,false,index);save();root.scrollIntoView({block:'start'});},{groups:stage7Comparisons[page],id:'stage7-comparisons',parameter:'stage7Compare',label:'Выбор МР-сравнения'}):null;
  if(stage7Comparison)comparisonBlocks.unshift(stage7Comparison);
  const stage8Comparison=stage8?makeWhiteMatterComparison(page,config.whiteMatterLibrary??{},cases,figure,(entry,index)=>{query.value='';pattern.value=entry.condition;update(entry.id,false,index);save();root.scrollIntoView({block:'start'});},{groups:stage8Comparisons[page],id:'stage8-comparisons',parameter:'stage8Compare',label:'Выбор МР-сравнения'}):null;
  if(stage8Comparison)comparisonBlocks.unshift(stage8Comparison);
  root.append(...comparisonBlocks, referenceFold);
  const showPatternReading = createPatternReading(reference, referenceFold);
  let current;
  let renderedPattern;
  let readingKey;
  const selectionByPattern=new Map();
  let visibleCases = [];
  let selectedPanel=0;

  function showCase(entry,restorePanel=false,requestedPanel) {
    if(page==='vascular-malformations')typeBar(controls,entry,cases,id=>{
      query.value='';pattern.value='cavernoma';update(id,false,0);save();
    });
    current = entry;
    if(!entry)brainDesk(root,page,null);
    selectedPanel=entry&&Number.isInteger(requestedPanel)&&requestedPanel>=0&&requestedPanel<entry.panels.length?requestedPanel:entry&&restorePanel?casePanelFromLocation(entry):0;
    if(entry){outcome?.selectCase(entry.id);wmComparison?.selectCase(entry.id);vascularComparison?.selectCase(entry.id);infectionComparison?.selectCase(entry.id);stage7Comparison?.selectCase(entry.id);stage8Comparison?.selectCase(entry.id);}
    if(tumor) clearCaseToolbar(shot);
    shot.removeAttribute('id');
    series.replaceChildren();
    shot.replaceChildren();
    metadata.replaceChildren();
    context.textContent = entry?.phase || '';
    context.hidden = Boolean(entry?.zType) || !context.textContent;
    series.hidden = true;
    if (!entry) {if(whiteMatter&&!query.value.trim())appendWhiteMatterScheme(metadata,page,null,pattern.value);if(vascular&&!query.value.trim())appendVascularScheme(metadata,page,null,pattern.value);if(infection&&!query.value.trim())appendInfectionScheme(metadata,null,pattern.value);if(stage7&&!query.value.trim())appendStage7Scheme(metadata,page,null,pattern.value);if(stage8&&!query.value.trim())appendStage8Scheme(metadata,page,null,pattern.value,config.stage8Figures);return;}
    shot.id = 'n306-case-' + entry.id;
    const names = entry.panels.map(panelLabel);
    entry.panels.forEach((panel, index) => {
      const name = names[index];
      const choice = button(names.filter(value => value === name).length > 1 ? `${name} · ${index + 1}` : name);
      choice.addEventListener('click', () => showPanel(index,true));
      series.append(choice);
    });
    const toolbar=tumor?buildCaseToolbar(shot,entry,index=>showPanel(index,true),selectedPanel):null;
    function showPanel(index,user=false) {
      if(!entry.panels[index])return;
      selectedPanel=index;
      selectionByPattern.set(pattern.value,{id:entry.id,panel:index});
      [...series.children].forEach((choice, n) => choice.setAttribute('aria-pressed', String(index === n)));
      shot.replaceChildren(figure(entry.panels[index]));
      brainDesk(root,page,entry,index,shot,comparisonBlocks[0],cases,figure);
      if(toolbar){toolbar.update(index);if(entry.panels.length>1)shot.append(toolbar.nav);}
      if(user)save();
    }
    appendCaseReview(metadata, [['На снимках', entry.note], ['Ловушка', entry.trap]], { fold: true });
    const review = metadata.querySelector('details > summary');
    if (review) review.textContent = 'Что видно на снимках';
    const scheme = fold('Учебная схема');
    const schemeOk=typeScheme(scheme,entry)||(infection&&appendInfectionScheme(scheme,entry,pattern.value))||(whiteMatter&&appendWhiteMatterScheme(scheme,page,entry,pattern.value))||(tumor&&appendTumorScheme(scheme,entry.schemePage||page,entry.schemeCondition||entry.condition,entry))||(stage8&&config.stage8Figures?.[entry.condition]&&appendStage8Scheme(scheme,page,entry,pattern.value,config.stage8Figures))||appendCaseScheme(scheme, 'neuro', entry.schemeCondition||entry.condition, entry.schemePage||page)||(vascular&&appendVascularScheme(scheme,page,entry,pattern.value))||(stage7&&appendStage7Scheme(scheme,page,entry,pattern.value))||(stage8&&appendStage8Scheme(scheme,page,entry,pattern.value,config.stage8Figures));
    if(tumor){const timeline=isFollowupPage(page)?makeFollowupTimeline(entry,figure,index=>{showPanel(index,true);shot.scrollIntoView({block:'start'});}):null;metadata.prepend(makeCaseTools(page,entry,{scheme:schemeOk?scheme:null,comparison:comparisonBlocks[0],timeline,reference:()=>root.querySelector('.brainPatternReading'),readIndex:()=>selectedPanel}));}
    else if(schemeOk){scheme.open=true;metadata.prepend(scheme)}
    if (entry.source || entry.original || entry.license) metadata.append(credit(entry));
    if (entry.canonicalLink && !(tumor&&page==='brain-tumor-cases')) metadata.append(link(entry.canonicalLabel||'Подробный модуль', entry.canonicalLink));
    if(!tumor&&schemeOk)foldCase(metadata,scheme,[...metadata.children].filter(n=>n!==scheme),entry.id);
    if (entry.panels.length) showPanel(selectedPanel);
    series.hidden = series.childElementCount < 2;
  }

  function updateReading(scoped) {
    const id = pattern.value === 'all' ? current?.condition : pattern.value;
    const condition = conditions.find(item => item.id === id);
    const key=String(id)+':'+String(!scoped.length);
    if(key===readingKey)return;
    readingKey=key;
    showPatternReading(condition?.reference, { openCriteria: !scoped.length });
  }

  function notify() {
    window.dispatchEvent(new CustomEvent('neuro306change', {
      detail: { page, condition: pattern.value, caseId: current?.id || 'all', zType:current?.zType }
    }));
  }

  function update(wanted,restorePanel=false,requestedPanel) {
    const alias=cases.find(e=>e.aliasOf && e.id===wanted);
    if(alias){wanted=alias.aliasOf;requestedPanel=alias.aliasPanel;}
    const scoped = cases.filter(entry => !entry.aliasOf && belongs(entry, pattern.value));
    const searchTerm = normalize(query.value);
    visibleCases = scoped.filter(entry => !searchTerm || normalize([
      entry.title, entry.phase, entry.note, entry.trap, entry.authors,
      ...entry.panels.map(panel => [panel.label, panel.note].join(' '))
    ].join(' ')).includes(searchTerm));
    const previous=current;
    selected.replaceChildren(...visibleCases.map(entry => option(page==='brain-trauma'?(entry.panels.every(p=>p.modality==='CT')?'КТ · ':entry.panels.some(p=>p.modality==='CT')?'МРТ + КТ · ':'МРТ · ')+entry.title:entry.title, entry.id)));
    const remembered=restorePanel?undefined:selectionByPattern.get(pattern.value);
    const match = visibleCases.find(entry => entry.id === wanted)
      || visibleCases.find(entry => entry.id === remembered?.id)
      || visibleCases.find(entry => entry.id === featuredCases[pattern.value])
      || visibleCases[0];
    if (match) selected.value = match.id;
    selected.disabled = !match;
    status.hidden = Boolean(match);
    const related = relatedCases[pattern.value];
    status.replaceChildren();
    if (!match) {
      if (scoped.length) status.textContent = 'Снимков по запросу нет. Измените запрос.';
      else if (related) status.append(link(related.title, related.href));
      else status.textContent = 'Для этого паттерна доступны справочные материалы.';
    }
    if(match!==previous||renderedPattern!==pattern.value||!match||restorePanel||Number.isInteger(requestedPanel)){
      const panel=requestedPanel??(match&&remembered?.id===match.id?remembered.panel:undefined);
      showCase(match,restorePanel,panel);
    }
    renderedPattern=pattern.value;

    updateReading(scoped);
    refreshPatternMenu?.();
    notify();
  }

  function readLocation(shouldScroll = false) {
    query.value = '';
    const { searchParams, hash } = new URL(location.href);
    let anchor = hash.slice(1);
    try { anchor = decodeURIComponent(anchor); } catch {}
    const requested = searchParams.get('case306');
    const linked = cases.find(entry => anchor && [entry.id, entry.oldAnchor, 'n306-case-' + entry.id].includes(anchor))
      || cases.find(entry => entry.id === requested);
    const valid = id => id === 'all' && conditions.length > 1 || conditions.some(item => item.id === id);
    const canonical = id => Object.hasOwn(conditionAliases, id) ? conditionAliases[id] : id;
    const defaultPattern = conditions.find(item => hasScans(item.id)) || conditions[0];
    let id = [searchParams.get('condition306'), searchParams.get('topic'), anchor, ...searchParams.values()]
      .map(canonical).find(valid);
    if (linked && (!id || !belongs(linked, id))) id = linked.condition;
    let wanted = linked?.id;
    const type=searchParams.get('zabramski');
    if(!wanted&&page==='vascular-malformations'&&type&&(!id||id==='cavernoma')){
      const target=cases.find(e=>e.zType===type);
      if(target){wanted=target.id;id='cavernoma';}
    }
    if (page === 'epilepsy' && [anchor, ...searchParams.values()].includes('DNET · пациентка 20 лет')) {
      id = 'leat';
      wanted = 'PMC8813621-F7';
    }
    pattern.value = valid(id) ? id : defaultPattern.id;
    update(wanted,true);
    if (shouldScroll && (linked || (anchor && anchor === root.id))) root.scrollIntoView();
  }

  function save() {
    const url = new URL(location.href);
    url.searchParams.set('condition306', pattern.value);
    if(page==='vascular-malformations'){
      if(current?.zType&&current.zType!=='?')url.searchParams.set('zabramski',current.zType);
      else url.searchParams.delete('zabramski');
    }
    if (page === 'brain-oncology247' && pattern.value !== 'all') url.searchParams.set('topic', pattern.value);
    if (current) {url.searchParams.set('case306', current.id);url.searchParams.set('panel306',String(selectedPanel+1));}
    else {url.searchParams.delete('case306');url.searchParams.delete('panel306');}
    url.hash = root.id;
    history.replaceState(history.state, '', url);
  }

  if(page==='vascular-malformations')document.getElementById('zabramski-type')?.addEventListener('change',event=>{
    const target=cases.find(e=>e.zType===event.target.value);
    if(!target||target.zType===current?.zType)return;
    const hash=location.hash;
    query.value='';pattern.value='cavernoma';update(target.id,false,0);save();
    if(hash==='#zabramski-photos')history.replaceState(history.state,'',hash);
  });
  pattern.addEventListener('change', () => {
    query.value = '';
    update();
    save();
  });
  selected.addEventListener('change', () => {
    const entry = visibleCases.find(item => item.id === selected.value);
    if (page === 'brain-oncology247' && entry && pattern.value === 'all') {
      pattern.value = entry.condition;
      query.value = '';
      update(entry.id);
    } else {
      showCase(entry);
      if (pattern.value === 'all') updateReading(visibleCases);
      notify();
    }
    save();
  });
  query.addEventListener('input', () => {update(current?.id);if(current)save();});
  window.addEventListener('hashchange', () => {
    const hash = location.hash.slice(1);
    if (hash === root.id || cases.some(entry => [entry.id, entry.oldAnchor, 'n306-case-' + entry.id].includes(hash))) {
      readLocation(true);
    }
  });
  window.addEventListener('popstate', () => readLocation(true));
  readLocation(true);
}

export function revealLinkedDetails() {
  function reveal() {
    let id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch {}
    const target = id && document.getElementById(id);
    if (!target) return;
    let wasHidden = false;
    for (let parent = target.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS' && !parent.open) {
        parent.open = true;
        wasHidden = true;
      }
    }
    if (wasHidden) requestAnimationFrame(() => target.scrollIntoView());
  }
  window.addEventListener('hashchange', reveal);
  reveal();
}

