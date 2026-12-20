import {panels,panelPicker,placePanel} from './clinical-frames.js';
import {media} from './console-media.js';
import {forms} from './report-forms18.js';
import {composeReport,reportIssues} from './report251-core.js';
import {regions} from './anatomy-regions.js';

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
 .work419 .viewport419{display:grid;align-items:center;background:black;height:clamp(170px,34dvh,410px);overflow:auto;overscroll-behavior:contain}
 .work419 .film419{position:relative;line-height:0;margin:auto}
 .work419 .film419 img{display:block;width:100%;height:auto;max-height:none;max-width:none;margin:0;border:0;border-radius:0}
 .work419 i{position:absolute;width:18px;height:18px;transform:translate(-50%,-50%);border:2px solid #69ffce;border-radius:50%;box-shadow:0 0 2px 1px #132338}
 .work419 textarea{display:block;resize:vertical;width:100%;font:16px/1.35 system-ui;background:#0b1521;color:#eff8ff;border:1px solid #526779;border-radius:8px;padding:8px;min-height:44px;margin:4px 0 8px}
 .work419 label{display:block;font-size:14px}
 .work419 label.review6{position:static;display:flex;align-items:center;gap:8px;white-space:normal;min-height:44px;width:100%;margin:0;padding:4px 0}
 .work419 .review6 input[type=checkbox]{position:static;flex:0 0 22px;width:22px!important;height:22px!important;min-height:22px!important;min-width:0!important;margin:0!important;padding:0!important}
 .work419 button:disabled{opacity:.5}
 .work419 [hidden]{display:none!important}
 .work419 a{color:#97e6dd;display:block;padding:10px}
 `;document.head.append(s);
}
function viewer(box,frames,area){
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
  const target=f.focus&&list.findIndex(p=>Math.abs(p.x+p.w/2-f.focus[0]*p.width)<=p.w/2&&Math.abs(p.y+p.h/2-f.focus[1]*p.height)<=p.h/2);
  const first=target>=0?target:0;
  const index=part??positions[i]?.part??first,panel=list[index];
  if(part!=null)positions[i]=null;
  const pos=positions[i]??={part:index,zoom:f.focus&&index===first?0:1};
  box.dataset.part=index;
  // A single disease-specific tab must never show the adjacent grades from the same plate.
  const fixed=/^(chondral326|hepple276|myoma-stage7|ovary-stage4|ankle-console)\//.test(f.file);
  bar.replaceChildren();bar.hidden=!panel||fixed;
  if(panel&&!fixed)bar.append(panelPicker(list,index,j=>{if(index!==j)show(i,j)}));
  const focus=panel&&f.focus?[(f.focus[0]*panel.width-panel.x)/panel.w,(f.focus[1]*panel.height-panel.y)/panel.h,Math.min(1,f.focus[2]*panel.width/panel.w),Math.min(1,f.focus[3]*panel.height/panel.h)]:f.focus;
  const aspect=()=>panel?panel.w/panel.h:f.tile!=null?1:img.naturalWidth/img.naturalHeight;
  [...buttons.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  title.textContent=f.title;
  caption.textContent=f.caption||'Учебный кадр';
  link.textContent=f.url?.startsWith('focus21.html')?'Снимок, схема и источник':'Открыть в атласе';
  link.hidden=!f.url;if(f.url)link.href=f.url;else link.removeAttribute('href');
  if(panel&&index>0&&f.url?.startsWith('focus21.html')){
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
  box.restoreView=(zoom,x,y,part)=>{if(list[part]&&part!==index){show(i,part);box.restoreView(zoom,x,y);return;}box.dataset.zoom=zoom;Object.assign(pos,{zoom,x,y});pressed();draw()};
  img.onload=draw;img.onerror=()=>{if(current===i)caption.textContent='Не удалось открыть снимок'};
  img.src=f.file;
  box.redrawFrame=draw;
  if(img.complete)draw();
 }
 frames.forEach((f,i)=>buttons.append(action(f.tab,()=>show(i))));

 show(0);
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

function report(box,area,fields){
 const form=typeof fields==='string'?forms.find(f=>f.id===fields):null;
 const labels=form?.fields||fields;
 const region=regions.find(r=>r.id===area)?.name||'Малый таз';
 box.append(node('small','Заполняйте по своему исследованию без персональных данных. Пустые строки пропускаются. Схемы можно открыть без потери текста. При выходе из области черновик удаляется.'));
 function entry(label,n=1){
  const l=node('label',label),v=node('textarea');v.rows=n;v.autocomplete='off';v.spellcheck=false;l.append(v);box.append(l);return v;
 }
 const inputs=labels.map(label=>entry(label));
 const conclusion=entry('Заключение',2);
 if(form?.summary)box.append(node('small','Проверить в заключении — '+form.summary));
 const preview=entry('Предпросмотр',6);preview.readOnly=true;
 const l=node('label','','review6'),review=node('input');review.type='checkbox';
 l.append(review,'Сверил описание и заключение со своим исследованием');
 const status=node('output'),tools=node('div','','row419');
 const copy=action('Копировать',async()=>{
  const v=values();
  if(reportIssues(v).length||preview.value!==composeReport(v))return;
  try{await navigator.clipboard.writeText(preview.value);status.textContent='Скопировано'}
  catch{preview.focus();preview.select();status.textContent='Текст выделен. Выберите «Копировать» в системном меню.'}
 });
 const reset=action('Очистить',()=>{
  if(![...inputs,conclusion].some(i=>i.value)||!confirm('Очистить этот черновик?'))return;
  for(const x of [...inputs,conclusion])x.value='';update();
 });
 tools.append(copy,reset);box.append(l,tools,status);
 function values(){
  const description=inputs.flatMap((v,i)=>v.value.trim()?[labels[i]+' — '+v.value.trim()]:[]).join('\n');
  return {description,region,conclusion:conclusion.value.trim(),reviewed:review.checked};
 }
 function update(changed=true){
  if(changed)review.checked=false;
  const v=values(),issues=reportIssues(v);
  box.toggleAttribute('data-draft',!!(v.description||v.conclusion));
  const tab=box.closest('.regionalWork')?.querySelector('[data-mode=report]');
  if(tab)tab.textContent=box.hasAttribute('data-draft')?'Черновик':'Описание';
  preview.value=v.description||v.conclusion?composeReport(v):'';
  copy.disabled=!!issues.length;status.textContent=issues[0]||'Текст проверен';
 }
 for(const v of [...inputs,conclusion])v.oninput=()=>update();
 review.onchange=()=>update(false);
 box.invalidate=()=>update();
 box.clearDraft=()=>{for(const x of [...inputs,conclusion])x.value='';update()};
 update();
}
export function mountWork(host,area,group,mode){
 const data=media[area+'/'+(group.key||(area==='pelvis'?group.title:''))];
 if(!data)return;
 style();
 const box=node('div','','work419'),photos=node('div'),form=node('div');
 host.append(box);box.append(photos,form);
 let redraw;
 function select(next){
  photos.hidden=next!=='photos';form.hidden=!photos.hidden;
  if(!photos.hidden){
   if(!redraw)redraw=viewer(photos,data.frames,area);else redraw();
  }else if(!form.childNodes.length)report(form,area,data.fields);
  else form.invalidate();
 }
 select(mode);return select;
}
