import {wristAnatomyLink} from './wrist-landmarks.js';
import {buildPhoto,comparisons,extraPhotos,renderComparison,wristPhotoButton} from './wrist-comparisons.js';

const groups = [
  ['tfcc', 'Треугольный фиброзно-хрящевой комплекс (ТФХК)', [
    {id:'normal', pattern:0, label:'Норма и локтевые прикрепления', photos:['normal']},
    {id:'recess', pattern:0, label:'Предшиловидный карман', photos:['recess']},
    {id:'central', pattern:1, label:'Palmer 1A · центральная перфорация', photos:['central']},
    {id:'ulnar-attachment', pattern:2, label:'Palmer 1B · сравнить два прикрепления', photos:['styloid','fovea']},
    {id:'styloid', pattern:2, label:'Поверхностный шиловидный отрыв', photos:['styloid']},
    {id:'fovea', pattern:2, label:'Глубокий фовеальный отрыв', photos:['fovea']},
    {id:'palmer-1c', pattern:3, label:'Palmer 1C · дистальное повреждение'},
    {id:'split', label:'Продольный разрыв локтево-трёхгранной связки', photos:['split']},
    {id:'palmer-1d', pattern:4, label:'Palmer 1D · лучевое прикрепление'},
    {id:'palmer-2a', pattern:5, label:'Palmer 2A · износ диска'},
    {id:'palmer-2b', pattern:6, label:'Palmer 2B · износ и хондропатия'},
    {id:'palmer-2c', pattern:7, label:'Palmer 2C · перфорация и хондропатия'},
    {id:'palmer-2d', pattern:8, label:'Palmer 2D · повреждение полулунно-трёхгранной связки'},
    {id:'palmer-2e', pattern:9, label:'Palmer 2E · локтезапястный артроз'}
  ]],
  ['ligaments', 'Межкостные связки', [
    {id:'sl-tear', pattern:10, label:'Ладьевидно-полулунная связка · норма и дефект', photos:['sl-normal','sl-tear']},
    {id:'sl-normal', pattern:10, label:'Мембранозная часть в норме', photos:['sl-normal']},
    {id:'sl-dorsal', pattern:10, label:'Тыльный пучок · норма и разрывы'},
    {id:'sl-disi', pattern:10, label:'Разрыв с тыльным наклоном полулунной кости'},
    {id:'lt-ligament', pattern:11, label:'Полулунно-трёхгранная связка'},
    {id:'lt-visi', pattern:11, label:'Разрыв с ладонным наклоном полулунной кости'}
  ]],
  ['tendons', 'Сухожилия', [
    {id:'extensor-compartments', label:'Шесть каналов разгибателей · норма'},
    {id:'de-quervain', label:'Теносиновит де Кервена'},
    {id:'intersection-proximal', label:'Проксимальный перекрёст сухожилий · I и II каналы'},
    {id:'intersection-distal', label:'Дистальный перекрёст сухожилий · II и III каналы'},
    {id:'tendon-tear', label:'Длинный разгибатель большого пальца · разрыв'},
    {id:'ecu', label:'Локтевой разгибатель запястья · разрыв и нестабильность'}
  ]],
  ['nerves', 'Нервы и костно-фиброзные каналы', [
    {id:'carpal-tunnel', label:'Карпальный канал · срединный нерв'},
    {id:'guyon-canal', label:'Канал Гийона · локтевой нерв и его ветви'}
  ]],
  ['ganglia', 'Ганглии', [
    {id:'dorsal-ganglion', label:'Тыльный ганглий'},
    {id:'volar-ganglion', label:'Ладонный ганглий'},
    {id:'intraosseous-ganglion', label:'Внутрикостный ганглий'}
  ]],
  ['bones-cartilage', 'Кости и хрящ', [
    {id:'scaphoid-occult', label:'Скрытый перелом ладьевидной кости'},
    {id:'scaphoid-nonunion', label:'Несращение ладьевидной кости и проксимальный фрагмент'},
    {id:'triquetral-fracture', label:'Тыльный перелом трёхгранной кости'},
    {id:'hamate-hook-fracture', label:'Перелом крючка крючковидной кости'},
    {id:'kienbock', label:'Болезнь Кинбека или локтезапястная импакция'},
    {id:'ulnocarpal-impaction', label:'Локтезапястная импакция'},
    {id:'wrist-cartilage', label:'Хрящ лучезапястного сустава'},
    {id:'wrist-slac', label:'Артроз после ладьевидно-полулунной диссоциации (SLAC)'},
    {id:'wrist-snac', label:'Артроз после несращения ладьевидной кости (SNAC)'}
  ]],
  ['inflammation', 'Синовия и артриты', [
    {id:'wrist-synovitis', label:'Выпот и синовит запястья'},
    {id:'wrist-erosions', label:'Эрозии и субхондральные кисты'}
  ]]
];

