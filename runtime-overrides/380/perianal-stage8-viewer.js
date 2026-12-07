const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const button=(label,fn)=>{const b=el('button',label);b.type='button';b.onclick=fn;return b};
const clamp=(n,len)=>Number.isInteger(n)?Math.min(len-1,Math.max(0,n)):0;
export function stablePerianalViewer(c,layout,{frame,onChange}={}){
 const path='perianal-cases/'+c.file,panels=layout.panels;
 let index=clamp(frame,panels.length);
 function crop(p,stage){
  const [x,y,w,h]=p.box,box=el('span',undefined,'fistula8-crop'),img=el('img');
  box.style.aspectRatio=w+'/'+h;box.style.width=stage?'min(100%, calc((var(--fistula8-height) - 2px) * '+(w/h)+'))':'100%';
  Object.assign(img.style,{position:'absolute',width:layout.width/w*100+'%',height:layout.height/h*100+'%',left:-x/w*100+'%',top:-y/h*100+'%',maxWidth:'none',maxHeight:'none',objectFit:'fill'});
  img.src=path;img.alt=p.label;box.append(img);return box;
 }
 function zoom(p){
  const dialog=document.getElementById('caseZoom'),scroll=dialog.querySelector('.caseZoomScroll'),box=crop(p,false);
  box.id='caseZoomImage';scroll.replaceChildren(box);document.getElementById('caseZoomTitle').textContent=c.title+' · '+p.label;
  document.getElementById('caseZoomScale').value='1';dialog.showModal();
 }
 const root=el('div',undefined,'casePanelGallery fistula8-viewer'),view=button('',()=>zoom(panels[index]));view.className='fistula8-viewport caseImageButton';view.setAttribute('aria-label','Увеличить текущий снимок');
 const prev=button('‹',()=>step(-1)),next=button('›',()=>step(1)),number=el('span'),label=el('p',undefined,'fistula8-caption'),strip=el('div',undefined,'fistula8-strip');
 prev.setAttribute('aria-label','Предыдущий кадр');next.setAttribute('aria-label','Следующий кадр');number.setAttribute('aria-live','polite');
 const controls=el('div',undefined,'fistula8-paging');controls.append(prev,number,next);
 for(const [i,p] of panels.entries()){const b=button(p.label,()=>{index=i;render(true)});b.dataset.index=i;strip.append(b)}
 function render(notify=false){const p=panels[index];view.replaceChildren(crop(p,true));number.textContent=(index+1)+' / '+panels.length;label.textContent=p.label;prev.disabled=next.disabled=panels.length<2;for(const b of strip.querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.dataset.index===index));if(notify)onChange?.(index)}
 function step(n){index=(index+n+panels.length)%panels.length;render(true)}
 const original=el('details');original.append(el('summary','Исходная опубликованная композиция'),button('Увеличить оригинал',()=>zoom({box:[0,0,layout.width,layout.height],label:'Полная композиция'})));
 root.append(view,controls,strip,label);render();return {root,original,index};
}
export function stablePilonidalViewer(c,{frame,onChange,onZoom}={}){
 let index=clamp(frame,c.frames.length);const root=el('div',undefined,'fistula8-viewer'),view=button('',()=>onZoom(c.frames[index]));view.className='fistula8-viewport';view.setAttribute('aria-label','Увеличить текущий кадр');
 const img=el('img'),num=el('span'),label=el('p',undefined,'fistula8-caption'),prev=button('‹',()=>step(-1)),next=button('›',()=>step(1)),strip=el('div',undefined,'fistula8-strip');
 view.append(img);prev.setAttribute('aria-label','Предыдущий кадр');next.setAttribute('aria-label','Следующий кадр');num.setAttribute('aria-live','polite');
 const paging=el('div',undefined,'fistula8-paging');paging.append(prev,num,next);
 for(const [i,p] of c.frames.entries()){const b=button(p.label,()=>{index=i;render(true)});b.dataset.index=i;strip.append(b)}
 function render(notify=false){const p=c.frames[index];img.src=p.file;img.alt=p.label;num.textContent=(index+1)+' / '+c.frames.length;label.textContent=p.label;prev.disabled=next.disabled=c.frames.length<2;for(const b of strip.querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.dataset.index===index));if(notify)onChange?.(index)}
 function step(n){index=(index+n+c.frames.length)%c.frames.length;render(true)}
 root.append(view,paging,strip,label);render();return root;
}
