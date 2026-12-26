import {malePelvisIcons} from './male-pelvis-navigation.js';
export const femalePelvisNodesUrl='female-pelvis-mri.html?nodes=all&series=629-contraste_&frame=9';
export const femalePelvisGroups=[
 {direct:true,icon:'navigator',urls:['female-pelvis-navigator.html']},
 {direct:true,icon:'normal',urls:['female-pelvis-mri.html']},
 {direct:true,icon:'fascia',urls:['female-pelvis-mri.html?layers=spaces&series=629-contraste_&frame=10']},
 {direct:true,icon:'normal',urls:['female-pelvis-mri.html?layers=esur&series=629-contraste_&frame=10']},
  {direct:true,icon:'nodes',urls:[femalePelvisNodesUrl]},
 {direct:true,icon:'ovary',urls:['orads-mri.html']},
 {direct:true,icon:'endometriosis',urls:['endometriosis.html']},
 {title:'Онкогинекология',icon:'oncology',description:'Шейка матки и эндометрий · МР-стадирование',urls:['cervical-cancer.html','endometrial-cancer.html']},
 {title:'Миометрий и аномалии развития',icon:'uterus',description:'Аденомиоз, миомы, аномалии матки и влагалища',urls:['adenomyosis.html','fibroids.html','mullerian-anomalies.html']},
 {title:'Влагалище, тазовое дно и промежность',icon:'floor',description:'Кисты, опухоли вульвы и влагалища, пролапс, сфинктеры и ЭКХ',urls:['female-pelvis-clinical.html#cysts','pelvic-prolapse.html','perianal-mri.html','pilonidal-sinus.html?from=pelvis']},
 {title:'Свищи',icon:'fistula-model',description:'Учебный ход, реальные МРТ и влагалищные свищи',urls:['perianal-mri.html?fistula=parks-1','perianal-cases.html#cases','perianal-cases.html#vaginal']},
 {title:'После лечения',icon:'fistula-followup',description:'Гинекология: ответ, рецидив и осложнения · общие разделы контроля',urls:['female-post-treatment.html','perianal-cases.html#followup','rectal-post-treatment.html']},
 {title:'Мочевой пузырь и уретра',icon:'urinary-group',description:'Анатомия и VI-RADS',urls:['bladder-urethra.html','virads.html']},
 {title:'Прямая кишка и пространства таза',icon:'spaces-group',description:'Стадирование, фасции и пресакральная область',urls:['rectal-cancer.html','presacral-masses.html']},
 {title:'Кости и крестцово-подвздошные суставы',icon:'bone-group',description:'Сакроилиит, костный мозг, очаги и переломы',urls:['sacroiliitis.html?from=pelvis','bone-marrow.html?from=pelvis','bone-lesions.html?from=pelvis','pelvis-stress.html']},
];
const uterus='<path d="M14 10q10 6 20 0l-3 15q-2 6-5 8v10h-4V33q-3-2-5-8zM14 12Q6 4 5 17m29-5q8-8 9 5"/><ellipse cx="7" cy="20" rx="4" ry="6"/><ellipse cx="41" cy="20" rx="4" ry="6"/>';
export const femalePelvisIcons={...malePelvisIcons,
 'female-pelvis-header':['#d7a9e9',uterus],
 normal:['#a9c7f6',uterus+'<path d="M24 16v13m-5-6h10"/>'],
 uterus:['#e9b0c7',uterus],
 ovary:['#d4a3e6','<ellipse cx="24" cy="24" rx="17" ry="13"/><circle cx="16" cy="21" r="4"/><circle cx="28" cy="29" r="6"/><circle cx="32" cy="17" r="3"/>'],
 endometriosis:['#e9a5a9',uterus+'<circle cx="33" cy="33" r="4"/><circle cx="11" cy="32" r="3"/>'],
 oncology:['#f2ae97',uterus+'<circle cx="25" cy="22" r="6"/>'],
 cervix:['#e9adbc',uterus+'<circle cx="24" cy="34" r="5"/>'],
 endometrium:['#e8c08d',uterus+'<path d="M20 15l4 13 4-13" stroke-width="3"/>'],
 adenomyosis:['#e3afc9',uterus+'<path d="m18 18 3 2m8 2 3 2m-11 3 2 2"/>'],
 fibroid:['#e4c080',uterus+'<circle cx="18" cy="19" r="5"/>'],
 anomaly:['#a9bce9','<path d="M7 8q9 0 17 11Q32 8 41 8l-6 18-8 7v10h-6V33l-8-7zM24 19v14"/>'],
 cyst:['#b7d5ef','<path d="M15 6l4 36m14-36-4 36"/><circle cx="32" cy="25" r="7"/>'],
 floor:['#88dac9','<path d="M5 9q5 30 19 32Q38 39 43 9M12 15q4 19 12 21 8-2 12-21M24 7v24"/>'],
 vaginal:['#e9a5bf','<path d="M10 6v36m15-36v36m13-36v36M10 19q15-5 15 9" stroke-width="2.5"/>']
};
export const femalePelvisSectionIcons=new Map([
 ['female-pelvis-navigator.html','navigator'],
 ['female-pelvis-mri.html','normal'],[femalePelvisNodesUrl,'nodes'],['orads-mri.html','ovary'],['endometriosis.html','endometriosis'],
 ['cervical-cancer.html','cervix'],['endometrial-cancer.html','endometrium'],['adenomyosis.html','adenomyosis'],['fibroids.html','fibroid'],['mullerian-anomalies.html','anomaly'],
 ['female-pelvis-clinical.html#cysts','cyst'],['pelvic-prolapse.html','floor'],['perianal-mri.html','perianal-anatomy'],['pilonidal-sinus.html?from=pelvis','pilonidal'],
 ['perianal-mri.html?fistula=parks-1','fistula-model'],['perianal-cases.html#cases','fistula-cases'],['perianal-cases.html#vaginal','vaginal'],['perianal-cases.html#followup','fistula-followup'],
 ['female-post-treatment.html','fistula-followup'],['rectal-post-treatment.html','rectum-followup'],['bladder-urethra.html','bladder'],['virads.html','virads'],['rectal-cancer.html','rectum-primary'],['peritoneum-spaces.html','fascia'],['presacral-masses.html','presacral'],
 ['sacroiliitis.html?from=pelvis','sacroiliitis'],['bone-marrow.html?from=pelvis','marrow'],['bone-lesions.html?from=pelvis','lesion'],['pelvis-stress.html','stress']
]);
const femalePages = new Set([
  'female-pelvis-mri.html', 'orads-mri.html', 'endometriosis.html', 'adenomyosis.html',
  'fibroids.html', 'fibroids-model.html', 'mullerian-anomalies.html',
  'cervical-cancer.html', 'endometrial-cancer.html', 'female-post-treatment.html', 'pelvic-prolapse.html', 'female-pelvis-clinical.html',
]);
const sharedPages = new Set(femalePelvisGroups.flatMap(group => group.urls).map(url => url.split(/[?#]/)[0]));
sharedPages.add('perianal-cases.html');
const returnUrl = 'region.html?area=female-pelvis';

export function withFemalePelvisOrigin(href) {
  const [destination, fragment] = href.split('#');
  const [path, query] = destination.split('?');
  if (!sharedPages.has(path) && !femalePages.has(path)) return href;
  const params = new URLSearchParams(query);
  params.set('pelvisOrigin', 'female');
  if(path==='peritoneum-spaces.html'&&!params.has('sex262'))params.set('sex262','female');
  return path + '?' + params + (fragment === undefined ? '' : '#' + fragment);
}

export function setFemalePelvisBreadcrumbs() {
  const context = new URLSearchParams(location.search).get('pelvisOrigin');
  const currentPage = location.pathname.split('/').pop();
  if (context !== 'female' && !femalePages.has(currentPage)) return;
  const update = a => {
    const href = a.getAttribute('href');
    if (['region.html?area=pelvis','region.html?area=pelvis&sex262=female','region.html?area=male-pelvis'].includes(href) || (currentPage==='peritoneum-spaces.html'&&href==='index.html'&&a.closest('header'))) {
      a.setAttribute('href', returnUrl);
      if (!a.childElementCount) {
        a.textContent = currentPage==='peritoneum-spaces.html'?'‹ Женский таз':a.textContent.replace(/(?:Малый таз|Таз и промежность|\bТаз\b)/u, 'Женский таз');
        if (/^[‹←]\s*Таз$/u.test(a.textContent)) a.textContent = '‹ Женский таз';
      }
      return;
    }
    const scoped = withFemalePelvisOrigin(href);
    if (scoped !== href) a.setAttribute('href', scoped);
  };
  document.querySelectorAll('a[href]').forEach(update);
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (a) update(a);
  }, {capture: true});
}
