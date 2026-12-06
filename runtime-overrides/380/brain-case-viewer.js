import { externalBrainCases, externalBrainFeatured } from './brain-nav-external-data.js';
import {isStage8Page,buildStage8Cases,stage8Conditions,stage8Featured} from './brain-stage8-console.js';
import {isStage7Page,stage7Cases,stage7Conditions,stage7Featured,loadChiariCases} from './atrophy-csf-console.js';
import {isInfectionPage,buildInfectionCases,infectionFeatured,infectionConditions} from './infection-console.js';
import {isVascularPage,buildVascularCases,vascularFeatured} from './vascular-console.js';
import {isWhiteMatterPage,buildWhiteMatterCases} from './white-matter-console.js';
import {isFollowupPage,buildFollowupCases} from './followup-console.js';
import {buildTumorCaseGroups,classifyMetastasisCases} from './tumor-case-groups.js';
import { modules306 } from './neuro306-data.js';
import { diffusionCases } from './nav327-diffusion.js';
import { fold, mountViewer, revealLinkedDetails } from './neuro-viewer.js';

const byId = new Map(diffusionCases.map(entry => [entry.example.id, entry]));

const comparisons = {
  stroke: ['Сравнить острую и подострую ишемию на DWI и ИКД', [
    'ischemia-lu-fig1', 'thalamic-infarct-alsayed-fig3', 'subacute-infarct-cai-fig1'
  ]],
  'small-vessel': ['Сравнить хронические изменения и острую ишемию', [
    diffusionCases[0].example.id, 'thalamic-infarct-alsayed-fig3'
  ]],
  'brain-metastases': ['Сравнить метастазы с высоким и низким ИКД в центре', [
    ...diffusionCases.filter(entry => entry.example.id.startsWith('mets-kiyose-')).map(entry => entry.example.id)
  ]],
  'brain-infections': ['Сравнить абсцесс, токсоплазмоз и туберкулёмы на DWI и ИКД', [
    'brain-infections--abscess-gd', 'stage5-toxoplasmosis', 'stage5-tuberculoma'
  ]],
  demyelination: ['Сравнить опухолевидную демиелинизацию, абсцесс и глиобластому', [
    'brain-infections--tdl-gd', 'brain-infections--abscess-gd', 'gbm-henriksen-fig10'
  ]],
  'cns-lymphoma': ['Сравнить солидную ткань лимфомы, глиобластому и токсоплазмоз', [
    'review338-hiv-lymphoma', 'gbm-henriksen-fig10', 'stage5-toxoplasmosis'
  ]],
  'brain-cysts': ['Сопоставить DWI и ИКД при эпидермоиде', [
    'epidermoid-alosaimi-fig2'
  ]],
  sellar: ['Сравнить селлярную менингиому и макроаденому', [
    diffusionCases.find(entry => entry.pattern === 'Селлярное и супраселлярное образование').example.id,
    diffusionCases.find(entry => entry.pattern === 'Опухоль гипофиза').example.id
  ]],
  'brain-mimics331': ['Сравнить паттерны кольцевидных очагов на DWI и ИКД', [
    'gbm-henriksen-fig10', 'brain-infections--abscess-gd', 'brain-infections--tdl-gd'
  ]]
};

// Choose cases that show the finding the reader opened the module to see.
const featuredCases = {
  stroke: { ischemia: 'ischemia-lu-fig1' },
  'brain-infections': { abscess: 'abscess-diffusion-pair' },
  'brain-trauma': { contusion: 'contusion-swi312', tai: 'PMC7192808-F5' },
  'small-vessel': { fazekas: 'dwmh2', caa: 'cmb2' },
  atrophy: { mta: 'mta-asym1' },
  'csf-disorders': { obstruction: 'aqueduct1' },
  demyelination: { tdl: 'completion-tdl' }
};

function reuseDiffusionCase(id, condition) {
  const { example, finding } = byId.get(id);
  return { ...example, condition, note: example.note || finding };
}

function linkGalleryCase(entry){
  const module=modules306[entry.condition];
  if(!module)return entry;
  const original=module.cases.find(c=>c.source===entry.source&&c.panels.length===entry.panels.length&&c.panels.every((p,i)=>p.file===entry.panels[i].file));
  if(!original)return entry;
  const file=entry.condition==='brain-oncology247'?'brain-oncology-reference327.html':entry.condition+'.html';
  return {...entry,schemePage:entry.condition,schemeCondition:original.condition,canonicalLink:file+'?case306='+encodeURIComponent(original.id)+'#neuro306'};
}
const additionalCases = {
  stroke: [
    reuseDiffusionCase('ischemia-lu-fig1', 'ischemia'),
    reuseDiffusionCase('subacute-infarct-cai-fig1', 'ischemia')
  ],
  'brain-infections': [{ ...reuseDiffusionCase('brain-infections--abscess-gd', 'abscess'), id: 'abscess-diffusion-pair' }]
};

