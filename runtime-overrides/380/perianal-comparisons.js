import {pelvicCase} from './pelvis-console.js';
import {reportExample} from './perianal-report-examples.js';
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

const croonenburg = {
  file:'perianal-cases/croonenburg-followup.png', width:685, height:710, figure:4,
  credit:{
    author:'T. J. van Croonenburg и соавт., 2026',
    doi:'10.1007/s44501-026-00004-6',
    license:'CC BY-NC-ND 4.0',
    licenseUrl:'https://creativecommons.org/licenses/by-nc-nd/4.0/',
    format:'Оригинальный рисунок доступен целиком. Выбранные кадры показаны отдельно в интерфейсе.',
  },
  panels:[
    {box:[458,239,225,235],label:'F · Косоаксиальная Т1 с подавлением жира после контраста, 6 месяцев'},
    {box:[458,475,225,233],label:'I · Косоаксиальная Т1 с подавлением жира после контраста, 10 месяцев'},
    {box:[2,239,228,235],label:'D · Косоаксиальная Т2, 6 месяцев'},
    {box:[2,475,228,233],label:'G · Косоаксиальная Т2, 10 месяцев'},
    {box:[0,0,685,710],label:'Рис. 4 · Исходная композиция целиком'},
  ],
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
    title:'До и после дренирования абсцесса', sourceCase:drainage, caseId:drainage.id,
    stages:[
      ['До дренирования', [0], 'На КТ видна перианальная полость.'],
      ['Через сутки после дренирования', [1,2], 'На МРТ полость дренирована. Мелкие ходы и воспалительные изменения остаются видимыми.'],
    ],
    note:'Исходное исследование выполнено на КТ, контроль — на МРТ через сутки. Сопоставьте локализацию полости и остаточных ходов. Учитывайте ранние воспалительные изменения после вмешательства.',
  },
  seton: {
    title:'До и после установки сетона', image:tonolini.ano, caseId:seton.id,
    stages:[
      ['До сетона', [2], 'Видно усиливающееся сообщение анального канала с влагалищем.'],
      ['Сетон в ходе', [3], 'На контрольной МРТ широкая стрелка отмечает сетон внутри ановагинального хода.'],
    ],
    note:'Срок от установки сетона до контрольной МРТ в публикации не указан. Кадры аксиальный и сагиттальный. Сравнение показывает положение сетона. Для оценки активности сопоставьте одинаковые плоскости и серии.',
  },
  closure: {
    title:'До и после хирургического закрытия свища', sourceCase:closure, caseId:closure.id,
    stages:[
      ['До операции', [0,1], 'На Т2 видны транссфинктерный ход и абсцесс. Второй кадр показывает диффузионно-взвешенную серию того же исследования.'],
      ['После закрытия свища', [2], 'На контрольной Т2 прежние активный ход и полость не определяются.'],
    ],
    note:'Срок контрольной МРТ после операции в публикации не указан. Сопоставляйте Т2 до и после лечения. Диффузионно-взвешенный кадр дополняет только исходное исследование.',
  },
  fibrosis: {
    title:'Активный остаточный ход и фиброзный тяж', image:croonenburg, caseId:closure.id,
    stages:[
      ['6 месяцев от исходной МРТ', [0], 'После удаления сетона сохраняется слабое усиление по прежнему ходу (стрелка). В публикации расценивается как неполное МР-заживление.'],
      ['10 месяцев от исходной МРТ', [1], 'В том же участке усиление хода больше не определяется. На Т2 сохраняется низкосигнальный рубцовый остаток без яркого компонента.'],
    ],
    note:'Одна пациентка с болезнью Крона. Сопоставлены косоаксиальные Т1 после контраста с подавлением жира. Минимальное остаточное усиление лучше различимо на этой серии, чем на Т2.',
    supplement:[2,3,4],
  },
};

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function sourceCredit(image) {
  const source = image.credit ?? {
    author:'M. Tonolini, 2019', doi:'10.1186/s13244-019-0812-9',
    license:'CC BY 4.0', licenseUrl:'https://creativecommons.org/licenses/by/4.0/',
    format:'WebP, показаны выбранные панели.',
  };
  const credit = element('p','');
  credit.className = 'caseCredit';
  const citation = element('a',`${source.author} · рис. ${image.figure}`);
  citation.href = 'https://doi.org/'+source.doi;
  const license = element('a',source.license);
  license.href = source.licenseUrl;
  credit.append(citation,' · ',license,' · ',source.format);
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
  const sample=reportExample(key);
  pelvicCase(vaginalExample,{id:key,title:item.title,sign:item.finding,check:sample.hint},'fistula',{picker:document.getElementById('vaginalFistulaChoice'),report:[sample.description,sample.impression]});
});

const comparison = document.getElementById('perianalFollowupExample');
mountSelector('perianalFollowupChoice',followup,params.get('followup'),(item,key) => {
  const report = element('a','Пример описания и заключения →');
  report.href = clinicalCaseUrl(item.caseId,'report');
  const stages = document.createElement('div');
  stages.className = 'fistulaComparisonStages';
  for (const [title,indices,note] of item.stages) {
    const section = document.createElement('section');
    const gallery = item.image
      ? publishedGallery(item.image,indices,item.title) : perianalGallery(item.sourceCase,indices);
    section.append(element('h4',title),gallery,element('p',note));
    stages.append(section);
  }
  comparison.replaceChildren(element('h3',item.title),makeScanHint(item.caseId),stages,
    element('p',item.note),report,item.image ? sourceCredit(item.image) : perianalCredit(item.sourceCase));
  const current=new URL(location.href);
  if(location.hash==='#followup'&&current.searchParams.get('followup')!==key){
   current.searchParams.set('followup',key);history.replaceState(history.state,'',current)
  }
  comparison.querySelector('h3').remove();
  const lines=item.stages.map(([time,,note])=>time+' · '+note);
  pelvicCase(comparison,{id:key,title:item.title,sign:lines[1],check:lines[0],trap:item.note},'followup',{picker:document.getElementById('perianalFollowupChoice'),image:stages,report:[lines.join(' '),item.stages[1][2]]});
  if (item.supplement) {
    const extra = document.createElement('details');
    extra.append(element('summary','Т2 в той же плоскости и исходный рисунок'),
      publishedGallery(item.image,item.supplement,item.title));
    comparison.append(extra);
  }
  if (key === 'seton') {
    const extra = document.createElement('details');
    extra.append(element('summary','Сетон и фиброз на одном послеоперационном исследовании'),
      perianalGallery(seton,[1,2]),
      element('p','Отдельный клинический случай. На аксиальных Т2 с эндоанальной катушкой в B виден сетон, в C — фиброзные остатки ходов. Срок после вмешательства авторы не указали.'),
      perianalCredit(seton));
    comparison.append(extra);
  }
});
