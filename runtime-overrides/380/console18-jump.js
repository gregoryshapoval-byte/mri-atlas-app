// Capture before a local viewer replaces the query with the selected frame.
const params18=new URLSearchParams(location.search);
const requested18=params18.get('desk18');
const destinations18={
 'glioma-followup':['followup-context','report'],
 'perianal-cases':['stage8Classification','report','stage8Followup'],
 'endometriosis':['location','report'],
 'acl-postop':['tunnels','report'],
 cuff:['cs3-scales','cs3-description','cs3-tip'],
 'patella-atlas':['pfMeasures','pfTT','insall-salvati','pfReport','wiberg'],
 'optic-pathway':['diff','report'],
 'orbit-muscles':['muscleChecks','diff','report'],
 'orbit-apex':['diff','report'],
 'wrist-clinical':['geissler','ewas'],
 'breast-implants':['implant-report'],
 'breast-response':['reading','response-report'],
 'prostate-adt':['dynamics']
};
async function reveal18(){
 const page=location.pathname.split('/').pop().replace(/\.html$/,'');
 if(!destinations18[page]?.includes(requested18))return;
 const dest=document.getElementById(requested18);
 if(!dest)return;
 const orbit=document.getElementById('orbitBar');
 if(orbit&&['report','diff'].includes(requested18)){
  const b=orbit.querySelectorAll('button')[requested18==='report'?2:1];
  if(b){if(b.getAttribute('aria-pressed')!=='true')b.click();return}
 }
 const parents=[];
 for(let el=dest;el;el=el.parentElement)parents.unshift(el);
 for(const el of parents){
  if(el.tagName==='DETAILS')el.open=true;
  if(!el.hidden||!el.id)continue;
  const trigger=[...document.querySelectorAll('button[data-tab],button[data-section],[role=tab]')].find(t=>
   t.dataset.section===el.id||t.dataset.tab===el.id||t.getAttribute('aria-controls')===el.id||t.id&&t.id===el.getAttribute('aria-labelledby'));
  trigger?.click();
 }
 if(dest.closest('[data-compact13]')){
  const {revealReview}=await import('./clinical-review.js');
  revealReview(dest);
 }
 requestAnimationFrame(()=>{
  const sticky=[...document.querySelectorAll('#clinicalKeys,#caseKeys,.shBar,#orbitBar')].filter(el=>getComputedStyle(el).position==='sticky');
  dest.style.scrollMarginTop=(12+Math.max(0,...sticky.map(el=>el.offsetHeight)))+'px';
  dest.scrollIntoView({block:'start',behavior:'instant'});
 });
}
if(requested18&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
 const ready=()=>requestAnimationFrame(()=>requestAnimationFrame(reveal18));
 if(document.readyState==='complete')ready();
 else window.addEventListener('load',ready,{once:true});
}
