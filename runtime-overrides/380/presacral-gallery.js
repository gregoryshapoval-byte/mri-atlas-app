import {pelvicCase} from './pelvis-console.js';
import {slideFigures,normalLinks,report,putState} from './pelvis-stage10.js';
import {reports} from './pelvis-stage10-data.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';
import {boneCases,boneSources} from './bone282-data.js';
import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import {createPanelGallery, initPanelZoom} from './case-panels.js';
import {layouts as postoperativeLayouts} from './rectal-post-layouts338.js';
import {newCases, attribution} from './rectal-post-data.js';

const license4 = 'https://creativecommons.org/licenses/by/4.0/';
const pair = (file,width,height,split,labels,figure) => ({
  file:'presacral-cases/'+file,
  figure,
  layout:{width,height,panels:[
    {box:[0,0,split,height],label:labels[0]},
    {box:[split,0,width-split,height],label:labels[1]},
  ]},
});

const developmental = [
  {
    id:'tailgut', title:'Tailgut-киста · ретроректальная гамартома',
    finding:'Небольшое жидкостное образование позади прямой кишки. Диагноз подтверждён гистологически. У tailgut-кист камерность бывает разной. Сравните с соседними структурами, проверьте перегородки и усиливающиеся узлы на полном исследовании.',
    source:'Sadiq et al., 2026', doi:'10.1097/RC9.0000000000000095', license:license4,
    figures:[pair('tailgut.jpg',700,352,346,['A · сагиттальная T2','B · корональная STIR'],'1')],
    reading:'tailgut',
  },
  {
    id:'epidermoid', title:'Эпидермоидная киста',
    finding:'Тонкостенная ретроректальная киста с выраженной рестрикцией. Стенка и содержимое в приведённом случае не усиливаются. Сравните с послеоперационной коллекцией, в которой содержимое тоже может ограничивать диффузию.',
    source:'Alvi et al., 2018', doi:'10.7759/cureus.2050',
    figures:[
      pair('epidermoid-t2.jpg',800,395,429,['A · аксиальная T2','B · сагиттальная T2'],'2'),
      pair('epidermoid-dwi-adc.jpg',800,395,392,['A · DWI с высоким сигналом','B · соответствующее снижение ADC'],'4'),
      pair('epidermoid-dce.jpg',800,395,405,['A · T1 до контраста','B · T1 после контраста'],'3'),
    ],
    reading:'epidermoid',
  },
  {
    id:'meningocele', title:'Переднее крестцовое менингоцеле',
    finding:'На сагиттальной T2 проследите сообщение ликворного мешка с субарахноидальным пространством через передний дефект крестца. В содержимом ожидается ликворный сигнал. До инвазивной оценки кистозной находки нужно исключить связь со спинальным каналом.',
    source:'Beyazal, 2013', doi:'10.1155/2013/842620',
    figures:[{file:'presacral-cases/meningocele.jpg',figure:'2',layout:{
      width:600,height:3123,panels:[
        {box:[0,13,600,746],label:'A · сагиттальная T2, сообщение с позвоночным каналом'},
        {box:[0,787,600,752],label:'B · сагиттальная T1'},
        {box:[0,1562,600,752],label:'C · сагиттальная T1 после контраста'},
        {box:[0,2340,600,783],label:'D · корональная T2'},
      ],
    }}],
    reading:'meningocele',
  },
];

function postoperative(id,shortTitle,reading) {
  const entry = newCases.find(c=>c.id===id);
  const credit = attribution.find(c=>c.file===entry.file);
  const file = 'rectal-post-images/'+entry.file;
  const layout=JSON.parse(JSON.stringify(postoperativeLayouts[file]));
  if(id==='comp-04')layout.panels[1].label='B · МРТ T1 после контраста · SAG';
  if(id==='rec-07')layout.panels.push(layout.panels.splice(2,1)[0]);
  return {
    id,title:shortTitle,finding:entry.finding+' '+entry.check+' '+entry.trap,
    source:credit.authors[0]+(credit.authors.length>1?' et al.':''),
    doi:credit.source.split('doi.org/')[1],license:license4,reading,
    figures:[{file,figure:credit.figure,layout}],
    scenario:id,
  };
}

