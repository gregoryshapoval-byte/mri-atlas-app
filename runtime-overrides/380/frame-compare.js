if(typeof window!=='undefined'&&window===window.top&&!/\/(?:region|index|knee|knee-navigator)\.html$/.test(location.pathname))
 import('./related23.js').then(m=>m.installRelated());
import './webview421.js';
import {diagnosticBar,brainReference,frameCue} from './diagnostic-pairs.js';
import {matchPlates,focusView} from './visual-links.js';
import {installWork} from './work-position.js';
// Store only local atlas references and viewport geometry. No raster copies, input fields or reports.
const key='atlas-pair-v1';
const make=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n};
const button=(text,fn)=>{const b=make('button',text);b.type='button';b.onclick=fn;return b};
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
const allowed=src=>{
 try{
  const url=new URL(src,location.href);
  return url.origin===location.origin&&url.pathname.startsWith(new URL('.',location.href).pathname)&&(/\.(jpe?g|png|webp|avif)$/i.test(url.pathname)||url.pathname.endsWith('/ankle-console/lav1.gif'));
 }catch{return false}
};
let pair=[];
function duplicateFrame(a,b){
 return !!a&&!!b&&a.src===b.src&&a.box.length===b.box.length&&a.box.every((v,i)=>Math.abs(v-b.box[i])<.015);
}
function read(){
 try{
  const items=JSON.parse(sessionStorage.getItem(key));
  if(Array.isArray(items)&&items.length<=2&&items.every(f=>allowed(f.src)&&typeof f.title==='string'&&
   [f.ratio,f.z,f.x,f.y,...f.box,...f.matrix].every(Number.isFinite)))pair=duplicateFrame(items[0],items[1])?items.slice(0,1):items;
  else pair=[];
 }catch{}
}
const controls=new Set();
function refresh(){
 for(const row of controls){
  if(!row.stage.isConnected)row.host.remove();
  if(!row.host.isConnected){row.host.unwatch?.();controls.delete(row);continue}
  row.update();
 }
}
function save(){
 try{if(pair.length)sessionStorage.setItem(key,JSON.stringify(pair));else sessionStorage.removeItem(key)}catch{}
 refresh();
}
function titleFor(img){
 const region=img.closest('#kReader,.bCase,.b282case,.a274-case,.clinicalExample,.knee-ramp,.case,figure');
 const select=img.closest('.panel')?.querySelector('.panelHead select')||document.querySelector('#case306,#topic,#ankle-case,#caseSelect,#adenoCase,#myomaCase,#case274');
 const pick=select?.selectedOptions?.[0]?.textContent;
 const strip=img.closest('article,.card,#real338,#realCase,#case')?.querySelector('.pcHead strong,.fcStrip strong');
 const title=img.closest('#viewers')?document.title:region?.querySelector('#kTitle,h2,h3')?.textContent||strip?.textContent||document.querySelector('.shPick summary,.wPick summary')?.textContent||pick||document.querySelector('h1')?.textContent||document.title;
 const label=img.closest('.g283gallery')?.parentElement.querySelector('.hepSeries')?.textContent||
  img.closest('figure')?.querySelector('.ka-head strong,.bLabel,figcaption')?.textContent||
  img.closest('.panel')?.querySelector('.pageCount')?.textContent||region?.querySelector('.kTools span')?.textContent||
  img.getAttribute('alt')||img.closest('svg')?.getAttribute('aria-label')||'';
 return [...new Set([title,label].filter(Boolean).map(s=>s.trim().replace(/\s+/g,' ').slice(0,100)))].join(' · ');
}
function capture(im,stage){
 const src=im.currentSrc||im.href?.baseVal||im.src;
 if(!allowed(src)||im.complete===false||im.naturalWidth===0)return;
 const r=im.getBoundingClientRect(),s=stage.getBoundingClientRect();
 if(!r.width||!r.height||!s.width||!s.height)return;
 let w=r.width,h=r.height,x=r.left,y=r.top;
 const css=getComputedStyle(im),m=new DOMMatrixReadOnly(css.transform==='none'?undefined:css.transform);
 const scale=Math.hypot(m.a,m.b)||1,swap=Math.abs(m.b)>Math.abs(m.a);
 const rawW=im.naturalWidth||im.width.baseVal.value,rawH=im.naturalHeight||im.height.baseVal.value;
 if(!rawW||!rawH)return;
 const ratio=swap?rawH/rawW:rawW/rawH;
 if(css.objectFit==='contain'||css.objectFit==='cover'){
  const reduceWidth=(w/h>ratio)===(css.objectFit==='contain');
  const W=reduceWidth?h*ratio:w,H=reduceWidth?h:w/ratio;
  const [px,py]=css.objectPosition.split(' ').map(v=>v.endsWith('%')?parseFloat(v)/100:.5);
  x+=(w-W)*px;y+=(h-H)*py;w=W;h=H;
 }
 let l=Math.max(x,s.left),t=Math.max(y,s.top),right=Math.min(x+w,s.right),bottom=Math.min(y+h,s.bottom);
 for(let p=im.parentElement;p&&p!==stage;p=p.parentElement){
  if(p instanceof SVGSVGElement||/hidden|clip/.test(getComputedStyle(p).overflow)){
   const b=p.getBoundingClientRect();
   l=Math.max(l,b.left);t=Math.max(t,b.top);right=Math.min(right,b.right);bottom=Math.min(bottom,b.bottom);
  }
 }
 if(im instanceof SVGImageElement){
  const v=im.ownerSVGElement.viewBox.baseVal;
  if(v.width&&v.height&&im.ownerSVGElement.querySelectorAll('image').length===1){
   const b=im.ownerSVGElement.getBoundingClientRect(),k=Math.min(b.width/v.width,b.height/v.height);
   l=Math.max(l,b.left+(b.width-v.width*k)/2);right=Math.min(right,b.right-(b.width-v.width*k)/2);
   t=Math.max(t,b.top+(b.height-v.height*k)/2);bottom=Math.min(bottom,b.bottom-(b.height-v.height*k)/2);
  }
 }
 const W=right-l,H=bottom-t;
 if(W<4||H<4)return;
 // Only retain local geometry belonging to this exact captured frame. Transform
 // both crop and landmarks from the same screen coordinates, without SVG markup.
 const marks=[];
 const sourceOverlay=im instanceof SVGImageElement&&im.ownerSVGElement.matches('.nerveWindow svg,svg#reference')?
  im.ownerSVGElement:im.closest('.a274-frame')?.querySelector('.jointField');
 if(sourceOverlay&&getComputedStyle(sourceOverlay).display!=='none'){
  for(const node of sourceOverlay.querySelectorAll('polygon,polyline')){
   const matrix=node.getScreenCTM(),color=node.getAttribute('stroke');
   if(!matrix||!/^#[0-9a-f]{6}$/i.test(color))continue;
   const pts=Array.from(node.points,p=>p.matrixTransform(matrix)).map(p=>[(p.x-l)/W,(p.y-t)/H]);
   marks.push({pts,color,area:node.localName==='polygon'});
  }
 }
 return {marks,src:new URL(src,location.href).href,title:titleFor(im),ratio:W/H,
  box:[(x+w/2-l)/W,(y+h/2-t)/H,(swap?h:w)/W,(swap?w:h)/H],
  matrix:[m.a/scale,m.b/scale,m.c/scale,m.d/scale],z:1,x:0,y:0};
}
const css=`
:host{color-scheme:dark;font:14px/1.3 system-ui;color:#e5f6fa}*{box-sizing:border-box}
button{color:#d8f6f5;background:#162e40;border:1px solid #375667;border-radius:10px;font:600 14px/1.15 system-ui;min-width:40px;min-height:42px;padding:6px;cursor:pointer}
button:focus-visible{outline:2px solid #8ce2d2}button[aria-pressed=true]{background:#86e1d1;color:#102433}
button:disabled{opacity:.5}.line{display:flex;align-items:stretch;gap:4px;margin:2px 0;flex-wrap:wrap}.line button{flex:1 1 74px;font-size:13px;min-width:0;padding:3px;overflow-wrap:anywhere;text-wrap:balance}.line button:first-child{color:#98e6dc}.line button.jump{flex-basis:70px}
.top{flex-wrap:wrap}.top button{min-width:0;overflow-wrap:anywhere}
.top button[data-frame]{font-size:13px;flex:1 1 36%;padding:4px}
dialog{background:#0b1520;color:inherit;width:min(100%,850px);height:100dvh;max-height:100%;max-width:100%;border:0;padding:8px;margin:auto;overscroll-behavior:contain}
dialog[open]{display:flex;flex-direction:column;gap:6px}dialog::backdrop{background:#03090df5}
.top,.scale{display:flex;gap:5px}.top button:not(:last-child),.scale button{flex:1}
.frame{flex:1;min-height:110px;position:relative;overflow:hidden;background:#020609;touch-action:none;cursor:grab}
.crop{position:absolute;overflow:hidden;transform-origin:center}.crop img{position:absolute;max-width:none;max-height:none;user-select:none;pointer-events:none}
.name{font-weight:600;overflow-wrap:anywhere;max-height:5.2em;overflow:auto;flex-shrink:0}
small{font-size:12px;color:#b1c7d7}.warn{color:#f9d99d}
.frame{display:flex;gap:4px}
.pane{position:relative;min-width:0;flex:1;overflow:hidden}
.both .pane:after{content:attr(data-side);position:absolute;top:3px;left:3px;padding:3px 7px;background:#102433d9;border-radius:6px;color:white;font-weight:bold}
.both .selected{outline:2px solid #86e1d1;outline-offset:-2px}
.both .selected:after{background:#86e1d1;color:#102433}
.pin{position:absolute;width:24px;height:24px;border:2px solid #ffe258;box-shadow:0 0 0 1px #111,inset 0 0 0 1px #111;border-radius:50%;pointer-events:none}
.marks:not([hidden]){display:flex;gap:4px}.marks button{flex:auto;font-size:13px;padding:3px}
.guide{color:#a8e8dd;font-size:14px;max-height:6em;overflow:auto;overflow-wrap:anywhere}
@media(orientation:landscape) and (min-width:520px), (max-height:500px){
 dialog[open]{display:grid;grid-template-columns:minmax(0,1fr) clamp(210px,32%,310px);grid-template-rows:auto minmax(2.6em,auto) auto auto minmax(2.6em,1fr) auto;gap:4px}
 .frame{grid-area:1/1/7/2;min-height:0}
 .top,.name,.scale,.marks,small,details{grid-column:2;min-width:0}
 .name{max-height:4em}.guide{max-height:none;min-height:0}
 .top button{font-size:12px;padding:3px;min-width:32px}.top button:nth-child(3){flex:1 0 54px}
 .warn{font-size:11px}
}
`;
function shadow(host){
 const root=host.attachShadow({mode:'open'});root.append(make('style',css));return root;
}
function compare(frames=pair,axis=''){
 const host=make('atlas-pair');document.body.append(host);
 const root=shadow(host),dlg=make('dialog'),top=make('div'),name=make('div'),stage=make('div'),bar=make('div');
 root.append(dlg);dlg.setAttribute('aria-label','Сопоставление снимков');
 if(frames.length===1)dlg.setAttribute('aria-label','Просмотр кадра');
 top.className='top';name.className='name';name.setAttribute('aria-live','polite');stage.className='frame';bar.className='scale';
 // Remember the single-frame zoom separately from both comparison slots.
 const solo=frames.length===1?frames[0]:null;
 const key=solo&&'atlas-zoom:'+solo.src+':'+solo.box.map(x=>x.toFixed(3)).join(',');
 if(solo)try{
  const view=JSON.parse(sessionStorage.getItem(key));
  if(view&&[view.x,view.y,view.z].every(Number.isFinite))Object.assign(solo,{x:view.x,y:view.y,z:clamp(view.z,1,5)});
 }catch{}
 function storeView(){
  if(solo)try{sessionStorage.setItem(key,JSON.stringify({x:solo.x,y:solo.y,z:solo.z}))}catch{}
 }
 window.addEventListener('pagehide',storeView);
 let i=axis?0:frames.length-1,drag=null,splitWanted=true,placing=false;
 const wide=matchMedia('(orientation: landscape) and (min-width: 520px)');
 const split=()=>!solo&&wide.matches&&splitWanted;
 const show=frames.map(f=>!!f.pin);
 const panes=[],pins=[];
 const layers=frames.map((f,j)=>{
  const pane=make('div'),box=make('div'),im=make('img'),pin=make('span');
  pane.className='pane';box.className='crop';pin.className='pin';
  pane.dataset.side=f.role||String(j+1);pane.title=f.title;im.src=f.src;im.alt=f.title;
  const [cx,cy,w,h]=f.box;
  Object.assign(im.style,{left:cx*100+'%',top:cy*100+'%',width:w*100+'%',height:h*100+'%',transform:'translate(-50%,-50%) matrix('+f.matrix.join(',')+',0,0)'});
  box.append(im,pin);pane.append(box);stage.append(pane);panes.push(pane);pins.push(pin);
  if(Array.isArray(f.marks)&&f.marks.length){
   const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
   svg.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:none;pointer-events:none';
   svg.setAttribute('viewBox','0 0 1 1');svg.setAttribute('preserveAspectRatio','none');
   for(const m of f.marks){
    if(!/^#[0-9a-f]{6}$/i.test(m?.color)||!Array.isArray(m.pts)||!m.pts.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)))continue;
    const shape=document.createElementNS(ns,m.area?'polygon':'polyline');
    shape.setAttribute('points',m.pts.map(p=>p.join(',')).join(' '));
    shape.setAttribute('fill',m.area?m.color:'none');shape.setAttribute('fill-opacity','.28');
    shape.setAttribute('stroke',m.color);shape.setAttribute('vector-effect','non-scaling-stroke');
    shape.setAttribute('stroke-width',m.area?'1.5':'2');
    if(!m.area)shape.setAttribute('stroke-dasharray','4 2');
    svg.append(shape);
   }
   box.insertBefore(svg,pin);
  }
  const tab=button(f.role||('Кадр '+(j+1)),()=>activate(j));tab.dataset.frame=String(j);tab.title=f.title;top.append(tab);
  return box;
 });
 function activate(j){i=j;drag=null;placing=false;draw()}
 const layout=button('По одному',()=>{splitWanted=!splitWanted;activate(i)});
 const mark=button('Метка',()=>{placing=!placing;draw()});
 const eye=button('Ориентиры',()=>{show[i]=!show[i];draw()});
 const clearPin=button('Убрать',()=>{delete frames[i].pin;placing=false;draw()});
 const tools=make('div');tools.className='marks';tools.append(eye,mark,clearPin);
 const guide=make('small');guide.className='guide';
 function draw(){
  const both=split(),current=frames[i];
  dlg.classList.toggle('both',both);
  layout.hidden=!!solo||!wide.matches;layout.textContent=both?'По одному':'Рядом';
  layers.forEach((box,j)=>{
   const pane=panes[j],f=frames[j];
   pane.hidden=!both&&j!==i;
   pane.classList.toggle('selected',j===i);
   top.children[j].setAttribute('aria-pressed',String(j===i));
   if(pane.hidden)return;
   const W=pane.clientWidth,H=pane.clientHeight,w=Math.min(W,H*f.ratio),h=w/f.ratio;
   if(!W||!H)return;
   if(f.focus){
    const [cx,cy,z]=f.focus;
    f.z=clamp(z,1,5);f.x=(.5-cx)*w*f.z/W;f.y=(.5-cy)*h*f.z/H;
    delete f.focus;
   }
   const dx=Math.max(0,(w*f.z-W)/2),dy=Math.max(0,(h*f.z-H)/2);
   f.x=clamp(f.x,-dx/W,dx/W);f.y=clamp(f.y,-dy/H,dy/H);
   Object.assign(box.style,{width:w+'px',height:h+'px',left:(W-w)/2+'px',top:(H-h)/2+'px',transform:'translate('+f.x*W+'px,'+f.y*H+'px) scale('+f.z+')'});
   const overlay=box.querySelector('svg');if(overlay)overlay.style.display=show[j]?'block':'none';
   pins[j].hidden=!f.pin||!show[j];
   if(f.pin)Object.assign(pins[j].style,{left:f.pin[0]*100+'%',top:f.pin[1]*100+'%',transform:'translate(-50%,-50%) scale('+1/f.z+')'});
  });
  const title=current.title;
  if(name.textContent!==title){name.textContent=title;name.scrollTop=0}
  bar.children[1].textContent=Math.round(current.z*100)+'%';
  bar.firstChild.disabled=current.z<=1;bar.lastChild.disabled=current.z>=5;
  mark.setAttribute('aria-pressed',String(placing));eye.setAttribute('aria-pressed',String(show[i]));
  mark.textContent=placing?'Отмена':current.pin?'Сдвинуть':'Метка';
  clearPin.hidden=!current.pin;
  const cue=current.cue||current.title;
  const hint=show[i]||current.role?[cue,current.pin?'Кольцо — ваша метка.':''].filter(Boolean).join(' '):'';
  const fallback=solo?'Увеличьте кадр для перемещения.':'Сверьте плоскость, серию и локализацию. Масштабы независимы.';
  const words=placing?'Коснитесь нужного места на выбранном кадре.': [...new Set([axis,hint])].filter(Boolean).join(' • ')||fallback;
  if(guide.textContent!==words){guide.textContent=words;guide.scrollTop=0}
 }
 const zoom=k=>{const f=frames[i];f.z=k?clamp(f.z*k,1,5):1;draw()};
 const close=button('Закрыть',()=>dlg.close());top.append(layout,close);
 bar.append(button('−',()=>zoom(1/1.4)),button('100%',()=>zoom(0)),button('+',()=>zoom(1.4)));
 bar.children[1].title='Сбросить масштаб текущего кадра';
 const warning=make('small','Возможны разные исследования. Масштаб условный.');warning.className='warn';
 dlg.append(top,name,stage,bar,tools,guide,warning);
 stage.onpointerdown=e=>{
  if(!e.isPrimary)return;
  const j=panes.indexOf(e.target.closest('.pane'));if(j<0)return;
  if(j!==i)activate(j);
  const f=frames[i];
  if(placing){
   const r=layers[i].getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   if(x>=0&&x<=1&&y>=0&&y<=1){f.pin=[x,y];placing=false;show[i]=true;draw()}
   return;
  }
  stage.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,f.x,f.y];
 };
 stage.onpointermove=e=>{if(!drag||!e.isPrimary)return;frames[i].x=drag[2]+(e.clientX-drag[0])/panes[i].clientWidth;frames[i].y=drag[3]+(e.clientY-drag[1])/panes[i].clientHeight;draw()};
 stage.onlostpointercapture=()=>drag=null;
 dlg.onkeydown=e=>{if(!solo&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();activate(Number(e.key==='ArrowRight'))}};
 const resize=new ResizeObserver(draw);resize.observe(stage);panes.forEach(n=>resize.observe(n));
 wide.addEventListener('change',draw);
 dlg.onclose=()=>{storeView();window.removeEventListener('pagehide',storeView);wide.removeEventListener('change',draw);resize.disconnect();host.remove();save()};
 if(solo){
  top.firstChild.hidden=true;warning.hidden=true;tools.hidden=true;
  const manual=make('details'),summary=make('summary','Сопоставить вручную');
  manual.style.cssText='min-width:0;max-height:36vh;overflow:auto';
  summary.style.cssText='cursor:pointer;padding:9px;color:#b1c7d7';
  const keep=button(pair.length?'Добавить второй кадр':'Сохранить первый кадр',()=>{
   if(duplicateFrame(pair[0],solo)){
    keep.textContent='Этот кадр уже сохранён. Выберите другой срез.';
    return;
   }
   pair=[...pair.slice(0,1),JSON.parse(JSON.stringify(solo))];save();dlg.close();
   if(pair.length===2)compare();
  });
  const reset=button('Очистить',()=>{pair=[];save();dlg.close()});
  manual.append(summary,keep);if(pair.length===2)manual.append(button('Показать оба',()=>{dlg.close();compare()}));
  if(pair.length)manual.append(reset);
  guide.replaceWith(manual);manual.append(guide);
 }
 dlg.showModal();draw();
}
const stages=[
 '.lgPhoto','.kPhoto','.image266','.zip-normal-frame','#kpNorm','#kpCase','.knee-reference-image','.k273-panel','.photo269','.tb-case > a','.figureButton','.screen > .crop',
 '#cs3-picture','.ls4-frame','.imagebox>button','.shoulder-focused:not(.imagebox button *):not(.inst5-pic *)','.caseImageButton:not(.p10-stage *)','.inst5-pic','.nerveWindow svg','.photo279','#cards .photo',
 '.wrist-photo-button','svg#viewer','svg#reference','#viewers .stage','#screen','#second','.b282image',
 '.bViewer','.bWindow:not(.bViewer .bWindow)','.g283image','.liver-frame:not(.liver-tile *)','.elbow-lateral-photo','.a274-image','.primary4-viewport','.rectal6-stage',
 '.post7-viewport','.p10-stage','.u9stage','.fistula8-viewport','.clinicalExample figure button',
 '#adenoStage','#myomaStage','.ec8-stage','.ovStableStage','.endoStage','.neuro-view-image','.gbm-image',
 '.neuro353-image','.n306-image','.imageButton'
].join(',');
const mounted=new WeakMap();
function mount(stage){
 // WebViews without :has() reject the entire selector list, including ARCO.
 if(stage.matches('.caseImageButton')&&!stage.querySelector('.panelCrop'))return;
 if(stage.id==='screen'&&!stage.querySelector('#scan'))return;
 if(stage.id==='second'&&!stage.querySelector('#scan2'))return;
 const active=()=>Array.from(stage.querySelectorAll('img,image')).find(im=>
  allowed(im.currentSrc||im.href?.baseVal||im.src)&&im.getBoundingClientRect().width>0);
 const old=mounted.get(stage);
 if(old?.isConnected){old.hidden=!active();return}
 if(!active()||stage.closest('dialog:not(#kReader),atlas-ab,.tendonAB'))return;
 const host=make('atlas-ab'),root=shadow(host),line=make('div');
 host.style.cssText='display:block;min-width:0;max-width:100%;grid-column:1/-1';
 line.className='line';root.append(line);
 const take=()=>{
  const im=active(),frame=im&&capture(im,im.closest('.bWindow')||stage);
  if(!frame){single.textContent='Дождитесь загрузки';return}
  single.textContent='На весь экран';
  frame.cue=im.closest('.a274-frame')?frameCue(stage):frame.marks.length?'Область поиска на срезе нормы. Ход нерва показан условно.':frameCue(stage);
  return frame;
 };
 const single=button('На весь экран',()=>{if(stage.closest('.ka-pair'))return stage.click();if(stage.openPlate426)return stage.openPlate426();const f=take();if(f)compare([f])});
 line.append(single);
 if(!stage.closest('#viewers')){
  let plate;
  const jump=button('Схема ↓',()=>{
   if(!plate?.isConnected)return;
   const up=jump.textContent.startsWith('Снимок');
   focusView(up?stage:plate);
   jump.textContent=up?'Схема ↓':'Снимок ↑';
  });
  jump.className='jump';jump.hidden=true;
  jump.style.color='#92e5d6';
  host.pairPlate=n=>{plate=n;jump.hidden=!n};
  line.append(jump);
  const watch=new IntersectionObserver(([entry])=>{
   jump.textContent=entry.boundingClientRect.bottom<innerHeight*.28?'Снимок ↑':'Схема ↓';
  },{threshold:[0,.25,.5,.75,1]});
  watch.observe(stage);
  host.unwatch=()=>watch.disconnect();
 }
 host.addEventListener('click',e=>e.stopPropagation());
 const suggest=stage.closest('#viewers')?null:diagnosticBar(root,stage,take,compare,allowed);
 host.suggest=suggest;
 const update=()=>{single.textContent='На весь экран'};
 const anchor=stage.closest('.bViewer,.g283gallery')||stage.closest('button,a')||stage;
 const bar=anchor.nextElementSibling;
 if(stage.matches('#viewers .stage')){
  const header=stage.closest('.panel')?.querySelector('.panelHead');
  if(!header)return;
  const launch=button('⛶',()=>single.click());launch.setAttribute('aria-label','Открыть кадр на весь экран');
  launch.style.cssText='padding:2px;min-width:36px;font-size:12px';
  host.style.flex='0 0 38px';root.append(launch);header.append(host);
  line.hidden=true;line.style.display='none';
 }else if(bar?.matches('.bTools,.hepBar'))bar.after(host);
 else anchor.after(host);
 mounted.set(stage,host);controls.add({stage,host,update});update();
}
function install(){
 const checkWork=installWork();
 read();
 const style=make('style',`
 atlas-ab[hidden],[data-intro14]{display:none!important}
 body button.intro14{display:block;box-sizing:border-box;width:100%;min-width:0;max-width:680px;grid-column:1/-1;
 margin:2px auto;padding:4px;min-height:42px;background:#152d3a;color:#a0e9df;border:1px solid #375667;border-radius:10px;font:600 14px/1.2 system-ui}
 body .tfcc-gallery figure>atlas-ab{order:2}
 @media(max-height:460px){
 body.shWork main{padding-block-start:5px!important}
 .shWork .cs3-card.shView{padding-top:4px!important}
 body:is(.shWork,.wWork)>header{padding-block:2px!important}
 body.wWork .wPick summary{padding-block:5px}
 body:is(.wWork,.shWork) :is(.wBrief,.shBrief){padding-block:3px;margin-block:2px}
 body:is(.wWork,.shWork) :is(.wBrief,.shBrief) p{margin-block:1px}
 }
 @media(max-width:700px){
 body:has(atlas-ab) main{padding-block-start:4px}
 body:has(atlas-ab) :is(.shBrief,.wBrief,#orbitBrief,.bBrief,.hepBrief,.pcBrief,.fcBrief,#clinicalBrief,.clinicalBrief,#kReader .kBrief) :is(p,button){overflow-wrap:anywhere;min-width:0}
 body:has(atlas-ab) main h1{text-wrap:balance;overflow-wrap:anywhere}
 body:has(.intro14[aria-expanded=false]) :is(.eyebrow,.femalePelvisRelated){display:none}
 body:has(.intro14[aria-expanded=false]) .rectal-heading h1{font-size:17px!important;line-height:1.2;margin:3px 0}
 body:has(.intro14[aria-expanded=false]) .rectal6-view .pcHead span{font-size:0;line-height:0}
 body:has(.intro14[aria-expanded=false]) .rectal6-stage{--stage-h:clamp(240px,72vw,360px)}
 body .fcStrip nav{grid-template-columns:1fr 1fr 1.14fr 1.28fr}
 body .fcStrip nav button{font-size:clamp(10px,3vw,13px);padding-inline:1px;overflow-wrap:normal;word-break:normal}
 @media(max-width:360px){body .fcStrip nav{grid-template-columns:repeat(2,minmax(0,1fr))}body .fcStrip nav button{font-size:12px}}
 body:has(.intro14[aria-expanded=false]) :is(.tabs,.sectionTabs,.rectal-tabs):not([hidden]){display:flex;flex-wrap:nowrap;overflow-x:auto;gap:4px;padding-block:3px;margin-block:4px}
 body:has(.intro14[aria-expanded=false]) :is(.tabs,.sectionTabs,.rectal-tabs)>*{flex:0 0 auto;min-height:42px;width:auto;white-space:nowrap}
 body:has(atlas-ab) main h1{font-size:clamp(16px,4.5vw,19px);line-height:1.2;margin-block:5px}
 body :is(.shBrief,.wBrief,#orbitBrief,.bBrief,.hepBrief,.pcBrief,.fcBrief,#clinicalBrief,.clinicalBrief,#kReader .kBrief){
 margin-block:4px;padding-block:5px;line-height:1.28}
 body :is(.shBrief,.wBrief,#orbitBrief,.bBrief,.hepBrief,.pcBrief,.fcBrief,#clinicalBrief,.clinicalBrief) p{margin-block:2px}
 }`);
 let ready=false;
 document.head.append(style);
 let pending=false;
 function scan(){
  pending=false;
  for(const row of controls){
   if(!row.stage.isConnected)row.host.remove();
   if(!row.host.isConnected){row.host.unwatch?.();controls.delete(row)}
  }
  document.querySelectorAll(stages).forEach(mount);
  if(!ready&&controls.size&&document.readyState!=='loading')ready=compact();
  checkWork();
  matchPlates();
  brainReference();
  for(const {host} of controls)if(!host.hidden)host.suggest?.();
 }
 const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(scan)}};
 const observer=new MutationObserver(records=>{
  if(records.some(r=>r.type==='attributes'||[...r.addedNodes,...r.removedNodes].some(n=>
   n.nodeType===1&&(n.matches('img,image')||n.querySelector('img,image')))))schedule();
 });
 observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src','href']});
 document.addEventListener('load',e=>{if(e.target.matches?.('img,image'))schedule()},true);
 document.addEventListener('atlas-reference',schedule);
 document.addEventListener('toggle',schedule,true);
 document.addEventListener('change',schedule);
 window.addEventListener('resize',schedule);
 document.addEventListener('click',schedule);
 window.addEventListener('pageshow',()=>{read();refresh();schedule()});
 schedule();
}
if(typeof document!=='undefined'&&typeof document.addEventListener==='function'&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
 if(document.body)install();else document.addEventListener('DOMContentLoaded',install,{once:true});
}

