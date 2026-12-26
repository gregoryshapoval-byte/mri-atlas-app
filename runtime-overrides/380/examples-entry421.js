import {modernize} from './case-ui427.js';
import {routes426} from './routes426.js';
// Lightweight routing table, verified against the example library by tests/examples-421.mjs.
export const examplePages=new Set([
 'acl-postop','adenomyosis','adrenal-masses','adrenals','after-treatment',
 'ankle-impingement','ankle-ligaments','ankle-tendons','atrophy','biceps-elbow',
 'biceps-tendon','biliary-mrcp','bladder-urethra','bone-cartilage','bone-cysts',
 'bone-description','bone-diffuse','bone-edema','bone-fractures','bone-guide',
 'bone-infection','bone-lesions','bone-marrow','bone-mimics','bone-multiple',
 'bone-normal','bone-patterns','bone-primary','bone-red','bone-spread',
 'bone-ssr','bone-subchondral','bowel79','brain-clinical299','brain-cortical330',
 'brain-cysts','brain-infections','brain-metastases','brain-metastases-followup','brain-metastases-module',
 'brain-midline329','brain-mimics331','brain-nav-anatomy','brain-oncology-reference327','brain-oncology247',
 'brain-trauma','brain-tumor-cases','brain-tumors','brain-ventricular328','breast-birads',
 'breast-bpe','breast-implants','breast-mimics','breast-mri','breast-postop',
 'breast-real','breast-response','breast-staging','cartilage','cartilage-legacy',
 'castellvi','cerebral-arteries','cervical-cancer','chiari','cns-lymphoma',
 'collateral-ligaments','craniopharyngioma','cruciate-ligaments','csf-disorders','cuff',
 'cuff-supraspinatus','demyelination','diffuse-gliomas','diffuse-liver','disc-nerve',
 'dural-av-fistula','elbow-arthritis','elbow-clinical','elbow-nerves','endolymphatic-sac-tumor',
 'endometrial-cancer','endometriosis','ependymal','epilepsy','facial-nerve-temporal',
 'female-pelvis-clinical','female-pelvis-navigator','female-post-treatment','fibroids','fibroids-model',
 'foot-arthritis','foot-nerves','foot-stress','glioblastoma','glioma-followup',
 'glioneuronal','heel-pain','hemangioblastoma','hip-arthritis','hip-impingement',
 'hip-nerves','hip-stress','hip-tendons','inflammatory-arthritis','kidneys',
 'knee','knee-arthritis','knee-bursae','knee-navigator','knee-nerves',
 'knee-sif','knee-tissues','ligaments','liver','liver-lesions',
 'male-pelvis-navigator','male-urethra','meningioma','middle-ear-cholesteatoma','morton-neuroma',
 'moyamoya306','mullerian-anomalies','multiple-sclerosis','neck-nodes','neck-spaces',
 'neurocytoma','neurofibromatosis','nvc310','optic-pathway','orads-mri',
 'orbit-apex','orbit-globe','orbit-inflammation','orbit-lacrimal','orbit-muscles',
 'orbit-navigator','orbit-tumors','orbit-vascular','orbits-optic','osteonecrosis',
 'pacns306','pancreas','pancreatic-cysts','pancreatic-solid','patella-atlas',
 'patellofemoral','pelvic-prolapse','pelvis-stress','perianal-cases','perianal-mri',
 'peritoneum-spaces','pilocytic','pilonidal-sinus','presacral-masses','prostate-adt',
 'prostate-cancer','prostate-comparisons','prostate-recurrence','rcvs306','rectal-cancer',
 'rectal-post-treatment','renal-bosniak','retroperitoneum','sacroiliitis','salivary-glands',
 'schizas','sellar','shoulder-ac-joint','shoulder-arthritis','shoulder-capsulitis',
 'shoulder-hill-sachs','shoulder-instability','shoulder-labrum','shoulder-navigator','shoulder-nerves',
 'shoulder-postop','shoulder-stage7','shoulder-stage8','shoulder-stage9','small-vessel',
 'soft-tissue-tumors','spinal-cord','spinal-infection','spine-guide','spine-stress',
 'spleen','stress-fractures','stroke','talar-olt','temporal-bone',
 'temporal-bone-conflicts','temporal-bone-infection','testis-benign','tethered-cord','toxic-hypoxic',
 'tunnel-neuropathies','vascular-malformations','vascular-mimics306','venous-aneurysm-sah','vestibular',
 'virads','wrist','wrist-arthritis','wrist-arthritis-atlas','wrist-bone-atlas',
 'wrist-cartilage-atlas','wrist-clinical','wrist-druj','wrist-instability','wrist-interosseous',
 'wrist-mass-atlas','wrist-navigator','wrist-nerve-atlas','wrist-nerves','wrist-tendon-atlas'
]);
export const hasExamples=page=>examplePages.has(page);
let opening=false;
export async function showPageExample(page,entry){
 if(opening)return;
 opening=true;
 entry.setAttribute('aria-busy','true');
 const url=location.href;
 try{
  const library=await import('./report-forms18.js');
  if(entry.isConnected&&location.href===url&&!document.querySelector('dialog.f18[open]')){
   const active=document.querySelector('.knee-ramp[open][data-current23]');
   const params=new URLSearchParams(location.search);
   const report=active?.report23||(params.has('guide')||location.hash==='#ligGuide'?document.querySelector('#ligGuide')?.report23:null);
   if(report)library.openForms([report],entry,report.id);
   else library.showPageExample(page,entry);
  }
 }catch(error){
  console.error('Example library unavailable',error);
  if(entry.isConnected)entry.textContent='Повторить открытие примера';
 }finally{
  opening=false;
  entry.removeAttribute('aria-busy');
 }
}
// Keep legacy card IDs for saved links and provide completed examples.
function groupWorksheets(page,entry){
 // Old deep links still land on the same section. The action now opens the case library.
 const exampleButton=()=>{
  const b=document.createElement('button');
  b.type='button';b.textContent='Примеры описаний и заключений';
  b.setAttribute('aria-haspopup','dialog');
  b.onclick=async()=>{
   const {openForms,pageExamples}=await import('./report-forms18.js');
   openForms(pageExamples(page),b);
  };
  return b;
 };
 if(['brain-infections','chiari','demyelination','pancreatic-cysts','dural-av-fistula','cervical-cancer','knee','stress-fractures'].includes(page)){
  for(const label of document.querySelectorAll('summary')){
   if(label.childElementCount===0)label.textContent=label.textContent.replace(/(?: и | · )(?:шаблоны?|заготовки)(?: описания)?$/i,'');
  }
 }
 if(['adrenals','liver','pancreas','kidneys'].includes(page)){
  for(const link of document.querySelectorAll('.liver-links a[href$="#report"]')){
   const target=link.getAttribute('href').split('.html')[0];
   if(!hasExamples(target))continue;
   link.textContent=link.textContent.replace('Шаблоны описания','Примеры описания');
   link.onclick=async event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey)return;
    event.preventDefault();
    const {openForms,pageExamples}=await import('./report-forms18.js');
    openForms(pageExamples(target),link);
   };
  }
 }
 if(page==='prostate-recurrence'||page==='chiari'){
  const section=document.getElementById('report');
  if(section){
   const b=exampleButton();
   for(const node of [...section.children]){
    if(page==='chiari'&&(!node.matches('details')||!node.textContent.includes('__')))continue;
    node.hidden=true;
   }
   section.prepend(b);
  }
 }
 if(page==='stress-fractures'){
  const output=document.getElementById('reportText')?.closest('.card');
  if(output){
   output.hidden=true;
   output.before(exampleButton());
   for(const node of document.querySelectorAll('#report .hint,#reportCase'))node.hidden=true;
  }
 }
 if(page==='shoulder-labrum'||page==='pilonidal-sinus'){
  const old=page==='shoulder-labrum'?document.getElementById('report267'):document.getElementById('mode270')?.closest('details');
  if(old){
   const b=exampleButton();
   if(old.id){b.id=old.id;old.removeAttribute('id')}
   old.before(b);old.hidden=true;
  }
 }

 const cards=document.querySelector('#reportCards,#neck-report,body[data-clinical] #panel3');
 if(!cards||cards.querySelector('[data-worksheets22]'))return;
 const entries=[...cards.children].filter(c=>c.matches('article,.card')&&c.querySelector('.reportText,.example')&&c.querySelector('button'));
 if(!entries.length){
  // uterine-cancer.js loads its data asynchronously, sometimes after window.load.
  if(page==='cervical-cancer'&&cards.id==='reportCards'){
   const observer=new MutationObserver(()=>{
    if(!cards.querySelector('article .reportText'))return;
    observer.disconnect();groupWorksheets(page,entry);
   });
   observer.observe(cards,{childList:true});
  }
  return;
 }
 const drafts=entries.filter(c=>/_{2,}|\[[^\]]+\]|… мм/.test(c.querySelector('.reportText,.example').textContent));
 const more=document.createElement('div');
 more.dataset.worksheets22='1';more.hidden=true;
 more.append(...drafts);
 const open=exampleButton();
 open.style.cssText=entry.style.cssText;

 cards.prepend(open,more);
 const hint=cards.querySelector(':scope > p.hint')||cards.previousElementSibling;
 if(hint?.matches('p')&&/заготовки требуют заполнения|шаблоны требуют заполнения|заполните заготовку/i.test(hint.textContent))more.append(hint);
 if(location.hash&&drafts.some(c=>c.id&&'#'+c.id===location.hash))open.scrollIntoView({block:'center'});
}
export function installForms(page){
 if(!hasExamples(page)||document.getElementById('formLink18'))return;
 const main=document.querySelector('main')||document.body;
 const entry=document.createElement('button');
 entry.type='button';entry.textContent='Описание и заключение';
 entry.onclick=()=>showPageExample(page,entry);
 entry.id='formLink18';entry.setAttribute('aria-haspopup','dialog');
 entry.style.cssText='display:block;cursor:pointer;grid-column:1/-1;min-height:44px;max-width:100%;padding:6px 10px;white-space:normal;color:#a5e8dc;background:#17323f;border:1px solid #39616c;border-radius:10px;font:600 14px system-ui;margin:4px 0';
 entry.style.pointerEvents='auto';
 groupWorksheets(page,entry);
 if(page==='perianal-mri'){
  for(const [id,initial] of [['parksDiagrams','fist'],['jamesDiagrams','absf']]){
   const diagrams=document.getElementById(id);
   if(!diagrams?.closest('#perianalGuide'))continue;
   const example=document.createElement('button');
   example.type='button';example.dataset.guideExample=id;
   example.style.cssText=entry.style.cssText;
   example.textContent='Примеры описаний и заключений';
   example.onclick=async()=>{
    const {openForms,pageExamples}=await import('./report-forms18.js');
    if(example.closest('dialog')?.open)openForms(pageExamples(page),example,initial);
   };
   diagrams.before(example);
  }
 }
 entry.joinTasks=nav=>{
  entry.textContent='Описание и заключение';
  entry.setAttribute('aria-label','Описание и заключение');
  entry.style.cssText='cursor:pointer;min-height:44px;min-width:0;white-space:normal;flex-basis:120px';
  nav.append(entry);
  if(nav.childElementCount===5){
   nav.style.display='grid';nav.style.gridTemplateColumns='repeat(2,minmax(0,1fr)) minmax(0,1.55fr)';
   entry.style.gridColumn='span 2';
   for(const b of nav.children){b.style.fontSize='clamp(11px,3vw,13px)';b.style.paddingInline='1px'}
  }
 };
 followExample(page,entry);
 const slot=document.getElementById('adRead');
 if(slot){
  delete entry.joinTasks;
  entry.textContent='Описание и заключение';
  entry.setAttribute('aria-label','Описание и заключение');
  slot.append(entry);
  return;
 }
 const nav=main.querySelector('#atlasTasks');
 if(nav){entry.joinTasks(nav);return}
 const anchor=main.querySelector('h1');
 if(anchor&&anchor.offsetWidth&&!anchor.closest('details,[hidden],template,dialog'))anchor.after(entry);
 else main.prepend(entry);
}

