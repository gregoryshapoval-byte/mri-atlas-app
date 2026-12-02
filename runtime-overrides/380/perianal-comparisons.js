import {createPanelGallery} from './case-panels.js';
import {cases, perianalGallery, perianalCredit} from './perianal-case-gallery.js';
import {clinicalCaseUrl} from './perianal-clinical-links.js';
import {femaleLandmarkUrl} from './female-pelvis-landmarks.js';
import {makeScanHint} from './perianal-report-examples.js';

const tonolini = {
  ano: {
    file:'perianal-cases/tonolini-10.webp', width:1181, height:1181, figure:10,
    panels:[
      {box:[1,1,584,584],label:'A · сагиттальная Т2, срединный ход'},
      {box:[596,1,584,584],label:'B · аксиальная Т2 с подавлением жира, выход во влагалище'},
      {box:[1,596,584,584],label:'C · аксиальная Т1 с подавлением жира после контраста, ход до установки сетона'},
      {box:[596,596,584,584],label:'D · сагиттальная Т1 с подавлением жира после контраста, сетон в ходе'},
    ],
  },
  recto: {
    file:'perianal-cases/tonolini-6.webp', width:1200, height:396, figure:6,
    panels:[
      {box:[0,0,395,395],label:'A · сагиттальная Т2'},
      {box:[402,0,395,395],label:'B · аксиальная Т2'},
      {box:[804,0,395,395],label:'C · аксиальная Т1 с подавлением жира после контраста'},
    ],
  },
};

const vaginal = {
  anovaginal: {
    title:'Ановагинальный свищ', image:tonolini.ano, panels:[0,1],
    finding:'При болезни Крона короткий срединный ход соединяет анальный канал с нижней третью влагалища. Тонкая стрелка указывает на ход, широкая — на влагалище.',
    caption:'На сагиттальной схеме ход начинается в анальном канале и достигает нижней трети влагалища.',
    path:'M148 143 L121 133 L103 122',
  },
  rectovaginal: {
    title:'Ректовагинальный свищ', image:tonolini.recto, panels:[0,1,2],
    finding:'После операции по поводу пролапса видно широкое сообщение между передней стенкой дистального отдела прямой кишки и задней стенкой верхней трети влагалища. На постконтрастной серии усиливаются края сообщения.',
    caption:'На сагиттальной схеме начало хода показано в прямой кишке выше аноректального перехода.',
    path:'M155 78 L128 86 L109 91',
  },
};

const drainage = cases.find(item => item.id === 'arkenbosch-1');
const seton = cases.find(item => item.id === 'arkenbosch-2');
const closure = cases.find(item => item.id === 'arkenbosch-4');
const followup = {
  drainage: {
    title:'До и после дренирования абсцесса', caseId:drainage.id,
    stages:[
      ['До дренирования', [0], 'На КТ видна перианальная полость.'],
      ['Через сутки после дренирования', [1,2], 'На МРТ полость дренирована. Мелкие ходы и воспалительные изменения остаются видимыми.'],
    ],
    note:'Исходное исследование выполнено на КТ, контроль — на МРТ. Сопоставьте локализацию полости и остаточных ходов.',
  },
  seton: {
    title:'До и после установки сетона', caseId:seton.id,
    stages:[
      ['До сетона', [2], 'Видно усиливающееся сообщение анального канала с влагалищем.'],
      ['Сетон в ходе', [3], 'На контрольной МРТ широкая стрелка отмечает сетон внутри ановагинального хода.'],
    ],
    note:'Один случай, разные плоскости. Контрольный кадр показывает положение сетона. Оценка динамики требует сопоставимых серий.',
  },
  closure: {
    title:'До и после хирургического закрытия свища', caseId:closure.id,
    stages:[
      ['До операции', [0,1], 'На Т2 видны транссфинктерный ход и абсцесс. Второй кадр показывает диффузионно-взвешенную серию того же исследования.'],
      ['После закрытия свища', [2], 'На контрольной Т2 прежние активный ход и полость не определяются.'],
    ],
    note:'Для сопоставления используйте прежде всего одинаковую последовательность, здесь Т2 до и после лечения.',
  },
};

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function sourceCredit(image) {
  const credit = element('p', `M. Tonolini, 2019 · рис. ${image.figure} · DOI 10.1186/s13244-019-0812-9 · `);
  credit.className = 'caseCredit';
  const license = element('a','CC BY 4.0');
  license.href = 'https://creativecommons.org/licenses/by/4.0/';
  credit.append(license,' · WebP, показаны выбранные панели.');
  return credit;
}

