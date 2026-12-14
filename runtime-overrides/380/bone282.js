import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import {boneCases, boneSources} from './bone282-data.js';
import {APP_VERSION} from './app-version-data.js';

const $ = selector => document.querySelector(selector);
const h = (tag, text, className) => {
 const node = document.createElement(tag);
 if (text) node.textContent = text;
 if (className) node.className = className;
 return node;
};

const patterns = {
 cartilage: {
  title: 'Дольчатый хрящевой очаг',
  result: 'Энхондрома и ACT',
  question: 'Что сравнить?',
  options: [
   ['', 'Пока не оценено', 'Сначала сопоставьте STIR и КТ. Сравните глубину эндостального scalloping с исходной толщиной коры.', ['enchondroma', 'act'], ['B', 'D']],
   ['intact', 'Кора сохранена', 'Сравните два рисунка коры. Дольчатость и яркость STIR встречаются в обоих случаях.', ['enchondroma', 'act'], ['A', 'C']],
   ['scalloping', 'Глубокий scalloping', 'Сравните глубину вдавлений и целостность коры. Не смешивайте глубину и протяжённость.', ['act', 'scalloping'], ['C', 'A']],
   ['mass', 'Внекостный компонент', 'Сопоставьте выход за пределы кости на МРТ и нарушение коры на КТ.', ['extraosseous', 'scalloping'], ['G', 'A']],
   ['infarct', 'Инфаркт или энхондрома · МРТ', 'На T1 у инфаркта найдите сохранённый жировой мозг внутри извилистого ободка. На STIR у энхондромы оцените дольчатую структуру. Сравниваются разные серии.', ['marrow-infarct-mri', 'enchondroma'], ['A', 'B'], 'Медуллярный инфаркт и энхондрома'],
   ['infarct-ct', 'Инфаркт или энхондрома · КТ', 'На костном окне сравните извилистый периферический склероз инфаркта и минерализацию хрящевого матрикса внутри энхондромы.', ['marrow-infarct-ct', 'enchondroma'], ['A', 'A'], 'Медуллярный инфаркт и энхондрома'],
  ],
 },
 vertebra: {
  title: 'Очаг в позвонке',
  result: 'Сигнал T1 и трабекулы',
  question: 'Сигнал очага на T1 относительно соседнего костного мозга?',
  options: [
   ['', 'Пока не оценено', 'Сравните T1 двух гемангиом. При низком T1 сопоставьте T2, трабекулы на КТ и наличие мягкотканного компонента.', ['typical-hemangioma', 'atypical-thoracic'], ['C', 'A']],
   ['high', 'Выше', 'Найдите яркий жировой компонент на T1 и сопоставьте с трабекулами на КТ.', ['typical-hemangioma', 'atypical-lumbar'], ['C', 'C']],
   ['low', 'Ниже', 'Низкий T1 встречается в обоих случаях. Сопоставьте структуру очага, распределение и мягкие ткани.', ['atypical-thoracic', 'vertebral-metastases'], ['A', 'A']],
  ],
 },
 compression: {
  title: 'Компрессия позвонка',
  result: 'Два компрессионных перелома',
  options: [
   ['', '', 'На T1 сравните остаточный жировой мозг, его замещение и заднюю стенку. T2 открывается в разборе.', ['benign-compression', 'malignant-compression'], ['A', 'C']],
  ],
 },
 sclerosis: {
  title: 'Склеротический очаг',
  result: 'Эностоз и склеротический метастаз',
  question: 'На чём сравнить?',
  options: [
   ['', 'КТ · костное окно', 'Сравните край и внутреннюю структуру очагов в подвздошной и бедренной костях. Плотность оценивайте вместе с морфологией, динамикой и онкоанамнезом.', ['enostosis-ct', 'osteoblastic-metastasis-ct'], ['A', 'B']],
   ['mri', 'МРТ · периферический T2 halo', 'В разных клинических случаях сравните окружение тёмного очага. У метастаза в бедре показан гиперинтенсивный ободок на T2 FS.', ['enostosis', 'sclerotic-metastasis'], ['B', 'D']],
  ],
 },
 marrow: {
  title: 'Красный мозг или замещение',
  result: 'Красный костный мозг и опухолевое замещение',
  options: [
   ['', '', 'В каждой паре сравните один участок на in-phase и opposed-phase. У красномозгового фокуса сигнал падает заметно. В метастазе снижение небольшое. Оценивайте изменение внутри каждого случая и сопоставляйте с нативной T1 и морфологией.', ['red-marrow', 'metastasis-csi'], [['A', 'B'], ['IP', 'OP']]],
  ],
 },
 epiphysis: {
  title: 'Эпифизарный очаг у колена',
  result: 'Хондробластома и гигантоклеточная опухоль',
  options: [
   ['', '', 'На корональной T1 найдите центр очага, зону роста и субхондральную пластинку. Хондробластома обычно имеет эпифизарный центр и встречается у подростков. Гигантоклеточная опухоль чаще встречается после закрытия зоны роста, занимает метаэпифиз и подходит к суставной поверхности. Возраст и близость к суставу у этих опухолей могут пересекаться.', ['chondroblastoma-knee', 'gct-knee'], ['C', 'A']],
  ],
 },
 mimics: {
  title: 'Отёк или имитатор',
  result: 'Остеоид-остеома и внутрикостный абсцесс',
  question: 'Что сравнить?',
  options: [
   ['', 'Нидус и полость · КТ', 'На КТ сравните гладкий нидус с центральной минерализацией и неровную полость с периферическим секвестром. МРТ каждого случая есть в разборе.', ['osteoid-osteoma-knee', 'intraosseous-abscess-knee'], ['D', 'H']],
   ['t1', 'Отёк и penumbra sign · T1', 'На нативной T1 найдите отёк вокруг нидуса и относительное повышение сигнала внутреннего ободка абсцесса по сравнению с центром полости.', ['osteoid-osteoma-knee', 'intraosseous-abscess-knee'], ['B', 'F']],
   ['brodie-sifk', 'Абсцесс Броди и SIFK', 'При выраженном отёке найдите структуру очага. На T1 в первом случае виден внутренний ободок, на PD FS во втором — субхондральная линия.', ['brodie-tibia', 'sifk-mimic'], ['A', 'A'], 'Внутрикостная полость и субхондральная линия'],
  ],
 },
};

