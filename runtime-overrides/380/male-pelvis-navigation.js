// Male pelvis: compact illustrated menu, shared with brain and shoulder.
// The three frequent fistula entry points remain distinct clinical workflows.
export const malePelvisNodesUrl = 'male-pelvis-mri.html?nodes=all&series=312-contraste_&frame=10';
export const malePelvisGroups = [
  {direct:true,icon:"navigator",urls:["male-pelvis-navigator.html"]},
  {direct:true,icon:'normal',urls:['male-pelvis-mri.html']},
  {direct:true,icon:'fascia',urls:['male-pelvis-mri.html?layers=spaces&series=312-contraste_&frame=23']},
  {direct:true,icon:'nodes',urls:[malePelvisNodesUrl]},
  {title:'Предстательная железа · простата',icon:'prostate-group',description:'Первичная диагностика, имитаторы, после операции, лучевой терапии и гормонотерапии',urls:[
    'prostate-cancer.html','prostate-comparisons.html','prostate-recurrence.html','prostate-adt.html'
  ]},
  {title:'Прямая кишка',icon:'rectum-group',description:'Первичное стадирование и оценка после лечения',urls:[
    'rectal-cancer.html','rectal-post-treatment.html'
  ]},
  {direct:true,icon:'fistula-model',urls:['perianal-mri.html?fistula=parks-1']},
  {direct:true,icon:'fistula-cases',urls:['perianal-cases.html#cases']},
  {direct:true,icon:'fistula-followup',urls:['perianal-cases.html#followup']},
  {title:'Перианальная анатомия и ЭКХ',icon:'perianal-group',description:'Сфинктеры, тазовое дно, эпителиальный копчиковый ход',urls:[
    'perianal-mri.html','pilonidal-sinus.html?from=pelvis'
  ]},
  {title:'Мочевой пузырь и уретра',icon:'urinary-group',description:'Патология стенки, VI-RADS, стриктуры и осложнения',urls:[
    'bladder-urethra.html','virads.html','male-urethra.html'
  ]},
  {direct:true,icon:'testis',urls:['testis-benign.html']},
  {title:'Тазовые пространства и образования',icon:'spaces-group',description:'Пресакральная область, брюшина, фасции и компартменты',urls:[
    'presacral-masses.html'
  ]},
  {title:'Кости и суставы',icon:'bone-group',description:'КПС, костный мозг, очаги, недостаточностные переломы',urls:[
    'sacroiliitis.html?from=pelvis','bone-marrow.html?from=pelvis','bone-lesions.html?from=pelvis','pelvis-stress.html'
  ]},
];