const relatedCases = {
  'brain-clinical299': {
    arterial:{title:'Артериальные заболевания и имитаторы',href:'vascular-mimics306.html'},
    sah:{title:'Открыть реальные примеры САК',href:'venous-aneurysm-sah.html'},
    'after-treatment':{title:'Контроль опухолей после лечения',href:'after-treatment.html'},
    'tumor-adult':{title:'Опухоли головного мозга',href:'brain-tumors.html'},
    'tumor-other':{title:'Глионейрональные опухоли',href:'glioneuronal.html'},
    encephalitis:{title:'Инфекции и воспаление',href:'brain-infections.html'}
  },
  'csf-disorders': {
    low: {
      title: 'Открыть случай внутричерепной гипотензии в модуле Киари',
      href: 'chiari.html?case306=chiari-sih#cases'
    },
    high: {
      title: 'Открыть МР-признаки внутричерепной гипертензии в модуле Киари',
      href: 'chiari.html?case306=chiari-iih-12#cases'
    }
  }
};

const root = document.getElementById('neuro306');
const page = root?.dataset.neuroModule || location.pathname.split('/').pop().replace(/\.html$/, '');
const originalConfig=modules306[page];
// Compression or displacement of a ventricle is not a metastasis within its lumen.
const config=page==='brain-metastases'?{...originalConfig,cases:classifyMetastasisCases(originalConfig.cases)}:originalConfig;
const infectionCases=isInfectionPage(page)&&config?buildInfectionCases(config.cases,modules306):null;
let chiariCases=[];
if(page==='csf-disorders')try{chiariCases=await loadChiariCases();}catch(e){console.warn(e);}
const clinical7=isStage7Page(page)&&config?stage7Cases(page,config.cases,modules306,chiariCases):null;
const clinical8=isStage8Page(page)&&config?buildStage8Cases(page,config.cases,modules306):null;
let stage8Figures={};
try{
 if(page==='epilepsy')stage8Figures=(await import('./epilepsy-figures.js')).figures;
 else if(page==='brain-trauma')stage8Figures=(await import('./brain-trauma-figures.js')).figures;
 else if(page==='toxic-hypoxic')stage8Figures=(await import('./toxic-hypoxic-figures.js')).figures;
}catch(e){console.warn('Local schematic gallery unavailable',e);}
if (config && root) {
  document.body.classList.add('neuroCompact309');
  const data = comparisons[page];
  const groups = data ? [{
    title: data[0], id: 'diffusion-comparison',
    cases: data[1].map(id => byId.get(id)).filter(Boolean).map(entry => ({ ...entry, name: entry.pattern }))
  }].filter(group => group.cases.length) : [];
  mountViewer(root, page, {
    ...config,
    whiteMatterLibrary: modules306,
    stage8Figures,
    conditions: infectionCases?infectionConditions(config.conditions,infectionCases):clinical7?stage7Conditions(page,config.conditions,clinical7):clinical8?stage8Conditions(page,config.conditions):config.conditions,
    cases: [...(externalBrainCases[page] || []), ...(page==='brain-metastases'?buildTumorCaseGroups(config.cases):[]), ...(page==='brain-tumor-cases'?config.cases.map(linkGalleryCase):isFollowupPage(page)?buildFollowupCases(page,config.cases):isWhiteMatterPage(page)?buildWhiteMatterCases(page,config.cases):isVascularPage(page)?buildVascularCases(page,config.cases):infectionCases??clinical7??clinical8??config.cases), ...(additionalCases[page] || [])],
    featuredCases: externalBrainFeatured[page] || (page==='brain-metastases'?{single:'met-1-series',ventricle:'exp34-iv-met',multiple:'met-3-series',blood:'met-3-series'}:page==='brain-metastases-followup'?{necrosis:'asl-necrosis-series',recurrence:'asl-tumor-series',comparison:'cbv-progression-series'}:page==='glioma-followup'?{psp:'pseudo',progression:'progression',necrosis:'completion-radiation-necrosis',mixed:'completion-mixed',antivegf:'completion-pseudoresponse',baseline:'completion-resection-baseline'}:isVascularPage(page)?{...featuredCases[page],...vascularFeatured[page]}:isInfectionPage(page)?{...featuredCases[page],...infectionFeatured}:isStage7Page(page)?{...featuredCases[page],...stage7Featured[page]}:isStage8Page(page)?{...featuredCases[page],...stage8Featured[page]}:featuredCases[page]),
    relatedCases: relatedCases[page]
  }, groups);

  for (const [id, title] of [
    ['nvc-compare', 'Сравнить контакт и конфликт на снимках'],
    ['neuro353-glioma', 'Сравнить гистологические исходы после лечения глиобластомы'],
    ['neuro353-srs', 'Сравнить гистологические исходы после SRS метастазов']
  ]) {
    const comparison = document.getElementById(id);
    if (comparison) root.querySelector('.brainPatternReading').before(fold(title, comparison));
  }

  revealLinkedDetails();
  document.documentElement.dataset.neuro306 = 'ready';
}