const params = new URLSearchParams(location.search);
const casesById = new Map(boneCases.map(item => [item.id, item]));
const dialog = $('#b282zoom');

function zoom(item, panel) {
 $('#b282zoomTitle').textContent = item.title;
 $('#b282zoomTag').textContent = item.classification + ' · ' + (panel ? panel.sequence : 'оригинальная композиция');
 $('#b282zoomImage').src = panel ? panel.src : item.original;
 $('#b282zoomImage').alt = item.title + ' · ' + (panel ? panel.sequence : 'оригинал');
 $('#b282zoomText').textContent = panel ? [panel.clue, item.key, item.trap].join(' ')
  : [item.originalNote, item.key, item.trap].filter(Boolean).join(' ');
 dialog.showModal();
}

$('#b282close').onclick = () => dialog.close();
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

function figure(item, panel, compact = false) {
 const frame = h('figure', null, compact ? 'b282keyFrame' : undefined);
 const button = h('button', null, 'b282image');
 button.type = 'button';
 button.setAttribute('aria-label', 'Увеличить — ' + item.title + ' · ' + panel.sequence);
 button.onclick = () => zoom(item, panel);
 const label = h('span', null, 'b282band');
 if (!compact) label.append(h('b', item.title));
 label.append(h('span', panel.sequence));
 const image = h('img');
 image.src = panel.src;
 image.alt = item.title + ' · ' + panel.sequence;
 image.loading = compact ? 'eager' : 'lazy';
 button.append(label, image);
 frame.append(button, h('figcaption', panel.clue));
 return frame;
}

// Count displayed panels, not patients or the source compositions.
function panelSummary(panels) {
 const counts = new Map();
 for (const {modality} of panels) {
  const name = modality || 'Без метки';
  counts.set(name, (counts.get(name) || 0) + 1);
 }
 return [...counts].map(([name, count]) => name + ' × ' + count).join(' · ');
}