const red=boneCases.find(c=>c.id==='red-marrow'),credit=boneSources[red.source];
const marrow={
 id:'red-marrow',title:'Костный дифференциальный пример · красный мозг крестца',
 finding:red.key+' '+red.trap+' '+red.action,
 source:credit.authors,doi:credit.doi,license:license4,reading:'sacral',bone:true,
 figures:[
  {file:'bone282/red-marrow-A.jpg',figure:'5',layout:{width:749,height:638,panels:[{box:[0,0,749,638],label:'A · Т1 GRE in-phase · фокус в правом крыле крестца'}]}},
  {file:'bone282/red-marrow-B.jpg',figure:'5',layout:{width:749,height:638,panels:[{box:[0,0,749,638],label:'B · Т1 GRE opposed-phase · снижение сигнала'}]}},
 ]
};
const cases = [
  ...developmental,
  postoperative('comp-04','Послеоперационная коллекция с рестрикцией','abscess'),
  postoperative('comp-05','Послеоперационный свищ в пресакральные ткани','abscess'),
  postoperative('rec-07','Пресакральный рецидив после экстирпации','sacral'),
  marrow,
];
const picker = document.querySelector('#presacralCaseSelect');
const caseHost = document.querySelector('#presacralCase');
for (const c of cases) picker.add(new Option(c.title,c.id));

function addText(tag,value) {
  const text = document.createElement(tag);
  text.textContent = value;
  caseHost.append(text);
}
function addLink(title,url) {
  const a = document.createElement('a');
  a.textContent = title;
  a.href = url;
  const p = document.createElement('p');
  p.append(a);
  caseHost.append(p);
}
function render(start=0) {
  const selected = cases.find(c=>c.id===picker.value);
  caseHost.replaceChildren();
  addText('h3',selected.title);

  for (const {file,figure,layout} of selected.figures) {
    caseHost.append(createPanelGallery(file,selected.title,layout));
    addLink(selected.source+' · рис. '+figure,'https://doi.org/'+selected.doi);
  }
  let normal;
  const gallery=slideFigures(caseHost,[...caseHost.querySelectorAll('.casePanel')],start,n=>{
    putState('presacralCase',selected.id,n,'#presacralCases');
    if(normal){const updated=normalLinks(caseHost,'presacral','presacral',selected.id,n);normal.replaceChildren(...updated.children);updated.remove();}
  });
  if(selected.bone){
    addLink('Полный разбор костного очага · исходные панели и схема','bone-lesions.html?from=pelvis&bcase282=red-marrow&pelvisOrigin=male');
    appendPelvicDiagram(caseHost,'bone','red-marrow');
  }else appendPelvicDiagram(caseHost,'presacral',selected.id);
  addText('h3','На что смотреть');
  addText('p',selected.finding);
  addText('h3','Исходные анатомические ориентиры · три плоскости');
  normal=normalLinks(caseHost,'presacral','presacral',selected.id,gallery?.frame||0);
  report(caseHost,reports.presacral[selected.id]);
  caseHost.querySelector('h3').classList.add('pcOld');
  pelvicCase(caseHost,selected,'presacral',{items:cases,picker,report:reports.presacral[selected.id],anchor:'#presacralCases'});
  addLink('Карта пространств таза','peritoneum-spaces.html?level262=low-rectum&space262=retrorectal#atlas');
  addLink('Крестец и недостаточностные переломы','pelvis-stress.html?pelvisOrigin=male');
  addLink('Костные очаги крестца','bone-lesions.html?from=pelvis&bcase282=red-marrow&pelvisOrigin=male');
  addLink('КПС','sacroiliitis.html?from=pelvis');

  if (selected.license) addLink('Лицензия CC BY 4.0',selected.license);
  else addText('p','CC BY по лицензии публикации.');
  if (selected.scenario) addLink('Открыть полный разбор после операции →','rectal-post-treatment.html?scenario=postoperative&postCase='+selected.scenario+'#cases');
  addLink('Дифференциальная карточка →','presacral-masses.html?focus261='+selected.reading);
  setMalePelvisBreadcrumbs();
}
const params = new URLSearchParams(location.search);
const requested = params.get('presacralCase');
if (cases.some(c=>c.id===requested)) picker.value = requested;
initPanelZoom();
picker.onchange = () => {
  putState('presacralCase',picker.value,0,'#presacralCases');
  render();
};
render(params.get('frame'));
if (location.hash==='#presacralCases') document.querySelector('#presacralCases').scrollIntoView();
