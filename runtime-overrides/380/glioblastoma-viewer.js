import {brainDesk} from './brain-desk.js';
import {mountWhiteMatterPatternMenu} from './white-matter-console.js';
import {appendTumorScheme,installTumorConsole,makeCaseTools,buildCaseToolbar,casePanelFromLocation,saveTumorPanel,clinicalPatternIcon} from './tumor-console.js';
import {appendCaseScheme} from './case-schemes341.js';
import { createPatternReading } from './neuro-viewer.js';
import { modules306 } from './neuro306-data.js';
import { diffusionCases } from './nav327-diffusion.js';

const root = document.getElementById('neuro306');
installTumorConsole(root);
const { conditions, cases } = modules306.glioblastoma;
const comparisonCases = [
  ['Глиобластома', 'gbm-henriksen-fig10'],
  ['Метастаз', 'mets-kiyose-fig5c'],
  ['Пиогенный абсцесс', 'brain-infections--abscess-gd'],
].map(([name, id]) => ({ name, ...diffusionCases.find(({ example }) => example.id === id) }));
const clinicalContext = {
  "gbm-multiple": {
    "age": "70 лет",
    "context": "В публикации — мультифокальная глиобластома с морфологической верификацией. Отсутствие внечерепного первичного очага само по себе не доказывает глиобластому. A/B — КТ; в МР-подборку не включены.",
    "caption": "Preoperative computed tomography (CT) scans  (A, B)  and magnetic resonance imaging (MRI)  (C-H)  demonstrating multiple intra-axial lesions within the right cerebral hemisphere, consistent with multifocal disease. Yellow circles indicate the lesions. The largest lesion was located in the right frontal cortex, measuring 28 × 18 mm  (E-G) . An additional lesion measuring 25 × 23 mm was identified in the deep periventricular region with involvement of the right thalamus  (C) . Three smaller intra-axial nodules, each measuring approximately 10 mm, were also identified in the right hemisphere  (D, H) . Postoperative MRI  (I)  shows the resection cavity, with the yellow arrow indicating the site of the resected right frontal lesion."
  },
  "gbm-genu": {
    "age": "64 года",
    "context": "«Бабочка» — паттерн распространения, не самостоятельный диагноз; сравнить с лимфомой и воспалительной демиелинизацией. Тип подтверждён в публикации.",
    "caption": "Cranial MRI  (A–D)  showing multifocal GBM with the main component centered at the genu of the corpus callosum and involving both frontal lobes, with an additional lesion in the right superior frontal gyrus. Yellow circles indicate the lesions."
  },
  "gbm-splenium": {
    "age": "42 года",
    "context": "Мультифокальный процесс по публикации; не называть многоцентровым только из-за нескольких узлов. Ki-67 и молекулярные маркеры определяются по ткани, не по этим кадрам.",
    "caption": "Cranial MRI  (A–C)  showing multifocal GBM with two supratentorial intra-axial lesions. One was located in the right temporo-opercular region, ovoid in shape, measuring 22.9 mm in latero-lateral diameter, 28.7 mm in anteroposterior (AP) diameter, and 25 mm in craniocaudal diameter. An additional bilateral hemispheric lesion is also present, with its epicenter in the splenium of the corpus callosum, showing moderate peripheral enhancement consistent with a cystic/necrotic lesion, measuring 48.4 mm in latero-lateral diameter, 23.7 mm in AP diameter, and 20.4 mm in craniocaudal diameter. Yellow circles indicate the right temporo-opercular lesion and the bilateral lesion centered in the splenium of the corpus callosum."
  },
  "gbm-cerebellum": {
    "age": "81 год",
    "context": "Редкий верифицированный пример; не переносить частоты и прогноз этой серии на все опухоли задней черепной ямки.",
    "caption": "Cranial MRI  (A–D)  showing a left cerebellar intra-axial lesion (4 x 2.5 cm) with extension into the left cerebellar peduncle and brainstem. Yellow circles indicate the cerebellar lesion."
  },
  "gbm": {
    "context": "Диагноз установлен в публикации; молекулярный тип не выводится из изображения. Четыре карты относятся к одному случаю."
  }
};
const primary = comparisonCases[0].example;
const gallery = [{ ...primary, condition: 'typical', title: 'Некротическая полость на DWI и ИКД' }, ...cases];
const at = id => document.getElementById(id);

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function picture(panel) {
  const image = node('img');
  image.src = panel.file;
  image.alt = panel.label;
  if (!panel.box) return image;

  const [x, y, width, height] = panel.box;
  const crop = node('span', '', 'gbm-crop');
  crop.style.aspectRatio = `${width} / ${height}`;
  crop.style.setProperty('--console-ratio',String(width/height));
  function fit() {
    image.style.width = `${100 * image.naturalWidth / width}%`;
    image.style.left = `${-100 * x / width}%`;
    image.style.top = `${-100 * y / height}%`;
    crop.classList.add('gbm-cropped');
  }
  image.addEventListener('load', fit);
  if (image.complete && image.naturalWidth) fit();
  crop.append(image);
  return crop;
}