function fullCase(item, featured = []) {
 const details = h('details');
 details.append(h('summary', featured.length ? 'Полный разбор' : 'Снимки · ' + panelSummary(item.panels)));
 for (const panel of item.panels) {
  if (!featured.includes(panel)) details.append(figure(item, panel));
 }
 const more=featured.length?details:h('details');
 if(!featured.length){
  appendPelvicDiagram(details,'bone',item.id);
  more.append(h('summary','Полный разбор'));
  details.append(more);
 }
 more.append(h('p', item.trap, 'b282trap'), h('p', item.action, 'b282action'));
 const source = boneSources[item.source];
 const credit = h('p', null, 'b282credit');
 const publication = h('a', source.authors + ' · рис. ' + item.figure);
 publication.href = 'https://doi.org/' + source.doi;
 const license = h('a', source.license);
 license.href = source.licenseUrl || 'https://creativecommons.org/licenses/by/4.0/';
 credit.append(publication, ' · ', license, '. Панели показаны отдельно.');
 if (item.originalNote) credit.append(' ' + item.originalNote);
 const original = h('button', 'Оригинал рисунка');
 original.type = 'button';
 original.onclick = () => zoom(item, null);
 more.append(credit, original);
 return details;
}

const patternButtons = Object.entries(patterns).map(([id, pattern]) => {
 const button = h('button', pattern.title);
 button.type = 'button';
 button.dataset.bonePattern = id;
 button.setAttribute('aria-pressed', 'false');
 button.onclick = () => {
  renderPattern(id, '');
  $('#b282resultTitle').focus({preventScroll:true});
  $('#b282resultTitle').scrollIntoView({block:'start'});
 };
 return button;
});
$('#b282patterns').append(...patternButtons);

function renderPattern(id, answer) {
 if (!Object.hasOwn(patterns, id)) return;
 const pattern = patterns[id];
 const option = pattern.options.find(([value]) => value === answer) || pattern.options[0];
 const [value, , hint, ids, labels, result = pattern.result] = option;
 const url = new URL(location.href);
 url.searchParams.set('bnav', id);
 if (value) url.searchParams.set('bchoice', value);
 else url.searchParams.delete('bchoice');
 history.replaceState(null, '', url);
 for (const button of patternButtons) button.setAttribute('aria-pressed', String(button.dataset.bonePattern === id));
 $('#b282resultTitle').textContent = result;
 const question = $('#b282question');
 const select = $('#b282answer');
 question.hidden = !pattern.question;
 if (pattern.question) {
  $('#b282question label').textContent = pattern.question;
  select.replaceChildren(...pattern.options.map(([key, text]) => {
   const choice = h('option', text);
   choice.value = key;
   return choice;
  }));
  select.value = value;
  select.onchange = () => renderPattern(id, select.value);
  $('#b282skip').onclick = () => {
   renderPattern(id, '');
   $('#b282quickCases h3').focus({preventScroll:true});
  };
 }
 $('#b282hint').textContent = hint;
 const results = $('#b282quickCases');
 results.classList.toggle('b282casePairs', Array.isArray(labels[0]));
 results.replaceChildren(...ids.map((caseId, index) => {
  const item = casesById.get(caseId);
  const panelLabels = [labels[index]].flat();
  const featured = panelLabels.map(label => item.panels.find(panel => panel.label === label) || item.panels[0]);
  const article = h('article', null, 'b282case b282quickCase');
  article.dataset.boneCase = caseId;
  const title = h('h3', item.title);
  title.tabIndex = -1;
  const frames = featured.map(panel => figure(item, panel, true));
  if (frames.length > 1) {
   const pair = h('div', null, 'b282phasePair');
   pair.append(...frames);
   article.append(title, pair);
  } else {
   article.append(title, frames[0]);
  }
  appendPelvicDiagram(article,'bone',item.id);
  article.append(fullCase(item, featured));
  return article;
 }));
 $('#b282result').hidden = false;
}

