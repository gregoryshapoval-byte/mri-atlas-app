import {relativePose,placePose,saveDisplay,applyDisplay} from './viewer-ui.js';

// Session-only panel snapshots. A fresh link to a specific landmark always wins.
const flags=['on','names','markers','masks','regionOnly','fieldComparison','fieldComparisonOverride'];
const pose=['zoom','rotation','flipX','flipY'];
const pick=(obj,keys)=>Object.fromEntries(keys.map(k=>[k,obj[k]]));
function snapshot(p){
 const a=p.ann;
 const field=a.fieldSelection&&Object.keys(a.fieldHits?.metadata||{}).find(k=>a.fieldHits.metadata[k]===a.fieldSelection);
 return {series:p.series.id,index:p.index,pose:pick(p,pose),
  layers:p.tissueLayer?.snapshot(),relative:relativePose(p),display:saveDisplay(p),
  wristLandmark:a.wristLandmark,wristAllLabels:a.wristAllLabels,bursaeOnly:a.bursaeOnly,
  flags:pick(a,flags),selected:a.selected,field,page:a.labelPage,
  groups:[...a.enabled].map(([k,v])=>[k,[...v]]),hidden:[...a.hiddenStructures],choices:[...a.maskChoices]};
}
function usable(v){
 return v&&Number.isInteger(v.index)&&v.index>=0&&typeof v.series==='string'&&
  pose.every(k=>Number.isFinite(v.pose?.[k]))&&v.pose.zoom>=1&&v.pose.zoom<=5&&
  Math.abs(v.pose.flipX)===1&&Math.abs(v.pose.flipY)===1&&v.flags&&
  Array.isArray(v.groups)&&v.groups.every(g=>Array.isArray(g)&&Array.isArray(g[1]))&&
  Array.isArray(v.hidden)&&Array.isArray(v.choices)&&v.choices.every(Array.isArray)&&
  (v.relative&&['ratio','dx','dy'].every(k=>Number.isFinite(v.relative[k]))&&v.relative.ratio>0||
   Number.isFinite(v.x)&&Number.isFinite(v.y));
}
function restore(p,v){
 if(!usable(v)||p.series.id!==v.series||p.index!==v.index)return;
 const a=p.ann;
 Object.assign(p,pick(v.pose,pose));
 if(!placePose(p,v.relative)){
  // Positions recorded before stage 7 used fractions of the viewport.
  if(!Number.isFinite(v.x)||!Number.isFinite(v.y))return;
  p.x=v.x*p.stage.clientWidth;p.y=v.y*p.stage.clientHeight;
 }
 applyDisplay(p,v.display);
 for(const k of flags)if(typeof v.flags[k]==='boolean')a[k]=v.flags[k];
 a.enabled=new Map(v.groups.map(([k,ids])=>[k,new Set(ids)]));
 a.hiddenStructures=new Set(v.hidden);a.maskChoices=new Map(v.choices);
 if(a.data?.wristLandmarks){
  a.wristLandmark=Object.hasOwn(a.data.wristLandmarks,v.wristLandmark)?v.wristLandmark:undefined;
  a.wristAllLabels=!!v.wristAllLabels;
  const toggle=a.controls.querySelector('.wrist-all-labels input');
  if(toggle)toggle.checked=a.wristAllLabels;
 }
 if(a.bursaSwitch&&typeof v.bursaeOnly==='boolean'){
  a.data.bursaMenu.isolate(a,v.bursaeOnly);
  if(v.bursaeOnly&&v.selected>=2387&&v.selected<=2391)a.enterBursa?.(v.selected);
 }
 p.tissueLayer?.restore(v.layers);
 a.selected=v.selected;
 a.pendingPosition={series:v.series,index:v.index,field:v.field,page:v.page};
 a.filtersUI();a.syncSwitches();p.syncFitBaseline?.();p.transform();a.render();
}
const selection=panels=>({ids:panels.map(v=>v.series),indices:panels.map(v=>v.index)});
export function setupPosition(key,getPanels,getGroup){
 const path='atlas-position-1:'+key;
 const entry=performance.getEntriesByType('navigation')[0]?.type;
 let state,secondary;
 const url=location.pathname+location.search;
 try{
  const returning=['reload','back_forward'].includes(entry);
  const record=returning&&history.state?.atlasPose||JSON.parse(sessionStorage.getItem(path));
  if(record?.url===url&&(!location.search||returning))state=record;
 }catch{}
 function save(){
  const panels=getPanels();
  if(!panels.length||!panels.every(p=>p.ann&&p.stage.clientWidth&&p.stage.clientHeight))return;
  const record={url,group:getGroup(),linked:document.querySelector('#link')?.checked,panels:panels.map(snapshot)};
  // Multiple visits to the same module may have different windows, landmarks and zoom.
  try{history.replaceState({...history.state,atlasPose:record},'')}catch{}
  try{sessionStorage.setItem(path,JSON.stringify(record))}catch{}
 }
 window.addEventListener('pagehide',save);
 document.addEventListener('click',e=>{if(e.target.closest?.('a[href]'))save()},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
 return {
  initial(data,defaults){
   if(!Array.isArray(state?.panels)||![1,2].includes(state.panels.length)||
    !state.panels.every(v=>usable(v)&&data.series.some(s=>s.group===state.group&&
    s.id===v.series&&s.frames[v.index]))){
    state=null;return defaults;
   }
   document.querySelector('#compare').checked=state.panels.length===2;
   return {group:state.group,...selection(state.panels)};
  },
  apply(){
   if(!state)return;
   const link=document.querySelector('#link');
   if(link&&!link.disabled)link.checked=!!state.linked;
   getPanels().forEach((p,i)=>restore(p,state.panels[i]));
   state=null;
  },
  rebuild(build){
   const panels=getPanels();
   if(!panels.length)return;
   const views=panels.map(snapshot);
   // Only bring back the secondary window for the same primary sequence and group.
   if(views.length===2)secondary={group:getGroup(),primary:views[0].series,view:views[1]};
   else if(secondary?.group===getGroup()&&secondary.primary===views[0].series)views.push(secondary.view);
   state=null;
   build(selection(views));
   getPanels().forEach((p,i)=>restore(p,views[i]));
  }
 };
}
