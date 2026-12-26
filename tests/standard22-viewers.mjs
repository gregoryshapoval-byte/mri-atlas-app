import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {singleImageZoom} from '../runtime-overrides/380/frame-zoom421.js';
import {clippedView,geometry,validView,zoomButtons,galleryControls} from '../runtime-overrides/380/viewer-state22.js';
import {watchViewerSize,fittedView,relativePose,zoomAtCenter,applyDisplay,setupAtlasControls} from '../runtime-overrides/380/viewer-ui.js';
import {setupPosition} from '../runtime-overrides/380/anatomy-position.js';
import {mountWork} from '../runtime-overrides/380/console-work.js';
import {media} from '../runtime-overrides/380/console-media.js';
import {panels} from '../runtime-overrides/380/clinical-frames.js';

const root=new URL('../build/runtime-assets/',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');
const json=file=>JSON.parse(read(file));
const near=(a,b)=>assert(Math.abs(a-b)<1e-6,a+' vs '+b);
const noop=()=>{};
class El extends EventTarget{
 constructor(tag){
  super();this.tag=tag;this.children=[];this.style={};this.dataset={};this.classList={add(){},toggle(){},remove(){}};this.attributes={};
  this.clientWidth=320;this.clientHeight=280;this.scrollTop=this.scrollLeft=0;
  if(tag==='img'){this.naturalWidth=800;this.naturalHeight=700;this.complete=true}
 }
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 before(button){this.message=button}
 remove(){this.removed=true}
 setAttribute(k,v){this.attributes[k]=String(v)}
 removeAttribute(k){delete this.attributes[k]}
 querySelector(){return null}
 querySelectorAll(){return []}
 focus(){}
 showModal(){this.open=true}
 close(){this.open=false;this.onclose?.()}
}
const compare={},link={},store=new Map();
globalThis.CSS={supports:()=>true};
globalThis.document={addEventListener:noop,createElement:t=>new El(t),getElementById:()=>null,head:new El('head'),
 querySelector:s=>s==='#link'?link:compare};
globalThis.window=new EventTarget();
globalThis.location=new URL('https://example.org/region.html');
globalThis.sessionStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
globalThis.ResizeObserver=class{constructor(cb){this.run=cb}observe(node){node.ro=this}disconnect(){this.closed=true}};
globalThis.getComputedStyle=()=>({maxHeight:'280px'});
const pan=new El('div'),tools=new El('div'),frame=new El('div');
const press=zoomButtons(tools,z=>cam.setZoom(z));
const cam=clippedView(pan,{changed:press});
const image=new El('img');
cam.show('one',frame,image);
assert.equal(frame.style.width,'320px');
tools.children[2].onclick();assert.equal(frame.style.width,'960px');
pan.scrollLeft=512;pan.scrollTop=196;pan.dispatchEvent(new Event('scroll'));
near(cam.snapshot().cx,.7);near(cam.snapshot().cy,.4);
pan.clientWidth=640;pan.clientHeight=224;pan.ro.run();
near(pan.scrollLeft,320);near(pan.scrollTop,196);
pan.dispatchEvent(new Event('scroll'));
pan.clientWidth=320;pan.clientHeight=280;pan.ro.run();
near(cam.snapshot().cx,.7);near(cam.snapshot().cy,.4);
cam.show('two',frame,image,{keepScale:true,point:[.25,.5]});
near(cam.snapshot().cx,.25);assert.equal(cam.snapshot().zoom,3);
cam.setZoom(1);near(pan.scrollLeft,0);near(pan.scrollTop,0);
cam.show('one',frame,image);near(cam.snapshot().cx,.7);near(cam.snapshot().cy,.4);
cam.restore({zoom:Infinity,cx:-1,cy:.2});assert.equal(cam.snapshot().zoom,3);
assert(!validView({zoom:0,cx:.5,cy:.5}));
assert(!validView({zoom:1,cx:.5,cy:NaN}));
cam.show('tall',frame,image,{ratio:.25});assert.equal(frame.style.width,'70px');
const delayed=new El('img');delayed.complete=false;delayed.naturalWidth=0;
cam.show('delayed',frame,delayed);cam.setZoom(2);
cam.show('new',frame,image);delayed.dispatchEvent(new Event('error'));
assert(!pan.message);
image.dispatchEvent(new Event('error'));assert.equal(frame.style.visibility,'hidden');
pan.message.onclick();assert(pan.message.removed);image.dispatchEvent(new Event('load'));
assert.equal(frame.style.visibility,'');
cam.dispose();assert(pan.ro.closed);

const dlg=new El('dialog'),scroll=new El('div'),slider=new El('input');
scroll.closest=()=>dlg;
const magnify=galleryControls(scroll,slider);
magnify('image1',frame,image,.75,false);
slider.value='225';slider.oninput();
magnify('image2',frame,image,1,true);
assert.equal(slider.value,'225');
scroll.message.children[2].onclick();assert.equal(slider.value,'300');
magnify('image1',frame,image,.75,true);
assert.equal(slider.value,'225');
dlg.dispatchEvent(new Event('close'));
magnify('image1',frame,image,.75,false);assert.equal(slider.value,'225');
const single=new El('dialog'),singlePan=new El('div'),close=new El('button');
close.parentElement=new El('nav');
single.querySelector=s=>s==='#pan'?singlePan:close;
const enlarge=singleImageZoom(single);
enlarge({src:'a.jpg'},{x:.25,y:.75});
assert.equal(singlePan.children[0].style.width,'640px');
assert.equal(singlePan.scrollLeft,0);assert.equal(singlePan.scrollTop,280);
close.parentElement.children[2].onclick();
single.dispatchEvent(new Event('close'));
enlarge({src:'a.jpg'},{x:.25,y:.75});
assert.equal(singlePan.children[0].style.width,'960px');
enlarge({src:'a.jpg'},{x:.75,y:.25});
assert.equal(singlePan.children[0].style.width,'640px');
assert.equal(singlePan.scrollLeft,320);

let states=0,photos=0;
for(const [key,g] of Object.entries(media)){
 const host=new El('host'),[area,...rest]=key.split('/');
 const select=mountWork(host,area,{key:rest.join('/')},'photos');
 const box=host.children[0].children[0];
 for(const [i,f] of g.frames.entries()){
  photos++;box.chooseFrame(i);
  const first=box.snapshotView().part;
  const list=panels(f.file);
  const picker=box.children.find(el=>el.children[0]?.choosePanel)?.children[0];
  for(let n=0;n<(list.length||1);n++){
   if(!picker&&n!==first)continue;
   box.children.find(el=>el.children[0]?.choosePanel)?.children[0]?.choosePanel(n);
   const current=box.snapshotView();
   assert.equal(current.part,n);assert.equal(current.file,f.file);
   assert(validView(current,true),JSON.stringify(current));
   const strip=box.children.find(el=>el.children.some(b=>b.dataset?.mag));
   const button=z=>strip.children.find(b=>b.dataset.mag===String(z));
   button(3).onclick();
   assert.equal(box.snapshotView().zoom,3);
   select('report');select('photos');
   assert.equal(box.snapshotView().part,n);assert.equal(box.snapshotView().zoom,3);
   box.restoreView({...current,file:'other'});assert.equal(box.snapshotView().zoom,3);
   box.restoreView(current);assert.equal(box.snapshotView().zoom,current.zoom);
   button(1).onclick();assert.equal(box.snapshotView().zoom,1);
   states++;
  }
 }
}
assert.deepEqual([photos,states],[152,243]);
const layouts=JSON.parse(read('clinical-frames.js').split('const layouts=')[1].split('};')[0].trim().replace(/,$/,'')+'}');
let clips=0;
for(const file of Object.keys(layouts))for(const p of panels(file)){
 for(const [vw,vh] of [[320,405],[393,510],[770,205]]){
  for(const zoom of [1,2,3]){
   const [cx,cy]=p.focus||[.5,.5];
   const g=geometry(vw,vh,p.w/p.h,{cx,cy,zoom});
   near(g.w/g.h,p.w/p.h);
   if(zoom===1)assert(g.w<=vw+1e-6&&g.h<=vh+1e-6);
   assert(g.left>=0&&g.top>=0&&g.left<=Math.max(0,g.w-vw)&&g.top<=Math.max(0,g.h-vh));
  }
 }
 clips++;
}

const bounds=json('viewer-fit-bounds.json');
let pages=0,seriesCount=0,slices=0;
for(const file of readdirSync(root).filter(p=>p.endsWith('.html'))){
 const html=read(file);
 if(!/src="(brain|source-mri-viewer)\.js"/.test(html))continue;
 pages++;assert(html.includes('brain.css'));
 const name=html.match(/data-module="([^"]+)"/)?.[1]||'brain';
 const dataset=name==='ct-face'?await (await import('../build/runtime-assets/ct-face.js')).loadFace('-data.json'):json(name+'-data.json');
 for(const series of dataset.series){
  seriesCount++;
  series.fitBounds=bounds[name]?.[series.id];
  const p={stage:new El('stage'),series,rotation:0,flipX:1,flipY:1,index:0,transform:noop};
  for(let i=0;i<series.frames.length;i++){
   p.index=i;
   const fit=fittedView(p);
   assert(Number.isFinite(fit.x+fit.y+fit.zoom)&&fit.zoom>=1&&fit.zoom<=5,name);
   slices++;
  }
  Object.assign(p,fittedView(p));watchViewerSize(p);
  const old=relativePose(p);
  p.stage.clientWidth=675;p.stage.clientHeight=190;p.stage.ro.run();
  const after=relativePose(p);
  near(after.dx,old.dx);near(after.dy,old.dy);near(after.ratio,1);
  p.stage.clientWidth=355;p.stage.clientHeight=545;
  Object.assign(p,fittedView(p));p.syncFitBaseline();p.stage.ro.run();near(relativePose(p).ratio,1);
 }
}
assert.equal(pages,26);
function panel(id){
 const elements=new Map();
 const q=k=>{if(!elements.has(k))elements.set(k,new El(k));return elements.get(k)};
 const p={series:{id,group:'test',frames:[{width:512,height:512}]},index:0,stage:q('stage'),
  img:q('img'),rotation:0,flipX:1,flipY:-1,el:{querySelector:q},x:23,y:16,zoom:2,transform:noop,
  ann:{filtersUI:noop,syncSwitches:noop,render:noop,enabled:new Map([['test',new Set([4])]]),
   maskChoices:new Map([[2,{filter:4}]]),hiddenStructures:new Set([7]),selected:42,masks:true}};
 applyDisplay(p,{bright:121,ct:139});
 return p;
}
let views=[panel('first')];
const original=relativePose(views[0]);
zoomAtCenter(views[0],3);
near(relativePose(views[0]).dx,original.dx);
const position=setupPosition('test',()=>views,()=>'test');
const build=({ids})=>{views=Array.from({length:compare.checked?2:1},(_,i)=>panel(ids[i]||'second'))};
compare.checked=true;position.rebuild(build);
assert.equal(views[0].zoom,3);
views[1].x=-18;views[1].ann.selected=81;
applyDisplay(views[1],{bright:80,ct:158});
compare.checked=false;position.rebuild(build);assert.equal(views.length,1);
compare.checked=true;position.rebuild(build);assert.equal(views.length,2);
assert.equal(views[1].x,-18);assert.equal(views[1].ann.selected,81);
assert.equal(views[1].img.style.filter,'brightness(80%) contrast(158%)');
window.dispatchEvent(new Event('pagehide'));
const data={series:views.map(p=>p.series)};
const resume=setupPosition('test',()=>views,()=>'test');
build(resume.initial(data,null));resume.apply();
assert.equal(views[1].ann.selected,81);assert(views[1].ann.hiddenStructures.has(7));
assert.equal(views[1].img.style.filter,'brightness(80%) contrast(158%)');
store.set('atlas-position-1:test',JSON.stringify({url:location.pathname,panels:[null]}));
assert.equal(setupPosition('test',()=>views,()=>'test').initial(data,'default'),'default');

