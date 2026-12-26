// The area owns the controls. Keep the original listeners, dialog focus and saved pins.
const entry={
 'female-pelvis':['Норма','female-pelvis-mri.html?pelvisOrigin=female'],
 breast:['Фон · BPE','breast-bpe.html'],
 knee:['Норма','knee-mri.html'],
 foot:['Норма','foot-mri.html']
};
const style=`
.clinicalStart .regionHeading,.clinicalStart .sectionLine,.clinicalStart [data-alternate-start]{display:none!important}
.clinicalStart .guidePair419{grid-template-columns:0.83fr 1.08fr 1.09fr;gap:5px;margin:6px 0}
.clinicalStart .guidePair419>* ,.clinicalStart .guidePair419 #openGuide419{
 display:flex;align-items:center;justify-content:center;text-align:center;min-width:0;box-sizing:border-box;
 min-height:49px;line-height:1.16;padding:5px 3px;border:1px solid #416476;border-radius:11px;
 background:#153040;color:#d9f1fb;font:650 14px/1.16 system-ui;overflow-wrap:anywhere;text-decoration:none}
.clinicalStart .guidePair419 [aria-expanded=true]{background:#19423f;color:#b8fff0;border-color:#5bb8a4}
.clinicalStart .guidePair419 [aria-expanded]::after{content:'▸';margin-left:4px}
.clinicalStart .guidePair419 [aria-expanded=true]::after{content:'▾'}
.clinicalStart .areaGuide419 a{min-width:0;padding:4px;box-sizing:border-box;font-size:13px}
.clinicalStart #cards .atlasQuick{margin:0;grid-column:1/-1}
.clinicalStart .atlasQuick .qHead{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:4px 0}
.clinicalStart .atlasQuick .qHead>*{display:grid;place-items:center;box-sizing:border-box;min-height:44px;
 background:#152938;color:#b6dfec;text-decoration:none;border:1px solid #385464;border-radius:10px;
 text-align:center;font:550 14px/1.2 system-ui}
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
.clinicalStart .findingPicker21 summary{color:#b4eddf;font:600 14px system-ui}
.clinicalStart #cards .studyLinks{grid-column:1/-1;margin:6px 0}
.clinicalStart #cards .studyLinks>a:only-child{grid-column:1/-1}
.clinicalStart #cards .studyLinks>a small{display:none}
`;
export function clinicalStart(area,input,host){
 if(!Object.hasOwn(entry,area))return;
 const pair=document.querySelector('.guidePair419'),pins=document.querySelector('.areaGuide419');
 const guide=pair?.querySelector('#openGuide419'),bySign=pair?.querySelector('button:last-child');
 const picker=document.querySelector('.findingPicker21');
 if(!guide||!bySign||!pins||!picker)return;
 const css=document.createElement('style');css.textContent=style;document.head.append(css);
 document.body.classList.add('clinicalStart');
 const [label,url]=entry[area],normal=document.createElement('a');
 normal.href=url;normal.textContent=label;
 if(area==='breast'){
  normal.title='Фоновое паренхиматозное усиление';
  pins.firstElementChild.textContent='BI-RADS · критерии';
  pins.firstElementChild.setAttribute('aria-label','BI-RADS · критерии');
  const cases=document.createElement('a');cases.href='breast-birads.html';
  cases.textContent='BI-RADS · МР-примеры';pins.append(cases);
  pins.style.gridTemplateColumns='repeat(2,minmax(0,1fr))';
  cases.style.gridArea='1 / 2';
 }
 guide.textContent='Шкалы и схемы';guide.setAttribute('aria-label','Схемы и классификации');
 bySign.textContent='По локализации';bySign.remove();
 input.closest('label').after(pair,pins);
 const edit=document.createElement('button');edit.type='button';edit.textContent='По находке';
 edit.onclick=()=>{picker.open=true;picker.scrollIntoView({block:'nearest'});picker.querySelector('input')?.focus({preventScroll:true})};
 const summary=picker.querySelector('summary');
 return ()=>{
  const quick=host.querySelector('.atlasQuick'),grid=quick?.querySelector('.qGrid');
  const head=quick?.querySelector('.qHead'),toggle=head?.querySelector('button[aria-expanded]');
  picker.hidden=false;
  if(!grid||!toggle){
   pair.replaceChildren(normal,edit,guide);
   summary.textContent=input.value.includes('+')?'Изменить сочетание признаков':'Сочетание МР-признаков';
   return;
  }
  pair.replaceChildren(normal,toggle,guide);
  grid.id=quick.id+'Grid';toggle.setAttribute('aria-controls',grid.id);
  const study=quick.querySelector('.fpDirect,.kTop,#breastSchool');
  const advanced=study?.querySelector('a[href$="-navigator.html"]');
  if(advanced){
   advanced.removeAttribute('style');advanced.textContent='Подробный подбор';head.prepend(advanced);
  }
  if(study){
   study.classList.add('studyLinks');
   const clock=study.querySelector('a[href*="breastClock"]');
   if(clock)clock.dataset.alternateStart='';
  }
  // Suppress only redundant menu rows. Preserve deep links and all search results.
  for(const a of host.querySelectorAll('a.brainRow,.kQuick a')){
   const bare=a.getAttribute('href').replace(/\?pelvisOrigin=female$/,'');
   if(bare===url.split('?')[0]||bare===advanced?.getAttribute('href')||(area==='breast'&&bare==='breast-birads.html'))a.dataset.alternateStart='';
  }
  head.prepend(bySign);
  if(area==='foot'){
   const nav=[...host.children].find(n=>n.tagName==='DETAILS'&&n.querySelector('summary')?.textContent.includes('Диагностический навигатор'));
   if(nav){nav.querySelector('.brainRowTitle').textContent='Подробный подбор';quick.append(nav)}
  }
  if(area==='breast'){
   const filters=host.querySelector('#breastHome');
   if(filters)quick.append(filters);
  }
  const all=quick.querySelector('.qAll');if(all)head.insertBefore(all,head.lastElementChild);
  grid.after(head);
  if(study)quick.append(study);
  host.prepend(quick);
  function sync(){
   toggle.textContent='По находке';
   summary.textContent='Сочетание МР-признаков';
   picker.hidden=head.hidden=grid.hidden;
   for(const node of quick.querySelectorAll('#breastHome,:scope > details'))node.hidden=grid.hidden;
  }
  quick.addEventListener('gridchange',sync);sync();
 };
}