// Original schematic navigation glyphs, not diagnostic images.
const pelvis='<path d="M23 11C15 2 4 6 5 17c1 7 7 12 10 19l4 5 5-7 5 7 4-5c3-7 9-12 10-19C44 6 33 2 25 11M18 10l6 7 6-7M18 34h12"/><ellipse cx="14" cy="29" rx="4" ry="6"/><ellipse cx="34" cy="29" rx="4" ry="6"/>';
const prostate='<path d="M24 15c-7-7-17-2-17 7 0 9 9 15 17 15s17-6 17-15c0-9-10-14-17-7zM24 10v31"/>';
const rectum='<path d="M13 6c-2 9 2 14 7 18l1 17m14-35c2 9-2 14-7 18l-1 17M21 41h6"/>';
const bladder='<path d="M11 9c-5 7-6 13-1 20s10 4 14 10c4-6 9-3 14-10s4-13-1-20C29 13 19 13 11 9zM24 39v5"/>';
const fistula='<path d="M12 6v25q0 12 12 12t12-12V6M19 6v24q0 6 5 6t5-6V6"/>';
export const malePelvisIcons = {
  'male-pelvis-header':['#85baff',pelvis+'<ellipse cx="24" cy="26" rx="5" ry="3"/>'],
  navigator:['#82d4c7','<circle cx="22" cy="22" r="15"/><path d="m33 33 9 9M22 11v22M11 22h22"/><circle cx="22" cy="22" r="5"/>'],
  normal:['#8ccaff',pelvis+'<path d="M24 18v13m-6-6h12"/>'],
  nodes:['#78daa1','<path d="M24 5v10L13 25l-3 15m14-25 11 10 3 15"/><circle cx="24" cy="9" r="3"/><circle cx="15" cy="24" r="4"/><circle cx="33" cy="24" r="4"/><circle cx="10" cy="38" r="3"/><circle cx="38" cy="38" r="3"/>'],
  'prostate-group':['#f5ca78',prostate+'<path d="M12 22h24M16 16v10m16-10v10"/>'],
  pirads:['#f5ca78',prostate+'<circle cx="33" cy="24" r="5"/><path d="M33 17v14m-7-7h14"/>'],
  'prostate-comparison':['#e9ba70','<ellipse cx="12" cy="24" rx="9" ry="12"/><ellipse cx="36" cy="24" rx="9" ry="12"/><path d="M12 18v12m-5-6h10"/><circle cx="36" cy="24" r="4"/>'],
  pirr:['#e7a8ba',prostate+'<path d="M9 9l5 3-6 2M14 12a17 17 0 0 1 25 2" stroke-dasharray="3 2"/><circle cx="32" cy="30" r="4"/>'],
  adt:['#e7b6df','<path d="M7 15h13v13H7zM28 20h13v8H28M10 35h28m-5-5 5 5-5 5"/><circle cx="13" cy="21" r="2"/><circle cx="33" cy="24" r="2"/>'],
  'rectum-group':['#f6a682',rectum+'<path d="M8 15h7m18 0h7M8 21h10m12 0h10"/>'],
  'rectum-primary':['#f7ad78',rectum+'<path d="M30 13q-10 0-8 9l5 5M33 11l5 6-4 7"/>'],
  'rectum-followup':['#e8a6c4',rectum+'<path d="M15 18l8 4 7-5M17 33h14" stroke-dasharray="3 2"/><circle cx="35" cy="33" r="5"/>'],
  'fistula-model':['#f2a2ac',fistula+'<path d="M24 23c9 0 12 5 16 16" stroke-width="3"/>'],
  'fistula-cases':['#ef9e92','<rect x="5" y="6" width="38" height="36" rx="4"/><ellipse cx="22" cy="24" rx="10" ry="13"/><path d="M22 24l12 6 5 8"/>'],
  'fistula-followup':['#93d7c9','<path d="M9 10v24q0 5 5 5h3M25 10v24q0 5 5 5h3M9 21h8l5 8M25 21h8" stroke-width="2.5"/><path d="m34 27 4 4 6-8"/>'],
  'perianal-group':['#eaa6b8',fistula+'<path d="M6 7l5 8m26 0 5-8M5 31l7 4m24 0 7-4"/>'],
  'perianal-anatomy':['#a3c7f6','<ellipse cx="24" cy="24" rx="16" ry="17"/><ellipse cx="24" cy="24" rx="10" ry="11"/><ellipse cx="24" cy="24" rx="4" ry="5"/>'],
  pilonidal:['#f7bd87','<path d="M17 5c-9 11-7 24 7 37 14-13 16-26 7-37M24 7v16l6 7"/><circle cx="30" cy="32" r="3"/>'],
  'urinary-group':['#65c7ec',bladder+'<path d="M11 9 7 5m30 4 4-4"/>'],
  bladder:['#82cfff',bladder+'<path d="M14 26h20"/>'],
  virads:['#6dc4e8',bladder+'<path d="M33 17q-10-2-10 7l10 4M35 17v11"/>'],
  urethra:['#9bdad8','<path d="M17 5v13q0 8 9 11t9 14M25 5v12q0 4 7 7t11 17"/><path d="M24 20l4-3"/>'],
  testis:['#c0a0eb','<ellipse cx="15" cy="29" rx="9" ry="12"/><ellipse cx="33" cy="29" rx="9" ry="12"/><path d="M9 16C5 10 12 6 18 9M27 16C23 10 30 6 36 9"/>'],
  'spaces-group':['#8ad9c3','<path d="M6 8h36v32H6zM6 20h36M6 30h36M18 8v12m12 0v10m-12 0v10"/>'],
  presacral:['#c4a9e9','<path d="M10 6q10 13 8 36M35 6c0 10-4 17-4 36"/><ellipse cx="25" cy="24" rx="6" ry="10"/>'],
  fascia:['#90d3ba','<path d="M6 13c10-8 26-8 36 0M6 24c10-8 26-8 36 0M6 35c10-8 26-8 36 0M24 9v29" stroke-dasharray="4 3"/>'],
  'bone-group':['#e4c39a',pelvis+'<path d="m29 21-3 5 4 4-4 5"/>'],
  sacroiliitis:['#eab894','<path d="M15 5 9 36l9 6M33 5l6 31-9 6M24 7l-7 16 7 17 7-17zM12 12l4 7-3 7m23-14-4 7 3 7"/>'],
  marrow:['#e3b78a','<path d="M17 6q-7-3-9 5 0 5 8 10v9q-8 6-8 10 3 5 9 0h14q6 5 9 0 0-4-8-10v-9q8-5 8-10-2-8-9-5zM22 15v19m5-19v19"/>'],
  lesion:['#f1a580','<path d="M8 8h32v32H8z"/><circle cx="24" cy="24" r="11"/><path d="M18 19l12 10m-12 0 12-10"/>'],
  stress:['#e5bc81',pelvis+'<path d="m13 13 5 5-4 6 5 4" stroke-width="3"/>'],
};