const legacyCases = [
  'normal','central','ulnar-attachment','palmer-1c','palmer-1d',
  'palmer-2a','palmer-2b','palmer-2c','palmer-2d','palmer-2e',
  'sl-tear','lt-ligament','de-quervain','ecu','tendon-tear'
];
const cases = new Map(groups.flatMap(([group, , items]) => items.map(item => [item.id, {...item, group}])));

const app = document.getElementById('app');
const panel = document.getElementById('panel0');
const legacyPicker = panel.querySelector('.patterns');
const legacyButtons = [...legacyPicker.querySelectorAll('button[data-pattern]')];
const caseView = panel.querySelector('.patternView');
const title = document.getElementById('patternTitle');
const figure = document.getElementById('patternFigure');
const description = title.parentElement;
const material = document.getElementById('wrist-material').content;
const photoCases = new Map([...material.querySelectorAll('#cases article')].map(item => [item.id,item]));
const photos = document.createElement('div');
photos.id = 'wrist-case-photos';
const photoHeading = document.createElement('h3');
const clinicalNotes = document.createElement('div');
clinicalNotes.className = 'wrist-comparison-notes';
const otherAnatomy = document.createElement('a');
otherAnatomy.className = 'modelLink';
const anatomy = document.createElement('a');
anatomy.className = 'modelLink';
const returnButton = document.createElement('button');
returnButton.type = 'button';
returnButton.className = 'wrist-case-back';
returnButton.textContent = 'К выбору примера ↑';
legacyPicker.hidden = true;
title.tabIndex = -1;
caseView.prepend(returnButton,title,photos);
caseView.append(clinicalNotes,anatomy,otherAnatomy);

app.querySelector('h1').textContent = 'Патология запястья';
const lead = app.querySelector('.lead');
lead.textContent = 'Треугольный фиброзно-хрящевой комплекс (ТФХК, TFCC), межкостные связки, сухожилия, нервы, ганглии, кости, хрящ и синовия.';
const diagnostic = document.createElement('details');
const diagnosticHeading = document.createElement('summary');
diagnosticHeading.textContent = 'Диагностические ориентиры';
const slot = document.createElement('div');
slot.dataset.essenceSummary = '';
diagnostic.append(diagnosticHeading, slot, material.querySelector('#check'));
panel.append(diagnostic);

const tabFor = new Map([
  ['palmer',1],['atzei',1],['intrinsic',1],['geissler',1],['ewas',1],
  ['check',0],['report',3],['sources',5]
]);
const classifications = document.getElementById('panel1');
classifications.querySelector(':scope > .card:first-child')?.remove();
classifications.prepend(...['palmer','atzei','intrinsic'].map(id => material.querySelector('#'+id)));
document.getElementById('panel3').append(material.querySelector('#report'));
document.getElementById('panel5').append(material.querySelector('#sources'));
for (const link of app.querySelectorAll('a[href^="http:"] , a[href^="https:"]')) {
  const credit = document.createElement('span');
  credit.className = link.className;
  credit.textContent = link.textContent.replace(/\s*↗$/,'');
  link.replaceWith(credit);
}
const anatomyLink = document.querySelector('#panel4 a[href="wrist-mri.html"]');
anatomyLink.textContent = 'Нормальная МР-анатомия запястья →';
const nerveLink = document.querySelector('#panel4 a[href^="tunnel-neuropathies.html"]');
nerveLink.href = 'wrist-clinical.html#carpal-tunnel';
nerveLink.textContent = 'МР-снимки и схемы карпального канала и канала Гийона →';

const chooser = document.createElement('div');
chooser.className = 'wrist-picker';
const select = document.createElement('select');
select.id = 'wrist-group';
const groupLabel = document.createElement('label');
groupLabel.htmlFor = select.id;
groupLabel.textContent = 'Раздел';
document.getElementById('tab0').textContent = 'Примеры';
const choices = document.createElement('div');
choices.className = 'patterns';
choices.setAttribute('role','group');
choices.setAttribute('aria-label','Примеры раздела');
chooser.append(groupLabel, select, choices);
legacyPicker.after(chooser);
for (const [id,label] of groups) select.add(new Option(label,id));