const dialog = at('gbm-zoom');
let zoomOpener;
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {at('gbm-zoom-frame').replaceChildren();zoomOpener?.focus();zoomOpener=null;});

function figure(panel) {
  const frame = node('figure');
  const button = node('button', '', 'gbm-image');
  button.type = 'button';
  button.setAttribute('aria-label', 'Увеличить ' + panel.label);
  button.append(picture(panel));
  const caption = node('figcaption');
  caption.append(node('strong', panel.label));
  if (panel.note) caption.append(node('p', panel.note));
  button.addEventListener('click', () => {
    zoomOpener = button;
    at('gbm-zoom-frame').replaceChildren(picture(panel), caption.cloneNode(true));
    dialog.showModal();
  });
  frame.append(button, caption);
  return frame;
}

function credit(example) {
  const details = node('details');
  details.append(node('summary', 'Источник и исходная фигура'));
  const row = node('p');
  const citation = node('a', example.authors || 'Публикация');
  citation.href = example.source;
  row.append(citation);
  if (example.license) {
    const license = node('a', example.license);
    if (example.license_url) license.href = example.license_url;
    row.append(' · ', license);
  }
  details.append(row);
  if (example.original) {
    const original = node('a', 'Открыть исходную фигуру');
    original.href = example.original;
    details.append(original);
  }
  return details;
}

const conditionSelect = at('condition306');
const caseSelect = at('case306');
const panelButtons = at('gbm-series');
const patternControls=conditionSelect.closest('label')?.parentElement;
let refreshMenu;
if(patternControls){root.classList.add('whiteMatterConsole');patternControls.classList.add('neuro-view-controls');const css=node('link');css.rel='stylesheet';css.href='white-matter-console.css';document.head.append(css);refreshMenu=mountWhiteMatterPatternMenu(patternControls,conditionSelect,conditions,id=>gallery.some(c=>c.condition===id),id=>clinicalPatternIcon('glioblastoma',id),{includeAll:false});}
const reference = at('gbm-reference');
const criteria = reference.closest('details');
criteria.querySelector('summary').textContent = 'Признаки и критерии';
const showPatternReading = createPatternReading(reference, criteria);
let activeCase,activePanel=0,toolbar;
const shot=at('gbm-scan');shot.classList.add('tumorShot');
for (const { id, title } of conditions) {
  const option = node('option', title);
  option.value = id;
  conditionSelect.append(option);
}

function panelName(panel) {
  if (panel.sequence?.length) return panel.sequence.join(' / ').replace('ADC', 'ИКД');
  if (panel.label.includes('МРТ')) return 'Кадр ' + panel.label.split(' · ')[0];
  return panel.label.split(' · ')[0];
}

function showPanel(index,user=false) {
  activePanel=index;
  [...panelButtons.children].forEach((button, n) =>
    button.setAttribute('aria-pressed', String(n === index)));
  shot.replaceChildren(figure(activeCase.panels[index]));
  brainDesk(root,"glioblastoma",activeCase,index,shot,at("gbm-comparison"));
  toolbar.update(index);if(activeCase.panels.length>1)shot.append(toolbar.nav);
  if(user)saveTumorPanel(activeCase,index);
}

