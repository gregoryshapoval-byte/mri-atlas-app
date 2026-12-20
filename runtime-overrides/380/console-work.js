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
 .work419 .viewport419{display:grid;align-items:center;background:black;height:clamp(170px,34vh,410px);height:clamp(170px,34dvh,410px);overflow:auto;overscroll-behavior:contain}
 .work419 .film419{position:relative;line-height:0;margin:auto}
 .work419 .film419 img{display:block;width:100%;height:auto;max-height:none;max-width:none;margin:0;border:0;border-radius:0}
 .work419 i{position:absolute;width:18px;height:18px;transform:translate(-50%,-50%);border:2px solid #69ffce;border-radius:50%;box-shadow:0 0 2px 1px #132338}
 .work419 summary{cursor:pointer;min-height:44px;padding:12px 4px;color:#a1ffeb}
 .work419 button:disabled{opacity:.5}
 .work419 [hidden]{display:none!important}
 .work419 a{color:#97e6dd;display:block;padding:10px}
 `;document.head.append(s);
}
function viewer(box,frames,area,start){
 const positions=[];
 let current=-1,drawn=false;
 const buttons=node('div','','row419'),view=node('div','','viewport419'),film=node('div','','film419');
 const title=node('strong'),caption=node('small'),tools=node('div','','row419'),link=node('a','Открыть в атласе');
 view.append(film);
 const bar=node('div');
 box.append(buttons,view,bar,tools,title,caption,link);
 // Zero means the per-frame focus. Positive values are multiples of the whole frame.
 const position=()=>({x:view.scrollLeft,y:view.scrollTop});
 view.addEventListener('scroll',()=>save(),{passive:true});
 const save=()=>{
  if(drawn&&current>=0&&view.clientWidth&&film.querySelector('img')?.naturalWidth)
   Object.assign(positions[current],position());
 };
 function show(i,part){
  save();drawn=false;
  current=i;box.dataset.frame=i;
  const f=frames[i],list=panels(f.file);
  const first=initialPanel(f,list);
  const index=part??positions[i]?.part??first,panel=list[index];
  if(part!=null)positions[i]=null;
  const pos=positions[i]??={part:index,zoom:f.focus&&index===first?0:1};
  box.dataset.part=index;
  // A single disease-specific tab must never show the adjacent grades from the same plate.
  const fixed=locked(f);
  bar.replaceChildren();bar.hidden=!panel||fixed;
  if(panel&&!fixed)bar.append(panelPicker(list,index,j=>{if(index!==j)show(i,j)}));
  const focus=panel&&f.focus?[(f.focus[0]*panel.width-panel.x)/panel.w,(f.focus[1]*panel.height-panel.y)/panel.h,Math.min(1,f.focus[2]*panel.width/panel.w),Math.min(1,f.focus[3]*panel.height/panel.h)]:f.focus;
  const aspect=()=>panel?panel.w/panel.h:f.tile!=null?1:img.naturalWidth/img.naturalHeight;
  [...buttons.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  title.textContent=f.title;
  caption.textContent=f.report22?.panels?.[index]?.label||panel?.note||f.caption||'Учебный кадр';
  link.textContent=f.url?.startsWith('focus21.html')?'Снимок, схема и источник':'Открыть в атласе';
  link.hidden=!f.url;if(f.url)link.href=f.url;else link.removeAttribute('href');
  if(panel&&f.url?.startsWith('focus21.html')){
   const dest=new URL(f.url,location.href);
   dest.searchParams.set('panel421',String(index+1));link.href=dest.href;
  }
  box.dataset.zoom=pos.zoom;
  const img=node('img');img.alt=f.title;img.draggable=false;
  if(f.flipY)img.style.transform='scaleY(-1)';
  film.replaceChildren(img);tools.replaceChildren();
  function draw(){
   if(!img.isConnected||!img.naturalWidth||!view.clientWidth)return;
   const tile=f.tile!=null;
   const ratio=aspect();
   const [cx,cy,fw,fh]=pos.zoom?[.5,.5,1,1]:focus||[.5,.5,1,1];
   const fit=Math.min(view.clientWidth,view.clientHeight*ratio);
   const w=pos.zoom?fit*pos.zoom:Math.min(view.clientWidth/fw,view.clientHeight*ratio/fh);
   film.style.width=w+'px';film.style.height=w/ratio+'px';film.style.overflow='hidden';
   if(panel)placePanel(img,panel);
   else if(tile){
    img.style.width=(100*img.naturalWidth/256)+'%';
    img.style.transform='translate('+(-100*(f.tile%6)*256/img.naturalWidth)+'%,'+(-100*Math.floor(f.tile/6)*256/img.naturalHeight)+'%)';
   }
   // The image may be narrower than the viewport and centred by CSS.
   drawn=true;
   view.scrollTo(pos.x??(w*cx-view.clientWidth/2),pos.y??(w/ratio*cy-view.clientHeight/2));
  }
  function pressed(){
   for(const b of tools.querySelectorAll('[data-scale]'))b.setAttribute('aria-pressed',String(Number(b.dataset.scale)===pos.zoom));
  }
  for(const z of f.focus&&index===first?[0,1,2,3]:[1,2,3]){
   const b=action(z===0?'Прицельно':z===1?'Весь кадр':'×'+z,()=>{
    const rect=film.getBoundingClientRect(),frame=view.getBoundingClientRect();
    delete pos.x;delete pos.y;
    if(z>1&&rect.width&&rect.height&&img.naturalWidth){
     const x=(frame.left+frame.width/2-rect.left)/rect.width;
     const y=(frame.top+frame.height/2-rect.top)/rect.height;
     const ratio=aspect();
     const w=Math.min(view.clientWidth,view.clientHeight*ratio)*z;
     pos.x=x*w-view.clientWidth/2;pos.y=y*w/ratio-view.clientHeight/2;
    }
    pos.zoom=z;box.dataset.zoom=z;draw();pressed();
   });
   b.dataset.scale=z;tools.append(b);
  }
  pressed();
  if(f.point){
   const dot=node('i');dot.style.left=f.point[0]+'%';dot.style.top=f.point[1]+'%';film.append(dot);
   const toggle=action('Метка',()=>{dot.hidden=!dot.hidden;toggle.setAttribute('aria-pressed',!dot.hidden)});
   toggle.setAttribute('aria-pressed','true');tools.append(toggle);
  }
  box.restoreView=(zoom,x,y,part)=>{if(!fixed&&list[part]&&part!==index){show(i,part);box.restoreView(zoom,x,y);return;}box.dataset.zoom=zoom;Object.assign(pos,{zoom,x,y});pressed();draw()};
  img.onload=draw;img.onerror=()=>{if(current===i)caption.textContent='Не удалось открыть снимок'};
  img.src=f.file;
  box.redrawFrame=draw;
  if(img.complete)draw();
 }
 frames.forEach((f,i)=>buttons.append(action(f.tab,()=>show(i))));

 box.chooseFrame=show;
 show(start);
 let width=view.clientWidth,height=view.clientHeight;
 const observer=new ResizeObserver(()=>{
  if(!view.clientWidth||!view.clientHeight||!view.isConnected)return;
  if(width===view.clientWidth&&height===view.clientHeight)return;
  width=view.clientWidth;height=view.clientHeight;
  const pos=positions[current];
  if(!pos.zoom){delete pos.x;delete pos.y}
  box.redrawFrame();
 });
 observer.observe(view);
 return ()=>{if(current>=0)box.redrawFrame()};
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
 return {id:['frame22',f.file,f.tile??'',index].join(':'),title:f.title,description:r.description,
  conclusion:r.conclusion,label,panel,scope:multi?'По иллюстрации в целом':'К выбранной иллюстрации'};
}
function thumbnail(f,panel){
 const pane=node('div'),img=node('img');
 pane.style.cssText='position:relative;overflow:hidden;margin:6px auto;width:100%;max-width:290px;background:black;line-height:0';
 img.alt=f.title;img.style.cssText='display:block;width:100%;height:auto;max-width:none;margin:0';
 if(panel){
  pane.style.aspectRatio=panel.w+'/'+panel.h;
  pane.style.maxWidth=Math.min(290,200*panel.w/panel.h)+'px';
  placePanel(img,panel);
 }else if(f.tile!=null){
  pane.style.aspectRatio='1';pane.style.maxWidth='200px';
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
 box.append(more);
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
export function mountWork(host,area,group,mode){
 const key=area+'/'+(group.key||(area==='bones'?'':group.title)||'');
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
  else photos.dataset.frame=i;
  update(i);
 })));
 function select(next){
  photos.hidden=next!=='photos';form.hidden=!photos.hidden;
  const i=Number(photos.dataset.frame??0);
  if(!photos.hidden){
   if(!redraw)redraw=viewer(photos,data.frames,area,i);else redraw();
  }else update(i);
 }
 select(mode);return select;
}