function showCase(item, move = false) {
  select.value = item.group;
  if (item.pattern !== undefined) legacyButtons[item.pattern].click();
  title.textContent = item.label;
  const comparison = comparisons[item.id];
  figure.hidden = item.pattern === undefined && !comparison;
  description.hidden = item.pattern === undefined;
  clinicalNotes.replaceChildren();
  clinicalNotes.hidden = !comparison;
  if (comparison) renderComparison(comparison,figure,clinicalNotes);
  photos.replaceChildren();
  const examples = (comparison?.photos ?? item.photos ?? []).map(id=>{
    if (extraPhotos[id]) return buildPhoto(extraPhotos[id]);
    const card = photoCases.get(id).cloneNode(true);
    const photo = card.querySelector('img');
    const anchor = photo.parentElement;
    const button = wristPhotoButton(photo);
    anchor.replaceWith(button);
    return card;
  });
  photos.hidden = examples.length === 0;
  if (examples.length) {
    photoHeading.textContent = comparison?.photoHeading ?? (item.id === 'lt-visi' ? 'МР-артрограммы и рентгенограммы' : 'Реальные МР-снимки');
    photos.append(photoHeading,...examples);
  }
  anatomy.textContent = item.group === 'tfcc' && !['split','palmer-1c'].includes(item.id)
    ? 'Сравнить с корональным МР-срезом нормы →'
    : 'Открыть контрольный МР-срез нормы →';
  const distalNerve = { 'carpal-tunnel':'median-outlet','guyon-canal':'guyon-outlet' }[item.id];
  if (item.id === 'intersection-proximal') anatomy.textContent = 'Открыть анатомию каналов разгибателей →';
  anatomy.href = wristAnatomyLink(item.id);
  otherAnatomy.hidden = !distalNerve;
  if (distalNerve) {
    anatomy.textContent = 'Открыть вход канала с метками →';
    otherAnatomy.textContent = 'Открыть выход канала с метками →';
    otherAnatomy.href = wristAnatomyLink(item.id,distalNerve);
  }
  for (const id of comparison?.related ?? []) {
    const link = document.createElement('a');
    link.className = 'modelLink';
    link.href = '#'+id;
    link.textContent = cases.get(id).label+' →';
    clinicalNotes.append(link);
  }
  choices.replaceChildren();
  for (const candidate of cases.values()) {
    if (candidate.group !== item.group) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.wristCase = candidate.id;
    button.textContent = candidate.label;
    const selected = candidate.id === item.id;
    button.classList.toggle('active',selected);
    button.setAttribute('aria-pressed',String(selected));
    button.onclick = () => selectCase(candidate, true);
    choices.append(button);
  }
  if (move) {
    title.focus({preventScroll:true});
    caseView.scrollIntoView({block:'start'});
  }
}

function selectCase(item, move) {
  history.replaceState(null,'','#'+item.id);
  showCase(item,move);
}

select.onchange = () => selectCase([...cases.values()].find(item => item.group === select.value),false);
returnButton.onclick = () => {
  select.focus({preventScroll:true});
  chooser.scrollIntoView({block:'start'});
};

function openRoute() {
  const params = new URLSearchParams(location.search);
  const oldPattern = params.get('pattern252');
  const hash = location.hash.slice(1);
  const item = cases.get(hash) ?? cases.get(params.get('wristCase'));
  const legacy = /^(0|[1-9]\d*)$/.test(oldPattern ?? '') ? cases.get(legacyCases[Number(oldPattern)]) : undefined;
  const tab = tabFor.get(hash);
  showCase(item ?? legacy ?? cases.get('normal'));
  if (tab !== undefined) {
    document.getElementById('tab'+tab).click();
    const section = document.getElementById(hash);
    if (section instanceof HTMLDetailsElement) section.open = true;
    if (hash === 'check') diagnostic.open = true;
    requestAnimationFrame(() => section.scrollIntoView({block:'start'}));
  } else if (item || legacy || hash === 'cases') {
    document.getElementById('tab0').click();
    requestAnimationFrame(() => caseView.scrollIntoView({block:'start'}));
  }
}
openRoute();
window.addEventListener('hashchange',openRoute);
