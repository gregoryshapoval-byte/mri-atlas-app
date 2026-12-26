import {pelvicCase} from './pelvis-console.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';
import {addedCases,splitCases,normalPostLink} from './rectal-post-stage7-data.js';
import {mountReviewed,comparisonPanel,restoreZoomFocus} from './rectal-post-panels338.js';
import {caseJumps,caseReport,rectalLink} from './rectal-console.js';
import {scenarios,comparisons} from './rectal-post-scenarios.js';
import {cases as oldCases,sources as oldSources} from './rectal-cases-data.js';
import {newCases,attribution} from './rectal-post-data.js';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const trg=[['1','Нормализация стенки или тонкий линейный тёмный рубец; опухолевый T2-сигнал не виден.'],['2','Плотный тёмный фиброзный рубец без очевидного макроскопического опухолевого сигнала.'],['3','Фиброз преобладает, но видны измеримые участки промежуточного опухолевого сигнала.'],['4','Опухолевый сигнал преобладает; фиброза мало.'],['5','Опухолевый сигнал без заметного фиброза; отсутствие ответа либо прогрессирование.']];
const compartments=[['Центральный / осевой','Анастомоз, остаточный мезоректум, мягкие ткани промежности; внутри- и внепросветный компонент.'],['Передний','Мочевой пузырь, простата, семенные пузырьки, матка, влагалище.'],['Задний','Пресакральные ткани, крестец и копчик, отверстия и нервные корешки.'],['Боковой','Мочеточники, подвздошные сосуды и узлы, боковые мышцы, кости и нервы.']];
const table=(heads,rows)=>`<div class="tableWrap"><table><thead><tr>${heads.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(t=>`<td>${esc(t)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
$('#trgTable').innerHTML=table(['mrTRG','T2-картина'],trg);$('#compartmentTable').innerHTML=table(['Отдел','Что картировать'],compartments);
const reused=oldCases.filter(c=>['fibrosis','complete','residual-dwi','incomplete','mucin-post','shine','dark','edema'].includes(c.id)).map(c=>({...c,file:'rectal-cases/'+c.file,group:['shine','dark','edema'].includes(c.id)?'Ловушки':'Ответ после ХЛТ',classification:c.id==='complete'?'МР-признаки полного ответа; клиническая полнота требует эндоскопии и пальцевого исследования.':c.id==='incomplete'?'Неполный ответ с остаточной опухолью. Категорию небольшого / значительного остатка устанавливают по всему исследованию.':'Категорию ответа нельзя надёжно назначить по одной композиции. Оценивайте весь T2 + DWI/ADC и клинические данные.',sourceInfo:{...oldSources[c.source],figure:c.figure}}));
const originalCases=[...newCases.map(c=>({...c,file:'rectal-post-images/'+c.file,sourceInfo:attribution.find(a=>a.file===c.file)})),...reused];
for(const c of originalCases){
 if(c.id==='comp-04')c.series='A — T2 сагиттально; B — T1 сагиттально после контраста; C — DWI b800; D — ADC.';
 if(c.id==='comp-05')c.series='A — T2 SAG; B — T2 AX, по исходной авторской подписи.';
 if(['rec-08','rec-09'].includes(c.id))c.group='Имитаторы рецидива';
 if(c.id.startsWith('anatomy-'))c.group='Послеоперационная анатомия';
}
const cases=[...originalCases,...splitCases(originalCases),...addedCases];
const byId = new Map(cases.map(entry => [entry.id, entry]));
const params = new URLSearchParams(location.search);
const scenarioId = params.get('scenario');
const scenario = Object.hasOwn(scenarios,scenarioId) ? scenarios[scenarioId] : null;
const available = scenario ? scenario.ids.map(id=>byId.get(id)) : cases;
const galleryRoot = $('#case');
const picker = $(scenario ? '#postScenarioSelect' : '#caseSelect');
const groups = ['Все',...new Set(available.map(entry=>entry.group))];
const filters = $('#filters');
let group = 'Все';
let filtered = available;
let saved={};const storageKey='rectal-post-stage7-'+(scenarioId||'all');try{saved=JSON.parse(sessionStorage.getItem(storageKey)||'{}')||{}}catch{}
let current = byId.get(params.get('postCase'))||byId.get(saved.id);
let activeFrame=params.has('frame')&&/^\d+$/.test(params.get('frame'))?+params.get('frame'):(current?.id===saved.id?saved.frame:undefined);
let activePair=params.has('frame')?(params.has('pair')&&/^\d+$/.test(params.get('pair'))?+params.get('pair'):undefined):(current?.id===saved.id?saved.pair:undefined);
if (!available.includes(current)){current=available[0];activeFrame=activePair=undefined;}

$('#postScenarioExamples').hidden = !scenario;
$('#postAllFilters').hidden = false;
$('#postAllChoices').hidden = Boolean(scenario);
$('#postPager').hidden = false;
for (const link of $('#postScenarioNav').querySelectorAll('a')) {
  const href = link.getAttribute('href');
  const linkScenario = new URL(href,location.href).searchParams.get('scenario');
  if (linkScenario === (scenario ? scenarioId : null)) link.setAttribute('aria-current','page');
  link.href = rectalLink(href);
}
$('header a').href = rectalLink('rectal-cancer.html');
if (scenario) {
  const note = $('.rectal-scenario-note');
  note.hidden = false;
  const text = note.querySelector('p');
  text.textContent = scenario.description + ' ';
  const [label, url] = scenario.anatomy;
  const link = document.createElement('a');
  link.href = rectalLink(url);
  link.textContent = label;
  text.append(link);
}

function caseUrl(id) {
  const group = Object.keys(scenarios).find(key=>scenarios[key].ids.includes(id));
  const query = new URLSearchParams({scenario:group,postCase:id});
  return rectalLink('rectal-post-treatment.html?'+query+'#cases');
}

function comparisonFor(entry) {
  if (['comp-04','comp-05'].includes(entry.id)) return comparisons.complication;
  const entryScenario = Object.keys(scenarios).find(key=>scenarios[key].ids.includes(entry.id));
  return entryScenario === 'neoadjuvant' || entryScenario === 'surveillance' ? comparisons.response : comparisons.postoperative;
}

function buildComparison(entry) {
  const comparison = comparisonFor(entry);
  const box = document.createElement('details');
  box.className = 'rectal-comparison';
  const summary = document.createElement('summary');
  summary.textContent = comparison.title;
  box.append(summary);
  box.addEventListener('toggle', () => {
    if (!box.isConnected) return;
    params.set('postCase',entry.id);
    if (box.open) params.set('postCompare','1');
    else params.delete('postCompare');
    history.replaceState(history.state,'','?'+params+location.hash);
    if (!box.open || box.childElementCount > 1) return;
    const note = document.createElement('p');
    note.textContent = comparison.note;
    const grid = document.createElement('div');
    grid.className = 'rectal-comparison-grid';
    for (const [id,label,panels] of comparison.items) {
      const target = byId.get(id);
      const column = document.createElement('section');
      const heading = document.createElement('h3');
      heading.textContent = label;
      const link = document.createElement('a');
      link.href = caseUrl(id);
      link.textContent = 'Открыть случай →';
      const credit = document.createElement('p');
      credit.className = 'muted';
      const {short,authors,figure} = target.sourceInfo;
      credit.textContent = (short || (Array.isArray(authors) ? authors.join(', ') : authors)) +
        ' · рис. ' + figure + ' · CC BY 4.0';
      column.append(heading,...panels.map(index=>comparisonPanel(target,index)),credit);
      if (id !== entry.id) column.append(link);
      grid.append(column);
    }
    box.append(note,grid);
  });
  return box;
}

function renderOptions() {
  picker.replaceChildren(...filtered.map(entry=>new Option(entry.title,entry.id)));
}

function render() {
  $('#empty').hidden = Boolean(current);
  galleryRoot.hidden = !current;
  picker.disabled = !current;
  const index = filtered.indexOf(current);
  $('#prev').disabled = index <= 0;
  $('#next').disabled = index < 0 || index >= filtered.length-1;
  $('#count').textContent = filtered.length+' из '+cases.length+' иллюстраций';
  if (!current) {
    galleryRoot.replaceChildren();
    return;
  }
  picker.value = current.id;
  const entry = current;
  const source = entry.sourceInfo;
  const authors = Array.isArray(source.authors) ? source.authors.join(', ') : source.authors;
  galleryRoot.innerHTML = `
    <h2>${esc(entry.title)}</h2>
    <figure><figcaption>Оригинальные панели и стрелки сохранены. ${esc(source.short||authors||'Клиническая публикация')}, рис. ${esc(source.figure)}.
      <a href="${esc(source.url||source.source)}" target="_blank" rel="noopener">Источник</a> · CC BY 4.0
    </figcaption></figure>
    <p class="caseMeta">${esc(entry.series)}</p>
    <h3>Что проверить</h3><p>${esc(entry.check)}</p>
    <p class="warning"><b>Ловушка.</b> ${esc(entry.trap)}</p>
    ${entry.group==='Ответ после ХЛТ'?'<details><summary>mrTRG 1–5 · справочная шкала</summary>'+table(['mrTRG','T2-картина'],trg)+'</details>':''}
    <details><summary>Авторство и оригинальная подпись</summary><p>${esc(authors)}</p><p>${esc(source.caption||entry.series)}</p>
    <p><a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. ${entry.file.startsWith('rectal-stage7/')?'Полная композиция преобразована в JPEG без изменения масштаба и контраста.':'Исходное изображение без изменений.'}</p></details>`;
  const normal=document.createElement('div');normal.className='post7-normal';
  const normalLinks=[];
  if(params.get('pelvisOrigin')==='female'){const female=document.createElement('a');female.href='female-pelvis-mri.html';female.textContent='Норма · женский таз';normal.append(female)}
  for(const [plane,label] of [['ax','AX'],['sag','SAG'],['cor','COR']]){const a=document.createElement('a');a.textContent='Норма (муж.) · '+label;normalLinks.push([a,plane]);normal.append(a)}
  const node=document.createElement('a');node.textContent='Тазовые лимфоузлы';node.href='male-pelvis-mri.html?nodes=esgar&series=312-contraste_&frame=10';normal.append(node);
  const {gallery,scheme,original,frame,paired} = mountReviewed(entry,galleryRoot.querySelector('figure'),{frame:activeFrame,paired:activePair,onChange:(i,p)=>{activeFrame=i;activePair=p;for(const [a,plane] of normalLinks)a.href=normalPostLink(entry,i,plane,scenarioId);rememberCase(false)}});
  activeFrame=frame;activePair=paired;for(const [a,plane] of normalLinks)a.href=normalPostLink(entry,frame,plane,scenarioId);
  gallery.after(normal);
  gallery.querySelector('img').onerror = () => {
    gallery.append('Ошибка загрузки снимка. Проверьте целостность установленного приложения.');
  };
  const report = caseReport(entry);
  const comparison = buildComparison(entry);
  galleryRoot.querySelector('.warning').after(report,comparison,original);
  const shortcuts=caseJumps([['Снимки',gallery],['Схема',scheme],['Описание и заключение',report],['Сравнить',comparison]]);
  gallery.after(shortcuts);
  galleryRoot.querySelector('h2').classList.add('pcOld');
  const context=scenarios.postoperative.ids.includes(entry.id)?'postop':entry.id.startsWith('ww-')||entry.id==='growth-08'?'surveillance':'crt';
  pelvicCase(galleryRoot,entry,context,{picker,items:cases,image:gallery,report:[entry.finding,report.querySelector('p:last-child')?.textContent||entry.classification]});
}

function rememberCase(clearCompare = true) {
  if (!current) return;
  params.set('postCase',current.id);
  if(clearCompare)params.delete('postCompare');
  params.set('frame',String(activeFrame??0));if(Number.isInteger(activePair)&&activePair>=0)params.set('pair',String(activePair));else params.delete('pair');
  try{sessionStorage.setItem(storageKey,JSON.stringify({id:current.id,frame:activeFrame,pair:activePair}))}catch{}
  history.replaceState(history.state,'','?'+params+location.hash);
}

function filter() {
  const query = $('#caseSearch').value.trim().toLocaleLowerCase('ru');
  filtered = available.filter(entry =>
    (group === 'Все' || entry.group === group) &&
    [entry.title,entry.finding,entry.trap,entry.check,entry.classification].join(' ').toLocaleLowerCase('ru').includes(query)
  );
  if (!filtered.includes(current)){current=filtered[0];activeFrame=activePair=undefined;}
  for (const button of filters.children) button.setAttribute('aria-pressed',String(button.textContent===group));
  renderOptions();
  render();
  rememberCase();
}

for (const name of groups) {
  const button = document.createElement('button');
  button.textContent = name;
  button.setAttribute('aria-pressed',String(name===group));
  button.onclick = () => {group=name;filter();};
  filters.append(button);
}
$('#caseSearch').oninput = filter;
picker.onchange = () => {current=byId.get(picker.value);activeFrame=activePair=undefined;render();rememberCase();};
function step(direction) {
  const next = filtered[filtered.indexOf(current)+direction];
  if (!next) return;
  current = next;activeFrame=activePair=undefined;
  render();
  rememberCase();
}
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('#closeZoom').onclick=()=>$('#zoom').close();$('#zoom').addEventListener('close',restoreZoomFocus);$('#scale').oninput=()=>{$('#zoomImage').style.width=100*Number($('#scale').value)+'%'};
function openTab(id){if(!['cases','terms','criteria','classifications','protocol','report'].includes(id))id='cases';for(const b of document.querySelectorAll('[data-tab]')){const on=b.dataset.tab===id;b.setAttribute('aria-selected',String(on));$('#'+b.dataset.tab).hidden=!on}}
for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>{openTab(b.dataset.tab);history.replaceState(history.state,'','#'+b.dataset.tab)};openTab(location.hash.slice(1));
const reports=[
['Без убедительного рецидива','Состояние после ___ от ___. Постоперационные / постлучевые фиброзные изменения в области ___, без убедительного узлового опухолевого компонента и очагов патологического ограничения диффузии. В сравнении с МРТ от ___ — без отрицательной динамики. Убедительных МР-признаков местного рецидива не выявлено.'],
['Подозрение на рецидив','В области ___ определяется новый / увеличившийся относительно МРТ от ___ солидный узел ___ × ___ × ___ мм с промежуточным T2-сигналом, ограничением диффузии и ___. МР-картина подозрительна на местный рецидив. Отношение к анастомозу, соседним органам, сосудам, нервам и костям: ___. Для уточнения — сопоставление с клиническими данными, эндоскопия при доступной локализации и обсуждение морфологической верификации на консилиуме.'],
['Остаточная опухоль','После проведённого ___ сохраняется подозрительный остаточный опухолевый компонент в области ___ размерами ___, с ___. В сравнении с МРТ от ___: ___. Признаки ___ остаточной опухоли; категория ответа и местное распространение: ___.'],
['Продолженный рост','В сравнении с МРТ от ___ отмечается увеличение ранее сохранявшегося опухолевого компонента в области ___ с ___ до ___, с появлением / усилением ___. МР-признаки прогрессирования остаточной опухоли (продолженного роста). Распространение на ___; осложнения: ___.'],
['Повторный рост при watch-and-wait','При наблюдении без операции после ранее установленного полного клинического ответа определяется новый подозрительный опухолевый компонент в области ___ с ___. МР-картина подозрительна на повторный местный рост (local regrowth). Требуются сопоставление с эндоскопией, пальцевым исследованием и обсуждение на консилиуме.'],
['Неопределённая находка','В области ___ определяется участок ___ размерами ___ с неоднозначными T2- и DWI/ADC-характеристиками. Убедительно разграничить постлечебные изменения и опухолевую ткань по текущему исследованию не удаётся. Рекомендуется предоставить МРТ от ___ / протокол операции и гистологию; дальнейшая эндоскопическая, морфологическая или динамическая оценка — по решению консилиума.'],
['Полный / почти полный ответ','МР-признаки ___ ответа после неоадъювантного лечения: ___ в зоне исходной опухоли; убедительный остаточный солидный компонент ___. Узлы и другие внестеночные находки: ___. Окончательная клиническая категория ответа определяется совместно с эндоскопией и пальцевым ректальным исследованием.'],
['Контакт с мочевым пузырём','В зоне прилежания к ___ стенка мочевого пузыря ___, с ___. Убедительного непосредственного распространения солидной опухолевой ткани в стенку мочевого пузыря не выявлено. Постлечебные изменения и сомнительные признаки инвазии: ___.']];
for(const [i,[title]]of reports.entries()){const o=document.createElement('option');o.value=i;o.textContent=title;$('#reportKind').append(o)}$('#reportKind').onchange=()=>$('#reportText').value=reports[+$('#reportKind').value][1];$('#reportKind').onchange();$('#copyReport').onclick=async()=>{try{await navigator.clipboard.writeText($('#reportText').value);$('#copyStatus').textContent=' Скопировано'}catch{$('#reportText').focus();$('#reportText').select();$('#copyStatus').textContent=document.execCommand('copy')?' Скопировано':' Выделите и скопируйте текст вручную'}};
renderOptions();render();rememberCase(false);
if (params.get('postCompare') === '1' && !$('#cases').hidden) {
  const comparison = galleryRoot.querySelector('.rectal-comparison');
  comparison.open = true;
  requestAnimationFrame(() => comparison.scrollIntoView({block:'start'}));
}

if(new URLSearchParams(location.search).get('fromNavigator11')==='1')setMalePelvisBreadcrumbs();