function publishedGallery(image, indices, title) {
  const {width,height,file,panels} = image;
  const gallery = createPanelGallery(file,title,{width,height,panels:indices.map(index => panels[index])});
  gallery.querySelector('.caseOriginal')?.remove();
  return gallery;
}

function schematic(item) {
  const figure = document.createElement('figure');
  figure.className = 'vaginalFistulaDiagram';
  figure.innerHTML = `<svg viewBox="0 0 230 180" role="img" aria-label="${item.title}, учебная сагиттальная схема">
    <text x="15" y="21">Спереди</text><text x="166" y="21">Сзади</text>
    <path d="M75 66 Q87 78 116 96 L88 149 L65 141 L83 94 Q69 82 62 76 Z" fill="#9d627e" stroke="#f4a8cc" stroke-width="2"/>
    <path d="M151 44 Q179 75 174 103 L166 120 L160 153 L141 153 L144 118 Q155 97 151 81 L137 53 Z" fill="#426d65" stroke="#91dac9" stroke-width="2"/>
    <text x="11" y="116">Влагалище</text><text x="123" y="39">Прямая кишка</text><text x="122" y="172">Анальный канал</text>
    <path d="${item.path}" fill="none" stroke="#ffe182" stroke-width="5" stroke-linecap="round"/>
  </svg>`;
  figure.append(element('figcaption', item.caption));
  return figure;
}

function mountSelector(id, items, requested, render) {
  const select = document.getElementById(id);
  for (const [key,item] of Object.entries(items)) select.add(new Option(item.title,key));
  if (Object.hasOwn(items,requested)) select.value = requested;
  select.addEventListener('change',() => render(items[select.value], select.value));
  render(items[select.value], select.value);
}

const params = new URLSearchParams(location.search);
document.getElementById('vaginalLandmark').href = femaleLandmarkUrl('rectovaginal');
const vaginalExample = document.getElementById('vaginalFistulaExample');
mountSelector('vaginalFistulaChoice',vaginal,params.get('variant'),(item,key) => {
  const report = element('a','Пример описания и заключения →');
  report.href = clinicalCaseUrl(key,'report');
  vaginalExample.replaceChildren(element('h3',item.title),makeScanHint(key),
    publishedGallery(item.image,item.panels,item.title),element('p',item.finding),
    schematic(item),report,sourceCredit(item.image));
});

const comparison = document.getElementById('perianalFollowupExample');
mountSelector('perianalFollowupChoice',followup,params.get('followup'),(item,key) => {
  const sourceCase = key === 'closure' ? closure : drainage;
  const report = element('a','Пример описания и заключения →');
  report.href = clinicalCaseUrl(item.caseId,'report');
  const stages = document.createElement('div');
  stages.className = 'fistulaComparisonStages';
  for (const [title,indices,note] of item.stages) {
    const section = document.createElement('section');
    const gallery = key === 'seton'
      ? publishedGallery(tonolini.ano,indices,item.title) : perianalGallery(sourceCase,indices);
    section.append(element('h4',title),gallery,element('p',note));
    stages.append(section);
  }
  comparison.replaceChildren(element('h3',item.title),makeScanHint(item.caseId),stages,
    element('p',item.note),report,key === 'seton' ? sourceCredit(tonolini.ano) : perianalCredit(sourceCase));
  if (key === 'seton') {
    const extra = document.createElement('details');
    extra.append(element('summary','Сетон и фиброз на одном послеоперационном исследовании'),
      perianalGallery(seton,[1,2]),
      element('p','Эндоанальная катушка. На B виден сетон, на C — фиброзные остатки отдельных ходов.'),
      perianalCredit(seton));
    comparison.append(extra);
  }
});
