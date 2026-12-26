// Shared menu configuration. Keep each destination's original query and fragment.
export const regionNavigation={
 brain:{title:'МРТ',url:'brain.html?set=multiplanar',ct:'head-ct.html',hint:'Нормальная анатомия · 3D T1',navigator:'brain-oncology247.html'},
 orbits:{title:'МРТ',url:'orbits-anatomy.html',ct:'ct-face.html',labels:{'orbits-206':'Навигатор','orbits-208':'Толщина мышц'}},
 'temporal-bone':{title:'МРТ · ВСП',url:'temporal-bone-fiesta.html'},
 spine:{title:'Поясница',url:'spine-mri.html',hint:'МРТ поясничного отдела · норма'},
 'face-neck':{title:'МРТ',url:'face-neck-mri.html',ct:'ct-face.html',extra:['primary21','Носоглотка и язык']},
 shoulder:{title:'МРТ',url:'shoulder-mri.html',ct:'ct6.html?area=shoulder',navigator:'shoulder-navigator.html'},
 elbow:{title:'МРТ',url:'elbow-mri.html',ct:'ct6.html?area=elbow'},
 wrist:{title:'Норма',url:'wrist-mri.html',navigator:'wrist-navigator.html'},
 knee:{title:'МРТ',url:'knee-mri.html',ct:'ct6.html?area=knee',navigator:'knee-navigator.html'},
 hip:{title:'Норма',url:'hip-mri.html'},
 'male-pelvis':{title:'Норма',url:'male-pelvis-mri.html?pelvisOrigin=male',navigator:'male-pelvis-navigator.html?pelvisOrigin=male',
  labels:{'male-pelvis-043':'PI-RADS · оценка','male-pelvis-044':'ПСА · расчёт'}},
 'female-pelvis':{title:'Норма',url:'female-pelvis-mri.html?pelvisOrigin=female',navigator:'female-pelvis-navigator.html?pelvisOrigin=female',
  navigatorAlias:'female-pelvis-navigator.html'},
 abdomen:{title:'МРТ',url:'abdomen-mri.html',ct:'abdomen-ct.html'},
 breast:{title:'Фон · BPE',url:'breast-bpe.html',hint:'Фоновое паренхиматозное усиление',labels:{'breast-062':'BI-RADS · критерии'},
  examples:['BI-RADS · МР-примеры','breast-birads.html']},
 foot:{title:'Норма',url:'foot-mri.html',labels:{'foot-190':'Синдесмоз · оценка'}},
 bones:{title:'Варианты нормы',url:'bone-marrow.html'},
 'upper-limb':{title:'Норма',url:'upper-limb-mri.html',joints:[['Плечо','shoulder'],['Локоть','elbow'],['Запястье','wrist']]},
 'lower-limb':{title:'Норма',url:'lower-limb-mri.html',joints:[['ТБС','hip'],['Колено','knee'],['Стопа','foot']],extra:['trauma21','После травмы']}
};
const style=`
.clinicalStart .menuHeader #heading,.clinicalStart .moduleSearch input,.clinicalStart .guidePair419>*,
.clinicalStart .areaGuide419 a,.clinicalStart #cards .atlasQuick .qGrid>*,
.clinicalStart #cards .work .brainRowTitle{font-family:system-ui,Arial,sans-serif}
.clinicalStart .moduleSearch svg{margin-right:5px}
.clinicalStart .moduleSearch input{min-width:0;font-size:15px}
.clinicalStart .regionHeading,.clinicalStart .sectionLine,.clinicalStart #cards [data-repeat21]+.atlasCite{display:none!important}
.clinicalStart .guidePair419{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:5px;margin:6px 0}
.clinicalStart .guidePair419>* ,.clinicalStart .guidePair419 #openGuide419{
 display:flex;align-items:center;justify-content:center;text-align:center;min-width:0;box-sizing:border-box;
 min-height:49px;line-height:1.16;padding:5px 3px;border:1px solid #416476;border-radius:11px;
 background:#153040;color:#d9f1fb;font:650 14px/1.16 system-ui,Arial,sans-serif;overflow-wrap:anywhere;text-decoration:none}
.clinicalStart .findingActions>button[aria-expanded=true]{background:#19423f;color:#b8fff0;border-color:#5bb8a4}
.clinicalStart .findingActions>button[aria-expanded]::after{font-size:11px;content:'▸';margin-left:4px}
.clinicalStart .findingActions>button[aria-expanded=true]::after{content:'▾'}
.clinicalStart .areaGuide419.breastPins{grid-template-columns:repeat(2,minmax(0,1fr))}
.clinicalStart .areaGuide419 a{min-width:0;padding:4px 2px;box-sizing:border-box;font-size:14px}
.clinicalStart #cards .atlasQuick{margin:0;grid-column:1/-1}
.clinicalStart #breastHome[hidden],.clinicalStart .findingPicker21[hidden]{display:none!important}
.clinicalStart .atlasQuick .qGrid>*{font-size:14px;overflow-wrap:anywhere}
.clinicalStart dialog.qSheet{top:0;left:0;right:0;bottom:0}
.clinicalStart .qSheet .qBody{grid-template-columns:minmax(0,1fr)}
.clinicalStart .regionalWork,.clinicalStart .work419,.clinicalStart .viewport419{box-sizing:border-box;min-width:0;max-width:100%}
.clinicalStart .regionalWork .workTabs6{flex-wrap:nowrap}
.clinicalStart .work419 .viewport419{height:34vh;height:clamp(190px,34dvh,410px)}
.clinicalStart .work419 .row419 button{white-space:normal;overflow-wrap:anywhere}
.clinicalStart .areaMatches:not(:empty){scroll-margin-top:72px}
.clinicalStart .areaShortcuts{margin:4px 0}
.clinicalStart .findingPicker21 summary{color:#b4eddf;font:600 14px system-ui,Arial,sans-serif}
.clinicalStart #cards .studyLinks{grid-column:1/-1;margin:6px 0}
.clinicalStart #cards .studyLinks>a:only-child{grid-column:1/-1}
.clinicalStart #cards .studyLinks>a small{display:none}
.clinicalStart .guidePair419.hasCT{grid-template-columns:0.78fr 0.78fr 1.35fr}
.clinicalStart .guidePair419.hasCT a{font-size:13px;hyphens:manual}
.clinicalStart .guidePair419 a.methodCT{color:#92e6d9;border-color:#42736f}
.clinicalStart .guidePair419 a,.clinicalStart .guidePair419 #openGuide419{overflow-wrap:normal}
.clinicalStart .findingActions,.clinicalStart .lookupActions,.clinicalStart .jointLinks{
 display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:0 0 6px}
.clinicalStart .findingActions>.findingPicker21{margin:0;min-width:0}
.clinicalStart .findingActions{grid-template-columns:minmax(0,0.82fr) minmax(0,1.18fr)}
.clinicalStart .findingActions>details[open],.clinicalStart .findingActions>details:only-child{grid-column:1/-1}
.clinicalStart .findingActions.expanded>button,.clinicalStart .personalMenu[hidden],.clinicalStart .personalBar [hidden]{display:none!important}
.clinicalStart .personalBar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:6px 0;grid-column:1/-1}
.clinicalStart .personalBar .personalMenu:only-child,.clinicalStart .personalBar .qAll[hidden]+details,
.clinicalStart .personalBar .personalMenu[open]{grid-column:1/-1}
.clinicalStart .personalBar.expanded>.qAll{display:none!important}
.clinicalStart .personalBar .areaShortcuts:empty{display:none}
.clinicalStart .personalBar .areaShortcuts button{font:600 14px system-ui}
.clinicalStart .personalBar summary::-webkit-details-marker{display:none}
.clinicalStart .personalMenu .areaShortcuts,.clinicalStart .advancedRoutes{
 display:flex;flex-wrap:wrap;gap:6px;min-width:0;margin:6px 0}
.clinicalStart .personalMenu .areaShortcuts button,.clinicalStart .advancedRoutes>*{
 flex:1 1 124px;text-align:center;min-height:44px;min-width:0;box-sizing:border-box;overflow-wrap:anywhere}
.clinicalStart .advancedRoutes>a,.clinicalStart .advancedRoutes>button{
 display:flex;align-items:center;justify-content:center;text-decoration:none;padding:6px;
 color:#b0f3e8;border:1px solid #406a72;background:#14373c;border-radius:10px;font:600 14px/1.2 system-ui,Arial,sans-serif}
.clinicalStart .advancedRoutes>details,.clinicalStart .advancedRoutes>#breastHome{flex-basis:100%}
.clinicalStart .advancedRoutes .brainRow>img{width:32px;height:32px;flex:none;margin-right:8px}
.clinicalStart .advancedRoutes .brainRowText{min-width:0;text-align:left}
.clinicalStart .advancedRoutes .brainRowDescription{display:block;color:#a8c9dc;font:13px/1.3 system-ui}
.clinicalStart .personalMenu .areaMatches:empty{display:none}
.clinicalStart .personalMenu .areaMatches a{max-width:100%;overflow-wrap:anywhere}
.clinicalStart .personalMenu>summary::before{content:'☆'}
.clinicalStart .personalMenu[open]>summary::before{content:'▾'}
.clinicalStart .findingActions>button,.clinicalStart .lookupActions>button,.clinicalStart .lookupActions>a,.clinicalStart .jointLinks>a,
.clinicalStart .personalBar summary,.clinicalStart .personalBar>.qAll,.clinicalStart .findingActions summary,.clinicalStart .areaShortcuts>button{
 display:flex;align-items:center;justify-content:center;text-align:center;min-height:44px;min-width:0;
 font:600 14px/1.2 system-ui,Arial,sans-serif;box-sizing:border-box;cursor:pointer;white-space:normal;overflow-wrap:anywhere;
 border-radius:10px;border:1px solid #37576c;padding:5px;color:#aae9de;background:#152d39;text-decoration:none}
.clinicalStart .findingActions summary::before{content:'▸';margin-right:5px}
.clinicalStart .findingActions details[open]>summary::before{content:'▾'}
.clinicalStart .findingActions summary::-webkit-details-marker{display:none}
.clinicalStart .lookupActions>a{background:#1b3c41;color:#b1f1e2}
.clinicalStart .lookupActions[hidden],.clinicalStart .areaShortcuts>button[hidden],
.clinicalStart .areaShortcuts[hidden],.clinicalStart .jointLinks[hidden],.clinicalStart .boneTasks[hidden]{display:none!important}
.clinicalStart #cards>.jointLinks,.clinicalStart #cards>.studyLinks{
 grid-column:1/-1;width:100%;margin:0;box-sizing:border-box}
.clinicalStart #cards .atlasQuick .qGrid>*{font-size:14px;min-height:62px;padding:5px 3px;box-sizing:border-box}
.clinicalStart #cards .atlasQuick .qGrid>*>span{max-width:100%;overflow-wrap:anywhere}
.clinicalStart #cards .consoleRoutes a,.clinicalStart #cards .consoleRoutes summary{
 box-sizing:border-box;min-height:44px;cursor:pointer;padding:9px 7px;font:600 14px/1.25 system-ui,Arial,sans-serif;overflow-wrap:anywhere}
.clinicalStart #cards .consoleRoutes summary{color:#a5e8dc}
.clinicalStart .atlasQuick .qGrid.fourTiles{grid-template-columns:repeat(2,minmax(0,1fr))}
.clinicalStart .jointLinks{grid-template-columns:repeat(3,minmax(0,1fr))}
.clinicalStart #cards .work.mainTasks>.row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
.clinicalStart #cards .work.mainTasks .row>a,.clinicalStart #cards .work.mainTasks .row>button{min-height:44px;box-sizing:border-box;overflow-wrap:anywhere}
.clinicalStart .boneTasks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.clinicalStart #cards.bonesCompact .boneTasks .brainRow{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:4px;padding:7px 4px;min-width:0}
.clinicalStart #cards.bonesCompact .boneTasks .brainRowTitle{font-size:14px}
.clinicalStart .boneTasks .brainRowDescription,.clinicalStart .boneTasks .brainRowChevron{display:none}
.clinicalStart #cards>.studyLinks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
.clinicalStart #cards>.studyLinks>a{display:flex!important;align-items:center;justify-content:center;min-height:44px!important;white-space:normal;overflow-wrap:anywhere;box-sizing:border-box;line-height:1.2}
.clinicalStart #cards>.kTop>a{border:1px solid #47726f;background:#14343c;color:#a7f2e3;border-radius:11px;text-decoration:none;padding:7px;font:600 14px system-ui,Arial,sans-serif}
.clinicalStart #cards .work.mainTasks .row>a{display:flex;align-items:center;background:#152938;border:1px solid #385464;border-radius:10px;padding:6px;font-size:14px}
.clinicalStart #cards .layerLinks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,135px),1fr));grid-column:1/-1;gap:6px}
.clinicalStart #cards .layerLinks>a.brainRow{display:flex;align-items:center;min-height:48px;box-sizing:border-box;min-width:0;gap:6px;padding:7px;border:1px solid #3e706d;background:#123339;border-radius:10px;color:#b1f1e2}
.clinicalStart #cards .layerLinks .brainRowDescription,.clinicalStart #cards .layerLinks .brainRowChevron{display:none}
.clinicalStart #cards .layerLinks .brainRowTitle{font:600 14px/1.2 system-ui,Arial,sans-serif;overflow-wrap:anywhere}
.clinicalStart #cards .layerLinks>a.brainRow>img,.clinicalStart #cards .layerLinks>a.brainRow>svg{width:26px;height:26px;flex:none;margin-right:4px}
.clinicalStart #cards .consoleRoutes summary{font-size:13px;hyphens:auto}
.clinicalStart #cards .atlasQuick .qGrid>*>span{hyphens:auto;line-height:1.18;letter-spacing:-.2px}
.clinicalStart #breastHome summary{min-height:44px;box-sizing:border-box;font:600 14px/1.2 system-ui,Arial,sans-serif}
.clinicalStart #cards .atlasQuick .qGrid>*>svg{margin-bottom:2px}
@media(min-width:650px){
 .clinicalStart .boneTasks{grid-template-columns:repeat(3,minmax(0,1fr))}
 .clinicalStart .areaGuide419.breastPins{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media(min-width:650px) and (max-height:480px){
 .clinicalStart.compactRegion18 .menuHeader{height:auto;min-height:52px;padding-top:4px;padding-bottom:4px}
 .clinicalStart .menuMain{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:6px;align-items:center}
 .clinicalStart .menuMain>*{grid-column:1/-1}
 .clinicalStart .menuMain>.moduleSearch,.clinicalStart .menuMain>.guidePair419{grid-column:auto}
}
@media(max-width:359px){
 .clinicalStart .guidePair419>* ,.clinicalStart .guidePair419 #openGuide419,.clinicalStart .areaGuide419 a{font-size:13px}
 .clinicalStart .findingActions>button[aria-expanded]::after{margin-left:1px}
 .clinicalStart #cards .atlasQuick .qGrid>*{font-size:13px}
}
`;
const make=(tag,label='',className='')=>{
 const n=document.createElement(tag);n.textContent=label;n.className=className;
 if(tag==='button')n.type='button';
 return n;
};
function link(title,url,description){
 const n=make('a',title);n.href=url;
 if(description){n.title=description;n.setAttribute('aria-label',description)}
 return n;
}
function anatomy(area){
 const {title,url,ct,hint}=regionNavigation[area];
 const main=link(title,url,hint||(ct?'МРТ · нормальная анатомия':null));
 if(!ct)return [main];
 const arthro=ct.startsWith('ct6.html');
 const second=link(arthro?'КТ-артр.':'КТ',ct,arthro?'КТ-артрография':'КТ · нормальная анатомия');
 second.className='methodCT';
 return [main,second];
}
function joints(area){
 const items=regionNavigation[area].joints;
 if(!items)return;
 const nav=make('nav','','jointLinks');nav.setAttribute('aria-label','Перейти к суставу');
 for(const [text,id] of items)nav.append(link(text,'region.html?area='+id));
 return nav;
}
// Identity is used for presentation only. Never rewrite a clinical deep link.
function menuDestination(area,url){
 const config=regionNavigation[area];
 return config?.navigatorAlias===url?config.navigator:url;
}
function placeStudyLinks(quick,area){
 const study=quick.querySelector('.fpDirect,.kTop,#breastSchool');
 if(!study)return;
 // These controls are supplied by the common picker and the pins respectively.
 for(const a of study.querySelectorAll('a[href]')){
  const url=menuDestination(area,a.getAttribute('href'));
  if(url===regionNavigation[area].navigator||(area==='breast'&&url==='breast-mri.html#breastClock'))a.remove();
 }
 study.classList.add('studyLinks');
 return study;
}
function personalMenu(){
 const root=make('details','','personalMenu');
 root.append(make('summary','Мои материалы'));
 return root;
}
export function clinicalStart(area,input,host){
 if(!Object.hasOwn(regionNavigation,area))return;
 const pair=document.querySelector('.guidePair419'),pins=document.querySelector('.areaGuide419');
 const guide=pair?.querySelector('#openGuide419'),cases=pair?.querySelector('[data-case-index]');
 const picker=document.querySelector('.findingPicker21');
 if(!guide||!cases||!pins||!picker)return;
 const css=make('style',style);document.head.append(css);
 document.body.classList.add('clinicalStart');
 const methods=anatomy(area),jointLinks=joints(area);
 pair.classList.toggle('hasCT',methods.length===2);
 // The shortcut opens a scale or measurement. A similarly named tile opens examples.
 const {labels,examples,navigator:path}=regionNavigation[area];
 for(const a of pins.children){
  const label=labels?.[a.dataset.routeId];
  if(!label)continue;
  a.dataset.shortLabel=a.textContent;a.textContent=label;
  a.setAttribute('aria-label',label);
 }
 if(examples){
  pins.firstElementChild.after(link(...examples));
  pins.classList.add('breastPins');
 }
 guide.textContent='Шкалы и схемы';guide.setAttribute('aria-label','Шкалы и схемы');
 const advanced=make('nav','','advancedRoutes');
 advanced.setAttribute('aria-label','Разборы и расширенный подбор');
 advanced.append(cases);
 if(path)advanced.append(link('Подробный подбор',path));
 const personal=personalMenu();
 const actions=make('div','','findingActions'),summary=picker.querySelector('summary');
 const shortcuts=document.querySelector('.menuMain>.areaShortcuts');
 const results=document.querySelector('.menuMain>.areaMatches');
 const returnToGrid=make('button','К находкам');
 const lookup=make('div','','lookupActions'),more=link('Искать во всём атласе','index.html#atlasSearch');
 const clear=make('button','Очистить');
 // Transfer only on explicit request. Do not put typed text into a URL.
 more.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  try{sessionStorage.setItem('atlas.expandSearch',JSON.stringify({query:input.value,time:Date.now()}))}
  catch{more.href='index.html'}
 };
 const reset=()=>{
  input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));
 };
 clear.onclick=()=>{reset();input.focus()};
 returnToGrid.onclick=()=>{
  reset();
  const fold=actions.querySelector('button[aria-expanded]');
  if(fold?.getAttribute('aria-expanded')==='false')fold.click();
  const first=host.querySelector('.qGrid>*,.boneTasks>a');
  (first||input).focus({preventScroll:true});
  (first||host).scrollIntoView({block:'nearest'});
 };
 lookup.append(more,clear);
 summary.after(advanced);
 const personalBar=make('div','','personalBar');
 personalBar.append(personal);
 actions.append(picker);
 pair.replaceChildren(...methods,guide);
 if(shortcuts)personal.append(shortcuts,results);
 for(const [which,other] of [[picker,personal],[personal,picker]]){
  which.addEventListener('toggle',()=>{
   (which===picker?actions:personalBar).classList.toggle('expanded',which.open);
   if(which.open)other.open=false;
  });
 }
 input.closest('label').after(pair,pins,actions,lookup);
 input.setAttribute('aria-label','Поиск в текущей области');
 let previousSettings;
 return ()=>{
  previousSettings?.remove();
  personalBar.querySelector('.qAll')?.remove();
  advanced.querySelectorAll(':scope>details,:scope>#breastHome').forEach(e=>e.remove());
  const query=input.value.trim();
  lookup.hidden=!query;
  summary.textContent=query.includes('+')?'Изменить признаки':'Подбор по признакам';
  const recentActive=shortcuts?.querySelector('[aria-pressed=true]');
  personal.hidden=!!query;
  if(shortcuts){
   if(query){personal.open=false;lookup.after(results)}
   else{
    personal.append(results);
    if(recentActive)personal.open=true;
   }
  }
  if(query){
   actions.replaceChildren(returnToGrid,picker);
   return;
  }
  if(area==='bones'){
   const work=host.querySelector('.work'),tasks=work?.querySelector('.boneTasks');
   const btn=make('button',tasks?'Задачи':'К задачам');
   const saved=work?.querySelector('.areaShortcuts');
   personal.replaceChildren(personal.firstElementChild);
   personal.hidden=!saved;
   if(saved)personal.append(saved);
   if(tasks){
    work.classList.add('mainTasks');
    btn.setAttribute('aria-controls',tasks.id);
    const setOpen=open=>{tasks.hidden=!open;btn.setAttribute('aria-expanded',String(open))};
    setOpen(true);btn.onclick=()=>setOpen(tasks.hidden);
   }else btn.onclick=()=>work?.querySelector('button')?.click();
   actions.replaceChildren(btn,picker);
   if(tasks)tasks.after(personalBar);
   if(work)host.prepend(work);
   return;
  }
  const quick=host.querySelector('.atlasQuick'),grid=quick?.querySelector('.qGrid');
  const head=quick?.querySelector('.qHead'),toggle=head?.querySelector('button[aria-expanded]');
  if(!grid||!toggle)return;
  actions.replaceChildren(toggle,picker);
  grid.id=quick.id+'Grid';toggle.setAttribute('aria-controls',grid.id);
  const settings=head.querySelector('button');
  if(settings&&shortcuts){
   previousSettings=settings;shortcuts.append(settings);
  }
  const study=placeStudyLinks(quick,area);
  const all=quick.querySelector('.qAll');if(all)personalBar.prepend(all);
  head.remove();
  if(area==='foot'){
   const nav=host.querySelector(':scope > details[data-ankle-navigator]');
   if(nav){nav.querySelector('.brainRowTitle').textContent='Подробный подбор';advanced.append(nav)}
  }
  if(area==='breast'){
   const filters=host.querySelector('#breastHome');
   if(filters){
    filters.querySelector('summary').textContent='МР-примеры по сочетанию признаков';
    advanced.append(filters);
   }
  }
  host.prepend(quick);
  quick.after(personalBar);
  if(jointLinks)quick.after(jointLinks);
  const layers=host.querySelectorAll(':scope > a.brainRow[href*="layers="]');
  if(layers.length){
   const links=make('nav','','layerLinks');
   links.setAttribute('aria-label','Слои на нормальной анатомии');
   links.append(...layers);quick.after(links);
  }
  if(study)(host.querySelector('.consoleRoutes')||quick).after(study);
  function sync(){
   toggle.textContent=grid.hidden?'Показать находки':'Находки';
  }
  quick.addEventListener('gridchange',sync);sync();
 };
}

// Resolve duplicates again after the user folds or customizes the grid.
export function reconcileMenu(area,host){
 const targets=new Set(),visited=new Set();
 const priority=['.guidePair419 a','.areaGuide419 a','.findingPicker21 .advancedRoutes a','#cards [data-ct-entry]','#cards .atlasQuick a:not([hidden])','#cards .kQuick a',
  '#cards>a.brainRow','#cards .consoleRoutes a','#cards .brainChildren a',
  '#cards .kQuick+details a.brainRow','#cards .work [data-task=ssr]'];
 for(const selector of priority){
  for(const a of document.querySelectorAll(selector)){
   if(visited.has(a)||a.closest('.qGrid[hidden]'))continue;
   visited.add(a);
   const dest=menuDestination(area,a.getAttribute('href'));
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
