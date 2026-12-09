// Shared compact brain/shoulder menu; all stage 3–9 destinations preserved.
const c='wrist-clinical.html#';
export const wristGroups=[
 {direct:true,icon:'wrist-anatomy',urls:['wrist-mri.html']},
 {direct:true,icon:'navigator',urls:['wrist-navigator.html']},
 {title:'Треугольный фиброзно-хрящевой комплекс и дистальный лучелоктевой сустав',description:'Норма, повреждения и нестабильность',icon:'tfcc',urls:['wrist-tfcc-normal.html',c+'central','wrist-druj.html']},
 {title:'Связки и нестабильность',description:'Межкостные и наружные связки',icon:'ligaments',urls:['wrist-interosseous.html','wrist-instability.html']},
 {direct:true,icon:'tendons',urls:['wrist-tendon-atlas.html']},
 {title:'Нервы и туннели',description:'Срединный, локтевой и лучевой нервы',icon:'nerves',urls:['wrist-nerve-atlas.html','wrist-nerves.html']},
 {title:'Кости и травмы',description:'Переломы, остеонекроз, костный мозг',icon:'bone',urls:['wrist-bone-atlas.html','bone-marrow.html?from=wrist','bone-lesions.html?from=wrist']},
 {direct:true,icon:'cartilage',urls:['wrist-cartilage-atlas.html']},
 {direct:true,icon:'arthritis',urls:['wrist-arthritis-atlas.html']},
 {direct:true,icon:'mass',urls:['wrist-mass-atlas.html']},
 {direct:true,icon:'postop',urls:['wrist-mass-atlas.html#post-tfcc']},
 {direct:true,icon:'protocol',urls:[c+'report']},
 {direct:true,icon:'hand',urls:['hand-mri.html']},
 {direct:true,icon:'all',urls:['wrist-clinical.html']}
];
const joint='<path d="M10 5v14l6 5 5-5V5m10 0v14l6 4 3-4V5M9 30l8-5 8 5-3 8H11zM26 30l7-5 9 5-4 8H28zM14 40v4m18-4v4"/>';
export const wristIcons={
 'wrist-header':['#7db7ff',joint],
 'wrist-anatomy':['#8dc9ff',joint+'<path d="M24 9v12m-6-6h12"/>'],
 tfcc:['#64d9c4','<path d="M8 8v16l14 5 12-5V8m0 16 8-12v25H30M8 32h22"/><path d="m22 29 12-5 8 13z"/>'],
 ligaments:['#e5b7ff','<rect x="6" y="10" width="13" height="22" rx="4"/><rect x="29" y="10" width="13" height="22" rx="4"/><path d="M19 14h10m-10 7h10m-10 7h10"/>'],
 tendons:['#f5cb75','<path d="M8 6v36M16 6l2 36M24 6v36M32 6l-2 36M40 6v36M5 22h38"/>'],
 nerves:['#f5df80','<path d="M24 42V26L10 12V6m14 20 14-14V6M24 26V6M10 34l14-8 14 8"/>'],
 bone:['#f4d39b',joint+'<path d="m12 13 6 4-6 5"/>'],
 cartilage:['#8bd9c5',joint+'<path d="M8 23l8 2 8-2m6 0 8 2 5-2"/>'],
 arthritis:['#f2a6bd','<path d="M12 7v34m24-34v34M24 12c-5 9-9 13-9 20a9 9 0 0 0 18 0c0-7-4-11-9-20z"/>'],
 mass:['#bba0ef','<ellipse cx="24" cy="22" rx="14" ry="12"/><path d="M24 34v8M8 42h32"/>'],
 postop:['#8bd9c5','<path d="M8 10l32 28M10 38l28-28m-20 8 12 12m-12 0 12-12"/><circle cx="24" cy="24" r="16"/>'],
 protocol:['#a6c9f3','<rect x="10" y="7" width="28" height="34" rx="3"/><path d="M16 15h16m-16 8h16m-16 8h16"/>'],
 hand:['#90c8ff','<path d="M9 27V15q3-5 6 0v9V7q3-5 6 0v17V5q3-4 6 0v19V9q3-4 6 0v18l4-5q5-2 5 3l-8 16H16z"/>'],
 all:['#a6c9f3','<rect x="7" y="7" width="14" height="14" rx="2"/><rect x="27" y="7" width="14" height="14" rx="2"/><rect x="7" y="27" width="14" height="14" rx="2"/><rect x="27" y="27" width="14" height="14" rx="2"/>']
};
export const wristSectionIcons=new Map(wristGroups.flatMap(g=>g.urls.map(url=>[url,g.icon])));
