// The region owns its controls. Move the original nodes so custom pins,
// return positions, dialog triggers and the current search remain intact.
const entry={
 brain:['МРТ','brain.html?set=multiplanar','head-ct.html','Нормальная анатомия · 3D T1'],
 orbits:['МРТ','orbits-anatomy.html','ct-face.html'],
 'temporal-bone':['МРТ · ВСП','temporal-bone-fiesta.html'],
 spine:['Поясница','spine-mri.html',null,'МРТ поясничного отдела · норма'],
 'face-neck':['МРТ','face-neck-mri.html','ct-face.html'],
 shoulder:['МРТ','shoulder-mri.html','ct6.html?area=shoulder'],
 elbow:['МРТ','elbow-mri.html','ct6.html?area=elbow'],
 wrist:['Норма','wrist-mri.html'],
 knee:['МРТ','knee-mri.html','ct6.html?area=knee'],
 hip:['Норма','hip-mri.html'],
 'male-pelvis':['Норма','male-pelvis-mri.html?pelvisOrigin=male'],
 'female-pelvis':['Норма','female-pelvis-mri.html?pelvisOrigin=female'],
 abdomen:['МРТ','abdomen-mri.html','abdomen-ct.html'],
 breast:['Фон · BPE','breast-bpe.html',null,'Фоновое паренхиматозное усиление'],
 foot:['Норма','foot-mri.html'],
 bones:['Варианты нормы','bone-marrow.html'],
 'upper-limb':['Норма','upper-limb-mri.html'],
 'lower-limb':['Норма','lower-limb-mri.html']
};
const style=`
.clinicalStart .menuHeader #heading,.clinicalStart .moduleSearch input,.clinicalStart .guidePair419>*,
.clinicalStart .areaGuide419 a,.clinicalStart #cards .atlasQuick .qGrid>*,
.clinicalStart #cards .work .brainRowTitle{font-family:system-ui,Arial,sans-serif}
.clinicalStart .moduleSearch svg{margin-right:5px}
.clinicalStart .moduleSearch input{min-width:0;font-size:15px}
.clinicalStart .regionHeading,.clinicalStart .sectionLine,.clinicalStart [data-alternate-start]{display:none!important}
.clinicalStart .guidePair419{grid-template-columns:0.83fr 1.08fr 1.09fr;gap:5px;margin:6px 0}
.clinicalStart .guidePair419>* ,.clinicalStart .guidePair419 #openGuide419{
 display:flex;align-items:center;justify-content:center;text-align:center;min-width:0;box-sizing:border-box;
 min-height:49px;line-height:1.16;padding:5px 3px;border:1px solid #416476;border-radius:11px;
 background:#153040;color:#d9f1fb;font:650 14px/1.16 system-ui,Arial,sans-serif;overflow-wrap:anywhere;text-decoration:none}
.clinicalStart .guidePair419 [aria-expanded=true]{background:#19423f;color:#b8fff0;border-color:#5bb8a4}
.clinicalStart .guidePair419 [aria-expanded]::after{font-size:11px;content:'▸';margin-left:4px}
.clinicalStart .guidePair419 [aria-expanded=true]::after{content:'▾'}
.clinicalStart .areaGuide419.breastPins{grid-template-columns:repeat(2,minmax(0,1fr))}
.clinicalStart .areaGuide419 a{min-width:0;padding:4px 2px;box-sizing:border-box;font-size:14px}
.clinicalStart #cards .atlasQuick{margin:0;grid-column:1/-1}
.clinicalStart .atlasQuick .qHead{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:4px 0}
.clinicalStart .atlasQuick .qHead>*{display:grid;place-items:center;box-sizing:border-box;min-height:44px;
 background:#152938;color:#b6dfec;text-decoration:none;border:1px solid #385464;border-radius:10px;
 text-align:center;font:550 14px/1.2 system-ui,Arial,sans-serif}
.clinicalStart .atlasQuick .qHead>*:last-child:nth-child(odd){grid-column:1/-1}
.clinicalStart .atlasQuick>details[hidden],.clinicalStart #breastHome[hidden],.clinicalStart .atlasQuick .qHead [hidden],.clinicalStart .atlasQuick .qHead[hidden],.clinicalStart .findingPicker21[hidden]{display:none!important}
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
.clinicalStart .guidePair419.hasCT{grid-template-columns:0.73fr 0.73fr 1.15fr 1.15fr}
.clinicalStart .guidePair419.hasCT a{font-size:13px;hyphens:manual}
.clinicalStart .guidePair419 a.methodCT{color:#92e6d9;border-color:#42736f}
.clinicalStart .guidePair419 a,.clinicalStart .guidePair419 #openGuide419{overflow-wrap:normal}
.clinicalStart .findingActions,.clinicalStart .lookupActions,.clinicalStart .jointLinks{
 display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:0 0 6px}
.clinicalStart .findingActions>.findingPicker21{margin:0;min-width:0}
.clinicalStart .findingActions>.findingPicker21[open],.clinicalStart .findingActions>.findingPicker21:only-child{grid-column:1/-1}
.clinicalStart .findingActions>.findingPicker21[open]+button{display:none}
.clinicalStart .findingActions>button,.clinicalStart .lookupActions>button,.clinicalStart .lookupActions>a,.clinicalStart .jointLinks>a,
.clinicalStart .findingActions summary,.clinicalStart .areaShortcuts>button{
 display:flex;align-items:center;justify-content:center;text-align:center;min-height:44px;min-width:0;
 font:600 14px/1.2 system-ui,Arial,sans-serif;box-sizing:border-box;cursor:pointer;white-space:normal;overflow-wrap:anywhere;
 border-radius:10px;border:1px solid #37576c;padding:5px;color:#aae9de;background:#152d39;text-decoration:none}
.clinicalStart .findingActions summary::before{content:'▸';margin-right:5px}
.clinicalStart .findingActions details[open]>summary::before{content:'▾'}
.clinicalStart .findingActions summary::-webkit-details-marker{display:none}
.clinicalStart .lookupActions>a{background:#1b3c41;color:#b1f1e2}
.clinicalStart .lookupActions[hidden],.clinicalStart .areaShortcuts>button[hidden],
.clinicalStart .areaShortcuts[hidden],.clinicalStart .jointLinks[hidden],.clinicalStart .boneTasks[hidden]{display:none!important}
.clinicalStart #cards>.areaShortcuts,.clinicalStart #cards>.jointLinks,.clinicalStart #cards>.studyLinks{
 grid-column:1/-1;width:100%;margin:0;box-sizing:border-box}
.clinicalStart #cards>.areaShortcuts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
.clinicalStart #cards>.areaShortcuts>button,.clinicalStart #cards .work>.areaShortcuts>button{
 color:#bad5e0;background:#152632;padding:5px 2px;min-height:44px;font-size:13px}
.clinicalStart #cards .atlasQuick .qGrid>*{font-size:14px;min-height:62px;padding:5px 3px;box-sizing:border-box}
.clinicalStart #cards .atlasQuick .qGrid>*>span{max-width:100%;overflow-wrap:anywhere}
.clinicalStart #cards .atlasQuick .qHead{margin-bottom:0}
.clinicalStart #cards .atlasQuick .qHead>.qAll{font-size:14px;color:#a6e9dc;grid-column:1/-1}
.clinicalStart #cards .atlasQuick .qHead>.qAll:not(:only-child){grid-column:auto}
.clinicalStart #cards .atlasQuick .qHead>.qAll[hidden]+a{grid-column:1/-1}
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
 .clinicalStart .guidePair419 [aria-expanded]::after{margin-left:1px}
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
 const [title,url,ct,hint]=entry[area];
 const main=link(title,url,hint||(ct?'МРТ · нормальная анатомия':null));
 if(!ct)return [main];
 const arthro=ct.startsWith('ct6.html');
 const second=link(arthro?'КТ-артр.':'КТ',ct,arthro?'КТ-артрография':'КТ · нормальная анатомия');
 second.className='methodCT';
 return [main,second];
}
function joints(area){
 const items=area==='upper-limb'?[['Плечо','shoulder'],['Локоть','elbow'],['Запястье','wrist']]:
  area==='lower-limb'?[['ТБС','hip'],['Колено','knee'],['Стопа','foot']]:null;
 if(!items)return;
 const nav=make('nav','','jointLinks');nav.setAttribute('aria-label','Перейти к суставу');
 for(const [text,id] of items)nav.append(link(text,'region.html?area='+id));
 return nav;
}
function studyLinks(quick,head){
 const study=quick.querySelector('.fpDirect,.kTop,#breastSchool');
 if(!study)return;
 const advanced=study.querySelector('a[href$="-navigator.html"]');
 if(advanced){
  advanced.removeAttribute('style');advanced.textContent='Подробный подбор';head.append(advanced);
 }
 study.classList.add('studyLinks');
 const clock=study.querySelector('a[href*="breastClock"]');
 if(clock)clock.dataset.alternateStart='';
 return study;
}
function hideRepeats(host,area,methods,advanced){
 const targets=new Set(methods.map(a=>a.getAttribute('href')));
 if(advanced)targets.add(advanced.getAttribute('href'));
 if(area==='breast')targets.add('breast-birads.html');
 // Preserve alternate series, bookmarked targets and distinct filters.
 for(const a of host.querySelectorAll('a.brainRow,.kQuick a,[data-ct-entry]')){
  if(targets.has(a.getAttribute('href')))a.dataset.alternateStart='';
 }
 for(const group of host.querySelectorAll('details')){
  if(!group.querySelector(':scope > .brainChildren'))continue;
  if(!group.querySelector('a:not([data-repeat21]):not([data-alternate-start]),button'))group.dataset.alternateStart='';
 }
}
export function clinicalStart(area,input,host){
 if(!Object.hasOwn(entry,area))return;
 const pair=document.querySelector('.guidePair419'),pins=document.querySelector('.areaGuide419');
 const guide=pair?.querySelector('#openGuide419'),cases=pair?.querySelector('button:last-child');
 const picker=document.querySelector('.findingPicker21');
 if(!guide||!cases||!pins||!picker)return;
 const css=make('style',style);document.head.append(css);
 document.body.classList.add('clinicalStart');
 const methods=anatomy(area),jointLinks=joints(area);
 pair.classList.toggle('hasCT',methods.length===2);
 // The shortcut opens a scale or measurement. A similarly named tile opens examples.
 const labels={
  orbits:{'Орбита':'Навигатор','Мышцы':'Толщина мышц'},
  'male-pelvis':{'PI-RADS':'PI-RADS · оценка','ПСА':'ПСА · расчёт'},
  foot:{'Синдесмоз':'Синдесмоз · оценка'}
 }[area];
 for(const a of pins.children){
  if(!labels?.[a.textContent])continue;
  a.dataset.shortLabel=a.textContent;a.textContent=labels[a.textContent];
 }
 if(area==='breast'){
  pins.firstElementChild.textContent='BI-RADS · критерии';
  pins.firstElementChild.setAttribute('aria-label','BI-RADS · критерии');
  pins.firstElementChild.after(link('BI-RADS · МР-примеры','breast-birads.html'));
  pins.classList.add('breastPins');
 }
 guide.textContent='Шкалы и схемы';guide.setAttribute('aria-label','Шкалы и схемы');
 cases.textContent='Быстрые разборы';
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
  const fold=pair.querySelector('[aria-expanded]');
  if(fold?.getAttribute('aria-expanded')==='false')fold.click();
  const first=host.querySelector('.qGrid>*,.boneTasks>a');
  (first||input).focus({preventScroll:true});
  (first||host).scrollIntoView({block:'nearest'});
 };
 lookup.append(more,clear);
 actions.append(picker,cases);
 input.closest('label').after(pair,pins,actions,lookup);
 input.setAttribute('aria-label','Поиск в текущей области');
 let previousSettings;
 return ()=>{
  previousSettings?.remove();
  const query=input.value.trim();
  lookup.hidden=!query;
  summary.textContent=query.includes('+')?'Изменить признаки':'По признакам';
  const recentActive=shortcuts?.querySelector('[aria-pressed=true]');
  if(shortcuts){
   shortcuts.hidden=!!query;
   results.before(shortcuts);
  }
  if(query){
   pair.replaceChildren(...methods,returnToGrid,guide);
   return;
  }
  if(area==='bones'){
   const work=host.querySelector('.work'),tasks=work?.querySelector('.boneTasks');
   const btn=make('button',tasks?'По находке':'К задачам');
   if(tasks){
    work.classList.add('mainTasks');
    btn.setAttribute('aria-controls',tasks.id);
    const setOpen=open=>{tasks.hidden=!open;btn.setAttribute('aria-expanded',String(open))};
    setOpen(true);btn.onclick=()=>setOpen(tasks.hidden);
   }else btn.onclick=()=>work?.querySelector('button')?.click();
   pair.replaceChildren(...methods,btn,guide);
   if(work)host.prepend(work);
   return;
  }
  const quick=host.querySelector('.atlasQuick'),grid=quick?.querySelector('.qGrid');
  const head=quick?.querySelector('.qHead'),toggle=head?.querySelector('button[aria-expanded]');
  if(!grid||!toggle)return;
  pair.replaceChildren(...methods,toggle,guide);
  grid.id=quick.id+'Grid';toggle.setAttribute('aria-controls',grid.id);
  const settings=head.querySelector('button');
  if(settings&&shortcuts){
   previousSettings=settings;shortcuts.append(settings);
  }
  const study=studyLinks(quick,head);
  const all=quick.querySelector('.qAll');if(all)head.prepend(all);
  grid.after(head);
  if(area==='foot'){
   const nav=[...host.children].find(n=>n.tagName==='DETAILS'&&n.querySelector('summary')?.textContent.includes('Диагностический навигатор'));
   if(nav){nav.querySelector('.brainRowTitle').textContent='Подробный подбор';quick.append(nav)}
  }
  if(area==='breast'){
   const filters=host.querySelector('#breastHome');
   if(filters){
    filters.querySelector('summary').textContent='МР-примеры по сочетанию признаков';
    quick.append(filters);
   }
  }
  hideRepeats(host,area,methods,head.querySelector('a'));
  host.prepend(quick);
  if(shortcuts&&!recentActive)quick.after(shortcuts);
  if(jointLinks)quick.after(jointLinks);
  const layers=host.querySelectorAll(':scope > a.brainRow[href*="layers="]');
  if(layers.length){
   const links=make('nav','','layerLinks');
   links.setAttribute('aria-label','Слои на нормальной анатомии');
   links.append(...layers);quick.after(links);
  }
  if(study)(host.querySelector('.consoleRoutes')||shortcuts||quick).after(study);
  function sync(){
   toggle.textContent='По находке';
   head.hidden=grid.hidden||![...head.children].some(child=>!child.hidden);
   for(const node of quick.querySelectorAll('#breastHome,:scope > details'))node.hidden=grid.hidden;
  }
  quick.addEventListener('gridchange',sync);sync();
 };
}
