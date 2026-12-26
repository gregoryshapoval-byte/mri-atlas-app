// Coordinates are fractions of the visible panel, never of the source montage.
const clamp=(n,max)=>Math.max(0,Math.min(max,n));
const fraction=n=>Number.isFinite(n)&&n>=0&&n<=1;
export function validView(v,focus=false){
 return !!v&&Number.isFinite(v.zoom)&&(focus&&v.zoom===0||v.zoom>=1&&v.zoom<=3)
  &&fraction(v.cx)&&fraction(v.cy);
}
export function geometry(width,height,ratio,state,focus){
 if(![width,height,ratio].every(v=>Number.isFinite(v)&&v>0))return;
 const [x,y,fw,fh]=focus||[.5,.5,1,1];
 const w=state.zoom?Math.min(width,height*ratio)*state.zoom:
  Math.min(width/fw,height*ratio/fh);
 const h=w/ratio;
 const cx=state.cx??x,cy=state.cy??y;
 return {w,h,left:clamp(w*cx-width/2,w-width),top:clamp(h*cy-height/2,h-height)};
}
const center=(offset,viewport,frame)=>frame<=viewport ? .5 : clamp((offset+viewport/2)/frame,1);
export function cursor(left,top,width,height,{w,h}){
 return {cx:center(left,width,w),cy:center(top,height,h)};
}
function heightLimit(el){
 const css=getComputedStyle(el).maxHeight;
 return css.endsWith('px')&&parseFloat(css)>0?parseFloat(css):window.innerHeight*.65;
}
export function zoomButtons(host,select,focus=false){
 const buttons=[];
 for(const zoom of focus?[0,1,2,3]:[1,2,3]){
  const b=document.createElement('button');
  b.type='button';b.dataset.mag=b.dataset.scale=String(zoom);
  b.textContent=['Прицельно','Весь кадр','×2','×3'][zoom];
  b.setAttribute('aria-label',zoom>1?'Масштаб ×'+zoom:b.textContent);
  b.style.cssText='min-height:44px;min-width:44px;padding:5px 8px;font:600 14px/1.2 system-ui;border:1px solid #49717e;border-radius:10px;cursor:pointer;white-space:nowrap';
  b.onclick=()=>select(zoom);
  buttons.push(b);host.append(b);
 }
 return z=>{
  for(const b of buttons){
   const active=Number(b.dataset.mag)===z;
   b.setAttribute('aria-pressed',String(active));
   b.style.background=active?'#99e7d6':'#162933';
   b.style.color=active?'#09232b':'#def0f8';
  }
 };
}