const {AnnotationLayer}=await import(new URL('brain-labels.js',root));
const {LatestFrame}=await import(new URL('brain-frame-cache.js',root));
let fail=true;
globalThis.Image=class{set src(s){queueMicrotask(()=>fail?this.onerror():this.onload())}};
const p=panel('retry');
p.series.frames[0].src='frame.jpg';
const context={setTransform:noop,clearRect:noop,drawImage:noop};
const layer={v:p,frameLoader:new LatestFrame(),active:()=>new Set(),slice:()=>({}),data:{},info:{},
 scene:{getContext:()=>context},transform:noop,displayedFrame:{src:'previous.jpg'},render(){AnnotationLayer.prototype.render.call(this,true)}};
p.ann=layer;setupAtlasControls(p);
layer.render();await new Promise(r=>setTimeout(r,0));
assert.equal(layer.displayedFrame,null);assert.equal(p.stage.dataset.rasterError,'1');
const retry=p.el.querySelector('.failed');
assert.equal(retry.hidden,false);
fail=false;retry.onclick({stopPropagation:noop});await new Promise(r=>setTimeout(r,0));
assert.equal(layer.displayedFrame,p.series.frames[0]);assert(retry.hidden);assert(!p.stage.dataset.rasterError);
console.log({photos,states,clips,pages,seriesCount,slices});