// Keep existing sections in place. Hidden introductions remain reachable by hash and by keyboard.
function compact(){
 if(document.querySelector('#ovDesk,#biMode'))return true;
 const page=location.pathname.split('/').pop().replace(/\.html$/,'');
 const pages=`breast-staging breast-mimics breast-postop breast-implants breast-response breast-bpe breast-birads
 liver-lesions prostate-cancer prostate-recurrence prostate-adt prostate-comparisons rectal-cancer rectal-post-treatment
 testis-benign presacral-masses virads male-urethra perianal-cases pilonidal-sinus adenomyosis fibroids cervical-cancer
 endometrial-cancer female-pelvis-clinical mullerian-anomalies female-post-treatment pelvic-prolapse orads-mri
 elbow-clinical morton-neuroma biceps-elbow`.split(/\s+/);
 if(!pages.includes(page))return true;
 const target=[...document.querySelectorAll('.pcStrip,.fcStrip,.bBrief,.hepBrief,.bViewer,.elbow-lateral-gallery,.imageButton,#cards')].find(n=>n.getClientRects().length);
 if(!target)return false;
 const intro=[];
 for(let n=target;n&&n!==document.body;n=n.parentElement){
  for(let prev=n.previousElementSibling;prev;prev=prev.previousElementSibling){
   if(prev.matches('atlas-choice-desk,#formLink18,#atlasTasks,header,script,style,dialog,h1,summary,main,.clinicalKeys,#clinicalKeys,#clinicalBrief,.clinicalBrief,.review13,atlas-ab,.caseChoices,#caseChoices,.liver-case-filters,.pcOptions,.pcStrip,.fcStrip,.bBrief,.hepBrief,.bTools,.bViewer,.pcOld,[data-compact13],.tabs,.sectionTabs,.rectal-tabs,.atlasTools251,.ovNav,.eyebrow,.pcBar,.fcBar')||
    prev.querySelector('h1,atlas-ab')||!prev.offsetHeight)continue;
   if(prev.matches('#perianalFollowupChoice,label[for=perianalFollowupChoice]'))continue;
   if(prev.matches('select,label')&&prev.parentElement.querySelector(':scope > select:only-of-type')&&!prev.parentElement.querySelector('input'))continue;
   intro.push(prev);
  }
 }
 if(page==='rectal-cancer')intro.push(...document.querySelectorAll('.rectal-heading > :not(h1,atlas-choice-desk,#atlasTasks,#formLink18,#clinicalKeys,#clinicalBrief)'));
 if(!intro.length)return true;
 const first=intro[intro.length-1],toggle=button('',()=>set(toggle.getAttribute('aria-expanded')==='false'));
 toggle.className='intro14';
 const heading=document.querySelector('main h1,body>h1');
 if(heading&&heading.getClientRects().length)heading.after(toggle);else first.before(toggle);
 function set(open){
  for(const n of intro)n.toggleAttribute('data-intro14',!open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent=open?'Свернуть выбор и справку ↑':page==='orads-mri'?'Расчёт O-RADS и справка ↓':document.querySelector('atlas-choice-desk')?'Фильтры и справка ↓':'Выбор и справка ↓';
 }
 const reveal=n=>{if(n&&intro.some(el=>el.contains(n)))set(true)};
 const params=new URLSearchParams(location.search);
 const requestedGuide=page==='orads-mri'&&!params.has('ovcase')&&['cat252','cat','oradsCase252'].some(k=>params.has(k));
 set(requestedGuide);
 function hash(){
  const n=document.getElementById(location.hash.slice(1));
  if(n?.closest('[data-intro14]')){reveal(n);n.scrollIntoView()}
 }
 hash();window.addEventListener('hashchange',hash);
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(a)reveal(document.getElementById(a.hash.slice(1)));
  if(e.target.closest('.pcHead button')&&toggle.getAttribute('aria-expanded')==='false')set(true);
 },true);
 return true;
}
