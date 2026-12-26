if(typeof window!=='undefined'&&window===window.top&&!/\/(?:region|index|knee|knee-navigator)\.html$/.test(location.pathname))
 import('./related-entry23.js').then(m=>m.installRelated());
// Reveal only explicit catalogue destinations, after the module has rendered.
const requested=new URL(performance.getEntriesByType('navigation')[0]?.name||location.href).searchParams.get('guide419');
if(requested && (await import('./guide-data419.js')).guideRows.some(([,url])=>
 url.split('?')[0]===location.pathname.split('/').pop() && new URL(url,location.href).searchParams.get('guide419')===requested)){
 let stopped=false,scheduled=false;
 const observer=new MutationObserver(()=>{
  const n=document.getElementById(requested);
  if(n&&(n.closest('[data-compact13],[data-intro14],[hidden]')||n.getAttribute('aria-selected')==='false'))schedule();
 });
 function stop(){stopped=true;observer.disconnect()}
 function schedule(){
  if(stopped||scheduled)return;
  scheduled=true;
  requestAnimationFrame(()=>{scheduled=false;if(!stopped)void reveal()});
 }
 async function reveal(){
  if(requested==='texture419'){
   const {openAtlas}=await import('./breast-atlas.js');openAtlas('texture');return;
  }
  const node=document.getElementById(requested);
  if(!node)return;
  if(node.closest('[data-intro14]'))document.querySelector('button.intro14[aria-expanded=false]')?.click();
  if(node.closest('[data-compact13]')){
   const {revealReview}=await import('./clinical-review.js');
   if(stopped)return;revealReview(node);
  }
  const modal=node.closest('dialog');
  if(modal&&!modal.open)modal.showModal();
  const parents=[];
  for(let n=node;n;n=n.parentElement)parents.unshift(n);
  for(const parent of parents){
   if(parent.tagName==='DETAILS')parent.open=true;
   if(parent.id&&parent.matches('[hidden],[role=tabpanel],.panel')){
    const tab=document.querySelector('button[data-section="'+CSS.escape(parent.id)+'"]')||document.querySelector('[aria-controls="'+CSS.escape(parent.id)+'"]')||document.querySelector('button[data-tab="'+CSS.escape(parent.id)+'"]')||document.getElementById('tab-'+parent.id);
    if(tab&&tab.getAttribute('aria-pressed')!=='true'&&tab.matches('button,[role=tab]')&&tab.getAttribute('aria-selected')!=='true')tab.click();
   }
  }
  if(node.matches('[role=tab],button[id^=tab-],button[id^=neck-tab-],button[id^=tab]')&&node.getAttribute('aria-selected')!=='true')node.click();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(stopped||!node.isConnected)return;
    const q=new URLSearchParams(location.search);
    const collapse=requested==='stages275'&&q.get('finding22')==='collapse'&&!q.has('case275');
    // The BI-RADS tab is sticky. Anchor to its choices in the document flow.
    const target=requested==='tab-birads'?document.getElementById('categoryChoices')||node:collapse?document.getElementById('case275-arco3b')||node:node;
    target.style.scrollMarginTop=requested==='tab-birads'?'84px':'72px';target.scrollIntoView({block:'start',behavior:'instant'});
  }));
 }
 // Some viewers replace the URL and collapse their reference block during initial render.
 function ready(){
  if(performance.getEntriesByType('navigation')[0]?.type==='back_forward')return;
  if(requested==='texture419'){void reveal();return}
  // The orbit viewer and the compact clinical panels are loaded asynchronously.
  // Stop following changes as soon as the reader takes control.
  for(const event of ['pointerdown','keydown','wheel','touchstart'])document.addEventListener(event,stop,{once:true,passive:true,capture:true});
  window.addEventListener('pagehide',stop,{once:true});
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-compact13','data-intro14','hidden','aria-selected']});
  setTimeout(stop,15000);
  schedule();
 }
 if(document.readyState==='complete')ready();else window.addEventListener('load',ready,{once:true});
}

if(typeof document!=='undefined')void import('./examples-entry421.js');
