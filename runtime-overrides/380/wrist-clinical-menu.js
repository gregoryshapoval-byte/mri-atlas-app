import {wristAnatomyLink} from './wrist-landmarks.js';
import {mountTfccGallery} from './wrist-tfcc-gallery.js';
import {buildPhoto,comparisons,extraPhotos,renderComparison,wristPhotoButton} from './wrist-comparisons.js';

const scanHints = {
  "peripheral-markers": "Коронально: дефект у локтевого прикрепления и отёк шиловидного отростка. Аксиально: ECU и ДЛЛС.",
  "normal": "На корональных срезах проследите диск и оба его локтевых прикрепления.",
  "recess": "У шиловидного отростка ищите гладкий карман и непрерывные поверхностные волокна.",
  "central": "Ищите жидкостную щель через всю толщину диска на соседних корональных срезах.",
  "ulnar-attachment": "Проверьте отдельно поверхностное прикрепление к шиловидному отростку и глубокое к фовеа.",
  "styloid": "Ищите разрыв поверхностных волокон у шиловидного отростка и отдельно проверьте фовеа.",
  "fovea": "На соседних корональных срезах ищите перерыв глубоких волокон у основания шиловидного отростка.",
  "palmer-1c": "Проследите дистальные прикрепления локтево-полулунной и локтево-трёхгранной связок.",
  "split": "На сагиттальных срезах ищите щель вдоль волокон локтево-трёхгранной связки.",
  "palmer-1d": "Ищите щель у прикрепления диска к сигмовидной вырезке лучевой кости.",
  "palmer-2a": "На корональных срезах ищите истончение диска и проверьте, остался ли он непрерывным.",
  "palmer-2b": "При истончённом диске проверьте хрящ на локтевой стороне полулунной кости.",
  "palmer-2c": "Ищите сквозной дефект диска и хондропатию на соседних контактных поверхностях.",
  "palmer-2d": "При перфорации и хондропатии проверьте полулунно-трёхгранную связку.",
  "palmer-2e": "Помимо изменений диска и связки ищите признаки артроза локтезапястного отдела.",
  "sl-tear": "На корональных срезах ищите дефект мембранозной части, на аксиальных проверьте оба краевых пучка.",
  "sl-normal": "Начните с корональных срезов через ладьевидно-полулунный интервал.",
  "sl-dorsal": "На аксиальных срезах ищите перерыв тыльного пучка ладьевидно-полулунной связки.",
  "sl-disi": "На срединном сагиттальном срезе оцените оси лучевой, полулунной и головчатой костей.",
  "lt-ligament": "На аксиальных срезах отдельно проследите ладонный и тыльный пучки полулунно-трёхгранной связки.",
  "lt-visi": "При ладонном наклоне полулунной кости проверьте ладонный пучок полулунно-трёхгранной связки.",
  "extensor-compartments": "На аксиальных срезах проследите шесть тыльных каналов от лучевой стороны к локтевой.",
  "de-quervain": "Ищите утолщение сухожилий и жидкость во влагалище первого канала у лучевого шиловидного отростка.",
  "intersection-proximal": "Ищите отёк в месте перекрёста первого и второго каналов проксимальнее запястья.",
  "intersection-distal": "Ищите жидкость у перекрёста длинного разгибателя большого пальца с сухожилиями второго канала.",
  "tendon-tear": "Проследите длинный разгибатель большого пальца у бугорка Листера и найдите концы сухожилия.",
  "ecu": "На аксиальных срезах ищите продольную щель в сухожилии и оцените его положение в локтевой борозде.",
  "carpal-tunnel": "Сравните калибр и сигнал срединного нерва на входе и выходе канала, проверьте мышцы тенара.",
  "guyon-canal": "Проследите локтевой нерв от гороховидной кости до крючка и ищите причину компрессии.",
  "dorsal-ganglion": "Ищите кистозное образование и его шейку в тыльном ладьевидно-полулунном интервале.",
  "volar-ganglion": "На аксиальных срезах оцените связь кисты с суставом и её отношение к лучевой артерии.",
  "intraosseous-ganglion": "Сопоставьте контур костного очага на Т1 и его содержимое на серии с подавлением жира.",
  "scaphoid-occult": "Ищите линию перелома на Т1 и сопоставьте её с отёком на серии с подавлением жира.",
  "scaphoid-nonunion": "Найдите щель несращения и сравните сигнал проксимального фрагмента с остальной костью на Т1.",
  "triquetral-fracture": "На сагиттальных срезах ищите тыльный кортикальный фрагмент и отёк прилежащих связок.",
  "hamate-hook-fracture": "На тонких аксиальных срезах проверьте основание крючка, сгибатели IV–V пальцев и локтевой нерв.",
  "kienbock": "На Т1 оцените, затронута ли вся полулунная кость или только её проксимально-локтевая поверхность.",
  "ulnocarpal-impaction": "Ищите контактный отёк на локтевой стороне полулунной кости и оцените диск ТФХК.",
  "wrist-cartilage": "Подтвердите истончение хряща на соседних срезах и проверьте субхондральную кость.",
  "wrist-slac": "Ищите расширение ладьевидно-полулунного интервала и оцените хрящ лучеладьевидного сочленения.",
  "wrist-snac": "Найдите щель несращения и оцените хрящ у дистального фрагмента и в среднезапястном суставе.",
  "wrist-synovitis": "Проверьте три суставных отдела и различите выпот и утолщённую синовию по доступным сериям.",
  "wrist-erosions": "Ищите краевой дефект кортикального слоя и проверьте его во второй плоскости.",
};

const groups = [
  ['tfcc', 'Треугольный фиброзно-хрящевой комплекс (ТФХК)', [
    {id:'normal', pattern:0, label:'Норма и локтевые прикрепления', photos:['normal']},
    {id:'recess', pattern:0, label:'Предшиловидный карман', photos:['recess']},
    {id:'central', pattern:1, label:'Palmer 1A · центральная перфорация', photos:['central']},
    {id:'ulnar-attachment', pattern:2, label:'Palmer 1B · сравнить два прикрепления', photos:['styloid','fovea']},
    {id:'peripheral-markers', pattern:2, label:'1,5 Т · периферический разрыв, отёк и ECU'},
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
const reportJump = jump('Описание');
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
const ligamentLinks=[['wrist-interosseous.html','Межкостные связки · подробная анатомия и повреждения'],['wrist-instability.html','Наружные связки и нестабильность'],['wrist-tendon-atlas.html','Сухожилия · шесть каналов и сгибатели'],['wrist-nerve-atlas.html','Нервы и туннели · подробная анатомия и патология']].map(([href,label])=>{
 const a=document.createElement('a');a.className='modelLink';a.href=href;a.textContent=label+' →';return a;
});
legacyPicker.after(tfccNormalLink,drujLink,...ligamentLinks,chooser,jumps);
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
      photos.append(...examples);
      examples[0].append(scanHint);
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
  anatomy.setAttribute('aria-label',anatomyLabel);
  anatomy.title = anatomyLabel;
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

select.onchange = () => selectCase(cases.get(groupItems.get(select.value)[0].id));
choices.onchange = () => selectCase(cases.get(choices.value));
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
    requestAnimationFrame(() => chooser.scrollIntoView({block:'start'}));
  }
}
openRoute();
window.addEventListener('hashchange',openRoute);