export const malePelvisSectionIcons = new Map([
 ['male-pelvis-navigator.html','navigator'],
 ['male-pelvis-mri.html','normal'],[malePelvisNodesUrl,'nodes'],
 ['prostate-cancer.html','pirads'],['prostate-comparisons.html','prostate-comparison'],['prostate-recurrence.html','pirr'],['prostate-adt.html','adt'],
 ['rectal-cancer.html','rectum-primary'],['rectal-post-treatment.html','rectum-followup'],
 ['perianal-mri.html?fistula=parks-1','fistula-model'],['perianal-cases.html#cases','fistula-cases'],['perianal-cases.html#followup','fistula-followup'],
 ['perianal-mri.html','perianal-anatomy'],['pilonidal-sinus.html?from=pelvis','pilonidal'],
 ['bladder-urethra.html','bladder'],['virads.html','virads'],['male-urethra.html','urethra'],
 ['testis-benign.html','testis'],['presacral-masses.html','presacral'],['peritoneum-spaces.html','fascia'],
 ['sacroiliitis.html?from=pelvis','sacroiliitis'],['bone-marrow.html?from=pelvis','marrow'],['bone-lesions.html?from=pelvis','lesion'],['pelvis-stress.html','stress']
]);

const malePelvisPages = new Set(malePelvisGroups.flatMap(group => group.urls).map(url => url.split(/[?#]/)[0]));

export function withMalePelvisOrigin(href) {
  const [destination, fragment] = href.split('#');
  const [path, query] = destination.split('?');
  if (!malePelvisPages.has(path)) return href;
  const params = new URLSearchParams(query);
  params.set('pelvisOrigin', 'male');
  return path + '?' + params + (fragment === undefined ? '' : '#' + fragment);
}

export function setMalePelvisBreadcrumbs() {
  const params=new URLSearchParams(location.search);
  if (params.get('pelvisOrigin') !== 'male') return;
  if(params.get('fromNavigator11')==='1'&&!document.getElementById('returnNavigator11')){
    const host=document.querySelector('main')||document.body;
    const back=document.createElement('a');back.id='returnNavigator11';back.href='male-pelvis-navigator.html';back.textContent='‹ К диагностическому навигатору';
    host.prepend(back);
  }
  for (const a of document.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (href === 'region.html?area=pelvis') {
      a.href = 'region.html?area=male-pelvis';
      if (a.childElementCount === 0) a.textContent = a.textContent.replace('Малый таз', 'Мужской таз').replace('Таз и промежность', 'Мужской таз');
    } else {
      const contextual = withMalePelvisOrigin(href);
      if (contextual !== href) a.href = contextual;
    }
  }
}
