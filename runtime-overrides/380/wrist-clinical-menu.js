import {clinicalCase} from './wrist-console.js';
import {wristAnatomyLink} from './wrist-landmarks.js';
import {mountTfccGallery} from './wrist-tfcc-gallery.js';
import {buildPhoto,comparisons,extraPhotos,renderComparison,wristPhotoButton} from './wrist-comparisons.js';

import {groups,scanHints} from './wrist-navigation-data.js';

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
const scanHint = document.createElement('p');
scanHint.className = 'scan-hint';
const scanHintLabel = document.createElement('strong');
scanHintLabel.textContent = 'Что искать на 1,5 Т';
const scanHintText = document.createTextNode('');
scanHint.append(scanHintLabel, scanHintText);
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
const jumps = document.createElement('nav');
jumps.className = 'wrist-case-jumps';
jumps.setAttribute('aria-label','Разделы примера');
const photoJump = jump('Снимки', photos);
const figureJump = jump('Схема', figure);
const reportJump = jump('Описание и заключение');
jumps.append(photoJump,figureJump,reportJump,anatomy,otherAnatomy);
caseView.prepend(title,photos,scanHint);
caseView.append(clinicalNotes,returnButton);

app.querySelector('h1').textContent = 'Патология запястья';
app.querySelector('.eyebrow')?.remove();
const lead = app.querySelector('.lead');
lead.textContent = 'Треугольный фиброзно-хрящевой комплекс (ТФХК, TFCC), межкостные связки, сухожилия, нервы, ганглии, кости, хрящ и синовия.';
const diagnostic = document.createElement('details');
const diagnosticHeading = document.createElement('summary');
diagnosticHeading.textContent = 'Диагностические ориентиры';
const slot = document.createElement('div');
slot.dataset.essenceSummary = '';
const guidance = panel.querySelector(':scope > .note');
diagnostic.append(diagnosticHeading, lead, guidance, slot, material.querySelector('#check'));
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
const choices = document.createElement('select');
choices.id = 'wrist-case';
const caseLabel = document.createElement('label');
caseLabel.htmlFor = choices.id;
caseLabel.textContent = 'Пример';
chooser.append(groupLabel, select, caseLabel, choices);
const tfccNormalLink = document.createElement('a');
tfccNormalLink.className = 'modelLink';
tfccNormalLink.href = 'wrist-tfcc-normal.html';
tfccNormalLink.textContent = 'ТФХК · нормальная анатомия в трёх плоскостях →';
const drujLink = document.createElement('a');
drujLink.className = 'modelLink';
drujLink.href = 'wrist-druj.html';
drujLink.textContent = 'ДЛЛС · конгруэнтность, стабилизаторы и патология →';
const ligamentLinks=[['wrist-mass-atlas.html','Образования и послеоперационные изменения'],['wrist-cartilage-atlas.html','Хрящ, артроз и импакция'],['wrist-arthritis-atlas.html','Артриты, синовиты и инфекции'],['wrist-interosseous.html','Межкостные связки · подробная анатомия и повреждения'],['wrist-instability.html','Наружные связки и нестабильность'],['wrist-tendon-atlas.html','Сухожилия · шесть каналов и сгибатели'],['wrist-nerve-atlas.html','Нервы и туннели · подробная анатомия и патология'],['wrist-bone-atlas.html','Кости и травмы · переломы и остеонекроз']].map(([href,label])=>{
 const a=document.createElement('a');a.className='modelLink';a.href=href;a.textContent=label+' →';return a;
});
const directory=document.createElement('details'),label=document.createElement('summary');
label.textContent='Связанные разделы';directory.append(label,tfccNormalLink,drujLink,...ligamentLinks);
legacyPicker.after(chooser,jumps);caseView.after(directory);
const groupItems = new Map(groups.map(([id,,items]) => [id,items]));
for (const [id,label] of groups) select.add(new Option(label,id));

function goTo(target) {
  target.tabIndex = -1;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
}

function jump(label, target) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  if (target) button.onclick = () => goTo(target);
  return button;
}

