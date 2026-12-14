// Session-only panel snapshots. A fresh link to a specific landmark always wins.
const flags=['on','names','markers','masks','regionOnly','fieldComparison','fieldComparisonOverride'];
const pose=['zoom','rotation','flipX','flipY'];
const pick=(obj,keys)=>Object.fromEntries(keys.map(k=>[k,obj[k]]));
function snapshot(p){
 const a=p.ann;
 const field=a.fieldSelection&&Object.keys(a.fieldHits?.metadata||{}).find(k=>a.fieldHits.metadata[k]===a.fieldSelection);
 return {series:p.series.id,index:p.index,pose:pick(p,pose),
  x:p.x/Math.max(1,p.stage.clientWidth),y:p.y/Math.max(1,p.stage.clientHeight),
  flags:pick(a,flags),selected:a.selected,field,page:a.labelPage,
  groups:[...a.enabled].map(([k,v])=>[k,[...v]]),hidden:[...a.hiddenStructures],choices:[...a.maskChoices]};
}
export function setupPosition(key,getPanels,getGroup){
 const path='atlas-position-1:'+key;
 const entry=performance.getEntriesByType('navigation')[0]?.type;
 let state;
 try{
  const record=JSON.parse(sessionStorage.getItem(path));
  if(record?.url===location.pathname+location.search&&
    (!location.search||['reload','back_forward'].includes(entry)))state=record;
 }catch{}
 window.addEventListener('pagehide',()=>{
  const panels=getPanels();
  if(!panels.length||!panels.every(p=>p.ann&&p.stage.clientWidth))return;
  try{sessionStorage.setItem(path,JSON.stringify({url:location.pathname+location.search,
   group:getGroup(),linked:document.querySelector('#link')?.checked,panels:panels.map(snapshot)}))}catch{}
 });
 return {
  initial(data,defaults){
   if(!state?.panels?.length||!state.panels.every(v=>data.series.some(s=>s.group===state.group&&
    s.id===v.series&&s.frames[v.index])&&Number.isFinite(v.pose?.zoom)&&Array.isArray(v.groups))){
    state=null;return defaults;
   }
   document.querySelector('#compare').checked=state.panels.length===2;
   return {group:state.group,ids:state.panels.map(v=>v.series),indices:state.panels.map(v=>v.index)};
  },
  apply(){
   if(!state)return;
   const link=document.querySelector('#link');
   if(link)link.checked=!!state.linked;
   getPanels().forEach((p,i)=>{
    const v=state.panels[i],a=p.ann;
    if(!v||p.series.id!==v.series||p.index!==v.index)return;
    for(const k of pose)if(Number.isFinite(v.pose[k]))p[k]=v.pose[k];
    p.x=v.x*p.stage.clientWidth;p.y=v.y*p.stage.clientHeight;
    for(const k of flags)if(typeof v.flags[k]==='boolean')a[k]=v.flags[k];
    a.enabled=new Map(v.groups.map(([k,ids])=>[k,new Set(ids)]));
    a.hiddenStructures=new Set(v.hidden);a.maskChoices=new Map(v.choices);
    a.selected=v.selected;
    a.pendingPosition={series:v.series,index:v.index,field:v.field,page:v.page};
    a.filtersUI();a.syncSwitches();p.transform();a.render();
   });
   state=null;
  }
 };
}