if(typeof document!=='undefined'){
 const page=location.pathname.split('/').pop().replace(/\.html$/,'');
 // Keep images and their captions together on narrow portrait screens.
 if(/^(knee|acl-|pcl-|cruciate-|patell|menisc|collateral-|cartilage-|stress-fractures|shoulder-instability|endometrial-cancer|cervical-cancer|pelvic-prolapse|female-post-treatment)/.test(page)){
  const style=document.createElement('style');
  style.textContent=`@media(max-width:600px) and (orientation:portrait){
   .knee-reference-pair,.compareImages269,.inst5-images{grid-template-columns:minmax(0,1fr)!important;grid-auto-flow:row!important}
   .inst5 .inst5-pic,.compareImages269 .photo269 img{height:min(62svh,90vw,440px)!important}
   .ec8-stage{--stage-height:min(62svh,96vw,460px)}
  }`;
  document.head.append(style);
 }
 const load=()=>installForms(page);
 const ready=()=>requestAnimationFrame(()=>{
  if(hasExamples(page))modernize(page,showPageExample);
  installChoiceDesk(page);
  installDirect426(page);
  if(/^(epilepsy|neurofibromatosis|elbow-clinical|male-urethra|stress-fractures|testis-benign|presacral-masses|foot-stress|patella-atlas)$/.test(page)){
   void import('./clinical-frames.js').then(m=>m.installPanels(document.querySelector('main')||document.body));
  }
  // Some controllers defer mounting or folding the original pickers.
  setTimeout(()=>{installChoiceDesk(page);installDirect426(page)},480);
 });
 if(document.readyState==='complete')ready();
 else window.addEventListener('load',ready,{once:true});
 if(hasExamples(page)){
  // Some viewers move the original heading into a collapsed reference during startup.
  if(document.readyState!=='complete')window.addEventListener('load',load,{once:true});
  else load();
 }
}

