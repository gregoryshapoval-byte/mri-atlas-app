import {femalePanel} from './female-console.js';
import {frameViewer,normalLinks,editableReport,mountDifferential,mountAssessment} from './endometrial-stage8.js';
import {uterineCases, uterineSources} from './uterine281-data.js';
import {APP_VERSION} from './app-version-data.js';
import {comparisons, diagnosticFigures, lessons, protocol, reports, stages} from './endometrial-lessons.js';
import {stageScheme} from './endometrial-schemes.js';

const byId = id => document.getElementById(id);
const clinical = uterineCases.filter(item => item.organ === 'endometrial');
const casesById = new Map(clinical.map(item => [item.id,item]));
const stagesByCode = new Map(stages.map(stage => [stage.code,stage]));
const reportById = new Map(reports.map(item => [item[0],item]));
const dialog = byId('ec-zoom');
const zoomScale = byId('ec-zoom-scale');
const topics = new Set(['real281','ec-comparisons','ec-reports','ec-protocol','ec-stages','ec8-differential','ec8-assessment']);
byId('ec-version').textContent = 'MRIAtlas · ' + APP_VERSION;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function sectionLink(text, href) {
  const link = el('a',text);
  link.href = href;
  return link;
}

function option(value, text) {
  const node = el('option',text);
  node.value = value;
  return node;
}

function figureImage(src, text) {
  const image = el('img');
  image.src = src;
  image.alt = text;
  image.loading = 'lazy';
  image.decoding = 'async';
  return image;
}

function magnify(src, title, caption) {
  zoomScale.value = '1';
  zoomScale.oninput();
  byId('ec-zoom-title').textContent = title;
  byId('ec-zoom-image').src = src;
  byId('ec-zoom-image').alt = caption;
  byId('ec-zoom-caption').textContent = caption;
  dialog.showModal();
}

byId('ec-close').onclick = () => dialog.close();
zoomScale.oninput = () => {
  const image = byId('ec-zoom-image');
  const scale = Number(zoomScale.value);
  image.style.width = scale > 1 ? (100*scale)+'%' : '';
  image.classList.toggle('ec-magnified',scale > 1);
};
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

function renderFrame(item,panel) {
  return frameViewer([panel],{zoom:magnify,original:item.original});
}

function renderCredit(item) {
  const source = uterineSources[item.source];
  const credit = el('p',null,'ec-note');
  const citation = sectionLink(source.authors+' · рис. '+item.figure,source.url);
  citation.target = '_blank';
  citation.rel = 'noopener';
  credit.append(citation,' · '+source.license);
  return credit;
}

function renderReport(id, target) {
  const report = reportById.get(id);
  target.replaceChildren();
  if (!report) return;
  const [,title,description,conclusion] = report;
  target.append(el('h3',title),el('h4','Описание'),el('p',description),el('h4','Заключение'),el('p',conclusion));
}

const clinicalSelect = byId('ec-case-select');
const clinicalQuery = byId('ec-case-query');
let selectedCase = clinical[0]?.id;
let selectedFrame=0;

function caseTitle(item) {
  const code = lessons[item.id]?.[0];
  const stage = stagesByCode.get(code);
  if (!stage) return item.stage;
  if (item.id === 'ec-9') return code+' · Поражение правых придатков';
  return code+' · '+stage.title;
}

function renderClinical() {
  const target = byId('u281cases');
  const item = casesById.get(selectedCase);
  target.replaceChildren();
  if (!item) {
    target.append(el('p','По этому запросу примеров нет.'));
    return;
  }
  const [code, observation, cue] = lessons[item.id] ?? [];
  const stage = stagesByCode.get(code);
  const article = el('article',null,'ec-card');
  article.id = 'u281-'+item.id;
  article.append(el('h3',caseTitle(item)),el('p','Стадия случая по публикации: '+item.stage,'ec-note'));
  if (stage) article.append(sectionLink('Критерии FIGO '+stage.code,'#ec-stage-'+stage.code));
  const normal = el('div',null,'ec8-controls');
  const viewer=frameViewer(item.panels,{start:selectedFrame,zoom:magnify,original:item.original,onFrame:i=>{
    selectedFrame=i;normal.replaceChildren(...normalLinks(item.id,i));
    const u=new URL(location.href);u.searchParams.set('ucase281',item.id);u.searchParams.set('frame',i);history.replaceState(null,'',u);
  }});
  article.append(viewer,normal);
  femalePanel('stage',item,viewer,viewer,{report:observation||item.why,conclusion:item.why});
  if (stage?.scheme) article.append(el('h4','Учебная схема'),stageScheme(stage.scheme));
  article.append(el('h4','Что видно на кадрах'),el('p',observation ?? item.why));
  if (cue) article.append(el('h4','Что проверить в полной серии'),el('p',cue));
  const evidence = el('details',null,'ec-evidence');
  evidence.append(el('summary','Данные публикации и границы оценки'),el('p',item.basis),el('p',item.why),el('p',item.limit),renderCredit(item));
  if (item.original) {
    const original = el('button','Показать оригинал рисунка');
    original.type = 'button';
    original.onclick = () => magnify(item.original,item.stage,'Оригинал рисунка из публикации');
    evidence.append(original);
  }
  evidence.open=true;
  article.append(evidence);
  if (stage?.report) {
    const worked = el('details',null,'ec-worked');
    worked.append(el('summary','Условный пример описания и заключения'));
    const report=reportById.get(stage.report);
    if(report)worked.append(editableReport(report[2],report[3]));
    article.append(worked);
  }
  target.append(article);
}