const search = $('#b282search');
const group = $('#b282group');
const gallery = $('#b282gallery');
function renderGallery() {
 const query = search.value.trim().toLocaleLowerCase('ru');
 const rows = boneCases.filter(item => (!group.value || item.group === group.value) && (!query || [
  item.title, item.classification, item.key, item.trap, ...item.panels.flatMap(panel => [panel.sequence, panel.clue]),
 ].join(' ').toLocaleLowerCase('ru').includes(query)));
 const panels = rows.flatMap(item => item.panels);
 $('#b282count').textContent = 'Разборов ' + rows.length + ' из ' + boneCases.length
  + ' · кадров ' + panels.length + (panels.length ? ' · ' + panelSummary(panels) : '');
 const list = $('#b282cases');
 list.replaceChildren(...rows.map(item => {
  const article = h('article', null, 'b282case');
  article.id = 'b282-' + item.id;
  article.append(h('h3', item.title), h('p', item.classification, 'b282class'), h('p', item.key, 'b282key'), fullCase(item));
  return article;
 }));
 if (!rows.length) list.append(h('p', 'Нет совпадений. Сбросьте фильтр.'));
 list.querySelector('details')?.setAttribute('open', '');
}

search.addEventListener('input', renderGallery);
group.addEventListener('change', renderGallery);
$('#b282reset').onclick = () => {
 search.value = '';
 group.value = '';
 renderGallery();
};
if (params.get('from') === 'spine') group.value = 'spine';
if (params.get('from') === 'knee') group.value = 'cartilage';
const directCase = casesById.get(params.get('bcase282'));
if (directCase) group.value = directCase.group;
renderGallery();
if (directCase) {
 gallery.open = true;
 const article = document.getElementById('b282-' + directCase.id);
 article.querySelector('details').open = true;
 article.scrollIntoView({block:'start'});
}
if (location.hash === '#b282photos' || location.hash.startsWith('#b282-')) gallery.open = true;
window.addEventListener('hashchange', () => {
 if (location.hash === '#b282photos' || location.hash.startsWith('#b282-')) gallery.open = true;
});
renderPattern(params.get('bnav'), params.get('bchoice'));

const head = document.querySelector('header > span');
if (head) head.textContent = 'MRIAtlas · ' + APP_VERSION;

// Preserve the original navigator, historical gallery and their direct links.
function arrange() {
 const main = document.querySelector('main');
 const tools = main?.querySelector(':scope > .atlasTools251');
 const footer = main?.querySelector(':scope > footer');
 if (tools && footer && tools.nextElementSibling !== footer) footer.before(tools);
 const root = $('#bone282');
 if (root && root.parentElement !== main) main.insertBefore(root, main.querySelector('.k272') || main.firstChild);
 const old = main?.querySelector(':scope > .k272');
 if (old && !$('#b282prior')) {
  const details = h('details', null, 'b282prior');
  details.id = 'b282prior';
  details.append(h('summary', 'Прежние примеры PD FS у колена'));
  details.open = params.has('case272');
  old.before(details);
  details.append(old);
 }
 const reference = $('#b282reference');
 const legacy = main?.querySelector('.diagnosticNavigator');
 if (legacy && reference && !reference.contains(legacy)) reference.append(legacy);
 if (params.has('case272')) {
  const target = document.getElementById('case272-' + params.get('case272'));
  if (target) {
   for (let parent = target; parent; parent = parent.parentElement) if (parent.tagName === 'DETAILS') parent.open = true;
   target.scrollIntoView();
  }
 }
 if (reference && [...params.keys()].some(key => /^(focus252|tab252|compare256)$/.test(key))) reference.open = true;
}
arrange();
document.addEventListener('DOMContentLoaded', arrange, {once:true});
for (const button of document.querySelectorAll('[data-b282-copy]')) {
 button.onclick = async () => {
  const text = document.getElementById(button.dataset.b282Copy);
  try {
   await navigator.clipboard.writeText(text.value);
   $('#b282copyStatus').textContent = 'Скопировано';
  } catch {
   text.focus();
   text.select();
   $('#b282copyStatus').textContent = 'Текст выделен — скопируйте вручную.';
  }
 };
}