// Deep links can land many screens away from the report. Keep a single shortcut
// when neither the page action nor its sticky equivalent is in reach.
function followExample(page,entry){
 const quick=document.createElement('button');
 quick.type='button';quick.dataset.quickReport='';quick.hidden=true;
 quick.textContent='Описание и заключение';
 quick.setAttribute('aria-label','Описание и заключение');
 quick.setAttribute('aria-haspopup','dialog');
 quick.style.cssText='position:fixed;z-index:17;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));width:124px;max-width:45vw;box-sizing:border-box;white-space:normal;min-height:44px;padding:5px 6px;border:1px solid #609e98;border-radius:12px;background:#153b40;color:#bef5ed;font:600 14px system-ui;cursor:pointer;box-shadow:0 2px 6px #0005';
 quick.onclick=()=>{
  const current=document.getElementById('report274');
  if(current)current.click();else showPageExample(page,quick);
 };
 document.body.append(quick);
 const visible=n=>{
  const r=n.getBoundingClientRect();
  return r.width&&r.height&&r.top>=0&&r.bottom<=innerHeight&&n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
 };
 const caseActions='.brainBrief nav>button,nav[aria-label="Быстрый переход"]>button,.wBar>button,.shBar>button,.pcBar>button,.fcStrip nav>button,#orbitBar>button,#caseKeys>button,.breast-card-jumps>a';
 let pending=false,local;
 function update(){
  pending=false;
  // Keep the native case controls. Only data-page-sample opens this same library.
  // This also runs in embedded readers and after a delayed toolbar mount.
  const twin=document.querySelector('#clinicalKeys [data-page-sample]');
  if(twin&&entry.isConnected&&!entry.hidden&&entry.getClientRects().length&&
     getComputedStyle(entry).visibility!=='hidden'&&twin.getClientRects().length){
   const bar=twin.parentElement;
   twin.remove();
   bar.style.gridTemplateColumns='repeat('+bar.childElementCount+',minmax(0,1fr))';
  }
  // The reader can have its own inline case report, distinct from the section library.
  if(local===undefined||local&&(!local.isConnected||!local.getClientRects().length)){
   local=[...document.querySelectorAll(caseActions)].find(n=>n!==entry&&
    n.textContent.trim()==='Описание и заключение'&&n.getClientRects().length)||null;
  }
  const label=local?'Примеры раздела':'Описание и заключение';
  if(entry.textContent!==label&&!entry.hasAttribute('aria-busy')&&['Примеры раздела','Описание и заключение'].includes(entry.textContent)){
   entry.textContent=label;
   entry.setAttribute('aria-label',label);
  }
  const hide=entry.hidden||(local&&visible(local))||!!document.getElementById('flat419')||!entry.isConnected||document.querySelector('dialog[open],.fullscreenViewer')||
   document.activeElement?.matches('input,textarea,[contenteditable=true]')||
   visible(entry)||(twin?.isConnected&&visible(twin));
  if(hide){quick.hidden=true;return}
  // Avoid pinning the shortcut over a frame or another control at the screen edge.
  quick.hidden=false;
  const aboveReturn=!!document.getElementById('reading19');
  for(const [left,bottom] of [[false,10],[true,10],[false,64],[true,64]]){
   if(aboveReturn&&!left&&bottom===10)continue;
   quick.style.left=left?'10px':'auto';quick.style.right=left?'auto':'10px';
   quick.style.bottom='calc('+bottom+'px + env(safe-area-inset-bottom))';
   const b=quick.getBoundingClientRect();
   const blocked=[b.left+3,b.left+b.width/2,b.right-3].some(x=>
    [b.top+3,b.bottom-3].some(y=>document.elementsFromPoint(x,y).some(n=>
     n!==quick&&n.closest('button,a,input,select,textarea,img,canvas,video,summary,svg,[data-panel-frame],.a274-frame'))));
   if(blocked)continue;
   // A narrow crop or a marker might lie between hit-test points.
   const onImage=[...document.querySelectorAll('svg.tfcc-frame,svg#viewer,figure img,[data-panel-frame],.neuro-view-image,.elbow-lateral-photo,.a274-frame')].some(n=>{
    const r=n.getBoundingClientRect();
    return r.width&&r.height&&r.bottom>b.top&&r.top<b.bottom&&r.left<b.right&&r.right>b.left;
   });
   if(!onImage)return;
  }
  quick.hidden=true;
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(update)}}
 for(const name of ['scroll','resize','pageshow','focusin','focusout','close','toggle','hashchange'])window.addEventListener(name,queue,true);
 const refresh=()=>{local=undefined;queue()};
 for(const name of ['change','load'])window.addEventListener(name,refresh);
 new ResizeObserver(refresh).observe(document.body);
 queue();
}

