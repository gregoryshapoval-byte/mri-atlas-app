import {findingDestination,addFindingCue,matchFindings,installFindingPicker,noCombination} from './finding-search.js';
import './atlas-references.js';
import {clinicalQueries} from './search252-core.js';
import {mountQuickAccess} from './quick-access.js';
import {ankleMenu} from './ankle-menu.js';
import {breastHome} from './breast-quick.js';
import {brainHome} from './brain-quick.js';
import {orbitHome} from './orbit-quick.js';
import {pelvicHome} from './pelvis-quick.js';
import {wristHome} from './wrist-quick.js';
import {shoulderHome} from './shoulder-quick.js';
import {kneeHome} from './knee-quick.js';
import {regionalSearch,elbowFindings,hipFindings} from './region-console.js';
import {work} from './bones-work.js';
import {boneMenu,boneIcons} from './bones-menu.js';
import {orbitsGroups,orbitsIcons,orbitsSectionIcons} from './orbits-region-menu.js';
import {wristGroups,wristIcons,wristSectionIcons} from './wrist-menu.js';
import {femalePelvisGroups,withFemalePelvisOrigin,femalePelvisIcons,femalePelvisSectionIcons} from './female-pelvis-navigation.js';
import {malePelvisGroups,withMalePelvisOrigin,malePelvisIcons,malePelvisSectionIcons} from './male-pelvis-navigation.js';
import {shoulderGroups, shoulderIcons, shoulderSectionIcons} from './shoulder-menu.js';
import {regions} from './anatomy-regions.js';
import {makeBrainMenuIcon} from './brain-menu-icons.js';
import {modules as ctModules} from './ct6-modules.js';
import {matches} from './navigation238.js';
const requestedArea=new URLSearchParams(location.search).get('area'),area=requestedArea==='brachial-plexus'?'shoulder':requestedArea,r=regions.find(r=>r.id===area);
const host=document.querySelector('#cards'),search=document.querySelector('#moduleSearch'),count=document.querySelector('#sectionCount'),empty=document.querySelector('#noModules');
document.querySelector('#heading').textContent=r?r.name:'Область не найдена';
document.querySelector('#regionDescription').textContent=r?.description||'Вернитесь к списку анатомических областей.';
// High-frequency work starts directly; general reference remains grouped.
const brainGroups = [
  {direct:true, icon:'navigator', urls:['brain-oncology247.html']},
  {direct:true, icon:'anatomy', title:'3D T1 · нормальная анатомия', description:'353 МР-кадра, точки и цветовые поля в трёх плоскостях', urls:['brain.html?set=multiplanar']},
  {direct:true, icon:'orbits-entry', urls:['region.html?area=orbits']},
  {title:'Опухоли', icon:'tumor', description:'Первичные, метастазы, имитаторы и после лечения', urls:[
    'brain-tumors.html','brain-metastases-module.html','after-treatment.html','brain-mimics331.html',
    'brain-tumor-cases.html','brain-clinical299.html#tumor-adult','brain-clinical299.html#tumor-other'
  ]},
  {title:'Сосудистые заболевания', icon:'vessel', description:'Инсульт, мальформации, тромбозы и артериопатии', urls:[
    'stroke.html','small-vessel.html','venous-aneurysm-sah.html','brain-clinical299.html#sah',
    'vascular-malformations.html','dural-av-fistula.html','brain-clinical299.html#genetic',
    'brain-clinical299.html#arterial','rcvs306.html','pacns306.html','moyamoya306.html','vascular-mimics306.html'
  ]},
  {title:'Демиелинизация и инфекции', icon:'inflammation', description:'Рассеянный склероз, инфекции, энцефалиты', urls:[
    'demyelination.html','brain-infections.html','brain-clinical299.html#encephalitis'
  ]},
  {title:'Атрофия и ликворные нарушения', icon:'csf', description:'Гидроцефалия, кисты, Киари, когнитивные нарушения', urls:[
    'atrophy.html','csf-disorders.html','brain-cysts.html','chiari.html','brain-clinical299.html#cjd','brain-clinical299.html#parkinson'
  ]},
  {direct:true, icon:'epilepsy', urls:['epilepsy.html']},
  {direct:true, icon:'trauma', urls:['brain-trauma.html']},
  {title:'Нервы и наследственные синдромы', icon:'nerve', description:'Вазоневральные конфликты, нейрофиброматоз', urls:['nvc310.html','neurofibromatosis.html']},
  {title:'Токсические и гипоксические поражения', icon:'hypoxia', description:'Токсические, метаболические и гипоксические паттерны', urls:['toxic-hypoxic.html','brain-clinical299.html#hypoxia']},
  {title:'Другие серии анатомии · МРТ / КТ / 3D', icon:'reference', description:'КТ, различные контрасты, реконструкции сосудов', urls:[
    'head-ct.html','brain.html?set=contrast','cerebral-arteries.html',
    'brain.html?set=vascular&series=arteries3d','brain.html?set=vascular&series=veins3d','brain-3d.html?set=vascular'
  ]}
];
const brainIcons = {
 'orbits-entry':['#71c9ed','<path d="M4 24Q24 3 44 24Q24 45 4 24Z"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="3"/>'],
 'stroke':['#ff9c8a','<path d="M24 7v34M20 10C8 6 4 18 8 25s4 14 12 13M28 10c12-4 16 8 12 15s-4 14-12 13"/><path d="m28 14-8 11h9l-5 10" stroke-width="3"/>'],
 'small-vessel':['#89bdff','<path d="M24 8v32M8 17l16 9 16-9M11 35l13-9 13 9"/><circle cx="9" cy="17" r="3"/><circle cx="40" cy="17" r="3"/><circle cx="11" cy="35" r="3"/><circle cx="37" cy="35" r="3"/>'],
 'venous':['#a8b7ff','<path d="M8 12h32M24 12v28M11 33l13-12 13 12"/><circle cx="24" cy="12" r="4"/><circle cx="24" cy="27" r="3" fill="currentColor"/>'],
 'sah':['#f38fa6','<path d="M7 29C4 13 15 6 24 7s20 6 17 22M10 35h28M24 15v18"/><path d="M17 19l7 5 9-6" stroke-width="4"/>'],
 'malformation':['#f3ae98','<path d="M6 24h8m20 0h8M14 24c8-20 20-19 20 0S14 44 14 24zm4-10c11 24 15-14 9 18m-10-7 14 1"/>'],
 'fistula':['#e89cac','<path d="M5 12h13l8 12 9-12h8M5 36h13l8-12 9 12h8"/><circle cx="26" cy="24" r="4"/>'],
 'genetic':['#bba0ef','<path d="M13 7c0 17 22 17 22 34M35 7c0 17-22 17-22 34M15 13h18M17 24h14M15 35h18"/>'],
 'arterial':['#ffad81','<path d="M7 14c10 0 12 6 17 6s8-6 17-6M7 34c10 0 12-6 17-6s8 6 17 6"/><path d="M24 20v8" stroke-dasharray="2 2"/>'],
 'rcvs':['#f6c18b','<path d="M7 11c7 3 5 9 11 9s5-9 11-9 5 8 12 9M7 36c7-3 5-9 11-9s5 9 11 9 5-8 12-9"/>'],
 'pacns':['#e8a9a3','<path d="M8 10v28M40 10v28M8 17h32M8 31h32"/><circle cx="16" cy="24" r="3"/><circle cx="24" cy="24" r="3"/><circle cx="32" cy="24" r="3"/>'],
 'moyamoya':['#f4c477','<path d="M24 42V29M24 29l-12-12m12 12 12-12M12 17l-5-7m5 7 0-11m0 11 10-9m14 9 5-7m-5 7V6m0 11L26 8"/><path d="m14 23 7-10 7 10 6-9"/>'],
 'vascular-mimics':['#e8c582','<circle cx="16" cy="20" r="9"/><path d="M10 20h12m-6-6v12M26 16l11 11m-1-9 1 9-9-1"/><circle cx="33" cy="31" r="8" stroke-dasharray="2 3"/>'],
 'demyelination':['#bfa0f6','<path d="M24 7v34M20 12C5 8 3 35 20 36M28 12c15-4 17 23 0 24"/><path d="m17 17 4 5m-8 3 6 3m12-11-3 5" stroke-width="3.5"/>'],
 'infection':['#f5cb75','<circle cx="24" cy="24" r="12"/><path d="M24 5v7m0 24v7M5 24h7m24 0h7M10 10l5 5m18 18 5 5m0-28-5 5M15 33l-5 5"/><circle cx="20" cy="20" r="2"/><circle cx="28" cy="28" r="2"/>'],
 'encephalitis':['#f2a6bd','<path d="M24 8c-11-5-20 4-16 14-5 7 0 16 9 17 3 1 5-1 7-4 2 3 4 5 7 4 9-1 14-10 9-17 4-10-5-19-16-14v27"/><path d="m12 24 5-4 3 8m8-4 4-6 5 8" stroke-width="3"/>'],
 // Decorative line pictograms, not simplified diagnostic MR images.
 'brain-header':['#7db7ff','<path d="M24 7C18 2 9 6 8 13c-5 3-6 11-2 15-1 8 5 14 12 13 3 2 6 0 6-4 0 4 3 6 6 4 7 1 13-5 12-13 4-4 3-12-2-15-1-7-10-11-16-6zM24 7v30M9 14c4-1 7 1 8 5m-11 9c4-3 8-3 11 0m-1 11c-2-5 0-9 5-10m-4-19c-1 4 1 6 4 7M39 14c-4-1-7 1-8 5m11 9c-4-3-8-3-11 0m1 11c2-5 0-9-5-10m4-19c1 4-1 6-4 7"/>'],
 'tumor-primary':['#f2a6bd','<path d="M24 8c-9-4-17 3-16 12-4 6 0 15 7 18 4 2 7 2 9-1 2 3 5 3 9 1 7-3 11-12 7-18 1-9-7-16-16-12zM24 8v12m0 13v4"/><circle cx="29" cy="26" r="7"/><circle cx="29" cy="26" r="2.7" fill="currentColor"/>'],
 'tumor-metastases':['#ff9990','<path d="M24 7C15 3 7 10 8 18c-5 6-1 15 5 18 3 5 7 6 11 2 4 4 8 3 11-2 6-3 10-12 5-18 1-8-7-15-16-11zM24 7v31"/><circle cx="15" cy="18" r="3.7"/><circle cx="32" cy="15" r="3"/><circle cx="32" cy="30" r="4.5"/><circle cx="16" cy="32" r="2.2" fill="currentColor"/>'],
 'tumor-followup':['#8bd9c5','<path d="M35 13a16 16 0 1 0 4 17M35 6v8h-8"/><circle cx="23" cy="24" r="10"/><path d="M23 18v6l4 3m-9-3h2"/>'],
 'tumor-mimics':['#f5cb75','<circle cx="16" cy="20" r="10"/><circle cx="16" cy="20" r="4"/><circle cx="33" cy="26" r="8" stroke-dasharray="3 3"/><path d="m39 32 6 6M23 13l4-4"/>'],
 'tumor-gallery':['#64d9c4','<rect x="8" y="8" width="14" height="14" rx="3"/><rect x="26" y="8" width="14" height="14" rx="3"/><rect x="8" y="26" width="14" height="14" rx="3"/><rect x="26" y="26" width="14" height="14" rx="3"/><circle cx="15" cy="15" r="3"/><path d="m29 19 4-6 4 6M12 35l6-6m12 5h6"/>'],
 'tumor-adult':['#c4a7f7','<circle cx="24" cy="24" r="6"/><circle cx="24" cy="9" r="4"/><circle cx="39" cy="20" r="4"/><circle cx="33" cy="37" r="4"/><circle cx="15" cy="37" r="4"/><circle cx="9" cy="20" r="4"/><path d="M24 13v5m11 3-5 1m0 7 2 4m-14-4-2 4m-3-12 5 1"/>'],
 'tumor-other':['#8dc9ff','<path d="M24 7v10m0 0c-6-7-14-7-15 1 0 6 7 8 15 10 8-2 15-4 15-10-1-8-9-8-15-1zM24 28v13M24 35l-8 5m8-5 8 5"/><circle cx="17" cy="19" r="3" fill="currentColor"/><circle cx="32" cy="19" r="2.7"/>'],
 navigator:['#64d9c4','<circle cx="22" cy="22" r="13"/><path d="m18 29 3-9 9-3-3 9z"/><path d="m32 32 8 8"/>'],
 anatomy:['#7db7ff','<path d="M24 10c-8-7-17 1-15 9-6 5-4 13 2 15 0 7 9 10 13 4 4 6 13 3 13-4 6-2 8-10 2-15 2-8-7-16-15-9zM24 10v28M14 17l5 4-4 6m19-10-5 4 4 6"/>'],
 tumor:['#f2a6bd','<path d="M12 36C3 24 11 9 24 9s21 15 12 27"/><circle cx="28" cy="25" r="8"/><circle cx="28" cy="25" r="3" fill="currentColor"/>'],
 vessel:['#ff9990','<path d="M24 41V20L12 8m12 12L36 8M24 29l13-8M24 32l-13-7"/><circle cx="37" cy="21" r="4"/>'],
 inflammation:['#f5cb75','<path d="m24 8 4 10 10-4-4 10 10 4-10 4 4 10-10-4-4 10-4-10-10 4 4-10-10-4 10-4-4-10 10 4z"/><circle cx="24" cy="28" r="4"/>'],
 csf:['#90c8ff','<path d="M24 7C18 16 12 23 12 30a12 12 0 0 0 24 0c0-7-6-14-12-23z"/><path d="M18 31c0 4 2 6 6 6"/>'],
 epilepsy:['#e5c0ff','<path d="M5 25h9l5-13 8 25 5-12h11"/>'],
 trauma:['#ffad81','<path d="M9 37V22a15 15 0 1 1 30 0v15M9 37h30M27 8l-5 11 7 3-8 13"/>'],
 nerve:['#f5df80','<path d="M24 40V20m0 4L9 12m15 12 15-12M24 32l-10 7m10-7 10 7"/><circle cx="24" cy="17" r="5"/>'],
 hypoxia:['#b6b2ff','<circle cx="24" cy="24" r="16"/><path d="M15 24h18M24 15v18"/>'],
 reference:['#a5bbc9','<rect x="9" y="9" width="22" height="27" rx="3"/><path d="M16 15h9m-9 6h9m-9 6h9m12-10h3v23H16v-2"/>']
};
// Stage 9: cover the remaining brain-menu leaves with the same vector visual language.
Object.assign(brainIcons,{
 atrophy:['#a6c9f3','<path d="M24 8v32M20 11C8 5 5 19 10 28s2 12 10 10M28 11c12-6 15 8 10 17s-2 12-10 10M12 17l6 5-5 7m23-12-6 5 5 7"/>'],
 cyst:['#80d6e2','<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="9" stroke-dasharray="3 2"/>'],
 chiari:['#d4a8f4','<path d="M9 9h30v21H28l-4 11-4-11H9zM11 30h26"/><path d="M18 20q6 9 12 0"/>'],
 cognition:['#b8a6ee','<path d="M8 17q8-12 16-5 8-7 16 5v15q-8 10-16 3-8 7-16-3zM24 12v23"/><circle cx="16" cy="23" r="3"/><circle cx="32" cy="23" r="3"/>'],
 movement:['#f2b78a','<path d="M7 24h9l4-12 8 24 4-12h9M9 39h30"/>'],
 nf:['#e8c384','<path d="M9 8c30 8 0 24 30 32M39 8C9 16 39 32 9 40M15 13h18m-15 11h12M15 35h18"/><circle cx="24" cy="24" r="5"/>'],
 ct:['#8dbbd8','<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="12"/><path d="M24 8v7m0 18v7M8 24h7m18 0h7"/>'],
 mra:['#fca192','<path d="M24 41V26L12 15V7m12 19 12-11V7M12 15l-6 4m30-4 6 4"/>'],
 mrv:['#aaaaff','<path d="M7 9h34M24 9v29m0-14L9 38m15-14 15 14"/>'],
 cube:['#91c5e5','<path d="m24 6 16 9v18l-16 9-16-9V15zM8 15l16 9 16-9M24 24v18"/>']
});
const sectionMenuIcons = new Map([
 ['atrophy.html','atrophy'],['csf-disorders.html','csf'],['brain-cysts.html','cyst'],['chiari.html','chiari'],
 ['brain-clinical299.html#cjd','cognition'],['brain-clinical299.html#parkinson','movement'],['nvc310.html','nerve'],['neurofibromatosis.html','nf'],
 ['toxic-hypoxic.html','hypoxia'],['brain-clinical299.html#hypoxia','hypoxia'],['head-ct.html','ct'],['brain.html?set=contrast','anatomy'],
 ['cerebral-arteries.html','mra'],['brain.html?set=vascular&series=arteries3d','mra'],['brain.html?set=vascular&series=veins3d','mrv'],['brain-3d.html?set=vascular','cube'],
 ['stroke.html','stroke'],
 ['small-vessel.html','small-vessel'],
 ['venous-aneurysm-sah.html','venous'],
 ['brain-clinical299.html#sah','sah'],
 ['vascular-malformations.html','malformation'],
 ['dural-av-fistula.html','fistula'],
 ['brain-clinical299.html#genetic','genetic'],
 ['brain-clinical299.html#arterial','arterial'],
 ['rcvs306.html','rcvs'],
 ['pacns306.html','pacns'],
 ['moyamoya306.html','moyamoya'],
 ['vascular-mimics306.html','vascular-mimics'],
 ['demyelination.html','demyelination'],
 ['brain-infections.html','infection'],
 ['brain-clinical299.html#encephalitis','encephalitis'],
 ['brain-tumors.html','tumor-primary'],
 ['brain-metastases-module.html','tumor-metastases'],
 ['after-treatment.html','tumor-followup'],
 ['brain-mimics331.html','tumor-mimics'],
 ['brain-tumor-cases.html','tumor-gallery'],
 ['brain-clinical299.html#tumor-adult','tumor-adult'],
 ['brain-clinical299.html#tumor-other','tumor-other']
]);
// All main rows share the silhouette and stroke used by the brain menu.
const rowPaths19={
 'breast-mri':['#7fdaca','M9 25Q18 12 33 16Q43 17 38 31Q24 41 9 25ZM18 23a5 5 0 1 0 10 0a5 5 0 1 0-10 0M31 23l4 3m-5 3 2 3'],
 'breast-real':['#a8c6ff','M8 12h32v24H8ZM13 18h3m-3 6h3m-3 6h3M22 22a6 6 0 1 0 12 0a6 6 0 1 0-12 0'],
 'breast-bpe':['#f8a8c7','M7 26Q13 9 31 13Q43 18 38 30Q24 40 7 26ZM16 24h2m5-5h2m4 6h2m-9 4h2'],
 'breast-implants':['#b59cef','M8 27Q13 11 28 11Q43 11 40 28Q28 44 8 27ZM14 26Q20 13 31 17Q39 20 34 27Q25 34 14 26Z'],
 'breast-postop':['#ffbf82','M9 32L37 12M14 21l7 10m0-15 7 10m0-15 7 10'],
 'breast-mimics':['#76d9bf','M6 25a10 10 0 1 0 20 0a10 10 0 1 0-20 0M22 25a10 10 0 1 0 20 0a10 10 0 1 0-20 0'],
 'breast-staging':['#98b9ff','M8 9v30h32M14 32v-6h5v6m4 0V20h5v12m4 0V12h5v20'],
 'breast-response':['#8be4cc','M8 18a9 9 0 1 0 18 0a9 9 0 1 0-18 0M31 33a5 5 0 1 0 10 0a5 5 0 1 0-10 0M16 34h9l-4-4m4 4-4 4'],
 'breast-birads':['#ffd18a','M24 13Q16 7 7 11v25q9-4 17 2 8-6 17-2V11q-9-4-17 2v25M12 18h7m10 0h7M12 24h7m10 0h7'],
 'morton-neuroma':['#ffd676','M24 39V24M24 20L13 9M24 20L34 9M18 24a6 6 0 1 0 12 0a6 6 0 1 0-12 0'],
 'foot-nerves':['#ffda72','M23 8v16L12 34v6m11-16 12 10v6M23 24v16M13 10l10 8 10-8'],
 'foot-stress':['#f9ac86','M15 8v11l8 4-7 4v13M32 8v10l-8 4 8 6v12'],
 'foot-arthritis':['#eaa5b4','M12 8l2 10q10 5 20 0l2-10M12 40l2-10q10-5 20 0l2 10M7 22l5 3m29-3-5 3'],
 'bone-marrow':['#87d7ed','M16 9h16v30H16ZM21 14v20m6-20v20'],
 'bone-lesions':['#d2a4f6','M14 8q6 16 0 32M34 8q-6 16 0 32M19 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0']
};
function brainIcon(key) {
  const preset=rowPaths19[key];
  const [color,drawing] = preset?[preset[0],'<path d="'+preset[1]+'"/>']:(area==='bones' ? boneIcons[key] : area==='knee' ? kneeIcons[key] : area==='orbits' ? orbitsIcons[key] : area==='wrist' ? wristIcons[key] : area==='shoulder' ? shoulderIcons[key] : area==='male-pelvis' ? malePelvisIcons[key] : area==='female-pelvis' ? femalePelvisIcons[key] : undefined) ?? brainIcons[key];
  return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="12" fill="#101d2b"/><g color="'+color+'" fill="none" stroke="'+color+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+drawing+'</g></svg>');
}
const temporalBoneGroups = [
  {
    "title": "Нормальная анатомия",
    "description": "КТ с метками, МРТ нервов ВСП, водопровод преддверия",
    "urls": [
      "temporal-bone-ct.html",
      "temporal-bone-t1.html",
      "temporal-bone-fiesta.html",
      "temporal-bone-ciss.html",
      "facial-nerve-temporal.html#iac-mri-anatomy",
      "endolymphatic-sac-tumor.html#vestibular-aqueduct"
    ]
  },
  {
    "title": "Среднее ухо и инфекции",
    "description": "Холестеатома, послеоперационные изменения, мастоидит и петрозит",
    "urls": [
      "middle-ear-cholesteatoma.html#residual",
      "temporal-bone-infection.html"
    ]
  },
  {
    "title": "Лабиринт и верхушка пирамиды",
    "description": "Очаги, кровоизлияние, послеоперационные изменения",
    "urls": [
      "temporal-bone.html#labyrinth-lesion",
      "temporal-bone.html#labyrinth-high-t1",
      "temporal-bone.html#labyrinth-postop",
      "temporal-bone.html#petrous-apex",
      "endolymphatic-sac-tumor.html#sac-case"
    ]
  },
  {
    "title": "Внутренний слуховой проход и ММУ",
    "description": "Лицевой нерв, вестибулярная шваннома, сосудистые петли",
    "urls": [
      "temporal-bone-conflicts.html",
      "facial-nerve-temporal.html#geniculate-differential",
      "vestibular.html"
    ]
  },
  {
    "title": "Протоколы",
    "description": "МРТ ВСП и лабиринта · non-EPI DWI при холестеатоме",
    "urls": [
      "temporal-bone.html#protocol",
      "middle-ear-cholesteatoma.html#middle-ear-protocol"
    ]
  }
];
const menuExtras = [
  ['МР-навигатор головного мозга', 'Локализация, усиление, диффузия и сосудистые признаки', 'brain-oncology247.html', 'neuro302/navigator-icon.svg'],
  ['Имитаторы опухолей', 'Абсцесс, демиелинизация, ишемия, кровь и сосуды', 'brain-mimics331.html', 'menu-art/brain.webp'],
  ['Галерея опухолей', 'Опубликованные изображения по типам опухолей', 'brain-tumor-cases.html', 'neuro302/gallery-icon.svg']
].map(([title, description, url, thumb]) => ({ title, description, url, thumb, type: 'Клинический модуль' }));
const footGroups = [
  ...['foot-mri.html', 'ankle-ligaments.html', 'ankle-tendons.html', 'talar-olt.html',
    'ankle-impingement.html', 'heel-pain.html'].map(url => ({direct: true, urls: [url]})),
  {title: 'Стопа и смежные задачи', description: 'Нервы, костные изменения и воспаление', urls: [
    'morton-neuroma.html', 'foot-nerves.html', 'foot-stress.html', 'foot-arthritis.html',
    'bone-marrow.html?from=foot', 'bone-lesions.html?from=foot',
  ]},
];
const kneeGroups = [
  ...['knee-3d.html?set=vascular','knee-navigator.html','knee-mri.html','knee-navigator.html#scan','knee.html','knee.html#rampClassification335','knee.html#zipKnee'].map(url=>({direct:true,urls:[url]})),
  {icon:'lig',title:'Связки колена',description:'Крестообразные, коллатеральные и норма',urls:[
    'cruciate-ligaments.html','collateral-ligaments.html','ligaments.html']},
  {direct:true,urls:['acl-postop.html']},
  {direct:true,urls:['knee-tissues.html']},
  {direct:true,urls:['patella-atlas.html']},
  {icon:'joint',title:'Хрящ и субхондральная кость',description:'Дефекты хряща и субхондральные переломы',urls:['cartilage.html','knee-sif.html']},
  {direct:true,urls:['knee-bursae.html']},
  {icon:'bone',title:'Костный мозг и очаги',description:'Изменения сигнала и образования костей',urls:['bone-marrow.html?from=knee','bone-lesions.html?from=knee']},
  {direct:true,urls:['knee-nerves.html']},
  {direct:true,urls:['knee-arthritis.html']},
];
const kneePaths = {
 'knee-header':'M18 7v9q-12 14 4 9q16 5 6-10V7M13 30h20l-5 5v6M19 41v-6z',
 lig:'M12 9l21 30M19 9l20 28M35 9L12 39M29 9L7 37',
 joint:'M12 10q-4 17 12 12q16 5 12-12M10 28q14-4 28 0M11 33h26',
 bone:'M12 8a5 5 0 1 0-4 9l22 21a5 5 0 1 0 9-5a5 5 0 0 0-6-8L19 11a5 5 0 0 0-7-3Z',
 'knee-3d.html?set=vascular':'M24 7L7 16v16l17 9 17-9V16ZM7 16l17 9 17-9M24 25v16',
 'knee-navigator.html#scan':'M8 5h32v38H8ZM13 15h22M13 24h22M13 33h22M19 11v8M29 20v8M22 29v8',
 'knee-navigator.html':'M24 4a20 20 0 1 1-.1 0ZM32 15l-5 12-12 5 5-12Z',
 'knee-mri.html':'M8 16V8h8M32 8h8v8M40 32v8h-8M16 40H8v-8M14 24a10 10 0 1 0 20 0a10 10 0 1 0-20 0',
 'knee.html':'M20 9C-1 9 1 40 20 39Q8 24 20 9ZM28 9C49 9 47 40 28 39Q40 24 28 9Z',
 'knee.html#rampClassification335':'M8 31L31 17v14ZM37 10v28M21 11l9 1-3-5',
 'knee.html#zipKnee':'M8 30L36 12v18ZM14 26l17-4M36 17l6-8',
 'cruciate-ligaments.html':'M12 10l24 28M36 10L12 38M8 9h32M8 39h32',
 'collateral-ligaments.html':'M10 9v30M38 9v30M16 13v8h16v-8M16 35v-8h16v8',
 'ligaments.html':'M11 37L24 9l13 28M17 37L30 9',
 'acl-postop.html':'M11 37L36 10M8 31l9 9M30 7l10 9M16 25l7 7M24 17l7 7',
 'knee-tissues.html':'M17 5Q3 19 18 29L22 43M31 5Q45 19 30 29L26 43M21 7L22 25M27 7L26 25',
 'patella-atlas.html':'M13 15Q24 4 35 15Q37 33 24 40Q11 33 13 15ZM24 15v17',
 'cartilage.html':'M8 17Q24 26 40 17M8 23l10 3 4 8 5-7 13-4',
 'knee-sif.html':'M8 14h32M11 23q13-8 26 0M14 29l8-2 4 6 8-4',
 'knee-bursae.html':'M24 7Q0 37 24 40Q48 37 24 7ZM17 28q0 6 6 6',
 'bone-marrow.html?from=knee':'M15 8v32M33 8v32M20 12l8 8-8 8 8 8M28 12l-8 8 8 8-8 8',
 'bone-lesions.html?from=knee':'M14 8v32M34 8v32M19 24a5 6 0 1 0 10 0a5 6 0 1 0-10 0',
 'knee-nerves.html':'M22 7v17l-9 13M27 7v19l9 11M24 30v11M27 20l10-8',
 'knee-arthritis.html':'M9 19h30M9 29h30M20 9l4 4 4-4M20 39l4-4 4 4M8 24h6M34 24h6'
};
const kneeIcons=Object.fromEntries(Object.entries(kneePaths).map(([key,path],i)=>[key,[key==='knee-nerves.html'?'#ffda72':['#70d6ca','#92bcff','#f4ac87','#c6abff'][i%4],'<path d="'+path+'"/>']]));
const kneeSectionIcons=new Map(kneeGroups.flatMap(g=>g.urls.map(url=>[url,url])));
const bones = area === 'bones' && r ? boneMenu(r.items) : null;
// One compact row per destination, with secondary references folded.
const hipTopics=[{"url":"hip-findings.html#on","title":"Головка и шейка","description":"Остеонекроз, перелом, отёк и артроз","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-findings.html#cam","title":"Геометрия сустава","description":"Угол α и латеральное покрытие","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-findings.html#lab","title":"Губа и хрящ","description":"Циферблат, разрывы и дефекты","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-soft.html#med","title":"Фасетки и сумки","description":"Средняя и малая ягодичные мышцы","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-soft.html#ham","title":"Мышцы и энтезисы","description":"Хамстринги, приводящие и подвздошно-поясничная","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-soft.html#sci","title":"Ход нервов","description":"Уровень поражения и денервация","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-soft.html#ifi","title":"Седалищно-бедренный конфликт","description":"Квадратная мышца и два интервала","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-findings.html#syn","title":"Синовия и тела","description":"Выпот, инфекция, хондроматоз и опухоль","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-findings.html#trauma","title":"Травма","description":"Скрытый перелом и последствия вывиха","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-findings.html#post","title":"После операции","description":"Протез, остеолиз и перипротезный перелом","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"},{"url":"hip-findings.html#lesion","title":"Очаг в кости","description":"Матрикс, кортикальный слой и распространение","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical"}];
const spineAliases={"spine-guide.html#report":"многоуровневый шаблон протокол заключение Schizas Lee","spine-guide.html#postop":"послеоперационный позвоночник рецидив грыжи фиброз ликворея псевдоменингоцеле серома гематома спондилодисцит абсцесс декомпрессия кейдж винты металл спондилодез дискэктомия","spine-guide.html#tail":"S3 S4 сплетение эндометриоз арахноидит киста Тарлова фиксация дизрафизм нить эктазия","spine-guide.html#cord":"Миелопатия миелит РС NMOSD MOGAD инфаркт дуральная фистула сиринкс эпендимома менингиома шваннома","spine-guide.html#infection":"Спондилодисцит Modic I DWI коготь абсцесс спондилоартрит Andersson КПС после операции","spine-guide.html#stenosis":"Schizas, Lee, рецессусы, фасетки, киста, листез, липоматоз","spine-guide.html#neck":"C2–C8, отверстия, компрессия, миелопатия, Киари","spine-guide.html#chest":"Грыжи, оссификация, Шейерман, узлы Шморля","spine-guide.html#marrow":"Modic, гемангиома, метастаз, миелома, перелом","spine-guide.html#trauma":"AO Spine, связки, гематома, крестец","spine-guide.html#tumor":"SINS, ESCC, Bilsky, нестабильность","spine-guide.html#root":"грыжа корешок контакт компрессия L4 L5 S1 рецессус","spine-guide.html#cases":"протрузия экструзия секвестр трещина annular fissure экструзия секвестрация","spine-guide.html#cerv":"шея шейный краниовертебральный C1 C2 C5 C6 C7 C8","spine-guide.html#thor":"грудной Th грудь T6 T7 T8","spine-guide.html#lum":"поясница желтая связка конус конский хвост","spine-guide.html#count":"Castellvi сакрализация люмбализация нумерация протокол GE"};
const spineTopics=[{"url":"spine-guide.html#root","title":"Диск и корешок","description":"Уровень, сторона, зона и влияние на корешок","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"knee-navigator.html"},{"url":"spine-guide.html#stenosis","title":"Поясничный стеноз","description":"Schizas, Lee, рецессусы, фасетки, киста, листез, липоматоз","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"joint"},{"url":"spine-guide.html#cases","title":"МР-примеры дисков","description":"Форма, миграция и секвестрация","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"disc6"},{"url":"spine-guide.html#neck","title":"Шея · дегенеративные изменения","description":"C2–C8, отверстия, компрессия, миелопатия, Киари","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"neck6"},{"url":"spine-guide.html#chest","title":"Грудной отдел · патология","description":"Грыжи, оссификация, Шейерман, узлы Шморля","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"thor6"},{"url":"spine-guide.html#report","title":"Описание по уровням","description":"Поясница · стеноз и заключение","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"knee-navigator.html"},{"url":"spine-guide.html#postop","title":"После операции","description":"Диск и рубец, коллекции, фиксация","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"knee-arthritis.html"},{"url":"spine-guide.html#marrow","title":"Отёк и очаг в позвонке","description":"Modic, гемангиома, метастаз, миелома, перелом","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"bone"},{"url":"spine-guide.html#trauma","title":"Травма позвоночника","description":"AO Spine, связки, гематома, крестец","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"knee-sif.html"},{"url":"spine-guide.html#tumor","title":"Опухолевая компрессия","description":"SINS, ESCC, Bilsky, нестабильность","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"bone"},{"url":"spine-guide.html#infection","title":"Инфекция и воспаление","description":"Modic I, диск и пластинки","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"knee-arthritis.html"},{"url":"spine-guide.html#cord","title":"Очаг в спинном мозге","description":"Пять признаков и 15 подборок","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"knee-nerves.html"},{"url":"spine-guide.html#tail","title":"Конус и конский хвост","description":"Нить, оболочки, S3–S4 и сплетение","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"lig"},{"url":"spine-guide.html#cerv","title":"Шейный отдел","description":"C2–C7, переход C7–T1 и корешки","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"neck6"},{"url":"spine-guide.html#thor","title":"Грудной отдел","description":"T1–T12 и переход к пояснице","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"thor6"},{"url":"spine-guide.html#lum","title":"Поясничный отдел","description":"Нервы, связки, конус и конский хвост","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"knee-mri.html"},{"url":"spine-guide.html#count","title":"Нумерация и протокол","description":"Переходный позвонок и планирование на 1,5 Т","type":"КЛИНИЧЕСКИЙ МОДУЛЬ","contentKind":"clinical","icon":"knee-navigator.html#scan"}];
function jointMenu(id){
 if(!['spine','hip','elbow'].includes(id))return null;
 const groups=[],icons=new Map(),labels=new Map();
 const glyph=(key,path,color='#70d6ca')=>{
  brainIcons[key]=[color,'<path d="'+path+'"/>'];
 };
 glyph('elbow-header','M14 5v17a9 9 0 0 0 9 9h19M24 5v14l5 3h13M10 28q2 12 14 12h17');
 glyph('hip-header','M6 7q4 21 21 19M17 7a9 9 0 1 0 18 0ZM24 23l8 9v10M36 17l6 9v16');
 glyph('hip-head','M13 25a12 12 0 1 1 19-9l8 10v15M15 27l11 8v6M9 14q10-6 21 0','#f4ac87');
 glyph('hip-rim','M6 10q5 26 33 25M15 10a12 12 0 1 0 24 0ZM8 10l5 10 2-11Z','#c6abff');
 const legacy=['hip-impingement.html','osteonecrosis.html','hip-stress.html','hip-tendons.html','hip-nerves.html','hip-arthritis.html'];
 const row=(url,title,description,key,fold=false)=>{
  if(kneeIcons[key])brainIcons[key]=kneeIcons[key];
  icons.set(url,key);
  labels.set(url,{title,description});
  if(!fold&&!(id==='hip'&&legacy.includes(url)))groups.push({title,description,icon:key,urls:[url],direct:true});
 };
 if(id==='spine'){
  glyph('spine-header','M17 5l14 3-2 7-14-3zM15 19h15v8H15zM17 34l14-3 2 7-14 3zM8 9l7 1M7 23h8M9 39l9-2');
  glyph('disc6','M7 20Q7 6 24 6Q41 6 41 20L30 26Q25 37 19 26ZM11 29L24 42L37 29','#ffb591');
  glyph('neck6','M17 6Q34 16 22 42M25 5Q42 18 30 42M10 15l9 1M10 24h10M10 35l8-2','#a9c5ff');
  glyph('thor6','M24 5v38M19 11Q4 14 8 24M29 11q15 3 11 13M19 22Q7 25 11 35M29 22q12 3 8 13','#b5a3f7');
  for(const t of spineTopics)row(t.url,t.title,t.description,t.icon);
  for(const [url,t,desc,key] of [
   ['schizas.html','Стеноз · Schizas','Центральный канал поясницы','joint'],
   ['spinal-cord.html','Атлас миелопатий','Полные серии и алгоритм','knee-nerves.html'],
   ['spinal-infection.html','Атлас инфекции','Дифференциальные таблицы и протокол','knee-arthritis.html'],
   ['spine-stress.html','Переломы','Позвонки и крестец','knee-sif.html'],
   ['dural-av-fistula.html?branch=spine','Дуральная АВ-фистула','Венозная миелопатия','knee-nerves.html'],
   ['tethered-cord.html','Конус и оболочки','Фиксация и дуральная эктазия','lig']
  ])row(url,t,desc,key);
  for(const [title,description,icon,items] of [
   ['Атлас и классификации','Полные серии, Lee и Castellvi','knee-mri.html',[['spine-mri.html','МРТ поясницы','Все пять серий','knee-mri.html'],['disc-nerve.html','Диски и отверстия','Схемы и шкала Lee','disc6'],['castellvi.html','Castellvi','Переходный позвонок','bone']]],
   ['Кости и смежные области','Костный мозг, крестец и КПС','bone',[['bone-marrow.html?from=spine','Костный мозг','Отёк и замещение','bone-marrow.html?from=knee'],['bone-lesions.html?from=spine','Очаговые изменения','Матрикс и агрессивность','bone-lesions.html?from=knee'],['sacroiliitis.html?from=spine','Сакроилиит','КПС и имитаторы','joint'],['pilonidal-sinus.html?from=spine','Эпителиальный копчиковый ход','Пилонидальная киста','knee-bursae.html']]]
  ]){items.forEach(v=>row(...v,true));groups.push({title,description,icon,urls:items.map(v=>v[0])})}
  return {groups,icons,labels};
 }
 row(id+'-mri.html','МР-анатомия','Срезы и ориентиры в трёх плоскостях','knee-mri.html');
 if(id==='elbow'){
  row('elbow-clinical.html','Травмы и заболевания локтя','Связки, сухожилия, хрящ и синовия','elbow-header');
  row('biceps-elbow.html?from=elbow','Дистальное сухожилие бицепса','Пучки, прикрепление и разрывы','knee-tissues.html');
 }else{
  row('hip-mri.html?set=vascular','3D-анатомия','Сосуды и пространственные ориентиры','knee-3d.html?set=vascular');
  hipTopics.forEach((v,i)=>row(v.url,v.title,v.description,['hip-head','knee-navigator.html','hip-rim','knee-bursae.html','knee-tissues.html','knee-nerves.html','knee-sif.html','knee-arthritis.html','knee-sif.html','acl-postop.html','bone-lesions.html?from=knee'][i]));
  row('hip-impingement.html','Импинджмент','Внутри- и внесуставные конфликты','hip-rim');
  row('osteonecrosis.html','Остеонекроз','Головка бедренной кости','hip-head');
  row('hip-stress.html','Стрессовые повреждения','Отёк кости и линия перелома','knee-sif.html');
  row('hip-tendons.html','Сухожилия и сумки','Ягодичные мышцы и большой вертел','knee-tissues.html');
 }
 row(id+'-nerves.html','Туннельные невропатии','Уровень компрессии и денервация','knee-nerves.html');
 row(id+'-arthritis.html','Воспалительные изменения',id==='hip'?'Синовия, сумки и энтезисы':'Суставы локтя, энтезисы и локтевая сумка','knee-arthritis.html');
 if(id==='hip')groups.push({title:'Дополнительные разборы',description:'Стадии остеонекроза, клинические серии и невропатии',icon:'hip-header',urls:legacy});
 const marrow='bone-marrow.html?from='+id,lesions='bone-lesions.html?from='+id;
 row(marrow,'Костный мозг','Отёк, реконверсия и замещение','bone-marrow.html?from=knee',true);
 row(lesions,'Очаговые образования костей','Матрикс и признаки агрессивности','bone-lesions.html?from=knee',true);
 groups.push({title:'Справочники по костям',description:'Костный мозг и очаговые образования',icon:'bone-marrow.html?from=knee',urls:[marrow,lesions]});
 return {groups,icons,labels};
}
const compact419={
 abdomen:[
 ['abdomen-mri','МРТ · нормальная анатомия','71 срез · T1, T2 SPIR и маски почек','срезы'],
 ['abdomen-mri.html?layers=spaces&slice=16','Фасции и пространства','Нативные срезы T2 · брюшина и брыжейки','зоны'],
 ['liver','Печень','Очаги, диффузные изменения, LI-RADS','печень'],
 ['biliary-mrcp','Жёлчный пузырь и протоки · МРХПГ','Стриктура, обструкция, ПСХ','ход'],
 ['pancreas','Поджелудочная железа','Кисты, IPMN, солидные очаги, панкреатит','железа'],
 ['kidneys','Почки','Bosniak и солидные образования','почка'],
 ['adrenals','Надпочечники','Аденома, кровоизлияние, другие очаги','узел'],
 ['spleen','Селезёнка','Очаговые и диффузные изменения','орган'],
 ['retroperitoneum','Забрюшинное пространство','Локализация образования','зоны'],
 ['bowel79.html#implants79','Брюшина · импланты и PCI','Асцит, диссеминация, карта 13 областей','зоны'],
 ['bowel79.html#crohn79','Кишечник · МР-энтерография','Болезнь Крона, стриктура, непроходимость','кишка'],
 ['bowel79.html#vessels79','Мезентериальные сосуды','ВБА, ВБВ, тромбоз и ишемия','сосуды'],
 ['abdomen-ct','КТ · нормальная анатомия','Срезы и ориентиры','срезы']],
 'face-neck':[
 ['neck-spaces','Пространства шеи','Откуда исходит образование','зоны'],
 ['neck-nodes','Лимфоузлы шеи','Уровни и подозрительные признаки','узел'],
 ['salivary-glands','Слюнные железы','Очаги и имитаторы','железа'],
 ['face-neck-mri','МРТ · нормальная анатомия','Лицо, шея и лимфатические узлы','срезы'],
 ['orbits-optic','Зрительные нервы','Орбиты и зрительный путь','ход'],
 ['region.html?area=orbits','Атлас орбит','Диагностические разделы','орган'],
 ['region.html?area=temporal-bone','Височная кость','Полное меню','кость'],
 ['temporal-bone-ct','КТ височной кости','Норма','срезы',1],
 ['middle-ear-cholesteatoma','Холестеатома после операции','Среднее ухо','кость',1],
 ['temporal-bone','Внутреннее ухо','Верхушка пирамиды','орган',1],
 ['facial-nerve-temporal','Лицевой нерв','Интратемпоральный ход','ход',1],
 ['endolymphatic-sac-tumor','Опухоль эндолимфатического мешка','','узел',1]]
};
for(const id of ['upper-limb','lower-limb']){
 const lower=id==='lower-limb';
 compact419[id]=[
 [id+'-mri','МРТ · нормальная анатомия',lower?'Бедро, голень и стопа':'Плечо, предплечье и кисть','срезы'],
 ['tunnel-neuropathies','Туннельные невропатии','Ход нерва, компрессия, денервация','ход'],
 ...(lower?[['stress-fractures','Стрессовые переломы','Усталостные и недостаточностные','кость']]:[]),
 ['soft-tissue-tumors','Опухоли мягких тканей','Локализация и структура','узел'],
 ['bone-marrow','Костный мозг','Распределение изменений сигнала','кость'],
 ['bone-lesions','Очаги в костях','Матрикс и агрессивность','зоны']];
}
function organMenu(region){
 const spec=compact419[region?.id];if(!spec)return null;
 const paths={
 'печень':'M6 17Q13 7 28 12L42 16Q40 26 26 25L16 35Q6 39 6 30ZM24 12L21 28',
 'железа':'M5 26Q3 14 17 20Q27 21 37 14Q46 12 41 23Q35 29 22 28Q10 40 5 26ZM11 26L35 21',
 'почка':'M26 8C8 3 4 35 19 39Q31 42 27 30Q22 23 30 20Q37 12 26 8ZM27 23Q36 24 35 40',
 'зоны':'M8 11H40V37H8ZM8 24H40M24 11V37M13 18H19M30 30H35',
 'срезы':'M5 17L24 7L43 17L24 27ZM6 24L24 34L42 24M6 31L24 41L42 31',
 'кость':'M10 19C1 15 9 2 15 10C21 3 28 12 21 17L31 28C39 20 47 33 39 36C41 44 29 46 27 37Z',
 'ход':'M20 6Q16 18 24 24L24 42M27 6Q23 15 30 20L30 42M22 24L9 34M30 26L40 17',
 'узел':'M12 14A8 7 0 1 0 28 14A8 7 0 1 0 12 14M20 32A9 7 0 1 0 38 32A9 7 0 1 0 20 32',
 'кишка':'M8 33V14Q8 7 15 7H34Q41 7 41 14V30Q41 37 34 37H27V43M16 15H30Q36 15 32 21H17Q11 21 15 27H32M17 33H21',
 'сосуды':'M21 5V43M27 5V43M21 13L7 21M27 15L41 23M21 26L9 36M27 28L39 37',
 'орган':'M11 35Q5 23 16 11Q28 1 37 14Q42 22 32 28Q24 31 22 38Q15 44 11 35Z'};
 const icons=new Map(),labels=new Map(),groups=[],fold=[];
 for(const [name,title,description,key,sub] of spec){
  const item=region.items.find(i=>i.url===name||i.url.split('.html')[0]===name);
  if(!item)continue;
  const url=item.url,icon='org-'+key;
  brainIcons[icon]=[['#81daca','#acbafe','#edb988'][Object.keys(paths).indexOf(key)%3],'<path d="'+paths[key]+'"/>'];
  icons.set(url,icon);labels.set(url,{title,description});
  if(sub)fold.push(url);else groups.push({title,description,icon,urls:[url],direct:true});
 }
 if(fold.length)groups.push({title:'Височная кость · быстрые переходы',description:'КТ, ухо, лицевой нерв',icon:'org-кость',urls:fold});
 brainIcons[region.id+'-header']=brainIcons[groups[0].icon];
 return {groups,icons,labels};
}

// The common pelvic entry retains the original URLs, without a sex-specific origin.
const pelvicTasks=[
 ['Прямая кишка','Стадирование и оценка ответа','rectum-primary',['rectal-cancer','rectal-post-treatment']],
 ['Перианальная область','Сфинктеры, свищевые ходы и ЭКХ','perianal-anatomy',['perianal-mri','pilonidal-sinus']],
 ['Мочевой пузырь и уретра','Анатомия и VI-RADS','bladder',['bladder-urethra','virads']],
 ['Анатомия и пространства','Мужской и женский таз, фасции, пресакральная область','fascia',['female-pelvis-mri','male-pelvis-mri','peritoneum-spaces','presacral-masses']],
 ['Матка и придатки','Миометрий, эндометрий, шейка, яичники и тазовое дно','ovary',['fibroids','adenomyosis','endometriosis','orads-mri','endometrial-cancer','cervical-cancer','mullerian-anomalies','pelvic-prolapse']],
 ['Простата и мошонка','PI-RADS, PI-RR, яичко и придаток','pirads',['prostate-cancer','prostate-recurrence','testis-benign']],
 ['Кости таза и КПС','Переломы, сакроилиит и очаги костного мозга','marrow',['pelvis-stress','sacroiliitis','bone-marrow','bone-lesions']]
];
function sharedMenu(region){
 if(region?.id==='pelvis'){
  const paths=new Map(region.items.map(i=>[i.url.split('.html')[0],i.url]));
  const groups=pelvicTasks.map(([title,description,icon,keys])=>({title,description,icon,urls:keys.map(k=>paths.get(k)).filter(Boolean)}));
  const icons=new Map([...femalePelvisSectionIcons,...malePelvisSectionIcons]);
  for(const key of new Set([...icons.values(),...groups.map(g=>g.icon)])){
   brainIcons['shared-'+key]=malePelvisIcons[key]||femalePelvisIcons[key]||brainIcons.reference;
  }
  for(const g of groups)g.icon='shared-'+g.icon;
  for(const [url,key] of icons)icons.set(url,'shared-'+key);
  brainIcons['pelvis-header']=brainIcons['shared-fascia'];
  return {groups,icons,labels:new Map()};
 }
 if(region?.id==='temporal-bone'){
  brainIcons['temporal-bone-header']=['#8de1cc','<path d="M12 20a13 13 0 1 1 24 7l-6 7q-2 9-9 7t-5-10M18 20a7 7 0 1 1 12 5l-6 6M18 20q10 0 5 6"/>'];
  const keys=['temporal-bone-header','infection','temporal-bone-header','nerve','reference'];
  const icons=new Map();
  const drawings=[['ct','temporal-bone-header','nerve','cube','nerve','csf'],['cyst','infection'],['tumor','sah','tumor-followup','ct','tumor-primary'],['vessel','nerve','tumor'],['reference','hypoxia']];
  const groups=temporalBoneGroups.map((g,i)=>{
   g.urls.forEach((url,j)=>icons.set(url,drawings[i][j]));
   return {...g,icon:keys[i]};
  });
  return {groups,icons,labels:new Map()};
 }
}
const joint=sharedMenu(r)||organMenu(r)||jointMenu(area);
const groupedMenu = joint ? joint.groups : area==='breast' ? [] : bones ? bones.groups : area === 'orbits' ? orbitsGroups : area === 'brain' ? brainGroups : area === 'wrist' ? wristGroups : area === 'shoulder' ? shoulderGroups : area === 'male-pelvis' ? malePelvisGroups : area === 'female-pelvis' ? femalePelvisGroups : area === 'foot' ? footGroups : area === 'knee' ? kneeGroups : null;
const groupedItems = r ? [...new Map([...r.items, ...(area==='hip'?hipTopics:area==='spine'?spineTopics:[]), ...(area === 'brain' ? menuExtras : [])].map(item => [item.url, item])).values()] : [];
const illustratedMenu = !!joint || ['brain','shoulder','male-pelvis','female-pelvis','wrist','orbits','knee','bones'].includes(area);
const menuStateKey = 'mriatlas-'+area+'-menu-v1';
const menuIcon = key => brainIcon(key);
const menuSectionIcons = joint ? joint.icons : bones ? bones.icons : area==='knee' ? kneeSectionIcons : area==='orbits' ? orbitsSectionIcons : area==='wrist' ? wristSectionIcons : area==='shoulder' ? shoulderSectionIcons : area==='male-pelvis' ? malePelvisSectionIcons : area==='female-pelvis' ? femalePelvisSectionIcons : sectionMenuIcons;
const openGroups = new Set();
if(r) try {
  const saved=JSON.parse(sessionStorage.getItem(menuStateKey)||'{}');
  if(typeof saved.term==='string') search.value=saved.term;
  for(const title of Array.isArray(saved.groups)?saved.groups:[]) openGroups.add(title);
} catch {}
function saveBrainMenu(){
  if(r) try{sessionStorage.setItem(menuStateKey,JSON.stringify({term:search.value,groups:[...openGroups]}));}catch{}
}

function brainRow(tag, {title, description, thumb, url}) {
  const labelOverride=joint?.labels.get(url);
  if(labelOverride)({title,description}=labelOverride);
  const row = document.createElement(tag);
  row.className = 'brainRow';
  if (url) {
    row.href = area === 'male-pelvis' ? withMalePelvisOrigin(url) :
      area === 'female-pelvis' ? withFemalePelvisOrigin(url) : url;
  }
  const icon = document.createElement('img');
  const sectionIcon = area==='shoulder'&&url==='shoulder-visibility.html'?'brain-header':illustratedMenu ? menuSectionIcons.get(url) : undefined;
  const name=url?.split(/[?#]/)[0].replace(/\.html$/,'');
  icon.src = sectionIcon ? brainIcon(sectionIcon) :
    (area==='breast'||area==='foot')&&rowPaths19[name]?brainIcon(name):thumb;
  icon.alt = '';
  icon.loading = 'lazy';
  const text = document.createElement('span');
  text.className = 'brainRowText';
  const label = document.createElement('span');
  label.className = 'brainRowTitle';
  label.textContent = area === 'female-pelvis' && url === 'perianal-mri.html' ? 'Перианальная анатомия · мужская серия для сравнения' : title;
  const subtitle = document.createElement('span');
  subtitle.className = 'brainRowDescription';
  subtitle.textContent = description;
  const chevron = document.createElement('span');
  chevron.className = 'brainRowChevron';
  chevron.setAttribute('aria-hidden', 'true');
  text.append(label, subtitle);
  row.append(icon, text, chevron);
  return row;
}

if (bones) {
  const style = document.createElement('style');
  style.textContent = `
    #cards.bonesCompact { gap:7px; grid-template-columns:minmax(0,1fr) }
    #cards.bonesCompact .brainRow { display:grid; grid-template-columns:34px minmax(0,1fr) 12px; align-items:center; gap:9px; min-height:50px; padding:7px 11px; box-sizing:border-box; border-radius:14px }
    #cards.bonesCompact .brainRow img { width:34px; height:34px; padding:2px; box-sizing:border-box }
    #cards.bonesCompact .brainRowTitle { font-size:15px; line-height:1.22; overflow-wrap:anywhere }
    #cards.bonesCompact .brainRowDescription { font-size:12px; line-height:1.3; margin-top:3px }
    #cards.bonesCompact .brainRowDescription:empty { display:none }
    #cards.bonesCompact .boneShortcuts { display:grid; grid-template-columns:1fr 1fr; gap:7px }
    #cards.bonesCompact [data-glyph19]::before{content:'';display:inline-block;width:21px;height:21px;background:var(--glyph19) center/contain no-repeat;margin-right:4px;vertical-align:middle}
    #cards.bonesCompact .boneShortcuts .brainRow { display:flex; justify-content:center; padding:6px; min-height:44px; text-align:center; color:#8ce4d6 }
    #cards.bonesCompact .boneShortcuts .brainRowTitle { font-size:13px; color:inherit }
    #cards.bonesCompact .boneShortcuts :is(img,.brainRowDescription,.brainRowChevron) { display:none }
  `;
  document.head.append(style);
}
function renderGroupedMenu() {
  document.body.classList.add('brainAreaMenu');
  host.classList.add('brainMenu');
  const term = search.value.trim();
  if (bones) {
    host.classList.add('bonesCompact');
    search.placeholder = 'Найти диагноз или признак';
    document.querySelector('#crumb').hidden = true;
    if (term) {
      const hits = [...new Map(clinicalQueries(term).flatMap(q=>bones.find(q)).map(i=>[i.url,i])).values()];
      count.textContent = String(hits.length);
      empty.hidden = hits.length > 0;
      host.append(...hits.map(item=>brainRow('a',item)));
      return;
    }
    count.textContent='';empty.hidden=true;
    if(work(host,brainRow,menuIcon,render))return;
    const bar = document.createElement('div');
    bar.className = 'boneShortcuts';
    bar.append(...bones.shortcuts.map(item=>brainRow('a',item)));
    host.append(bar);
  }
  const groupedUrls = new Set(groupedMenu.flatMap(group => group.urls));
  const query = term.toLocaleLowerCase('ru').replace(/ё/g,'е');
  const matchingGroups = illustratedMenu && query ? groupedMenu.filter(g=>g.title?.toLocaleLowerCase('ru').replace(/ё/g,'е').includes(query)) : [];
  const groupMatches = new Set(matchingGroups.flatMap(g=>g.urls));
  const variants=clinicalQueries(term);
  const results = groupedItems.filter(item => !term || variants.some(q=>matches(item,q) || (area==="spine" && spineAliases[item.url] && matches({...item,description:spineAliases[item.url]},q)) || (joint?.labels.has(item.url) && matches({...item,...joint.labels.get(item.url)},q))) || groupMatches.has(item.url))
    .filter(item=>area!=='orbits'||!item.url.startsWith('orbits-optic.html'));
  const byUrl = new Map(results.map(item => [item.url, item]));
  if (illustratedMenu && !bones) document.querySelector('#regionDescription').textContent = joint ? 'МР-анатомия и клинические разборы' : area==='knee' ? '3D-ракурсы, МР-анатомия и клинические разборы' : ['male-pelvis','female-pelvis'].includes(area) ? 'МР-анатомия, лимфоузлы и клиническая диагностика' : 'МР-анатомия, диагностический навигатор и клинические модули';
  document.querySelector('#crumb').hidden = true;
  if (!bones) search.placeholder = 'Найти тему в разделе';
  count.textContent = term ? String(results.length) : '';
  empty.hidden = results.length > 0;

  for (const { title, description, urls, direct, icon } of groupedMenu) {
    const items = urls.map(url => byUrl.get(url)).filter(Boolean);
    if (!items.length) continue;
    if (direct || (term && items.length === 1)) {
      host.append(brainRow('a', {...items[0], ...(illustratedMenu && icon ? {thumb:menuIcon(icon), ...(direct && title ? {title,description} : {})} : {})}));
      continue;
    }
    const details = document.createElement('details');
    details.open = Boolean(term) || openGroups.has(title);
    details.addEventListener('toggle', () => {
      if (term || !details.isConnected) return;
      if (details.open) openGroups.add(title);
      else openGroups.delete(title);
      saveBrainMenu();
    });
    const summary = brainRow('summary', { title, thumb: illustratedMenu && icon ? menuIcon(icon) : items[0].thumb, description });
    // The native toggle event is asynchronous: persist the user's click before
    // a quick search replaces this <details> node.
    if(illustratedMenu)summary.addEventListener('click',()=>{
      if(term)return;
      if(details.open)openGroups.delete(title);else openGroups.add(title);
      saveBrainMenu();
    });
    const children = document.createElement('div');
    children.className = 'brainChildren';
    children.append(...items.map(item => brainRow('a', item)));
    details.append(summary, children);
    host.append(details);
  }
  if (bones) {
    const hint = document.createElement('small');
    hint.textContent = 'Прежние темы доступны по названию или по слову «архив».';
    host.append(hint);
    return;
  }
  host.append(...results.filter(item => !groupedUrls.has(item.url)).map(item => brainRow('a', item)));
  if(area==='breast'&&!term){search.placeholder='Диагноз, признак, NME…';breastHome(host)}
  if(area==='brain'&&!term){search.placeholder='Киари, ограничение диффузии, НТГ…';brainHome(host)}
  if(area==='orbits'&&!term){search.placeholder='Неврит, ретробульбарное образование…';orbitHome(host)}
  if(area==='female-pelvis'&&!term){search.placeholder='Узел миометрия, высокий T1, параметрий…';pelvicHome(host,true)}
  if(area==='male-pelvis'&&!term){search.placeholder='PI-RADS, ложе, свищ, VI-RADS…';pelvicHome(host)}
  if(area==='wrist'&&!term){search.placeholder='TFCC, локтевая боль, фовеа…';wristHome(host)}
  if(area==='shoulder'&&!term){search.placeholder='Bankart, киста, отёк подостной…';shoulderHome(host)}
  if(area==='foot'&&!term){search.placeholder='Диагноз или признак…';ankleMenu(host,brainRow)}
  if(area==='knee'&&!term){search.placeholder='Корень, ПКС, отёк, SIFK…';kneeHome(host)}
}
if(r){
 const header=document.querySelector('.menuHeader'),brand=header?.querySelector('.appBrand');
 const heading=document.getElementById('heading');
 if(brand&&heading){
  document.body.classList.add('compactRegion18');
  brand.replaceWith(heading);
  const css=document.createElement('style');
  css.textContent=`
  #cards details .brainRow{min-height:74px!important;padding:10px 12px!important;grid-template-columns:42px minmax(0,1fr) 14px!important}
  #cards details .brainRowTitle{font-size:17px!important;line-height:1.24!important}
  #cards details .brainRowDescription{font-size:14px!important;line-height:1.32!important}
  #cards details .brainRow>img,#cards details .brainRow>svg{width:40px!important;height:40px!important}
  #cards [data-repeat21]{display:none!important}
  .pelvisSwitch21{display:flex;gap:6px;grid-column:1/-1}
  .pelvisSwitch21 a{display:grid;place-items:center;min-height:44px;flex:1;background:#16323d;border:1px solid #32665f;color:#a6eee0;font:600 14px system-ui;text-decoration:none;border-radius:10px}
  #cards .consoleRoutes:not(:has(details:not([data-repeat21]))){display:none}
  .compactRegion18 .menuHeader{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:52px;padding:4px 12px}
  .compactRegion18 .menuHeader .backPill{min-height:44px;min-width:44px;box-sizing:border-box;justify-content:center}
  .compactRegion18 .menuHeader .backPill span{display:none}
  .compactRegion18 #heading{flex:1;min-width:0;margin:0;text-align:center;font:700 clamp(16px,5vw,21px)/1.15 system-ui;overflow-wrap:anywhere}
  .compactRegion18 .regionHeading,.compactRegion18 .sectionLine:has(#sectionCount:empty),.compactRegion18 .areaMatches:empty{display:none}
  .compactRegion18 .menuMain{padding-top:6px}
  #cards [data-glyph19]::before{content:'';display:inline-block;background:var(--glyph19) center/contain no-repeat;width:21px;height:21px;flex:0 0 21px;margin-right:5px;vertical-align:middle}
  #cards .consoleRoutes [data-glyph19]:not(summary){padding-left:8px}
  #cards .atlasQuick.menu19 .qGrid svg{width:25px;height:25px}
  #cards .brainRow>img{width:44px;height:44px;object-fit:contain;border-radius:11px}
  .compactRegion18 #breastSchool a[data-glyph19]{flex-direction:row!important;line-height:1.25}
  .compactRegion18 .menuMain>.areaShortcuts [data-glyph19]::before{content:'';display:inline-block;vertical-align:middle;width:20px;height:20px;margin-right:4px;background:var(--glyph19) center/contain no-repeat}
  .compactRegion18 .moduleSearch{margin:0 0 5px;min-height:44px}
  .compactRegion18 .areaShortcuts{margin:0 0 4px;gap:4px}
  .compactRegion18 .areaShortcuts button{flex:1 1 auto;padding:5px;font-size:13px}
  .compactRegion18 #cards .consoleRoutes{margin:0;gap:4px}
  .compactRegion18 #cards .consoleRoutes summary{display:flex;align-items:center;padding:5px 8px;line-height:1.2}
  .compactRegion18 #cards .consoleRoutes summary::after{content:'＋';color:#88c9bf;margin-left:auto}
  .compactRegion18 #cards .consoleRoutes details[open] summary::after{content:'−'}
  .compactRegion18 #cards .consoleRoutes details{min-width:0}
  .compactRegion18 .atlasQuick .qGrid>*{min-height:60px;padding:4px;gap:2px;line-height:1.15}
  .compactRegion18 .atlasQuick .qGrid svg{width:21px;height:21px}
  .compactRegion18 .atlasQuick :is(.fpDirect,.kTop,#breastSchool) a{min-height:44px!important;display:flex!important;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;padding:5px!important;font-size:13px!important}
  .compactRegion18 .atlasQuick :is(.fpDirect,.kTop,#breastSchool) small{display:none!important}
  .compactRegion18 #breastSchool a:last-child{justify-content:flex-start;padding-inline:12px!important}
  .compactRegion18 .atlasQuick :is(.fpDirect,.kTop,#breastSchool){margin-bottom:0!important}
  @media(max-width:359px){
    .compactRegion18 #cards .consoleRoutes details:first-child:nth-last-child(odd){flex-basis:100%}
    .compactRegion18 #cards .consoleRoutes summary{padding-inline:5px;font-size:12px}
    .compactRegion18 #cards .atlasQuick .qGrid>*{padding-inline:2px}
    .compactRegion18 #cards #breastSchool a{padding-inline:4px!important}
  }
  @media(min-width:700px){
    .compactRegion18 #cards .consoleRoutes details{flex:1 1 20%}
    .compactRegion18 #cards .consoleRoutes details[open]{flex-basis:100%}
  }`;
  document.head.append(css);
 }
}

import {mountGuide} from './guide-panel419.js';
if(r)mountGuide(document.querySelector('#moduleSearch').closest('label')||host.previousElementSibling,area);
if(r)installFindingPicker(search,host.previousElementSibling,area);
const directSearch=r&&!bones?regionalSearch(r,groupedItems,search,host):null;
// Keep links bound to the catalogue, including the original return parameters.
const quickPaths=[
 "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
 "M4 3q14 6 8 18M20 3l-8 9M6 17l6-5",
 "M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4",
 "M12 2Q5 11 5 15a7 7 0 1 0 14 0Q19 11 12 2Z",
 "M9 5a3 3 0 1 0-4 4l10 10a3 3 0 1 0 4-4L9 5Z",
 "M12 3v18M3 12h18M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0",
 "M3 12h5l3-7 3 14 3-7h4",
 "M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10",
 "M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14",
 "M3 5h18M3 12h18M3 19h18M8 3v18",
 "M5 3h14v18H5zM8 8h8M8 12h8M8 16h5",
];
const regionalRoutes={
 pelvis:[
  ['Ход в перианальной клетчатке','perianal-mri.html','pilonidal-sinus.html?from=pelvis'],
  ['Ткань за мышечным слоем прямой кишки','rectal-cancer.html','rectal-post-treatment.html'],
  ['Стенка пузыря','bladder-urethra.html','virads.html'],
  ['Узел матки','fibroids.html','adenomyosis.html'],
  ['Простата','prostate-cancer.html','prostate-recurrence.html'],
  ['КПС и кости','sacroiliitis.html?from=pelvis','pelvis-stress.html','bone-marrow.html?from=pelvis','bone-lesions.html?from=pelvis']
 ],
 'temporal-bone':[
  ["Очаг в ВСП","vestibular.html","facial-nerve-temporal.html#iac-mri-anatomy","temporal-bone-conflicts.html"],
  ["Лабиринт","temporal-bone.html#labyrinth-lesion","temporal-bone.html#labyrinth-high-t1","temporal-bone.html#labyrinth-postop","temporal-bone-ciss.html"],
  ["Верхушка пирамиды","temporal-bone.html#petrous-apex","temporal-bone-infection.html"],
  ["Среднее ухо","middle-ear-cholesteatoma.html#residual","temporal-bone-infection.html","middle-ear-cholesteatoma.html#middle-ear-protocol"],
  ["Лицевой нерв","facial-nerve-temporal.html#geniculate-differential","temporal-bone-conflicts.html","facial-nerve-temporal.html#iac-mri-anatomy"],
  ["Водопровод","endolymphatic-sac-tumor.html#vestibular-aqueduct","endolymphatic-sac-tumor.html#sac-case"],
  ["После операции","middle-ear-cholesteatoma.html#residual","temporal-bone.html#labyrinth-postop"],
  ["Норма","temporal-bone-ct.html","temporal-bone-t1.html","temporal-bone-fiesta.html","temporal-bone-ciss.html"],
  ["Протоколы","temporal-bone.html#protocol","middle-ear-cholesteatoma.html#middle-ear-protocol"]
 ],
 'spine':[
  ["Корешок","spine-guide.html#root"],
  ["Стеноз","spine-guide.html#stenosis","schizas.html","disc-nerve.html"],
  ["После операции","spine-guide.html#postop","spine-guide.html#report","spine-guide.html#infection"],
  ["Конус и S3–S4","spine-guide.html#tail","tethered-cord.html"],
  ["Спинной мозг","spine-guide.html#cord","spinal-cord.html","tethered-cord.html","dural-av-fistula.html?branch=spine"],
  ["Отёк позвонка","spine-guide.html#infection","spine-guide.html#marrow","spine-guide.html#trauma","spine-stress.html","spinal-infection.html","bone-marrow.html?from=spine"],
  ["Очаг в кости","spine-guide.html#tumor","spine-guide.html#marrow","bone-lesions.html?from=spine","bone-marrow.html?from=spine"],
  ["Крестец и КПС","sacroiliitis.html?from=spine","castellvi.html","pilonidal-sinus.html?from=spine"],
  ["Инфекция","spinal-infection.html"],
  ["Форма диска","spine-guide.html#cases"],
  ["Норма","spine-guide.html#cerv","spine-guide.html#thor","spine-guide.html#lum","spine-guide.html#count"]
 ],
 'face-neck':[
  ["Узел на шее","neck-nodes.html","neck-spaces.html"],
  ["Слюнная железа","salivary-glands.html"],
  ["Масса шеи","neck-spaces.html","neck-nodes.html","salivary-glands.html"],
  ["Орбита","region.html?area=orbits","orbits-optic.html"],
  ["Височная кость","region.html?area=temporal-bone","middle-ear-cholesteatoma.html","temporal-bone.html","facial-nerve-temporal.html","endolymphatic-sac-tumor.html"],
  ["Норма","face-neck-mri.html","temporal-bone-ct.html"]
 ],
 'elbow':[],
 'hip':[],
 'abdomen':[
  ["Норма на МРТ","abdomen-mri.html"],
  ["Очаг печени","liver.html"],
  ["Протоки","biliary-mrcp.html","pancreas.html"],
  ["Очаг в ПЖ","pancreas.html"],
  ["Селезёнка","spleen.html"],
  ["Очаг в почке","kidneys.html"],
  ["Надпочечник","adrenals.html"],
  ["За брюшиной","retroperitoneum.html","adrenals.html","kidneys.html"],
  ["Брюшина","peritoneum-spaces.html","bowel79.html#implants79","retroperitoneum.html"],
  ["Кишечник","bowel79.html#crohn79","bowel79.html#vessels79"],
  ["Норма на КТ","abdomen-ct.html"]
 ],
 'upper-limb':[
  ["Мягкие ткани","soft-tissue-tumors.html"],
  ["Нерв","tunnel-neuropathies.html?from=upper-limb"],
  ["Очаг в кости","bone-lesions.html?from=upper-limb"],
  ["Костный мозг","bone-marrow.html?from=upper-limb"],
  ["Норма","upper-limb-mri.html"]
 ],
 'lower-limb':[
  ["Мягкие ткани","soft-tissue-tumors.html"],
  ["Нерв","tunnel-neuropathies.html?from=lower-limb"],
  ["Очаг в кости","bone-lesions.html?from=lower-limb"],
  ["Отёк кости","bone-marrow.html?from=lower-limb","stress-fractures.html?from=lower-limb"],
  ["Норма","lower-limb-mri.html"]
 ]
};
// The first line describes the observation. The second keeps the destination visible.
const findingLabels={
 'vestibular.html':'Узел в проходе или мостомозжечковом углу',
 'temporal-bone-conflicts.html':'Петля сосуда у нерва',
 'facial-nerve-temporal.html':'Утолщение по ходу лицевого нерва',
 'temporal-bone-infection.html':'Воспаление или жидкость в ячейках',
 'temporal-bone.html#labyrinth-lesion':'Узел внутри лабиринта',
 'temporal-bone.html#labyrinth-high-t1':'Высокий T1 до контрастирования',
 'middle-ear-cholesteatoma.html#residual':'Подозрение на остаточную ткань',
 'disc-nerve.html':'Выпячивание диска или контакт с корешком',
 'schizas.html':'Сужен центральный канал',
 'tethered-cord.html':'Низкое положение конуса',
 'spinal-cord.html':'Очаг или изменение сигнала спинного мозга',
 'dural-av-fistula.html':'Расширенные сосуды вокруг спинного мозга',
 'spinal-infection.html':'Изменены диск и замыкательные пластинки',
 'spine-stress.html':'Снижение высоты или линия перелома',
 'sacroiliitis.html':'Субхондральный отёк у КПС',
 'castellvi.html':'Переходный позвонок',
 'pilonidal-sinus.html':'Ход в мягких тканях над копчиком',
 'neck-nodes.html':'Образование похоже на лимфоузел',
 'neck-spaces.html':'Нужно определить пространство шеи',
 'salivary-glands.html':'Очаг связан со слюнной железой',
 'bone-marrow.html':'Изменение сигнала без чёткой границы',
 'bone-lesions.html':'Виден отдельный очаг',
 'osteonecrosis.html':'Дугообразная граница в головке',
 'hip-stress.html':'Линейный низкий сигнал на фоне отёка',
 'biliary-mrcp.html':'Изменены желчные протоки',
 'pancreas.html':'Изменён панкреатический проток или паренхима',
 'peritoneum-spaces.html':'Жидкость или узлы по брюшине',
 'retroperitoneum.html':'Источник образования за брюшиной неясен',
 'kidneys.html':'Образование связано с почкой',
 'adrenals.html':'Очаг в проекции надпочечника',
 'stress-fractures.html':'Полоса низкого сигнала или перегрузка'
};
const tileLabels={
 'Ход в перианальной клетчатке':'Свищевой ход','Ткань за мышечным слоем прямой кишки':'Прямая кишка',
 'Узел на шее':'Лимфоузел','Масса шеи':'Глубокая масса','Сосуды':'Сосуды у спинного мозга',
 'Водопровод':'Водопровод преддверия','Очаг в ПЖ':'Очаг в ПЖ',
 'Суставная губа':'Губа и импинджмент','За брюшиной':'Масса за брюшиной',
 'Нерв':'Нерв и мышцы','Мягкие ткани':'Узел в мягких тканях'
};
function regionalFindings(region){
 if(region.id==='elbow')return elbowFindings;
 const joints={'upper-limb':['shoulder','elbow','wrist'],'lower-limb':['hip','knee','foot']}[region.id];
 const items=new Map([...region.items,...(region.id==='spine'?spineTopics:[])].map(item=>[item.url,item]));
 const colors=['#8de1cc','#92befa','#f7cb92','#e9acd6','#9edcdb','#f5b69d'];
 if(region.id==='hip')return hipFindings.map((g,i)=>({...g,icon:[colors[i%colors.length],quickPaths[i]]}));
 const shortcuts=(regionalRoutes[region.id]||[]).map(([title,...urls],i)=>({
  key:urls[0]+'|'+title,title:tileLabels[title]||title,icon:[colors[i%colors.length],quickPaths[i]],
  links:urls.map(url=>items.get(url)).filter(Boolean).map(item=>{
   const label=findingLabels[item.url]||findingLabels[item.url.split('?')[0]];
   return label?{...item,title:label,detail:item.title}:item;
  })
 })).filter(g=>g.links.length);
 if(joints){
  const links=joints.map(id=>regions.find(r=>r.id===id)).filter(Boolean)
   .map(r=>({title:r.name,url:'region.html?area='+r.id}));
  shortcuts.unshift({key:'joints',title:'Суставы',links,icon:[colors[5],quickPaths[7]]});
 }
 return shortcuts;
}
// Only expose destinations belonging to the current regional catalogue.
const consoleRoutes=[
 ['Стадирование',[
  ['Шейка матки · FIGO','cervical-cancer.html?stageGuide=1#ccGuide','ршм фиго'],
  ['Эндометрий · FIGO 2023','endometrial-cancer.html#ec-stages','фиго тело матки'],
  ['Придатки · распространение','orads-mri.html#spread-stage4','яичники'],
  ['Простата · местное распространение','prostate-cancer.html?tab252=report#primaryStaging','epe svi'],
  ['Молочная железа · категория T','breast-staging.html#breastT','tnm размер'],
  ['Молочная железа · лимфоузлы','breast-staging.html#nodes','tnm'],
  ['Прямая кишка · глубина инвазии и MRF','rectal-cancer.html?tab252=staging#staging','рпк mrt crm фасция'],
  ['Прямая кишка · узлы и EMVI','rectal-cancer.html?tab252=nodes#nodes','рпк mrn'],
  ['Прямая кишка · после лечения','rectal-post-treatment.html#classifications','рпк рестадирование']
 ]],
 ['Классификации',[
  ['Миома · тип FIGO','fibroids.html#myomaGuide','фиго'],
  ['Придатки · O-RADS MRI','orads-mri.html#score','орадс яичники'],
  ['Простата · PI-RADS','prostate-cancer.html#assessment','пирадс'],
  ['Простата после лечения · PI-RR','prostate-recurrence.html#assessment','рецидив'],
  ['Мочевой пузырь · VI-RADS','virads.html#u9rules','вирадс'],
  ['Молочная железа · BI-RADS','breast-mri.html#birads','бирадс'],
  ['BI-RADS · примеры 2–5','breast-birads.html','бирадс'],
  ['Костный очаг · Bone-RADS','bone-ssr.html','бонрадс'],
  ['ТФХК · Palmer','wrist-clinical.html#palmer','пальмер tfcc'],
  ['ТФХК · Atzei, топография','wrist-clinical.html#atzei','атцей tfcc'],
  ['Хрящ · модифицированная Outerbridge','cartilage.html#compare326','аутербридж'],
  ['Стеноз · Schizas','schizas.html','шизас'],
  ['Переходный позвонок · Castellvi','castellvi.html','кастеллви'],
  ['Белое вещество · Fazekas, пример','small-vessel.html?case306=dwmh2','фазекас'],
  ['Манжета · Goutallier, пример','cuff.html?cuffCase=goutallier&cuffFrame=0','гуталье'],
  ['После шва · Sugaya, пример','shoulder-stage9.html?case=sugaya-i&frame=0','сугая'],
  ['Блок таранной кости · Hepple I–V','talar-olt.html?case274=r2a#hepple274','хеппл хеппле OLT','foot'],
  ["Глиома после лечения · RANO 2.0", "glioma-followup.html?desk18=followup-context#followup-context", "рано контекст", "brain"],
  ["Манжета · Patte, Goutallier, Lafosse", "cuff.html?desk18=cs3-scales#cs3-scales", "патте гуталье лафосс ретракция", "shoulder"],
  ["Надколенник · Wiberg", "patella-atlas.html?desk18=wiberg#wiberg", "виберг", "knee"],
  ["Свищи · Parks, St James и Garg", "perianal-cases.html?desk18=stage8Classification#stage8Classification", "парки паркс джеймс гарг", "male-pelvis female-pelvis"],
  ["Межкостные связки · Geissler и EWAS, справочно", "wrist-clinical.html#geissler", "гейслер евас", "wrist"]
 ]],
 ['Измерения и критерии',[
  ['Связки · дефект и ретракция','ankle-ligaments.html?case274=lateral-complete#criteria274','птмс atfl cfl','foot'],
  ['Синдесмоз · объём повреждения','ankle-ligaments.html?case274=g7#criteria274','aitfl межберцовые','foot'],
  ['Блок таранной кости · дефект и стабильность','talar-olt.html?case274=g5#criteria274','olt hepple','foot'],
  ['Ахилл · уровень и диастаз','ankle-tendons.html?case274=g10#criteria274','ахиллово сухожилие','foot'],
  ['Малоберцовые сухожилия · длина расщепления','ankle-tendons.html?case274=g16#criteria274','сплит','foot'],
  ['Подошвенный апоневроз · толщина','heel-pain.html?case274=hp-fascia#criteria274','фасциит','foot'],
  ['Тарзальный канал · уровень компрессии','ankle-impingement.html?case274=tibial#criteria274','нерв','foot'],
  ['Шейка матки · три размера и строма','cervical-cancer.html#cc9-map','измерить ршм'],
  ['Эндометрий · глубина инвазии','endometrial-cancer.html#ec8-assessment','миометрий'],
  ['Придатки · критерии O-RADS MRI','orads-mri.html#ov-guide','орадс яичники'],
  ['Простата · объём и плотность ПСА','prostate-cancer.html#primaryVolume','псад psad калькулятор'],
  ['Простата после лечения · критерии PI-RR','prostate-recurrence.html#criteria','рецидив'],
  ['Прямая кишка после лечения · критерии','rectal-post-treatment.html#criteria','рпк'],
  ['Прямая кишка · экстрамуральная глубина','rectal-cancer.html?tab252=staging#localStage','рпк mrt'],
  ['Прямая кишка · оценка лимфоузла','rectal-cancer.html?tab252=nodes#nodeTool','рпк mrn'],
  ['Молочная железа · размах и размер очага','breast-staging.html#extent','мж'],
  ['Молочная железа · циферблат и кинетика','breast-mri.html#breastClock','мж'],
  ['Печень · применимость и категории LI-RADS','liver.html#li-rads','лирадс гцр'],
  ['SIFK · что измерить','knee-sif.html#anatomy325','субхондральный перелом sonk'],
  ['Хрящ · глубина и размеры дефекта','cartilage.html#anatomy326','хондральный'],
  ['ТФХК · разрыв или вариант нормы','wrist-clinical.html#check','tfcc'],
  ["Желудочки · индекс Эванса", "csf-disorders.html?case306=evans", "вентрикуломегалия evans нтг", "brain"],
  ["Каллозальный угол", "csf-disorders.html?case306=angle", "угол мозолистого тела desh нтг", "brain"],
  ["DESH · борозды у свода", "csf-disorders.html?case306=vertex", "деш нтг", "brain"],
  ["Глазодвигательные мышцы · толщина и симметрия", "orbit-muscles.html?topic=ted&desk18=muscleChecks#muscleChecks", "орбитопатия размеры", "orbits"],
  ["Неврит зрительного нерва · отличия", "optic-pathway.html?topic=optic-neuritis&desk18=diff#diff", "периневрит", "orbits"],
  ["Верхушка орбиты · компрессия", "orbit-apex.html?topic=compression&desk18=diff#diff", "зрительный нерв", "orbits"],
  ["Манжета · глубина, протяжённость и ретракция", "cuff.html?desk18=cs3-scales#cs3-scales", "надостная сухожилие", "shoulder"],
  ["Хилл–Сакс · оценка дефекта", "shoulder-hill-sachs.html#panel", "hill sachs on track off track", "shoulder"],
  ["Дистальный лучелоктевой сустав · положение", "wrist-druj.html#position", "дллс druj", "wrist"],
  ["Высота надколенника по Caton–Deschamps и глубина блока", "patella-atlas.html?desk18=pfMeasures#pfMeasures", "катон дешам дисплазия", "knee"],
  ["Высота надколенника по Insall–Salvati", "patella-atlas.html?desk18=insall-salvati#insall-salvati", "инсалл сальвати", "knee"],
  ["Расстояние TT–TG", "patella-atlas.html?desk18=pfTT#pfTT", "бугристость борозда тт тг", "knee"],
  ["После пластики ПКС · каналы", "acl-postop.html?desk18=tunnels#tunnels", "туннели трансплантат", "knee"],
  ["Свищи · контроль после лечения", "perianal-cases.html?desk18=stage8Followup#stage8Followup", "рецидив динамика", "male-pelvis female-pelvis"],
  ["Простата на фоне АДТ · динамика", "prostate-adt.html?desk18=dynamics#dynamics", "гормонотерапия гт", "male-pelvis"],
  ["Эндометриоз · карта распространения", "endometriosis.html?desk18=location#location", "esur эндометриоз локализация", "female-pelvis"],
  ["Ответ на лечение · сопоставление МРТ", "breast-response.html?desk18=reading#reading", "нахт динамика", "breast"]
 ]],
 ['Описание и заключение',[
  ['Латеральные связки · разрыв','ankle-ligaments.html?case274=lateral-complete#report274','птмс atfl','foot'],
  ['Дельтовидная связка · глубокий слой','ankle-ligaments.html?case274=deltoid-deep-partial#report274','медиальная','foot'],
  ['Ахиллово сухожилие · полный разрыв','ankle-tendons.html?case274=g10#report274','ахилл','foot'],
  ['Остеохондральное повреждение · блок таранной кости','talar-olt.html?case274=g5#report274','olt hepple','foot'],
  ['Задний импинджмент','ankle-impingement.html?case274=lavery3#report274','треугольная кость','foot'],
  ['Невропатия нерва Бакстера','ankle-impingement.html?case274=baxter#report274','денервация','foot'],
  ['Подошвенная фасциопатия','heel-pain.html?case274=hp-fascia#report274','фасциит','foot'],
  ['Эндометрий · примеры и заключения','endometrial-cancer.html#ec-reports'],
  ['Шейка матки · черновик по измерениям','cervical-cancer.html#cc9-draft','ршм'],
  ['Придатки · примеры','orads-mri.html#report280','орадс яичники'],
  ['Простата · примеры','prostate-cancer.html?tab252=report#reportCards','пирадс'],
  ['Простата после лечения · примеры','prostate-recurrence.html#report','рецидив'],
  ['Прямая кишка после лечения · примеры заключений','rectal-post-treatment.html#report','рпк'],
  ['Прямая кишка · примеры','rectal-cancer.html?tab252=report#report','рпк'],
  ['Молочная железа · пример описания размера','breast-staging.html#extent-report','мж'],
  ['Молочная железа · пример описания узлов','breast-staging.html#nodes-report','мж'],
  ['Молочная железа · примеры стадирования','breast-staging.html#staging-report','мж'],
  ['SIFK · примеры','knee-sif.html#reports325','sonk'],
  ['Хрящ · примеры','cartilage.html#reports326'],
  ['Запястье · примеры заключения','wrist-clinical.html#report','тфхк tfcc'],
  ["Глиома после лечения · чек-лист и примеры", "glioma-followup.html?desk18=report#report", "контроль глиобластома", "brain"],
  ["Зрительный нерв · неврит", "optic-pathway.html?topic=optic-neuritis&desk18=report#report", "неврит", "orbits"],
  ["Мышцы · тиреоидная орбитопатия", "orbit-muscles.html?topic=ted&desk18=report#report", "эндокринная офтальмопатия", "orbits"],
  ["Верхушка орбиты · компрессия", "orbit-apex.html?topic=compression&desk18=report#report", "нерв", "orbits"],
  ["Манжета · пример описания и заключения", "cuff.html?cuffCase=full&desk18=cs3-description#cs3-description", "разрыв надостная", "shoulder"],
  ["Надколенник · структурированное описание", "patella-atlas.html?desk18=pfReport#pfReport", "вывих", "knee"],
  ["После пластики ПКС · описание и заключение", "acl-postop.html?desk18=report#report", "трансплантат", "knee"],
  ["Перианальный свищ · описание и заключение", "perianal-cases.html?desk18=report#report", "свищ анальный", "male-pelvis female-pelvis"],
  ["Эндометриоз · чек-лист и примеры", "endometriosis.html?desk18=report#report", "эндометриоз", "female-pelvis"],
  ["Ответ на лечение · примеры", "breast-response.html?desk18=response-report#response-report", "нахт", "breast"],
  ["Импланты · примеры", "breast-implants.html?desk18=implant-report#implant-report", "силикон разрыв", "breast"]
 ]]
];
function consoleLinks(host,region,term){
 const pages=new Set(region.items.map(i=>i.url.split(/[?#]/)[0]));
 const origin=region.id==='female-pelvis'?withFemalePelvisOrigin:region.id==='male-pelvis'?withMalePelvisOrigin:url=>url;
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'');
 const queries=clinicalQueries(term).map(q=>q.split(/\s+/).map(norm).filter(Boolean));
 const nav=document.createElement('nav');
 nav.className='consoleRoutes';nav.setAttribute('aria-label','Задачи у консоли');
 const key='consoleRoutes:'+region.id;
 let saved='';
 const expanded=new Set();
 try{
  saved=sessionStorage.getItem(key)||'';
  for(const name of JSON.parse(sessionStorage.getItem(key+':open')||'[]'))expanded.add(name);
 }catch{}
 for(const [name,rows] of consoleRoutes){
  if(name==='Классификации'&&!term)continue;
  const block=document.createElement('details'),head=document.createElement('summary');
  head.textContent=name;block.append(head);
  for(const [label,url,aliases='',scope] of rows){
   if(!term&&region.id==='breast'&&url==='breast-mri.html#breastClock'&&host.querySelector?.('#breastSchool'))continue;
   if(scope?!scope.split(' ').includes(region.id):!pages.has(url.split(/[?#]/)[0]))continue;
   if(term){
    const index=clinicalQueries([name,label,aliases].join(' ')).map(norm);
    if(!queries.some(words=>words.length&&index.some(s=>words.every(w=>s.includes(w)))))continue;
   }
   const a=document.createElement('a');a.textContent=label;a.href=origin(url);
   a.onclick=async event=>{
    try{sessionStorage.setItem(key,url)}catch{}
    const page=url.split('.html')[0];
    const initial={'orads-mri':'ov','prostate-recurrence':'rr','rectal-cancer':'rect','breast-staging':'extent',
      'knee-sif':'sif','cartilage':'cart','wrist-clinical':'central','breast-response':'resp','breast-implants':'implant'}[page];
    if(!initial||!label.includes(' · примеры')||event.ctrlKey||event.metaKey||event.shiftKey)return;
    event.preventDefault();
    const {openForms,pageExamples}=await import('./report-forms18.js');
    const examples=pageExamples(page);
    if(examples.length)openForms(examples,a,initial);else location.assign(a.href);
   };
   if(saved===url){block.open=true;a.setAttribute('aria-current','location')}
   block.append(a);
  }
  if(block.childElementCount===1)continue;
  if(term||expanded.has(name))block.open=true;
  function remember(open){
   if(term||!block.isConnected)return;
   if(open)expanded.add(name);else expanded.delete(name);
   try{
    sessionStorage.setItem(key+':open',JSON.stringify([...expanded]));
    if(!open&&block.querySelector('[aria-current]'))sessionStorage.removeItem(key);
   }catch{}
  }
  head.addEventListener('click',()=>remember(!block.open));
  block.ontoggle=()=>remember(block.open);
  nav.append(block);
 }
 if(!nav.childElementCount)return;
 if(!document.getElementById('consoleRoutesStyle')){
  const style=document.createElement('style');style.id='consoleRoutesStyle';
  style.textContent=`
  #cards .consoleRoutes{display:flex;flex-wrap:wrap;gap:5px;grid-column:1/-1;width:100%;margin:4px 0}
  #cards .consoleRoutes details{min-width:0;flex:1 1 42%;margin:0;padding:0;border:1px solid #33586a;background:#132936;border-radius:10px}
  #cards .consoleRoutes details[open]{flex-basis:100%}
  #cards .consoleRoutes :is(summary,a){box-sizing:border-box;cursor:pointer;min-height:44px;padding:12px 8px;color:#99e5d7;font:600 clamp(12px,3.35vw,14px)/1.35 system-ui;overflow-wrap:anywhere}
  #cards .consoleRoutes a{display:block;color:#e3edf6;border-top:1px solid #33586a;text-decoration:none}
  #cards .consoleRoutes a[aria-current]{background:#214354}
  `;document.head.append(style);
 }
 if(term)document.getElementById('noModules').hidden=true;
 host.prepend(nav);
}
// Only decorate navigation, never clinical images, anatomical swatches or example crops.
const taskIcons19=[
 [/стадир|tnm|figo/i,'#ffb57a','M4 27V7M4 27H28M9 22V17H12V22M16 22V12H19V22M23 22V6H26V22'],
 [/измер|размер|угол|плотност/i,'#8cc8ff','M4 21L21 4L28 11L11 28ZM10 15L14 19M15 10L18 13M20 5L24 9'],
 [/описан|заключен|шаблон/i,'#86e4cf','M7 4H20L25 9V28H7ZM19 4V10H25M12 15H21M12 20H21M12 24H17'],
 [/недав|последние/i,'#b0cbff','M5 10A12 12 0 1 1 5 21M5 5V11H11M16 9V16L21 19'],
 [/навигатор|протокол/i,'#8bded7','M4 16a12 12 0 1 0 24 0a12 12 0 1 0-24 0M22 10L18 18L10 22L14 14Z'],
 [/практикум/i,'#8cc8ff','M4 5H28V23H4ZM10 28H22M16 23V28M7 16H11L14 10L18 19L21 14H25'],
 [/учебн|^уц/i,'#beb2ff','M3 12L16 5L29 12L16 19ZM8 16V23Q16 28 24 23V16M28 13V23'],
 [/циферблат/i,'#fcaaaf','M4 16a12 12 0 1 0 24 0a12 12 0 1 0-24 0M16 5V9M16 23V27M5 16H9M23 16H27M16 16L22 10'],
 [/нерв|денервац/i,'#ffda72','M16 4V15L7 24V28M16 14L24 20V28M16 15V27M10 5L16 10L22 5'],
 [/отёк|отек/i,'#81ceff','M16 4Q5 16 6 20a10 9 0 0 0 20 0Q27 16 16 4ZM11 21q0 3 4 3'],
 [/./,'#c6b0ff','M5 6H10V11H5ZM5 14H10V19H5ZM5 22H10V27H5ZM14 8H27M14 16H27M14 24H27']
];
function decorate19(){
 if(!r)return;
 const selector='.consoleRoutes :is(summary,a,button),.areaShortcuts>button,.kTop a,.fpDirect a,#breastSchool a,.bonesCompact .row a,details>a:not(.brainRow)';
 for(const n of [...host.querySelectorAll(selector),...document.querySelectorAll('.compactRegion18 .menuMain>.areaShortcuts>button')]){
  if(n.querySelector('img,svg')||n.closest('.areaMatches')||n.dataset.glyph19)continue;
  const label=n.textContent.trim();
  if(!label||label.includes('Избранное')||label==='Очистить')continue;
  const parent=n.closest('details')?.querySelector('summary')?.textContent||'';
  const [,color,path]=taskIcons19.find(([re])=>re.test(label+' '+parent));
  const uri='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#101d2b"/><path d="'+path+'" stroke="'+color+'" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  n.dataset.glyph19='';n.style.setProperty('--glyph19','url("'+uri+'")');
 }
}
// Hide only identical destinations. A customised or folded grid must never remove access.
function reconcileRoutes(){
 const query=search.value.trim();
 if(query){
  // The short label on a pinned classification can differ from its catalogue title.
  const norm=value=>value.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]/g,'');
  const pin=[...document.querySelectorAll('.areaGuide419 a')].find(a=>norm(a.textContent)===norm(query));
  if(pin){
   empty.hidden=true;
   const dest=pin.getAttribute('href');
   const existing=[...document.querySelectorAll('.areaMatches a,#cards a')].find(a=>a.getAttribute('href')===dest);
   if(!existing){
    const row=brainRow('a',{title:pin.title,description:'Схемы и классификации',url:dest,thumb:brainIcon('reference')});
    // Preserve the pinned URL including the original pelvic return context.
    row.href=dest;
    host.prepend(row);
    count.textContent=String((Number(count.textContent)||0)+1);
   }
  }
  return;
 }
 const targets=new Set(),visited=new Set();
 const priority=['.areaGuide419 a','#cards .atlasQuick a:not([hidden])','#cards .kQuick a',
  '#cards>a.brainRow','#cards .consoleRoutes a','#cards .brainChildren a',
  '#cards .kQuick+details a.brainRow','#cards .work [data-task=ssr]'];
 for(const selector of priority){
  for(const a of document.querySelectorAll(selector)){
   if(visited.has(a)||a.closest('.qGrid[hidden]'))continue;
   visited.add(a);
   const dest=a.getAttribute('href');
   if(!dest||dest.startsWith('#'))continue;
   const ctAnatomy=area==='temporal-bone'&&dest==='temporal-bone-ct.html'&&a.closest('.brainChildren');
   a.toggleAttribute('data-repeat21',!ctAnatomy&&targets.has(dest)&&!a.closest('.atlasQuick'));
   targets.add(dest);
  }
 }
 for(const group of host.querySelectorAll('details')){
  if(!group.closest('.consoleRoutes')&&!group.querySelector(':scope > .brainChildren'))continue;
  group.toggleAttribute('data-repeat21',!group.querySelector('a:not([data-repeat21]),button'));
 }
}
host.addEventListener('gridchange',reconcileRoutes);
function render(){
 const combination=matchFindings(search.value,area);
 if(combination.explicit||combination.rows.length){
  host.replaceChildren();empty.hidden=true;
  count.textContent=String(combination.rows.length);
  if(bones){
   if(!combination.rows.length)host.textContent=(combination.prompt||noCombination);
   for(const hit of combination.rows){
    const row=brainRow('a',{title:hit.title,url:findingDestination(hit,hit.signs||combination.signs),thumb:brainIcon("brain-header"),description:hit.kind});
    addFindingCue(row.querySelector('.brainRowText'),hit.cue);
    host.append(row);
   }
  }else directSearch?.();
  return;
 }
 renderArea();
 if(!search.value.trim()&&regionalRoutes[area]){
  if(area==='pelvis')search.placeholder='Свищ, прямая кишка, VI-RADS…';
  if(area==='temporal-bone')search.placeholder='ВСП, лабиринт, холестеатома…';
  if(area==='spine')search.placeholder='Уровень, грыжа, стеноз, миелопатия…';
  if(area==='hip')search.placeholder='Губа, отёк, вертел, сумка…';
  if(area==='elbow')search.placeholder='Бицепс, вывих, онемение, хрящ…';
  mountQuickAccess(host,{area,groups:regionalFindings(r)});
 }
 consoleLinks(host,r,search.value.trim());
 if(!search.value.trim()&&!compact419[area]){
  const section=[...host.querySelectorAll('.consoleRoutes details')].find(d=>d.querySelector('summary').textContent==='Описание и заключение');
  if(section){
   const b=document.createElement('button');b.type='button';b.setAttribute('aria-haspopup','dialog');
   b.textContent='Примеры описаний и заключений';
   b.style.cssText='display:block;width:100%;min-height:44px;background:#1a414a;color:#a8e9da;border:0;text-align:left;padding:9px;font:600 14px system-ui;cursor:pointer';
   b.onclick=async()=>{
    const m=await import('./report-forms18.js');
    if(b.isConnected)m.openForms(m.forRegion(area),b);
   };
   section.querySelector('summary').after(b);
  }
 }
 directSearch?.();
 reconcileRoutes();
 decorate19();
 const ct=ctModules.find(m=>m.area===area||(area==='face-neck'&&m.id==='face'));
 const term=search.value.toLowerCase().trim();
 if(ct&&(!term||[ct.title,...ct.aliases].some(t=>t.toLowerCase().includes(term)))){
  const a=document.createElement('a');
  a.href=ct.id==='face'?'ct-face.html':'ct6.html?area='+ct.id;
  a.textContent=ct.id==='face'?'КТ · лицевой череп, орбиты и пазухи  ›':'КТ-артрография · '+ct.title+'  ›';
  a.style.cssText='display:block;background:#162c35;color:#86e3d5;border:1px solid #32515c;border-radius:10px;padding:10px;margin:6px 0;font:600 14px system-ui;text-decoration:none;grid-column:1/-1';
  a.prepend(makeBrainMenuIcon(ct.id==='face'?'bones':'base'));
  Object.assign(a.style,{display:'flex',gap:'12px',alignItems:'center',fontSize:'17px',minHeight:'64px'});
  a.firstChild.style.cssText='width:40px;height:40px;flex:none';
  host.prepend(a); empty.hidden=true;
 }
}
function renderArea(){
 host.replaceChildren();
 renderGroupedMenu();
 if(area==='pelvis'&&!search.value.trim()){
  const nav=document.createElement('nav');nav.className='pelvisSwitch21';
  nav.setAttribute('aria-label','Разделы малого таза');
  for(const [key,name] of [['female','Женский таз'],['male','Мужской таз']]){
   const a=document.createElement('a');a.textContent=name;a.href='region.html?area='+key+'-pelvis';nav.append(a);
  }
  host.prepend(nav);
 }
}
if(r){document.title=r.name+' · MRIAtlas';document.querySelector('#regionImage').src=illustratedMenu?menuIcon(area+'-header'):r.image;search.addEventListener('input',()=>{saveBrainMenu();render()});render()}else{document.querySelector('#regionImage').hidden=true;search.parentElement.hidden=true;count.textContent='0';empty.hidden=true}

if(r?.id==='knee')document.body.classList.add('knee272-menu');
