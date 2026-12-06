// Shoulder module menu: same compact grouped renderer and SVG style as brain.
export const shoulderGroups = [
 {direct:true,icon:'navigator',urls:['shoulder-navigator.html']},
 {direct:true,icon:'shoulder-anatomy',title:'Нормальная МР-анатомия',description:'230 кадров T1 / PD-SPIR · три плоскости, точки и поля',urls:['shoulder-mri.html']},
 {direct:true,icon:'cuff',urls:['cuff.html']},
 {title:'Суставная губа и нестабильность',icon:'instability-group',description:'Губа, Bankart, SLAP, костные дефекты и 3D',urls:['shoulder-labrum.html','shoulder-instability.html','shoulder-labrum-model.html','shoulder-hill-sachs.html']},
 {direct:true,icon:'biceps',urls:['biceps-tendon.html']},
 {title:'Капсула и суставные сумки',icon:'capsule-group',description:'Адгезивный капсулит, сумки, завороты и 3D',urls:['shoulder-stage7.html?group=capsule','shoulder-stage7.html?group=bursae','shoulder.html']},
 {direct:true,icon:'ac',urls:['shoulder-stage7.html?group=ac']},
 {title:'Кости и хрящ',icon:'bone-group',description:'Артроз, переломы, остеонекроз, костный мозг и очаги',urls:['shoulder-stage8.html?group=bone','bone-marrow.html?from=shoulder','bone-lesions.html?from=shoulder']},
 {title:'Нервы и денервация',icon:'nerve-group',description:'Компрессия нервов, денервация и нормальная анатомия сплетения',urls:['shoulder-stage8.html?group=nerve','brachial-plexus-mri.html']},
 {direct:true,icon:'synovium',urls:['shoulder-stage8.html?group=arthritis']},
 {direct:true,icon:'postop',urls:['shoulder-stage9.html']}
];
// Original navigation glyphs: intentionally schematic, not diagnostic illustrations.
const joint='<path d="M8 7l15 8-2 8-10 5L7 42M23 15c6-7 17-3 18 5 1 7-3 11-9 13l2 9m-7-14-3 14"/>';
export const shoulderIcons={
 'shoulder-header':['#7db7ff',joint+'<path d="M8 7h21l10 5M13 10l10 7m9-6 6 4"/>'],
 'shoulder-anatomy':['#8dc9ff',joint+'<path d="M29 17v12m-6-6h12"/>'],
 cuff:['#64d9c4',joint+'<path d="M9 11c11-5 23-4 32 7M10 15l8-3m4-1 8 1m4 2 6 4"/>'],
 'instability-group':['#f2a6bd',joint+'<path d="m28 9 10-3m-3-2 3 2-2 4M30 35l9 4"/>'],
 labrum:['#e5b7ff','<ellipse cx="21" cy="24" rx="11" ry="17"/><path d="M11 12l5 5-5 5m20 4 6 3-6 7M20 7v34"/>'],
 instability:['#ff9990',joint+'<path d="m30 8 12 10m0-8v8h-8"/>'],
 'labrum-3d':['#baafff','<path d="m24 6 16 9v18l-16 9-16-9V15zM8 15l16 9 16-9M24 24v18"/><ellipse cx="24" cy="17" rx="5" ry="3"/>'],
 hill:['#ffad81','<path d="M24 7a15 15 0 0 1 14 10l-7 3 7 7a15 15 0 0 1-13 11l2 4h-8l1-5A15 15 0 0 1 24 7z"/><path d="m31 20-5 1 5 4"/>'],
 biceps:['#f5cb75',joint+'<path d="M29 14c4 5 4 13 2 19l2 9M35 15l2 17"/>'],
 'capsule-group':['#90c8ff',joint+'<path d="M20 13q23-8 24 13 0 10-12 13M20 24q0 10 8 15"/>'],
 capsule:['#a6c9f3','<ellipse cx="24" cy="22" rx="12" ry="15"/><path d="M12 22q-3 18 12 19 15-1 12-19M8 22q0-18 16-18"/>'],
 bursae:['#80d6e2',joint+'<path d="M12 10q18-7 29 2l-3 5q-12-8-25-2z"/>'],
 'bursae-3d':['#8bd9c5','<path d="m24 6 16 9v18l-16 9-16-9V15zM8 15l16 9 16-9M24 24v18"/><path d="M13 16q11-9 22 0"/>'],
 ac:['#f4c477','<path d="M5 13h19v9H7l-2-9zm24 1h14v10H29zM16 24l5 18m11-17-8 17M21 30l10-5"/>'],
 'bone-group':['#e8c582',joint+'<path d="M29 15l-3 7 5 4-3 7M9 8l8 5"/>'],
 bone:['#f4d39b',joint+'<path d="M24 18q8-7 14 2m-14 4 4 4-4 6"/>'],
 marrow:['#e6ad83','<path d="M17 7q-9-4-10 6 0 5 8 10v14q-3 8 9 5 9 3 9-5V23q8-5 8-10-1-10-10-6z"/><path d="M20 19v15m4-16v18m4-17v15"/>'],
 lesion:['#f3ae98','<path d="M16 7q-9-3-9 7 0 6 9 10v17h16V24q9-4 9-10 0-10-9-7z"/><circle cx="24" cy="17" r="5"/><path d="m21 15 6 4"/>'],
 'nerve-group':['#f5df80','<path d="M12 7v10l12 9 12-9V7M24 26v15m0-10-11 8m11-8 11 8"/><circle cx="24" cy="26" r="4"/>'],
 denervation:['#e8c384','<path d="M8 34q8-19 24-24l9 7q-12 22-32 24zM13 34 32 17M18 37l15-13M9 8l8 8m-2-9 2 9-9-2"/>'],
 plexus:['#f2dca0','<path d="M8 7v8l17 10v15M16 7v8l9 10m0-18v18m9-18v8l-9 10m9 10 6 5m-15-9-10 9"/>'],
 synovium:['#f2a6bd','<path d="M14 9q-7 13 0 29M34 9q7 13 0 29M17 11q7-5 14 0m-14 26q7 5 14 0"/><path d="M24 13c-5 7-8 11-8 15a8 8 0 0 0 16 0c0-4-3-8-8-15z"/>'],
 postop:['#8bd9c5',joint+'<path d="m25 15 7 7m-4-10 7 7m-10 3 7 7m-3 6 8-5"/>']
};
export const shoulderSectionIcons=new Map([
 ['shoulder-navigator.html','navigator'],['shoulder-mri.html','shoulder-anatomy'],['cuff.html','cuff'],
 ['shoulder-labrum.html','labrum'],['shoulder-instability.html','instability'],['shoulder-labrum-model.html','labrum-3d'],['shoulder-hill-sachs.html','hill'],
 ['biceps-tendon.html','biceps'],['shoulder-stage7.html?group=capsule','capsule'],['shoulder-stage7.html?group=bursae','bursae'],['shoulder.html','bursae-3d'],
 ['shoulder-stage7.html?group=ac','ac'],['shoulder-stage8.html?group=bone','bone'],['bone-marrow.html?from=shoulder','marrow'],['bone-lesions.html?from=shoulder','lesion'],
 ['shoulder-stage8.html?group=nerve','denervation'],['brachial-plexus-mri.html','plexus'],['shoulder-stage8.html?group=arthritis','synovium'],['shoulder-stage9.html','postop']
]);