// Entry points only. Clinical content and selection state belong to the page.
function installChoiceDesk(page){
 const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const visible=n=>n&&n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden';
 const near=n=>visible(n)&&n.getBoundingClientRect().top+scrollY<550;
 if(window.self!==window.top||one('atlas-choice-desk'))return;
 const entry=one('#formLink18');
 const heading=all('main h1,body>h1').find(visible);
 const shortList={
  'mullerian-anomalies':'select[aria-label="Клинический случай"]',
  'pelvic-prolapse':'select[aria-label="Клинический пример"]',
  'female-post-treatment':'select[aria-label="Клинический пример"]',
  'prostate-recurrence':'select[aria-label="Клинический пример после лечения"]',
  'testis-benign':'#real305 select.p10-select',
  'presacral-masses':'#presacralCaseSelect',
  'acl-postop':'select[aria-label="Выбор примера"]',
  'knee-arthritis':'select[aria-label="Выбор примера"]',
  'rectal-post-treatment':one('#postScenarioSelect')?.options.length?'#postScenarioSelect':'#caseSelect',
  'sacroiliitis':'#navigator252Pattern','biliary-mrcp':'#variant420',
  'adrenals':'#adrenals-pattern'
 };
 const sections={
  'breast-mri':'#choices button[data-case]',
  'tunnel-neuropathies':'#choices button[data-case]',
  'stress-fractures':'#choices button[data-case]',
  'diffuse-liver':'button[data-feature]',
  'pancreatic-solid':'button[data-feature]',
  'disc-nerve':'button[data-feature]',
  'renal-bosniak':'button[data-feature]',
  'cervical-cancer':'button[data-feature]',
  'knee':'button[data-feature]',
  'schizas':'button[data-type]'
 };
 const entries=[];
 function source(selector,label){
  const n=one(selector);
  if(!n||!n.options?.length||n.closest('dialog,.wPick'))return;
  if((near(n)||page==='knee-bursae')&&!n.matches('#ls4-case,#elbow-group,#elbow-case')){
   // Leave the native list in place, including the original accessible name.
   n.style.minHeight='44px';
   n.style.maxWidth='100%';
   n.style.minWidth='0';
   n.style.borderColor='#4b9d92';
   n.dataset.choiceCount=n.options.length;
   n.title=label+' · '+n.options.length;
   if(!n.dataset.choiceBadge&&!n.closest('nav,label,.caseChoices,.wPick')&&!n.parentElement.matches('.steps')&&['block','flow-root'].includes(getComputedStyle(n.parentElement).display)){
    n.dataset.choiceBadge='1';
    const badge=document.createElement('span');
    badge.style.cssText='display:block;font:600 12px/1.35 system-ui;color:#91ddce;margin:0 0 2px;white-space:nowrap;grid-column:1/-1';
    badge.setAttribute('aria-hidden','true');
    const count=()=>{badge.textContent=label+' · '+n.options.length};
    count();n.before(badge);
    new MutationObserver(count).observe(n,{childList:true});
   }
   return;
  }
  entries.push({selector,label});
 }
 if(one('.whiteMatterPatternMenu,.wPick')||page==='shoulder-instability')return;
 if(page==='elbow-clinical'){
  source('#elbow-case','Вариант');
  const tab=one('#tab3');
  if(tab?.textContent.trim()==='Примеры')tab.textContent='Разборы';
 }else if(shortList[page])source(shortList[page],'Варианты');
 else if(one('#neckScenario'))source('#neckScenario','Паттерн');
 else if(one('#condition306'))source('#condition306','Находки');
 else if(one('#caseSelect'))source('#caseSelect','МР-примеры');
 else if(one('#categoryPicker .u9pick'))source('#categoryPicker .u9pick','Варианты');
 else if(one('#ls4-case,#myomaCase,#adenoCase,#ec-case-select')){
  source('#ls4-case,#myomaCase,#adenoCase,#ec-case-select','Примеры');
 }else if(one('#topic,#ankle-topic,#pick,#focusTopics,#pfType')){
  source('#topic,#ankle-topic,#pick,#focusTopics','Варианты');
  if(page==='patella-atlas')source('#pfType','Варианты');
 }else if(/^(cruciate-ligaments|collateral-ligaments|cartilage|knee-sif|knee-bursae|knee-nerves|knee-tissues)$/.test(page)){
  source('select','Примеры');
 }
 let cards=sections[page];
 if(/^breast-(implants|postop|mimics|response|staging)$/.test(page))cards='article.card299[id]';
 if(/^hip-/.test(page)&&one('#photos275'))cards='#photos275 article.a274-case[id]';
 if(cards&&all(cards).length>1)entries.push({cards,label:'Находки'});
 if(!entries.length||!heading)return;
 const host=document.createElement('atlas-choice-desk');
 host.style.cssText='display:grid;grid-column:1/-1;width:100%;max-width:100%;min-width:0;gap:4px;margin:5px 0;box-sizing:border-box';
 // Local styles keep page-specific rules and indexed legacy form handlers off the shortcuts.
 const root=host.attachShadow({mode:'open'});
 const css=document.createElement('style');
 css.textContent='label{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:8px;padding:0 6px 0 10px;color:#99e3d3;background:#132d39;border:1px solid #43887f;border-radius:10px;font:600 13px system-ui} select{color-scheme:dark;min-width:0;width:100%;height:44px;background:#132d39;color:#fff;border:none;font:500 15px system-ui;text-overflow:ellipsis}label:focus-within{outline:2px solid #94edde}';
 root.append(css);
 heading.after(host);
 const fold=one('.intro14');
 if(fold?.textContent==='Выбор и справка ↓')fold.textContent='Фильтры и справка ↓';
 const refresh=[];
 function expose(n){
  if(n.closest('#navigator[hidden]')&&page==='adrenals')location.hash='navigator';
  if(n.closest('[data-intro14]'))one('.intro14[aria-expanded=false]')?.click();
  for(let a=n.parentElement;a;a=a.parentElement){
   if(a.matches('details'))a.open=true;
   if(a.id&&a.hidden)one('button[aria-controls="'+CSS.escape(a.id)+'"],button[data-tab="'+CSS.escape(a.id)+'"]')?.click();
  }
 }
 for(const spec of entries){
  const row=document.createElement('label'),title=document.createElement('span'),pick=document.createElement('select');
  pick.setAttribute('aria-label',spec.label);row.append(title,pick);root.append(row);
  const catalog=one('#elbow-case');
  if(spec.selector==='#elbow-case'&&catalog?.catalog426){
   const all=catalog.catalog426;
   title.textContent='Выбор · '+all.length;
   let group;
   for(const option of all){
    if(group?.label!==option.label){
     group=document.createElement('optgroup');group.label=option.label;pick.append(group);
    }
    group.append(new Option(option.title,option.key));
   }
   const syncCase=()=>{pick.value=catalog.value};
   pick.onchange=()=>{catalog.pick426(pick.value);syncCase()};
   refresh.push(syncCase);syncCase();continue;
  }
  let items=[],key='';
  const update=()=>{
   const select=spec.selector&&one(spec.selector);
   items=select?[...select.options]:spec.cards?all(spec.cards):[];
   const titles=items.map(n=>page==='schizas'?n.getAttribute('aria-label'):(n.querySelector('h2,h3,strong')||n).textContent.trim().replace(/\s+/g,' '));
   const stamp=JSON.stringify(titles);
   if(stamp!==key){
    key=stamp;
    pick.replaceChildren();
    if(!select)pick.add(new Option('Выбрать находку',''));
    titles.forEach((text,i)=>pick.add(new Option(text,String(i))));
    title.textContent=spec.label+' · '+items.filter(n=>!n.disabled&&!/^— (Не выбрано|Выберите)/.test(n.textContent)).length;
   }
   items.forEach((item,i)=>{pick.options[i+(select?0:1)].disabled=!!item.disabled});
   pick.disabled=!items.length||!!select?.disabled;
   if(select)pick.selectedIndex=select.selectedIndex;
   else {
    const marked=n=>n&&(n.getAttribute('aria-pressed')==='true'||(n.id&&location.hash==='#'+n.id));
    const current=marked(items[pick.selectedIndex-1])?pick.selectedIndex-1:items.findIndex(marked);
    if(current>=0||page!=='schizas')pick.selectedIndex=current+1;
   }
  };
  refresh.push(update);update();
  if(spec.cards)document.addEventListener('click',event=>{
   const index=items.indexOf(event.target.closest?.(spec.cards));
   if(index>=0)pick.selectedIndex=index+1;
  },true);
  pick.onchange=()=>{
   if(!pick.value)return;
   const item=items[Number(pick.value)];
   if(!item?.isConnected){update();return}
   const select=spec.selector&&one(spec.selector);
   let target=select||item;
   expose(target);
   if(select){
    select.selectedIndex=item.index;
    select.dispatchEvent(new Event('change',{bubbles:true}));
   }else if(item.matches('button'))item.click();
   else{
    if(item.hidden)one('[data-filter275="all"]')?.click();
    location.hash=item.id;
   }
   refresh.forEach(fn=>fn());
   requestAnimationFrame(()=>{
    if(!target.isConnected||!visible(target))return;
    if(page==='elbow-clinical'&&spec.selector==='#elbow-group')return;
    const rect=target.getBoundingClientRect();
    if(rect.top<70||rect.top>innerHeight*.55){
     target.style.scrollMarginTop='94px';target.scrollIntoView({block:'start'});
    }
   });
  };
 }
 let pending=false;
 const sync=()=>{
  if(pending)return;
  pending=true;requestAnimationFrame(()=>{pending=false;refresh.forEach(fn=>fn())});
 };
 for(const name of ['change','click','hashchange','pageshow','popstate'])window.addEventListener(name,sync,true);
 const observer=new MutationObserver(sync);
 for(const {selector,cards} of entries){
  const node=selector?one(selector):one(cards)?.parentElement;
  if(node)observer.observe(node,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','disabled','selected']});
 }
}

function installDirect426(page){
 if(window.self!==window.top||document.querySelector('atlas-direct'))return;
 const routes=routes426[page];
 if(!routes?.length)return;
 const anchor=[...document.querySelectorAll('main h1,h1,#formLink18')].find(n=>n.getClientRects().length);
 if(!anchor)return;
 const host=document.createElement('atlas-direct'),root=host.attachShadow({mode:'open'});
 host.style.cssText='display:block;grid-column:1/-1;width:100%;min-width:0;margin:5px 0';
 const pick=document.createElement('select');
 pick.style.cssText='width:100%;box-sizing:border-box;min-height:44px;background:#142b36;color:#9ce5d6;border:1px solid #47717c;border-radius:10px;font:600 15px system-ui;padding:5px';
 const label=({'knee':'МР-примеры и типы Ramp','orads-mri':'Образования и примеры','female-pelvis-clinical':'Влагалище и вульва','prostate-cancer':'PI-RADS и МР-примеры','perianal-mri':'Свищи влагалища','testis-benign':'Находки мошонки'})[page]||'По находке';
 pick.setAttribute('aria-label',label);
 pick.add(new Option(label+' · '+routes.length,''));
 for(const [text,href] of routes)pick.add(new Option(text,href));
 pick.onchange=()=>{
  const href=pick.value;pick.selectedIndex=0;
  if(!href)return;
  if(href.startsWith('!')||href.startsWith('@')){
   const attr=href[0]==='!'?'data-feature':'data-cyst';
   const target=document.querySelector('button['+attr+'="'+CSS.escape(href.slice(1))+'"]');
   if(!target)return;
   for(let p=target.parentElement;p;p=p.parentElement)if(p.matches('details'))p.open=true;
   target.click();target.scrollIntoView({block:'center'});return;
  }
  const next=new URL(href,location.href);
  if(next.hash&&next.pathname===location.pathname&&next.search===location.search){
   const node=document.getElementById(next.hash.slice(1));
   for(let n=node;n;n=n.parentElement)if(n.matches('details'))n.open=true;
   node?.scrollIntoView({block:'start'});
  }
  location.assign(next.href);
 };
 root.append(pick);
 if(page==='presacral-masses'&&document.querySelector('#presacralCases'))document.querySelector('#presacralCases').before(host);
 else anchor.after(host);
}
