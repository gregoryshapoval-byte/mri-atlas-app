import {revealReview} from './clinical-review.js';
import {essence} from './essence260-data.js';
import {hasExamples,showPageExample} from './examples-entry421.js';

const byId=id=>document.getElementById(id);
const make=(tag,label)=>{const e=document.createElement(tag);if(label)e.textContent=label;return e};
function addSample(bar,page){
 const entry=byId('formLink18');
 if(entry?.getClientRects().length&&getComputedStyle(entry).visibility!=='hidden')return;
 const sample=control('Описание и заключение',e=>showPageExample(page,e.currentTarget));
 sample.dataset.pageSample='';
 bar.append(sample);
}
function control(title,action){
 const button=make('button',title);button.type='button';button.onclick=action;return button;
}
const css=`
#clinicalKeys,#clinicalBrief,#clinicalDraft{box-sizing:border-box;min-width:0;width:100%;margin:5px 0;font:14px/1.35 system-ui;color:#e3edf6;text-align:left;overflow-wrap:anywhere;letter-spacing:normal}
#clinicalKeys{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));position:sticky;top:0;gap:4px;padding:4px 0;background:#101b25;z-index:12}
#clinicalKeys button,#clinicalDraft button{font:inherit;font-weight:600;line-height:1.2;font-size:clamp(11px,3.24vw,14px);padding:4px 2px;box-sizing:border-box;min-height:44px;min-width:0;border:1px solid #33586a;border-radius:10px;color:#a6e6db;background:#182d3b;cursor:pointer;white-space:normal;overflow-wrap:anywhere}
#clinicalKeys button:active,#clinicalKeys [aria-pressed=true]{background:#86e2cf;color:#102129}
#clinicalBrief,#clinicalDraft{background:#132d32;border-inline-start:3px solid #79dcc9;border-radius:9px;padding:7px 10px}
#clinicalBrief summary{padding:0;list-style:none;display:block;font:inherit;cursor:pointer;color:inherit}
#clinicalBrief summary::-webkit-details-marker{display:none}
#clinicalBrief summary::before{content:'＋';color:#87ead6;float:right}
#clinicalBrief[open] summary::before{content:'−'}
#clinicalBrief b,#clinicalDraft b{color:#87ead6}
#clinicalBrief summary div+div{margin-top:3px}
#clinicalBrief summary div:last-child,#clinicalBrief summary div:last-child b{color:#ffdaaa}
#clinicalBrief>div{margin-top:7px}
#clinicalDraft[hidden]{display:none}
#clinicalDraft button{margin:4px 4px 4px 0;padding:6px 9px}
#clinicalDraft textarea{width:100%;box-sizing:border-box;min-height:110px;font:inherit}
#clinicalDraft p{font:inherit;margin:5px 0;color:inherit}
#clinicalBrief .essence260{margin:6px 0}
#clinicalBrief .essence260 dl{margin:0}
#clinicalBrief .essence260-row{padding:5px 0}
body.hasClinicalKeys .atlasTools251{gap:4px;justify-content:start;margin:0 0 4px;padding:3px 0;border:0}
body.hasClinicalKeys .atlasTools251 small{display:none}
body.hasClinicalKeys .atlasTools251 :is(button,a){font-size:12px;padding:5px 7px;min-height:44px}
body.hasClinicalKeys main>h1{font-size:clamp(17px,4.7vw,22px);line-height:1.2;margin:5px 0}
@media(max-height:460px){#clinicalKeys{position:static}}
`;
function field(label,value){
 const line=make('div');line.append(make('b',label+' · '),value);return line;
}
function reveal(node){
 const chain=[];
 for(let el=node;el;el=el.parentElement)chain.unshift(el);
 for(const el of chain){
  if(el.tagName==='DETAILS')el.open=true;
  if(!el.hidden)continue;
  const tab=byId(el.getAttribute('aria-labelledby'))||[...document.querySelectorAll('button[data-section],button[data-tab],[role=tab]')].find(t=>el.id&&(t.dataset.section===el.id||t.dataset.tab===el.id||t.getAttribute('aria-controls')===el.id));
  tab?.click();
 }
}
const frameSelectors=[
 '.neuro-view-image','.n306-image','.neuro353-image','.gbm-crop','.primary4-stage-button',
 '.a274-frame','.k273-panel','.g283frame','.panelCrop','#gallery266 .image266','.case266 .image266','.adenoCrop','.myomaCrop',
 '.ec8-image-box','.rectal6-frame','.fistula8-crop','.elbow-lateral-photo','.cs3-picture','.photo269',
 '.ovImage','.panel326','.shoulder-focused','.wrist-image-button','#caseView figure','#realCase figure'
].join(',');
const activeFrame=()=>[...document.querySelectorAll(frameSelectors)].find(n=>n.getClientRects().length&&!n.closest('dialog,details:not([open]),[hidden]'));
function goTo(node,bar,focusFrame=false){
 revealReview(node);reveal(node);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   const offset=getComputedStyle(bar).position==='sticky'?bar.offsetHeight+8:6;
   if(focusFrame){
    const frame=[...node.querySelectorAll(frameSelectors)].find(n=>n.getClientRects().length&&!n.closest('[hidden],details:not([open])'));
    node=frame||(node.getClientRects().length?node:activeFrame())||node;
    reveal(node);
   }
   node.style.scrollMarginTop=offset+'px';
   node.scrollIntoView({block:'start',behavior:'instant'});
 }));
}
// Named destinations only. Never expose an answer from a quiz or clone a report.
const taskTargets={
 'prostate-recurrence':[['PI-RR','assessment'],['Критерии','criteria'],['Разбор','report']],
 'prostate-cancer':[['Плотность ПСА','primaryVolume'],['PI-RADS','assessment'],['Стадирование','primaryStaging'],['Проверка','report']],
 'rectal-cancer':[['Глубина','localStage'],['Узлы','nodeTool'],['EMVI','emviTool'],['Разбор','report']],
 'cervical-cancer':[['Размеры','cc9-map'],['FIGO','ccGuide']],
 'endometrial-cancer':[['Инвазия','ec8-assessment'],['FIGO','ec-stages'],['Подробно','ec-reports']],
 'orads-mri':[['Оценка','score'],['Критерии','ov-guide'],['Подробно','report280']],
 'breast-mri':[['BI-RADS','birads'],['Циферблат','breastClock'],['Проверка','report']],
 'knee-sif':[['Все примеры','reports325']],
 cartilage:[['Размеры','anatomy326'],['Шкалы','compare326'],['Все примеры','reports326']],
 virads:[['Критерии','u9rules'],['Сравнение','compare'],['Ловушки','pitfalls']]
};
function taskLinks(page,title){
 const rows=taskTargets[page];
 if(!rows||byId('atlasTasks'))return;
 const nav=make('nav');nav.id='atlasTasks';nav.setAttribute('aria-label','Инструменты раздела');
 for(const [label,id] of rows){
  if(!byId(id))continue;
  const jump=()=>{
   const dest=byId(id);if(!dest)return;
   // This viewer switches its own sections on hashchange.
   if(page==='endometrial-cancer'&&location.hash!=='#'+id){
    location.hash=id;return;
   }
   goTo(dest,byId('clinicalKeys')||nav);
  };
  const b=control(label,()=>{
   for(const action of nav.children)action.setAttribute('aria-pressed',String(action===b));
   jump();
  });
  b.setAttribute('aria-controls',id);
  nav.append(b);
 }
 if(!nav.childElementCount)return;
 document.head.append(make('style',`
 #atlasTasks{display:flex;flex-wrap:wrap;gap:4px;margin:5px 0;grid-column:1/-1}
 #atlasTasks button[aria-pressed=true]{background:#99e7d6;color:#102637}
 #atlasTasks button{flex:1 1 85px;min-width:0;min-height:44px;padding:4px 2px;white-space:normal;overflow-wrap:anywhere;cursor:pointer;background:#16323d;color:#a6eee0;border:1px solid #33586a;border-radius:10px;font:600 14px/1.2 system-ui,Arial,sans-serif}
 `));
 title.after(nav);
 byId('formLink18')?.joinTasks?.(nav);
 const target=location.hash.slice(1);
 if((rows.some(([,id])=>id===target)||page==='knee-sif'&&['compare325','anatomy325'].includes(target))&&page!=='endometrial-cancer'){
  requestAnimationFrame(()=>{
   const dest=byId(target);
   if(dest&&location.hash==='#'+target)goTo(dest,byId('clinicalKeys')||nav);
  });
 }
}
// Only reviewed destinations. Keep the existing draft and all original report anchors.
const reviewed19=new Set('acl-postop adenomyosis after-treatment ankle-impingement ankle-ligaments ankle-tendons atrophy biceps-tendon bladder-urethra bone-guide bone-lesions bone-marrow bone-protocol bone-ssr brachial-plexus-mri brain brain-3d brain-clinical299 brain-cysts brain-infections brain-metastases-module brain-mimics331 brain-oncology247 brain-trauma brain-tumor-cases brain-tumors breast-birads breast-bpe breast-implants breast-mimics breast-mri breast-postop breast-real breast-response breast-staging breast-station cartilage cerebral-arteries cervical-cancer chiari collateral-ligaments cruciate-ligaments csf-disorders cuff demyelination dural-av-fistula endometrial-cancer endometriosis epilepsy female-pelvis-clinical female-pelvis-mri female-pelvis-navigator female-post-treatment fibroids foot-arthritis foot-mri foot-nerves foot-stress glioma-followup hand-mri head-ct heel-pain knee knee-3d knee-arthritis knee-bursae knee-mri knee-navigator knee-nerves knee-sif knee-tissues ligaments male-pelvis-mri male-pelvis-navigator male-urethra morton-neuroma moyamoya306 mullerian-anomalies neurofibromatosis nvc310 optic-pathway orads-mri orbit-apex orbit-globe orbit-inflammation orbit-lacrimal orbit-muscles orbit-navigator orbit-protocol orbit-tumors orbit-vascular orbits-anatomy pacns306 patella-atlas pelvic-prolapse pelvis-stress perianal-cases perianal-mri peritoneum-spaces pilonidal-sinus presacral-masses prostate-adt prostate-cancer prostate-comparisons prostate-recurrence rcvs306 rectal-cancer rectal-post-treatment sacroiliitis shoulder shoulder-hill-sachs shoulder-instability shoulder-labrum shoulder-labrum-model shoulder-mri shoulder-navigator shoulder-stage7 shoulder-stage8 shoulder-stage9 small-vessel stroke talar-olt testis-benign toxic-hypoxic vascular-malformations vascular-mimics306 venous-aneurysm-sah virads wrist-arthritis-atlas wrist-bone-atlas wrist-cartilage-atlas wrist-clinical wrist-druj wrist-instability wrist-interosseous wrist-mass-atlas wrist-mri wrist-navigator wrist-nerve-atlas wrist-nerves wrist-tendon-atlas wrist-tfcc-normal'.split(' '));
// One temporary return point for long jumps within this document. No storage.
function returnToReading19(){
 let back,token=0;
 const clear=()=>{token++;back?.remove();back=null};
 document.addEventListener('change',e=>{if(e.target.matches('select')&&!e.target.closest('dialog'))clear()});
 window.addEventListener('pagehide',clear);
 document.addEventListener('click',e=>{
  const item=e.target.closest('#clinicalKeys button,#atlasTasks button,main a[href^="#"]');
  if(!item||item.closest('dialog')||item.id==='formLink18'||item.closest('[hidden]'))return;
  const top=scrollY;
  if(document.documentElement.scrollHeight<3*innerHeight)return;
  if(back)return;
  const ticket=++token;
  const anchor=document.elementFromPoint(innerWidth/2,innerHeight*.45);
  const before=anchor?.getBoundingClientRect().top;
  setTimeout(()=>{
   if(ticket!==token||Math.abs(scrollY-top)<innerHeight*.8||document.querySelector('dialog[open]'))return;
   const b=control('↶ К месту чтения',()=>{
    const shift=anchor?.isConnected&&anchor.getClientRects().length?
     anchor.getBoundingClientRect().top-before:top-scrollY;
    clear();
    window.scrollTo({top:Math.abs(scrollY+shift-top)<innerHeight?scrollY+shift:top,behavior:'instant'});
    item.focus({preventScroll:true});
   });
   b.id='reading19';back=b;
   b.style.cssText='position:fixed;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:18;padding:8px 12px;min-height:44px;width:auto;border-radius:12px;border:1px solid #61938f;background:#153844;color:#b7f4e5;font:600 14px system-ui';
   document.body.append(b);
  },320);
 },true);
}
export function installClinicalKeys(){
 const main=document.querySelector('main'),title=main?.querySelector('h1'),page=location.pathname.split('/').pop().replace(/\.html$/,'');
 if(!main||!title||byId('clinicalKeys'))return;
 if(reviewed19.has(page))returnToReading19();
 taskLinks(page,title);
 const scope=document.body.dataset.scope271;
 const family=scope?.endsWith('-arthritis')?'inflammatory-arthritis':scope?.endsWith('-stress')?'stress-fractures':scope?.endsWith('-nerves')?'tunnel-neuropathies':null;
 const shared={'cartilage-legacy':'cartilage','cruciate-ligaments':'ligaments','collateral-ligaments':'ligaments'};
 const data=essence[page]||essence[family]||essence[shared[page]];
 if(!data)return nativeKeys(page,main,title);
 const bar=make('nav'),brief=make('details'),draft=make('section'),summary=make('summary');
 bar.id='clinicalKeys';brief.id='clinicalBrief';draft.id='clinicalDraft';draft.hidden=true;
 bar.setAttribute('aria-label','У консоли');brief.setAttribute('aria-label','Ориентиры раздела');
 function fillBrief(item){
  summary.replaceChildren(field('Признак',item.key),field('Отличие',item.mimic),field('Ловушка',item.nonspecific));
  brief.replaceChildren(summary,field('Проверить',item.look),field('Дополнительно',item.support),field('Для протокола',item.report));
 }
 let updateElbow;
 if(page==='elbow-clinical'){
  // Keep the summary in sync with the current example, including in-page case changes.
  const bursae={
   'biceps-bursa':{
    key:'Жидкость вокруг дистального сухожилия бицепса у бугристости лучевой кости.',
    mimic:'Проследите волокна до прикрепления в двух плоскостях.',
    nonspecific:'Жидкость в сумке сама по себе не доказывает разрыв.',
    look:'Сопоставьте содержимое сумки с сигналом в сухожилии.',
    support:'На аксиальном примере стрелка указывает на двуглаволучевую сумку, наконечник — на межкостную.',
    report:'Размеры сумки, стенки, содержимое и состояние дистального сухожилия бицепса.'
   },
   olecranon:{
    key:'Скопление жидкости в подкожной сумке над локтевым отростком.',
    mimic:'Проверьте непрерывность дистального сухожилия трицепса.',
    nonspecific:'По МР-сигналу нельзя надёжно определить причину бурсита.',
    look:'Сопоставьте аксиальные и сагиттальные срезы.',
    support:'Оцените толщину стенок, перегородки и окружающую клетчатку.',
    report:'Размеры скопления, содержимое, состояние стенок, прилежащего сухожилия и кости.'
   }
  };
  updateElbow=()=>{
   const normalKeys=[...bar.children];
   const jumps=main.querySelector('.elbow-case-jumps');
   const run=selector=>()=>{
    if(byId('panel0')?.hidden)byId('tab0')?.click();
    jumps.querySelector(selector)?.click();
   };
   const actions=[
    control('Сравнить',run('[aria-expanded]')),
    control('Норма',run('a[href*="elbow-mri"]')),
    control('Описание и заключение',run('[data-elbow-report]'))
   ];
   const update=()=>{
    const item=bursae[byId('elbow-case')?.value];
    fillBrief(item||data);
    if(!jumps)return;
    const keys=item?[normalKeys[0],...actions,...normalKeys.slice(2)]:normalKeys;
    bar.replaceChildren(...keys);
    bar.style.gridTemplateColumns='repeat('+keys.length+',minmax(0,1fr))';
   };
   update();
   main.addEventListener('change',e=>{if(e.target.matches('#elbow-case,#elbow-group'))update()});
  };
 }else fillBrief(data);

 const style=make('style',css);document.head.append(style);
 document.body.classList.add('hasClinicalKeys');
 const tools=main.querySelector('.atlasTools251');
 if(tools){
  const search=tools.querySelector('.atlasSearchLink252');
  if(search){search.title=search.textContent;search.textContent='Поиск'}
 }
 const old=document.querySelector('.essence260');
 if(old&&!old.closest('details,[hidden],[role=tabpanel]')){
   // The original six fields and their anchors remain accessible on expansion.
   brief.replaceChildren(summary,old);
 }
 let anchor=title;
 while(anchor.parentElement&&anchor.parentElement!==main)anchor=anchor.parentElement;
 if(anchor.matches('details,[hidden]'))main.prepend(bar,brief,draft);else anchor.after(bar,brief,draft);
 const tabs=[...main.querySelectorAll('button[role=tab],button[data-tab],button[data-section]')];
 const target=tab=>byId(tab?.getAttribute('aria-controls')||tab?.dataset.tab||tab?.dataset.section);
 const tabFor=re=>tabs.find(t=>re.test(t.textContent.trim())&&target(t));
 const get=ids=>ids.map(byId).find(e=>e&&main.contains(e));
 const first=tabFor(/^(МР-примеры|Реальные|Примеры|Снимки|МР-атлас|Галерея)/i);
 const diff=tabFor(/^(Отличия|Ловушки|Диф[фр]|Дифдиагноз|Сравнение)/i);
 const report=tabFor(/^(Описание$|Заключение|Шаблон|Описание и заключение)/i);
 const viewer=get(['gallery266','photos272','photos274','photos275','gallery323','gallery324','gallery325','adenoClinical','myomaClinical','cuff-stage3','real281','presacralCases','sif269','anomaly11','zabramski-photos','neuro306','neuro353-mets','real338','gallery326','viewer','photos271','real','gallery','cases','caseViewer','realCases','instability-mri'])||target(first)||activeFrame();
 const details=get(['differences','neck-differences','mimics','compare323','compare324','compare325','compare326','compare271','fistula-diagnostic-pairs'])||target(diff);
 const protocol=target(report)||get(['report','neck-report','reports323','reports324','reports325','reports326','report280','reporting']);
 function jump(label,resolve){
   const b=control(label,()=>{
     const dest=resolve();
     if(!dest)return;
     for(const x of bar.children)x.setAttribute('aria-pressed',String(x===b));
     draft.hidden=dest!==draft;
     if(dest===brief)brief.open=true;
     goTo(dest,bar,label==='Снимки');
   });
   bar.append(b);
 }
 if(['ankle-ligaments','ankle-tendons','talar-olt','ankle-impingement','heel-pain'].includes(page)){
   jump('Снимки',()=>byId('photos274')||byId('scheme274'));
   jump('Отличия',()=>byId('ligReview')||details||brief);
   const reportButton=control('Описание и заключение',event=>{
     const current=byId('report274'),notes=byId('notes274');
     if(current)current.click();
     else if(notes)goTo(notes,bar);
     else showPageExample(page,event.currentTarget);
   });
   reportButton.dataset.ankleReport='';
   bar.append(reportButton);
   bar.style.gridTemplateColumns='1fr 1fr 1.75fr';
   return;
 }
 const firstPanel=target(tabs[0])||get(['topics271','features','patterns','primary','criteria']);
 if(viewer||firstPanel)jump(viewer?'Снимки':'Разбор',()=>viewer||firstPanel);
 jump('Отличия',()=>details||brief);
 if(hasExamples(page)){
  addSample(bar,page);
 }else if(protocol)jump('Описание',()=>protocol);
 bar.style.gridTemplateColumns='repeat('+bar.childElementCount+',minmax(0,1fr))';
 updateElbow?.();
}
// Specialised viewers keep their own case-dependent guidance. Resolve the
// current case on each click, including after a filter or a tab change.
function nativeKeys(page,main,title){
 const frame='.neuro-view-image|#neuro306';
 const links={
  virads:{Снимки:'.u9stage|#examples',Отличия:'#compare',Ловушки:'#pitfalls',Описание:'.u9report|#caseView'},
  'male-urethra':{Снимки:'.u9stage|#examples',Норма:'.u9normal|#caseView',Ограничения:'.limit|#caseView',Описание:'.u9report|#caseView'},
  'brain-tumor-cases':{Снимки:frame,Разбор:'#reference306|#neuro306',Описание:'.n306-report|#reference306|#neuro306',Галерея:'#gallery302'},
  'brain-oncology-reference327':{Снимки:frame,Паттерн:'#navigator302|#details306',Отличия:'#topic-differences|#reference306|#neuro306',Описание:'#topic-report|#guideChecklist|#details306'},
  nvc310:{Снимки:frame,Отличия:'#nvc-compare|#neuro306',Разбор:'#reference306|#neuro306'},
  'pilonidal-sinus':{Главное:'.short270',Снимки:'#gallery270|#photos270',Отличия:'#compare270',Описание:'#report270'},
  'knee-sif':{Снимки:'#gallery325',Измерения:'#anatomy325',Отличия:'#compare325',Описание:'#reports325'},
  'peritoneum-spaces':{Карта:'#atlas',Связи:'#connections',Органы:'#organs',Словарь:'#dictionary'}
 }[page];
 if(!links)return;
 const bar=make('nav');
 bar.id='clinicalKeys';
 bar.setAttribute('aria-label','У консоли');
 document.head.append(make('style',css));
 for(const [name,path] of Object.entries(links)){
  if(name==='Описание'&&hasExamples(page)){addSample(bar,page);continue}
  const button=control(name,()=>{
   const candidates=path.split('|').flatMap(s=>[...main.querySelectorAll(s)]);
   const dest=candidates.find(n=>n.getClientRects().length&&!n.closest('[hidden]'))||
    candidates.find(n=>!n.closest('[hidden]')||n.matches('[role=tabpanel]'))||
    candidates.find(n=>n.closest('[role=tabpanel]'));
   if(!dest)return;
   for(const x of bar.children)x.setAttribute('aria-pressed',String(x===button));
   goTo(dest,bar);
  });
  bar.append(button);
 }
 bar.style.gridTemplateColumns='repeat('+bar.childElementCount+',minmax(0,1fr))';
 let anchor=title;
 while(anchor.parentElement&&anchor.parentElement!==main)anchor=anchor.parentElement;
 anchor.after(bar);
}