function showCase(item) {
  select.value = item.group;
  if (choices.dataset.group !== item.group) {
    choices.replaceChildren(...groupItems.get(item.group).map(candidate =>
      new Option(candidate.label,candidate.id)
    ));
    choices.dataset.group = item.group;
  }
  choices.value = item.id;
  if (item.pattern !== undefined) legacyButtons[item.pattern].click();
  title.textContent = item.label;
  scanHintText.textContent = ' · '+scanHints[item.id];
  const comparison = comparisons[item.id];
  figure.hidden = item.pattern === undefined && !comparison;
  description.hidden = item.pattern === undefined;
  clinicalNotes.replaceChildren();
  clinicalNotes.hidden = !comparison;
  const caseReport = comparison && renderComparison(comparison,figure,clinicalNotes,item.id);
  figureJump.hidden = figure.hidden;
  reportJump.onclick = () => {
    if (caseReport) goTo(caseReport);
    else {
      document.getElementById('tab3').click();
      goTo(document.getElementById('report'));
    }
  };
  photos.replaceChildren();
  photos.classList.remove('tfcc-gallery');
  const photoIds = comparison?.photos ?? item.photos ?? [];
  const examples = photoIds.map(id=>{
    if (extraPhotos[id]) return buildPhoto(extraPhotos[id]);
    const card = photoCases.get(id).cloneNode(true);
    const photo = card.querySelector('img');
    const anchor = photo.parentElement;
    const button = wristPhotoButton(photo);
    anchor.replaceWith(button);
    return card;
  });
  photos.hidden = examples.length === 0;
  photoJump.hidden = photos.hidden;
  if (examples.length) {
    const heading = comparison?.photoHeading ?? (item.id === 'lt-visi' ? 'МР-артрограммы и рентгенограммы' : '');
    if (heading) {
      photoHeading.textContent = heading;
      photos.append(photoHeading);
    }
    if(item.group==='tfcc') {
      mountTfccGallery(photos,examples,photoIds,item.id,comparison?.scope);
      photos.after(scanHint);
    } else {
      mountTfccGallery(photos,examples,photoIds,item.id,comparison?.scope,true);
      photos.after(scanHint);
    }
  } else photos.after(scanHint);
  let anatomyLabel = item.group === 'tfcc' && !['split','palmer-1c'].includes(item.id)
    ? 'Сравнить с корональным МР-срезом нормы →'
    : 'Открыть контрольный МР-срез нормы →';
  const distalNerve = { 'carpal-tunnel':'median-outlet','guyon-canal':'guyon-outlet' }[item.id];
  anatomy.textContent = 'Срез нормы';
  if (item.id === 'intersection-proximal') anatomyLabel = 'Открыть анатомию каналов разгибателей →';
  otherAnatomy.hidden = !distalNerve;
  if (item.group === 'tfcc') {
    otherAnatomy.hidden=false;
    otherAnatomy.textContent='Норма TFCC · подробная';
    otherAnatomy.href='wrist-tfcc-normal.html#'+({styloid:'styloid',fovea:'fovea','palmer-1c':'ut',split:'ut',recess:'recess','peripheral-markers':'ecu'}[item.id]||'disc');
    otherAnatomy.title='Нормальная анатомия и ловушки';
  }
  if (distalNerve) {
    anatomyLabel = 'Открыть вход канала с метками →';
    anatomy.textContent = 'Вход канала';
    otherAnatomy.textContent = 'Выход канала';
    otherAnatomy.setAttribute('aria-label','Открыть выход канала с метками →');
    otherAnatomy.href = wristAnatomyLink(item.id,distalNerve);
  }
  anatomy.href = wristAnatomyLink(item.id);
  if(new URLSearchParams(location.search).has('fromWristNavigator')){for(const link of [anatomy,otherAnatomy]){if(!link.href.includes('wrist-mri.html?'))continue;const u=new URL(link.href);u.searchParams.set('fromWristNavigator','1');link.href=u.pathname.split('/').pop()+u.search;}}
  anatomy.setAttribute('aria-label',anatomyLabel);
  anatomy.title = anatomyLabel;
  clinicalCase(item,cases,comparisons,scanHints,chooser,photos,jumps,figure,anatomy,otherAnatomy);
  for (const id of comparison?.related ?? []) {
    const link = document.createElement('a');
    link.className = 'modelLink';
    link.href = '#'+id;
    link.textContent = cases.get(id).label+' →';
    clinicalNotes.append(link);
  }
}

function selectCase(item) {
  history.replaceState(null,'','#'+item.id);
  showCase(item);
}

select.onchange = () => {
  selectCase(cases.get(groupItems.get(select.value)[0].id));
  chooser.closest('details').open=true;
  choices.focus({preventScroll:true});
};
choices.onchange = () => selectCase(cases.get(choices.value));
returnButton.onclick = () => {
  chooser.closest("details").open=true;select.focus({preventScroll:true});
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
    requestAnimationFrame(()=>window.scrollTo(0,0));
  }
}
openRoute();
window.addEventListener('hashchange',openRoute);

if(new URLSearchParams(location.search).has('fromWristNavigator')){const back=document.querySelector('header a');if(back){back.href='wrist-navigator.html';back.textContent='← В навигатор';}}