function caseOptions() {
  const mainTitle = value => value.toLocaleLowerCase('ru').replaceAll('ё','е');
  const query = mainTitle(clinicalQuery.value.trim());
  const list = clinical.filter(item => {
    const note = lessons[item.id] ?? [];
    const key = [caseTitle(item),item.stage,item.why,...note].join(' ');
    return query.split(/\s+/).every(word => mainTitle(key).includes(word));
  });
  if (!list.some(item => item.id === selectedCase)) {selectedCase = list[0]?.id;selectedFrame=0;}
  clinicalSelect.replaceChildren(...list.map(item => option(item.id,caseTitle(item))));
  clinicalSelect.disabled = !list.length;
  clinicalSelect.value = selectedCase ?? '';
  byId('u281count').textContent = list.length+' из '+clinical.length;
  renderClinical();
}

clinicalQuery.oninput = caseOptions;
clinicalSelect.onchange = () => { selectedCase = clinicalSelect.value; selectedFrame=0; renderClinical();const u=new URL(location.href);u.searchParams.delete('ecdiff');u.searchParams.set('ucase281',selectedCase);u.hash='real281';history.replaceState(history.state,'',u); };
byId('ec-case-reset').onclick = () => { clinicalQuery.value = ''; caseOptions(); };

const comparisonSelect = byId('ec-comparison-select');
comparisonSelect.append(...comparisons.map(([id,title]) => option(id,title)));
const comparisonConcepts = {
  canal: 'Выступание опухоли в цервикальный канал',
  contact: 'Прилежание к стенке кишки',
};

function renderComparison() {
  const [id,title,ids,cue] = comparisons.find(([id]) => id === comparisonSelect.value) ?? comparisons[0];
  const target = byId('ec-comparison');
  target.replaceChildren(el('h3',title),el('p',cue));
  const published = diagnosticFigures[id];
  if (published) {
    const card = el('article',null,'ec-card');
    const item = {stage:title,source:'esr2026',figure:published.figure};
    card.append(renderFrame(item,{src:published.src,clue:published.caption}));
    const source = el('p',null,'ec-note');
    source.append(sectionLink('Ninkova и соавт. · ESR Essentials, 2026 · рис. '+published.figure,'https://doi.org/10.1007/s00330-026-12705-2'),
      ' · ',sectionLink('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'));
    card.append(source,sectionLink('Отдельные прицельные панели','?ecdiff='+ (id==='hyperplasia'?'hyperplasia':'fibroid')+'#ec8-differential'));
    if (id === 'pitfalls') card.append(sectionLink('Как описать неуверенную глубину инвазии','#ec-report-indeterminate'));
    target.append(card);
    return;
  }
  const cards = el('div',null,'ec-comparison-grid');
  for (const id of ids) {
    const item = casesById.get(id);
    const concept = comparisonConcepts[id];
    if (!item && !concept) continue;
    const card = el('article',null,'ec-card');
    card.append(el('h4',item ? caseTitle(item) : concept));
    if (item) {
      // The full published set is available via the clinical case link.
      const preferred = id === 'ec-distant' ? /КТ|CT/i : /контраст|DCE|T[₂2]|Т2/i;
      const frame = item.panels.find(panel => preferred.test(panel.sequence)) ?? item.panels[0];
      if (frame) card.append(renderFrame(item,frame));
      card.append(el('p',lessons[id][1]),renderCredit(item),sectionLink('Все кадры случая','?ucase281='+id+'#real281'));
    }
    const kind = item ? stagesByCode.get(lessons[id][0]).scheme : id;
    const scheme = stageScheme(kind);
    if (scheme) card.append(scheme);
    cards.append(card);
  }
  target.append(cards);
}
comparisonSelect.onchange = renderComparison;

