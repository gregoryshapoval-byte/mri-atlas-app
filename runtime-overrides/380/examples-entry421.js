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
   library.showPageExample(page,entry);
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
  entry.textContent='Пример';
  entry.setAttribute('aria-label','Пример описания и заключения');
  entry.style.cssText='cursor:pointer;min-height:44px';
  nav.append(entry);
  if(nav.childElementCount===5){
   nav.style.display='grid';nav.style.gridTemplateColumns='repeat(5,minmax(0,1fr))';
   for(const b of nav.children){b.style.fontSize='clamp(11px,3vw,13px)';b.style.paddingInline='1px'}
  }
 };
 followExample(page,entry);
 const slot=document.getElementById('adRead');
 if(slot){
  delete entry.joinTasks;
  entry.textContent='Пример';
  entry.setAttribute('aria-label','Пример описания и заключения');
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
 const load=()=>installForms(page);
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
 quick.textContent='Пример';
 quick.setAttribute('aria-label','Пример описания и заключения');
 quick.setAttribute('aria-haspopup','dialog');
 quick.style.cssText='position:fixed;z-index:17;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));width:auto;min-width:44px;min-height:44px;padding:6px 10px;border:1px solid #609e98;border-radius:12px;background:#153b40;color:#bef5ed;font:600 14px system-ui;cursor:pointer;box-shadow:0 2px 6px #0005';
 quick.onclick=()=>showPageExample(page,quick);
 document.body.append(quick);
 const visible=n=>{
  const r=n.getBoundingClientRect();
  return r.width&&r.height&&r.top>=0&&r.bottom<=innerHeight&&n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
 };
 let pending=false;
 function update(){
  pending=false;
  const hide=!entry.isConnected||document.querySelector('dialog[open],.fullscreenViewer')||
   document.activeElement?.matches('input,textarea,[contenteditable=true]')||
   visible(entry)||[...document.querySelectorAll('#clinicalKeys button')].some(n=>n.textContent==='Пример'&&visible(n));
  if(hide){quick.hidden=true;return}
  // Avoid pinning the shortcut over a frame or another control at the screen edge.
  quick.hidden=false;
  const y=innerHeight-34;
  const crowded=(x,y)=>document.elementsFromPoint(x,y).some(n=>n!==quick&&n.matches('button,a,input,select,img,canvas,video,summary,svg'));
  const aboveReturn=!!document.getElementById('reading19');
  const right=crowded(innerWidth-46,y)||aboveReturn;
  const left=right&&!crowded(46,y);
  quick.style.left=left?'10px':'auto';quick.style.right=left?'auto':'10px';
  quick.style.bottom='calc('+(right&&!left?'64':'10')+'px + env(safe-area-inset-bottom))';
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(update)}}
 for(const name of ['scroll','resize','pageshow','focusin','focusout','close','toggle','hashchange'])window.addEventListener(name,queue,true);
 new ResizeObserver(queue).observe(document.body);
 queue();
}