// One controller per viewport. Memory is bounded by the number of cases on this page.
// Native pan stays inside a single clipped panel. All geometry is recalculated on resize.
export function clippedView(view,{fixed=false,changed=()=>{},memory=new Map()}={}){
 let current,layout,warning;
 view.tabIndex=0;
 view.setAttribute('aria-label','Просмотр снимка');
 view.style.overflowAnchor='none';
 function remember(){
  if(!current||current.img.isConnected===false||!layout||layout.vw!==view.clientWidth||layout.vh!==view.clientHeight)return;
  if(current.state.zoom===1)return;
  // Do not save an automatic clamp as a user pan after a rotation.
  if(view.scrollLeft===layout.appliedX&&view.scrollTop===layout.appliedY)return;
  const point=cursor(view.scrollLeft,view.scrollTop,layout.vw,layout.vh,layout);
  if(view.scrollLeft!==layout.appliedX)current.state.cx=point.cx;
  if(view.scrollTop!==layout.appliedY)current.state.cy=point.cy;
  layout.appliedX=view.scrollLeft;layout.appliedY=view.scrollTop;
 }
 function draw(){
  if(!current||!current.img.naturalWidth||!view.clientWidth||warning)return;
  const {frame,img,ratio,focus,state}=current;
  const width=view.clientWidth,height=fixed?view.clientHeight:heightLimit(view);
  const size=geometry(width,height,ratio||img.naturalWidth/img.naturalHeight,state,focus);
  if(!size)return;
  frame.style.maxWidth='none';frame.style.width=size.w+'px';
  frame.style.height=size.h+'px';frame.style.margin='auto';
  view.scrollLeft=size.left;view.scrollTop=size.top;
  layout={...size,vw:view.clientWidth,vh:view.clientHeight,appliedX:view.scrollLeft,appliedY:view.scrollTop};
 }
 function snapshot(){
  if(!current)return;
  remember();
  return {...current.state};
 }
 function setZoom(z){
  if(!current||!Number.isFinite(z)||!(z===0&&current.focus||z>=1&&z<=3))return;
  const {state,focus,point}=current;
  remember();
  // At fit the whole panel is visible. On first enlargement use its own target.
  if(z<=1||state.zoom===1){
   const [cx,cy]=z===0?focus:z===1?[.5,.5]:point;
   Object.assign(state,{cx,cy});
  }
  state.zoom=z;draw();changed(z);
 }
 function restore(v){
  if(!current||!validView(v,!!current.focus))return;
  const {zoom,cx,cy}=v;
  Object.assign(current.state,{zoom,cx,cy});
  draw();changed(zoom);
 }
 function detach(){
  remember();
  if(current){
   current.img.removeEventListener?.('load',draw);
   current.img.removeEventListener?.('error',failed);
  }
  warning?.remove();warning=null;layout=null;current=null;
 }
 function failed(e){
  if(!current||e&&e.target!==current.img||warning)return;
  const {img,frame,retry}=current;
  // Do not leave an old image visible behind a new caption.
  layout=null;frame.style.visibility='hidden';
  warning=document.createElement('button');
  warning.type='button';warning.textContent='Снимок недоступен · Повторить загрузку';
  warning.style.cssText='display:block;width:100%;min-height:44px;padding:8px;color:#ffddbb;background:#302720;border:1px solid #9a7450;border-radius:9px';
  warning.onclick=()=>{
   warning.remove();warning=null;frame.style.visibility='';
   if(retry)retry();else img.src=img.src;
  };
  view.before(warning);
 }
 function show(key,frame,img,options={}){
  const previous=current?.state.zoom;
  detach();
  const {ratio,focus,point=[.5,.5],keepScale=false,retry}=options;
  const zoom=keepScale&&previous>=1?previous:focus?0:options.initialZoom??1;
  const [cx,cy]=zoom===0?focus:zoom===1?[.5,.5]:point;
  const state=memory.get(key)||{zoom,cx,cy};
  memory.set(key,state);current={frame,img,state,ratio,point,focus,retry};
  frame.style.visibility='';
  img.addEventListener('load',draw);img.addEventListener('error',failed);
  changed(state.zoom);
  if(img.complete){if(img.naturalWidth)draw();else if(img.src)failed()}
 }
 view.addEventListener('scroll',remember,{passive:true});
 // A clipped image can add a scrollbar, changing its own viewport during layout.
 // Recalculate outside the current observer delivery to avoid feedback loops.
 let pending;
 function resized(){
  if(typeof requestAnimationFrame!=='function'){draw();return}
  if(pending===undefined)pending=requestAnimationFrame(()=>{pending=undefined;draw()});
 }
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(resized):null;
 observer?.observe(view);
 // In landscape the height cap may change while the element is shorter than that cap.
 const resize=()=>draw();
 function start(){if(!fixed)window.addEventListener('resize',resize)}
 function stop(){if(!fixed)window.removeEventListener('resize',resize)}
 function dispose(){
  if(pending!==undefined&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(pending);
  pending=undefined;detach();stop();observer?.disconnect();view.removeEventListener('scroll',remember)}
 return {show,draw,setZoom,snapshot,restore,detach,start,stop,dispose};
}

// Reuse the existing fine-grained slider, close button and filtered previous/next actions.
export function galleryControls(view,slider){
 const strip=document.createElement('div');
 strip.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:6px 0';
 view.before(strip);
 slider.max='300';
 const press=zoomButtons(strip,z=>camera.setZoom(z));
 const camera=clippedView(view,{changed:z=>{press(z);slider.value=String(Math.round(z*100))}});
 slider.oninput=()=>camera.setZoom(Number(slider.value)/100);
 const dialog=view.closest('dialog');
 dialog.addEventListener('close',()=>{camera.detach();camera.stop()});
 return (key,frame,img,ratio,keepScale)=>{
  camera.start();camera.show(key,frame,img,{ratio,keepScale});
 };
}