function showCase(example,restorePanel=false) {
  activeCase = example;
  activePanel=restorePanel?casePanelFromLocation(example):0;
  toolbar=buildCaseToolbar(shot,example,index=>showPanel(index,true),activePanel);
  const context = clinicalContext[example.id];
  at('gbm-summary').textContent = [context?.age, example.phase, example.note].filter(Boolean).join(' · ');
  at('gbm-summary').hidden = !at('gbm-summary').textContent;
  panelButtons.replaceChildren(...example.panels.map((panel, index) => {
    const button = node('button', panelName(panel));
    button.type = 'button';
    button.addEventListener('click', () => showPanel(index,true));
    return button;
  }));
  panelButtons.hidden=example.panels.length<2;
  const extra = credit(example);
  for (const text of [context?.context, example.trap].filter(Boolean)) {
    extra.append(node('p', text));
  }
  if (context?.caption) {
    const published = node('details');
    published.append(node('summary', 'Подпись авторов'), node('p', context.caption));
    extra.append(published);
  }
  const scheme=node('details');scheme.append(node('summary','Учебная схема'));
  const hasScheme=appendCaseScheme(scheme,'neuro',example.condition,'glioblastoma')||appendTumorScheme(scheme,'glioblastoma',example.condition);
  if(!hasScheme){
    const a=node('a','Открыть схему строения / распространения');a.href='#features';
    a.onclick=()=>{at('tab-features').click();at('details306').open=true;};
    scheme.append(a);
  }
  const tools=makeCaseTools('glioblastoma',example,{scheme,comparison:at('gbm-comparison'),reference:()=>root.querySelector('.brainPatternReading'),readIndex:()=>activePanel});
  at('gbm-credit').replaceChildren(tools,extra);
  showPanel(activePanel);
}

function setCondition(id, wanted, restorePanel=false) {
  conditionSelect.value = id;
  const available = gallery.filter(example => example.condition === id);
  caseSelect.replaceChildren(...available.map(example => {
    const option = node('option', example.title);
    option.value = example.id;
    return option;
  }));
  const selected = available.find(example => example.id === wanted) || available[0];
  caseSelect.value = selected.id;
  showCase(selected,restorePanel);
  showPatternReading(conditions.find(condition => condition.id === id).reference);refreshMenu?.();
}

function readLocation() {
  const { searchParams, hash } = new URL(location.href);
  const anchor = hash.slice(1);
  const wanted = searchParams.get('case306');
  const linked = gallery.find(example => example.id === anchor ||
    example.oldAnchor === anchor || 'n306-case-' + example.id === anchor) ||
    gallery.find(example => example.id === wanted);
  const requested = searchParams.get('condition306') || anchor;
  const validCondition = conditions.find(condition => condition.id === requested);
  setCondition(linked?.condition || validCondition?.id || 'typical', linked?.id,true);
  if (linked && anchor === 'n306-case-' + linked.id) root.scrollIntoView();
}

function saveSelection() {
  const url = new URL(location.href);
  url.searchParams.set('condition306', conditionSelect.value);
  url.searchParams.set('case306', activeCase.id);
  url.searchParams.set('panel306',String(activePanel+1));
  url.hash = 'neuro306';
  history.replaceState(history.state, '', url);
}

conditionSelect.addEventListener('change', () => {
  setCondition(conditionSelect.value);
  saveSelection();
});
caseSelect.addEventListener('change', () => {
  showCase(gallery.find(example => example.id === caseSelect.value));
  saveSelection();
});
window.addEventListener('hashchange', () => {
  if (/^#(case30[05]-|n306-case-)/.test(location.hash)) readLocation();
});

const comparison = at('gbm-comparison');
comparison.addEventListener('toggle', () => {
  const list = at('gbm-comparison-list');
  if (!comparison.open || list.children.length) return;
  for (const { name, example, finding } of comparisonCases) {
    const card = node('article', '', 'gbm-compare-case');
    card.append(node('h3', name));
    const pair = node('div', '', 'gbm-pair');
    for (const sequence of ['DWI', 'ADC']) {
      pair.append(figure(example.panels.find(panel => panel.sequence.includes(sequence))));
    }
    card.append(pair, node('p', finding));
    const enhanced = example.panels.find(panel => panel.sequence.includes('T1+C'));
    if (enhanced) {
      const enhancement = node('details');
      enhancement.append(node('summary', 'Показать T1 после контраста'), figure(enhanced));
      card.append(enhancement);
    }
    card.append(credit(example));
    list.append(card);
  }
});
window.addEventListener('popstate',readLocation);
readLocation();
