// Reveal only explicit catalogue destinations, after the module has rendered.
const requested=new URL(performance.getEntriesByType('navigation')[0]?.name||location.href).searchParams.get('guide419');
if(requested && (await import('./guide-data419.js')).guideRows.some(([,url])=>
 url.split('?')[0]===location.pathname.split('/').pop() && new URL(url,location.href).searchParams.get('guide419')===requested)){
 let attempts=0;
 async function reveal(){
  if(requested==='texture419'){
   const {openAtlas}=await import('./breast-atlas.js');openAtlas('texture');return;
  }
  const node=document.getElementById(requested);
  if(!node){if(++attempts<40)setTimeout(reveal,100);return}
  if(node.closest('[data-intro14]'))document.querySelector('button.intro14[aria-expanded=false]')?.click();
  if(node.closest('[data-compact13]')){
   const {revealReview}=await import('./clinical-review.js');
   revealReview(node);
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
    node.style.scrollMarginTop='72px';node.scrollIntoView({block:'start',behavior:'instant'});
  }));
 }
 // Some viewers replace the URL and collapse their reference block during initial render.
 function ready(){
  if(performance.getEntriesByType('navigation')[0]?.type==='back_forward')return;
  requestAnimationFrame(()=>requestAnimationFrame(async()=>{
   await reveal();
   if(requested==='texture419')return;
   const node=document.getElementById(requested);
   if(!node)return;
   const retry=()=>{if(node.closest('[data-intro14],[data-compact13]'))reveal()};
   const timer=setTimeout(retry,240);
   for(const event of ['pointerdown','keydown','wheel'])document.addEventListener(event,()=>clearTimeout(timer),{once:true,passive:true});
  }));
 }
 if(document.readyState==='complete')ready();else window.addEventListener('load',ready,{once:true});
}
