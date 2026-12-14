// Keep the original DOM parents: case viewers own these nodes, and reuse them on redraw.
const groups=new WeakMap(), owners=new WeakMap();
export const following=node=>{
 const result=[];
 for(let n=node?.nextElementSibling;n;n=n.nextElementSibling)if(!n.matches('script,style,dialog,.review13'))result.push(n);
 return result;
};
export function revealReview(node){
 for(let p=node;p;p=p.parentElement)owners.get(p)?.show(true);
}
function revealHash(){
 const target=document.getElementById(location.hash.slice(1));
 if(target?.closest('[data-compact13]')){
  revealReview(target);target.scrollIntoView({block:'start'});
 }
}
function init(){
 if(document.getElementById('review13Style'))return;
 const style=document.createElement('style');style.id='review13Style';
 style.textContent=`
 [data-compact13]{display:none!important}
 body button.review13{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:10px;width:100%;max-width:680px;min-width:0;min-height:46px!important;margin:9px auto;padding:10px 12px;border:1px solid #38616d;border-radius:12px;background:#152e3c;color:#91e7d8;font:650 15px/1.3 system-ui;cursor:pointer;grid-column:1/-1}
 body button.review13::after{content:'';width:7px;height:7px;border-right:2px solid;border-bottom:2px solid;transform:translateY(-2px) rotate(45deg)}
 body button.review13[aria-expanded=true]::after{transform:translateY(2px) rotate(225deg)}
 body button.caseStart13[hidden]{display:none}
 body button.caseStart13{display:flex;align-items:center;gap:8px;max-width:100%;margin:6px 0;padding:8px 12px;min-height:44px;background:#17323f;color:#96ecdd;border:1px solid #38616d;border-radius:10px;font:600 14px/1.3 system-ui;cursor:pointer}
 body button.caseStart13::after{content:'↓'}
 body button.review13:focus-visible{outline:2px solid #91e7d8;outline-offset:2px}
 `;
 document.head.append(style);
 window.addEventListener('hashchange',revealHash);
 // On long reference pages keep the introduction, but offer a route straight to the current example.
 const landing={
  'breast-implants':'.bBrief','breast-response':'.bBrief','breast-postop':'.bBrief','breast-staging':'.bBrief',
  'breast-bpe':'.bBrief','female-pelvis-clinical':'.fcStrip','cervical-cancer':'.fcStrip',
  'female-post-treatment':'.fcStrip','adenomyosis':'.fcStrip','fibroids':'.fcStrip','pelvic-prolapse':'.fcStrip',
  'perianal-cases':'.pcStrip','virads':'.pcStrip','male-urethra':'.pcStrip','testis-benign':'.pcStrip',
  'pilonidal-sinus':'.pcStrip','rectal-cancer':'.pcStrip','rectal-post-treatment':'.pcStrip',
  'prostate-cancer':'.pcStrip','liver-lesions':'.hepBrief','orads-mri':'.fcStrip'
 }[location.pathname.split('/').pop().replace(/\.html$/,'')];
 if(landing)requestAnimationFrame(()=>{
  const title=document.querySelector('main h1,body>h1');
  const current=()=>[...document.querySelectorAll(landing)].find(n=>n.getClientRects().length);
  const target=current();
  if(!title||!target||target.getBoundingClientRect().top+scrollY<430)return;
  const jump=document.createElement('button');jump.className='caseStart13';jump.type='button';
  jump.textContent='К клиническому примеру';
  jump.onclick=()=>{
   const dest=current();if(!dest)return;
   const offset=[...document.querySelectorAll('header,.sectionTabs,.rectal-tabs,.tabs')].filter(n=>n.offsetHeight&&getComputedStyle(n).position==='sticky').reduce((s,n)=>s+n.offsetHeight,0);
   dest.style.scrollMarginTop=offset+6+'px';dest.scrollIntoView({block:'start'});
  };
  title.after(jump);
  // A tab switch may hide the gallery completely.
  document.addEventListener('click',()=>requestAnimationFrame(()=>{jump.hidden=!current()}));
 });

 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  if(link)revealReview(document.getElementById(link.hash.slice(1)));
 },true);
}
export function clearReview(host){
 const old=groups.get(host);
 if(!old)return;
 old.show(true);
 for(const node of old.nodes)owners.delete(node);
 old.button.remove();groups.delete(host);
}
export function review(host,anchor,items,key){
 if(!host||!anchor)return;
 const old=groups.get(host),expanded=key!=null&&old?.key===key&&old.button.getAttribute('aria-expanded')==='true';
 clearReview(host);
 const nodes=[...new Set(items)].filter(n=>n?.nodeType===1&&!n.contains(anchor)&&!n.matches('script,style,dialog,.review13'));
 if(!nodes.length)return;
 init();
 const button=document.createElement('button');
 button.className='review13';button.type='button';
 function show(open){
  button.setAttribute('aria-expanded',String(open));
  button.textContent=open?'Свернуть разбор':'Полный разбор';
  for(const node of nodes)node.toggleAttribute('data-compact13',!open);
 }
 const group={button,nodes,show,key};
 groups.set(host,group);
 for(const node of nodes)owners.set(node,group);
 anchor.after(button);
 button.onclick=()=>{
  const opening=button.getAttribute('aria-expanded')==='false';
  const y=button.getBoundingClientRect().top;
  show(opening);
  // When collapsing, compensate for captions above the scheme.
  const dy=button.getBoundingClientRect().top-y;
  if(!opening&&dy)window.scrollBy(0,dy);
 };
 show(expanded);
 if(location.hash)queueMicrotask(revealHash);
}