const stageSelect = byId('ec-stage-select');
stageSelect.append(...stages.map(stage => option(stage.code,stage.code+' · '+stage.title)));

function renderStage() {
  const stage = stagesByCode.get(stageSelect.value) ?? stages[0];
  const card = el('article',null,'ec-card');
  card.append(el('h3',stage.code+' · '+stage.title),el('p',stage.criterion));
  if (stage.scheme) card.append(stageScheme(stage.scheme));
  if (stage.code==='IIIC1'||stage.code==='IIIC2') card.append(el('p',stage.code+'i — микрометастазы; '+stage.code+'ii — макрометастазы. Суффикс определяется морфологией, не диаметром узла на МРТ.'));
  if (stage.code==='IIB') card.append(el('p','Существенная LVSI устанавливается по опухолевой ткани; отдельного МР-признака стадии IIB нет.'));
  if (!stage.example && stage.code!=='IIB') card.append(el('p','Отдельный подтверждённый МР-пример данной стадии отсутствует; показана только учебная схема.','ec-note'));

  if (stage.example && casesById.has(stage.example)) card.append(sectionLink('МР-снимки и разбор случая','?ucase281='+stage.example+'#real281'));
  const comparison = comparisons.find(([, ,ids])=>ids.includes(stage.example));
  if (comparison) card.append(sectionLink('Сравнить: '+comparison[1],'#ec-compare-'+comparison[0]));
  if (stage.report) card.append(sectionLink('Условный пример описания','#ec-report-'+stage.report));
  byId('ec-stage').replaceChildren(card);
}

stageSelect.onchange = renderStage;
const reportSelect = byId('ec-report-select');
reportSelect.append(...reports.map(([id,title]) => option(id,title)));
reportSelect.onchange = () => renderReport(reportSelect.value,byId('ec-report'));
for (const [title, body] of protocol) {
  const term = el('dt',title);
  byId('ec-protocol-steps').append(term,el('dd',body));
}

function goToSection(name) {
  const chosen = topics.has(name) ? name : 'real281';
  for (const topic of topics) byId(topic).hidden = topic !== chosen;
  for (const link of document.querySelectorAll('.ec-nav a')) {
    if (link.hash === '#'+chosen) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}

function applyRoute(initial = false) {
  const parameters = new URLSearchParams(location.search);
  const hash = location.hash.slice(1);
  const reportId = hash.startsWith('ec-report-') ? hash.slice(10) : '';
  const compareId = hash.startsWith('ec-compare-') ? hash.slice(11) : '';
  const stageCode = hash.startsWith('ec-stage-') ? hash.slice(9) : '';
  if (reportById.has(reportId)) {
    goToSection('ec-reports');
    reportSelect.value = reportId;
    reportSelect.onchange();
  } else if (comparisons.some(([id]) => id === compareId)) {
    goToSection('ec-comparisons');
    comparisonSelect.value = compareId;
    renderComparison();
  } else if (stagesByCode.has(stageCode)) {
    goToSection('ec-stages');
    stageSelect.value = stageCode;
    renderStage();
  } else goToSection(topics.has(hash) ? hash : 'real281');

  if (initial && casesById.has(parameters.get('ucase281'))) {
    selectedCase = parameters.get('ucase281');
    selectedFrame=Number(parameters.get('frame')||0);
    caseOptions();
  }
  const oldLink = [...parameters.keys()].some(key => /^(focus252|tab252|compare256|tab|feature)$/.test(key));
  const oldHash = hash && !topics.has(hash) && !reportId && !compareId && !stageCode;
  if (oldLink || oldHash) byId('u281reference').open = true;
  const destination = reportById.has(reportId) ? 'ec-reports' :
    compareId ? 'ec-comparisons' :
    stageCode ? 'ec-stages' :
    initial && casesById.has(initialParams.get('ucase281')) && !hash ? 'real281' : hash;
  if (destination) requestAnimationFrame(() => byId(destination)?.scrollIntoView({block:'start'}));
}

const initialParams=new URLSearchParams(location.search);
if(casesById.has(initialParams.get('ucase281')))selectedCase=initialParams.get('ucase281');
selectedFrame=Number(initialParams.get('frame')||0);
caseOptions();
mountDifferential(magnify);
mountAssessment();
renderReport(reports[0][0],byId('ec-report'));
renderStage();
renderComparison();
applyRoute(true);
window.addEventListener('hashchange',() => applyRoute());
