import {frameText,workId} from './clinical-case.js';
import {clippedView,zoomButtons} from './viewer-state22.js';
import {panels,panelPicker,placePanel} from './clinical-frames.js';
import {media} from './console-media.js';
import {forms,displayExamples,showPair} from './report-forms18.js';
import {examples} from './casebook421.js';

function node(tag,text,cls){
 const n=document.createElement(tag);
 if(text)n.textContent=text;
 if(cls)n.className=cls;
 return n;
}
function action(text,fn){
 const b=node('button',text);b.type='button';b.onclick=fn;return b;
}
function style(){
 if(document.getElementById('consoleWorkStyle419'))return;
 const s=node('style');s.id='consoleWorkStyle419';s.textContent=`
 dialog:has(>.reference6)>[hidden],.workTabs6 button[hidden]{display:none!important}
 .workTabs6{box-sizing:border-box;flex-wrap:wrap}
 .workTabs6 button{white-space:nowrap}
 .work419{grid-column:1/-1;color:#e3eff7;background:#101e2b;border:1px solid #335466;border-radius:12px;padding:8px;min-width:0;font:15px/1.35 system-ui}
 .work419 *{box-sizing:border-box;overflow-wrap:anywhere}
 .work419 .row419{display:flex;gap:6px;flex-wrap:wrap;margin:5px 0}
 .work419 .row419 button{flex:1 1 auto;min-width:44px;margin:0!important;min-height:44px;background:#1a3549;color:#edfaff;border:1px solid #486478;border-radius:9px;padding:6px;font:600 14px/1.2 system-ui}
 .work419 .row419 button[aria-pressed=true]{color:#a1ffeb!important;background:#194743!important;border-color:#51b29d!important}
 .work419 small,.work419 output{display:block;color:#b6cddd;margin:6px 0;font-size:14px}
 .work419 .viewport419{display:grid;grid-template-columns:100%;align-items:center;background:black;height:clamp(170px,34vh,410px);height:clamp(170px,34dvh,410px);overflow:auto;overscroll-behavior:contain}
 .work419 .film419{position:relative;line-height:0;margin:auto}
 .work419 .film419 img{display:block;width:100%;height:auto;max-height:none;max-width:none;margin:0;border:0;border-radius:0}
 .work419 i{position:absolute;width:18px;height:18px;transform:translate(-50%,-50%);border:2px solid #69ffce;border-radius:50%;box-shadow:0 0 2px 1px #132338}
 .work419 summary{cursor:pointer;min-height:44px;padding:12px 4px;color:#a1ffeb}
 .work419,.work419 button,.workTabs6 button{font-family:system-ui,Arial,sans-serif!important}
 .work419 .row419{gap:5px}
 .work419 .row419:not(.imageTools) button{padding:7px 5px;font-size:14px;flex:1 1 auto}
 .work419 .imageTools{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,74px),1fr))}
 .work419 .imageTools button{padding:5px 2px!important}
 .work419 .caseName{display:block;color:#a8ebdf;margin:6px 0;font:600 15px/1.25 system-ui,Arial,sans-serif}
 .work419 a.caseLink{box-sizing:border-box;min-height:44px;border:1px solid #33586a;border-radius:10px;display:flex;align-items:center;margin-top:6px;font-weight:600;line-height:1.2}
 .work419 a.caseLink[hidden]{display:none}
 .work419 .caseNote{font-size:15px;line-height:1.3;color:#d4e5ef}
 .work419 .row419 button{white-space:normal;overflow-wrap:anywhere}
 .work419 button:disabled{opacity:.5}
 .work419 [hidden]{display:none!important}
 .work419 a{color:#97e6dd;display:block;padding:10px}
 `;document.head.append(s);
}
function viewer(box,frames,start){
 const parts=[],marks=new Map();
 let current=-1,press,fullscreen;
 const buttons=node('div','','row419'),view=node('div','','viewport419'),film=node('div','','film419');
 const title=node('strong'),caption=node('small'),tools=node('div','','row419'),link=node('a','Открыть в атласе');
 const bar=node('div');
 view.append(film);
 title.className='caseName';caption.className='caseNote';caption.setAttribute('aria-live','polite');
 tools.classList.add('imageTools');link.className='caseLink';
 box.append(buttons,title,view,caption,bar,tools,link);
 const camera=clippedView(view,{fixed:true,changed:z=>{box.dataset.zoom=z;press(z)}});
 function expand(){
  if(fullscreen){fullscreen.close();return}
  const dlg=node('dialog','','work419');
  fullscreen=dlg;
  dlg.style.cssText='max-width:100vw;width:100vw;max-height:100vh;max-height:100dvh;margin:auto;padding:6px;border:0;box-sizing:border-box';
  dlg.setAttribute('aria-label',title.textContent);
  const old=view.style.height;
  view.style.height='65vh';
  view.style.height='max(170px, min(70dvh, 100dvh - 178px))';
  const restore=()=>{
   view.style.height=old;
   box.append(title,view,caption,bar,tools,link);
   dlg.remove();fullscreen=null;
   expandButton.textContent='Развернуть';
   camera.draw();expandButton.focus({preventScroll:true});
  };
  dlg.onclose=restore;
  expandButton.textContent='Свернуть';
  dlg.append(title,view,caption,tools,bar);
  box.append(dlg);dlg.showModal();camera.draw();
  expandButton.focus({preventScroll:true});
 }
 const expandButton=action('Развернуть',expand);
 function show(i,part){
  const f=frames[i];if(!f)return;
  const list=panels(f.file),first=initialPanel(f,list),fixed=locked(f);
  const index=!fixed&&Number.isInteger(part)&&list[part]?part:parts[i]??first;
  const keepScale=current===i&&parts[i]!==index;
  current=i;parts[i]=index;box.dataset.frame=i;box.dataset.part=index;
  const panel=list[index],key=i+':'+index;
  bar.replaceChildren();bar.hidden=!panel||fixed;
  if(panel&&!fixed)bar.append(panelPicker(list,index,j=>{if(index!==j)show(i,j)}));
  let focus=index===first?f.focus:null;
  if(panel&&focus){
   const [x,y,w,h]=focus;
   focus=[(x*panel.width-panel.x)/panel.w,(y*panel.height-panel.y)/panel.h,
    Math.min(1,w*panel.width/panel.w),Math.min(1,h*panel.height/panel.h)];
  }
  [...buttons.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  title.textContent=f.title;
  if(fullscreen)fullscreen.setAttribute('aria-label',f.title);
  caption.textContent=f.report22?.panels?.[index]?.label||panel?.note||f.caption||'Учебный кадр';
  link.textContent=f.url?.startsWith('focus21.html')?'Снимок, схема и источник':'Открыть в атласе';
  if(f.file==='optic-cases/neuritis.png'&&index<3)link.textContent='К соответствующему корональному срезу';
  link.hidden=!f.url;if(f.url)link.href=panelDestination221(f,index);else link.removeAttribute('href');
  if(panel&&f.url?.startsWith('focus21.html')){
   const dest=new URL(f.url,location.href);
   dest.searchParams.set('panel421',String(index+1));link.href=dest.href;
  }
  const img=node('img');img.alt=f.title;img.draggable=false;
  img.addEventListener('error',()=>{
   if(img.parentNode===film)caption.textContent='Не удалось загрузить снимок · '+f.title;
  });
  if(f.flipY)img.style.transform='scaleY(-1)';
  if(panel)placePanel(img,panel);
  else if(f.tile!=null){
   const tile=()=>{
    img.style.width=(100*img.naturalWidth/256)+'%';
    img.style.transform='translate('+(-100*(f.tile%6)*256/img.naturalWidth)+'%,'+(-100*Math.floor(f.tile/6)*256/img.naturalHeight)+'%)';
   };
   img.addEventListener('load',tile);
  }
  film.style.overflow='hidden';film.replaceChildren(img);tools.replaceChildren();
  press=zoomButtons(tools,camera.setZoom,!!focus);
  if(f.point){
   const dot=node('i');dot.style.left=f.point[0]+'%';dot.style.top=f.point[1]+'%';film.append(dot);
   const toggle=action('Метка',()=>{
    dot.hidden=!dot.hidden;marks.set(key,!dot.hidden);toggle.setAttribute('aria-pressed',!dot.hidden);
   });
   dot.hidden=marks.get(key)===false;
   toggle.setAttribute('aria-pressed',!dot.hidden);tools.append(toggle);
  }
  tools.append(expandButton);
  img.src=f.file;
  camera.show(key,film,img,{ratio:panel?panel.w/panel.h:f.tile!=null?1:undefined,focus,keepScale,
   point:panel?.focus||focus?.slice(0,2)||f.point?.map(v=>v/100)});
  box.snapshotView=()=>({...camera.snapshot(),file:f.file,tile:f.tile,part:index,marker:marks.get(key)});
 }
 box.restoreView=state=>{
  const f=frames[current];
  if(!state||state.file!==f.file||state.tile!==f.tile||!Number.isInteger(state.part)||state.part<0||
    state.part>=Math.max(1,panels(f.file).length)||locked(f)&&state.part!==initialPanel(f))return;
  if(typeof state.marker==='boolean')marks.set(current+':'+state.part,state.marker);
  show(current,state.part);camera.restore(state);
 };
 frames.forEach((f,i)=>buttons.append(action(f.tab,()=>show(i))));
 box.chooseFrame=show;
 show(start);
 return camera.draw;
}
export const reportGroups={
 "spine/epidural21": [
  "infection",
  "disc",
  "v22-65"
 ],
 "brain/white": [
  "wm",
  "ms",
  "v22-35"
 ],
 "brain/vent": [
  "vent",
  "atrophy",
  "v22-33"
 ],
 "orbits/nerve": [
  "optic",
  "v22-46"
 ],
 "orbits/mass": [
  "orb",
  "apex",
  "v22-51"
 ],
 "shoulder/instability": [
  "labrum",
  "slap",
  "v22-112"
 ],
 "shoulder/nerve": [
  "supra",
  "v22-113"
 ],
 "wrist/disc": [
  "central",
  "fovea"
 ],
 "wrist/cross": [
  "sl",
  "scaphol"
 ],
 "knee/line": [
  "sif",
  "v22-106"
 ],
 "knee/meniscus": [
  "ramp",
  "root",
  "medmen"
 ],
 "knee/cartilage": [
  "cart",
  "cart2"
 ],
 "male-pelvis/pirads": [
  "pi",
  "pzt",
  "v22-14"
 ],
 "male-pelvis/pirr": [
  "rr",
  "v22-16"
 ],
 "female-pelvis/myoma": [
  "myo",
  "myo3",
  "v22-27"
 ],
 "female-pelvis/cyst": [
  "ov",
  "v22-25"
 ],
 "foot/cross": [
  "foot-lat",
  "foot-synd",
  "foot-del",
  "v22-130"
 ],
 "foot/cartilage": [
  "foot-olt",
  "v22-125"
 ],
 "breast/mass": [
  "mass",
  "v22-132"
 ],
 "breast/nme": [
  "nme",
  "v22-3"
 ],
 "temporal-bone/Очаг в ВСП": [
  "vest",
  "v22-48"
 ],
 "spine/Стеноз": [
  "sten",
  "v22-60"
 ],
 "spine/Отёк позвонка": [
  "modic",
  "infection"
 ],
 "face-neck/Масса шеи": [
  "gland",
  "v22-53"
 ],
 "face-neck/Узел на шее": [
  "neck",
  "v22-133"
 ],
 "elbow/nerve": [
  "ulnar",
  "pin"
 ],
 "elbow/front": [
  "biceps",
  "epic",
  "v22-117"
 ],
 "hip/hip-0": [
  "on",
  "neckfx",
  "collapse",
  "v22-137",
  "v22-138",
  "v22-84"
 ],
 "hip/hip-6": [
  "sci",
  "obt",
  "v22-140"
 ],
 "abdomen/Очаг в почке": [
  "renal",
  "rcc",
  "v22-70"
 ],
 "abdomen/Очаг печени": [
  "liver",
  "fnh",
  "v22-67"
 ],
 "abdomen/Протоки": [
  "pancr",
  "stone",
  "v22-68"
 ],
 "abdomen/За брюшиной": [
  "retro",
  "v22-73"
 ],
 "bones/": [
  "on",
  "sacrum",
  "bone",
  "red",
  "v22-86"
 ],
 "upper-limb/Нерв": [
  "pin",
  "ulnar",
  "median",
  "v22-119"
 ],
 "upper-limb/Мягкие ткани": [
  "lip",
  "alt"
 ],
 "lower-limb/Нерв": [
  "obt",
  "peroneal",
  "tars",
  "v22-108"
 ],
 "lower-limb/Мягкие ткани": [
  "alt",
  "lip"
 ],
 "pelvis/Ход в перианальной клетчатке": [
  "fist",
  "absf",
  "v22-12"
 ],
 "pelvis/Ткань за мышечным слоем прямой кишки": [
  "rectfull",
  "rect"
 ],
 "brain/ring21": [
  "abs",
  "gbm"
 ],
 "spine/veins21": [
  "sdavf",
  "v22-134"
 ],
 "wrist/lunate21": [
  "lunate",
  "imp"
 ],
 "female-pelvis/param21": [
  "cc",
  "v22-21"
 ],
 "face-neck/primary21": [
  "pharynx",
  "tongue"
 ],
 "lower-limb/trauma21": [
  "mov",
  "ham"
 ]
};
const byId=new Map([...forms,...examples].map(f=>[f.id,f]));
function locked(f){
 return /^(chondral326|hepple276|myoma-stage7|ovary-stage4|ankle-console)\//.test(f.file);
}
// The top row of the neuritis figure marks the levels of the three
// corresponding coronal images. Both rows lead to the matching level.
export function panelDestination221(f,index){
 if(f.file==='optic-cases/neuritis.png'||f.file==='optic-cases/mog.jpg'){
  const frame=f.file.endsWith('/neuritis.png')?index%3+1:index+1;
  return f.url.replace(/frame=\d+/,'frame='+frame);
 }
 return f.url;
}
export function initialPanel(f,list=panels(f.file)){
 if(!f.focus)return 0;
 return Math.max(0,list.findIndex(p=>Math.abs(p.x+p.w/2-f.focus[0]*p.width)<=p.w/2&&Math.abs(p.y+p.h/2-f.focus[1]*p.height)<=p.h/2));
}
// Bind to the actual frame, never to the translated tab or a related diagnosis.
export function linkedReport(f,index=initialPanel(f)){
 const list=panels(f.file);
 if(!f.report22||!Number.isInteger(index)||(list.length?!list[index]:index!==0))return null;
 if(locked(f)&&index!==initialPanel(f,list))return null;
 const panel=list[index],r=f.report22.panels?.[index]??(f.report22.panels?null:f.report22);
 if(!r)return null;
 const multi=list.length>1&&!locked(f)&&!f.report22.panels;
 const label=[list.length?'Панель '+(index+1)+' из '+list.length:'',r.label||panel?.note].filter(Boolean).join(' · ');
 return frameText({id:['frame22',f.file,f.tile??'',index].join(':'),title:f.title,description:r.description,
  conclusion:r.conclusion,label,panel,scope:multi?'По иллюстрации в целом':'К выбранной иллюстрации'},f,index);
}
function thumbnail(f,panel){
 const pane=node('div'),img=node('img');
 pane.style.cssText='position:relative;overflow:hidden;margin:6px auto;width:100%;max-width:290px;background:black;line-height:0';
 img.alt=f.title;img.style.cssText='display:block;width:100%;height:auto;max-width:none;margin:0';
 if(panel){
  pane.style.aspectRatio=panel.w+'/'+panel.h;
  if(!CSS.supports('aspect-ratio:1')){
   const spacer=node('div');spacer.style.paddingTop=100*panel.h/panel.w+'%';pane.append(spacer);
  }
  pane.style.maxWidth=Math.min(290,200*panel.w/panel.h)+'px';
  placePanel(img,panel);
 }else if(f.tile!=null){
  pane.style.aspectRatio='1';pane.style.maxWidth='200px';
  if(!CSS.supports('aspect-ratio:1'))pane.style.height='200px';
  img.onload=()=>{
   img.style.width=100*img.naturalWidth/256+'%';
   img.style.transform='translate('+(-100*(f.tile%6)*256/img.naturalWidth)+'%,'+(-100*Math.floor(f.tile/6)*256/img.naturalHeight)+'%)';
  };
 }else{
  img.style.maxHeight='200px';img.style.objectFit='contain';
  if(f.flipY)img.style.transform='scaleY(-1)';
 }
 img.onerror=()=>pane.replaceChildren(node('small','Иллюстрация недоступна'));
 pane.append(img);img.src=f.file;return pane;
}
function renderReport(box,key,f,part){
 const row=f&&linkedReport(f,part);
 box.replaceChildren();
 if(row){
  const pair=node('div');
  pair.dataset.linkedFile=f.file;pair.dataset.linkedPanel=part;
  showPair(pair,row);
  box.append(thumbnail(f,row.panel),node('small',[row.scope,row.label].filter(Boolean).join(' · ')),pair);
  if(f.caption&&!f.report22.panels)box.append(node('small',f.caption));
 }else box.append(node('small','Для выбранного кадра отдельного описания нет.'));
 const more=node('details'),body=node('div');
 more.append(node('summary','Другие учебные примеры · условные данные'),body);
 more.ontoggle=()=>{
  if(more.open&&!body.childElementCount)displayExamples(body,reportGroups[key].map(id=>byId.get(id)));
 };
 if(reportGroups[key]?.length)box.append(more);
}
export function focusFrame(key,file,shot){
 const matches=f=>f.file===file&&new URLSearchParams(f.url?.split('?')[1]).get('shot')===shot;
 return media[key]?.frames.find(matches)??Object.values(media).flatMap(g=>g.frames).find(matches);
}
export function renderFocusReport(host,key,file,shot,part){
 style();
 const box=node('div','','work419');
 host.replaceChildren(box);
 renderReport(box,key,focusFrame(key,file,shot),part);
}
// A finding starts on its example. Reference frames stay in place for comparison
// and previously selected frame indices keep their meaning.
export function firstFinding(frames){
 const i=frames.findIndex(f=>!f.referenceOnly);
 return i<0?0:i;
}
export function mountWork(host,area,group,mode){
 const key=workId(area,group);
 const data=media[key];
 if(!data)return;
 style();
 const box=node('div','','work419'),photos=node('div'),form=node('div'),buttons=node('div','','row419'),body=node('div');
 host.append(box);box.append(photos,form);form.append(buttons,body);
 let redraw,shown;
 function update(i){
  const f=data.frames[i],part=Number(photos.dataset.part??initialPanel(f));
  if(shown===i+':'+part)return;
  shown=i+':'+part;
  [...buttons.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  renderReport(body,key,f,part);
 }
 data.frames.forEach((f,i)=>buttons.append(action(f.tab,()=>{
  if(redraw&&Number(photos.dataset.frame)!==i)photos.chooseFrame(i);
  else if(!redraw){
   photos.dataset.frame=i;
   photos.dataset.part=initialPanel(f);
  }
  update(i);
 })));
 function select(next){
  photos.hidden=next!=='photos';form.hidden=!photos.hidden;
  const i=Number(photos.dataset.frame??firstFinding(data.frames));
  if(!photos.hidden){
   if(!redraw)redraw=viewer(photos,data.frames,i);else redraw();
  }else{
   if(!redraw){photos.dataset.frame=i;photos.dataset.part=initialPanel(data.frames[i])}
   update(i);
  }
 }
 select(mode);return select;
}
