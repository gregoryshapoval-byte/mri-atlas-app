// Scale the clipped frame, never the source montage. Native scrolling keeps
// the whole frame reachable without exposing a neighbouring panel.
export function frameZoom(controls,pan,close){
 controls.style.cssText='display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:4px 0;position:sticky;top:0;z-index:3;background:#101b26';
 pan.style.cssText='overflow:auto;max-height:65vh;max-height:65dvh;overscroll-behavior:contain;overflow-anchor:none';
 pan.tabIndex=0;
 pan.setAttribute('aria-label','Просмотр снимка');
 let frame,focus,center,zoom=1,width,height;
 const buttons=[];
 function position(){
  width=pan.clientWidth;height=pan.clientHeight;
  const [x,y]=center;
  pan.scrollLeft=zoom===1?0:pan.scrollWidth*x-pan.clientWidth/2;
  pan.scrollTop=zoom===1?0:pan.scrollHeight*y-pan.clientHeight/2;
 }
 // Retain the reader's location, including manual panning, across rotation.
 pan.addEventListener('scroll',()=>{
  if(zoom===1||!width||!height||width!==pan.clientWidth||height!==pan.clientHeight)return;
  center=[(pan.scrollLeft+width/2)/pan.scrollWidth,(pan.scrollTop+height/2)/pan.scrollHeight];
 });
 if(typeof ResizeObserver==='function'){
  const observer=new ResizeObserver(()=>{
   if(zoom>1&&pan.clientWidth&&(width!==pan.clientWidth||height!==pan.clientHeight))position();
  });
  observer.observe(pan);
 }
 function scale(z){
  if(z===1)center=focus;
  zoom=z;
  frame.style.maxWidth='none';
  frame.style.width=(100*z)+'%';
  position();
  for(const b of buttons){
   const active=Number(b.dataset.mag)===z;
   b.setAttribute('aria-pressed',String(active));
   b.style.background=active?'#99e7d6':'#162933';
   b.style.color=active?'#09232b':'#def0f8';
  }
 }
 for(const z of [1,2,3]){
  const b=document.createElement('button');
  b.type='button';b.textContent='×'+z;b.dataset.mag=z;
  b.style.cssText='min-height:44px;min-width:44px;padding:4px;font:16px system-ui;border:1px solid #49717e;border-radius:10px';
  b.onclick=()=>scale(z);
  buttons.push(b);controls.append(b);
 }
 close.style.cssText='position:static;min-height:44px;padding:6px 10px;font:15px system-ui;margin-left:auto';
 controls.append(close);
 return (next,point=[.5,.5],keepScale=false)=>{
  frame=next;focus=center=point;
  scale(keepScale?zoom:1);
  const img=frame.querySelector('img');
  if(img&&!img.complete)img.addEventListener('load',()=>{
   if(frame===next&&zoom>1)position();
  },{once:true});
 };
}

export function galleryZoom(dialog,close,title,pan){
 const controls=document.createElement('div');
 title.before(controls);
 dialog.style.cssText='width:min(98vw,1100px);max-width:98vw;max-height:96vh;max-height:96dvh;padding:0 6px 6px';
 title.style.cssText='font-size:16px;line-height:1.3;margin:4px 0 8px;overflow-wrap:anywhere';
 const reset=frameZoom(controls,pan,close);
 return ()=>{
  dialog.showModal();
  dialog.scrollTop=0;
  reset(pan.firstElementChild);
 };
}
