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

export {malePelvisIcons} from './pelvic-icons.js';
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
