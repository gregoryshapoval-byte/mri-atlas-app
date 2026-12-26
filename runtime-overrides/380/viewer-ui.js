export function iconMarkup(kind){const paths={info:'<circle cx="12" cy="12" r="9"/><path d="M12 10v7M12 7h.01"/>',fullscreen:'<path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>'};return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[kind]+'</svg>'}
export function setupViewerPage(){
 document.body.classList.add('atlasViewer');
 const main=document.querySelector('main'),bar=document.createElement('div');bar.className='viewerTop';
 const back=document.querySelector('header>a');if(back){back.className='viewerBack';bar.append(back)}
 const nav=document.querySelector('main>nav');if(nav){nav.className='viewerSets';for(const [id,title]of [['multi',document.body.dataset.modality==='CT'?'КТ':'МРТ'],['contrast','Контрасты'],['vascular','3D']]){const b=nav.querySelector('#'+id);if(b){b.setAttribute('aria-label',b.textContent);b.title=b.textContent;b.textContent=title}}bar.append(nav)}
 const skin=document.createElement('style');
 skin.textContent=`
 /* Explicit offsets also anchor the bitmap and label surfaces in older WebViews. */
 .atlasViewer .stage .anatomyScene,.atlasViewer .stage .screenLabels{top:0;left:0;right:0;bottom:0}
 .atlasViewer .viewerTop .viewerBack,.atlasViewer .viewerTop .viewerSets button,.atlasViewer .viewerTop .infoButton,
 .atlasViewer .panelHead select,.atlasViewer .panelHead button,.atlasViewer .viewerTools label{min-height:44px;box-sizing:border-box}
 .atlasViewer .viewerTop .viewerBack,.atlasViewer .viewerTools label:not([hidden]){display:inline-flex;align-items:center}
 .atlasViewer .viewerTop .viewerBack{overflow:hidden;white-space:normal;line-height:1.13;overflow-wrap:anywhere}
 .atlasViewer .viewerTop .viewerSets .temporalMethod{width:auto;min-width:78px;max-width:29vw;height:44px;
 font:600 14px system-ui,Arial,sans-serif;color:#a6f1e4;background:#153e41;border:1px solid #47726f;border-radius:9px;padding:4px}
 .atlasViewer .viewerSets.hasMethods #multi{display:none}
 .atlasViewer .panelHead .fullFrame22{font-size:12px}
 .atlasViewer .panel .slice{min-height:44px;min-width:0}
 .atlasViewer .panel .pageCount{white-space:nowrap}
 .atlasViewer .panel .prev,.atlasViewer .panel .next{min-height:44px;min-width:38px;box-sizing:border-box}
 .atlasViewer .panelHead,.atlasViewer .viewerTop{font-family:system-ui,Arial,sans-serif}
 @media(max-height:500px){
  .atlasViewer .panelHead button,.atlasViewer .panelHead select,.atlasViewer .viewerTools label,.atlasViewer .viewerTop .viewerBack,
  .atlasViewer .viewerTop .viewerSets button,.atlasViewer .viewerTop .infoButton,.atlasViewer .viewerTop .viewerSets .temporalMethod{min-height:34px;height:34px}
 }
 `;
 document.head.append(skin);
 // The temporal-bone datasets are independent studies. Keep their own
 // series positions, never reinterpret a slice number in another study.
 const methods={'temporal-bone-ct':'КТ','temporal-bone-t1':'3D T1','temporal-bone-fiesta':'FIESTA','temporal-bone-ciss':'CISS'};
 const module=document.body.dataset.module;
 if(nav&&Object.hasOwn(methods,module)){
  const pick=document.createElement('select');
  pick.className='temporalMethod';pick.setAttribute('aria-label','Височная кость · метод и последовательность');
  for(const [id,label] of Object.entries(methods))pick.add(new Option(label,id));
  pick.value=module;nav.classList.add('hasMethods');nav.prepend(pick);
  pick.onchange=()=>{
   const next=pick.value;pick.value=module;
   if(next!==module&&Object.hasOwn(methods,next))location.assign(next+'.html');
  };
 }
 const toolbar=document.querySelector('main>.toolbar');if(toolbar){toolbar.classList.add('viewerTools');bar.append(toolbar)}
 const info=document.createElement('dialog');info.className='viewerInfo';info.innerHTML='<div class="drawerHead"><h2>Информация</h2><button aria-label="Закрыть">✕</button></div><div class="infoContent"><p>Один палец — быстрое листание срезов. Два пальца — масштаб и перемещение. Двойное касание — увеличение или возврат к исходному масштабу.</p><p>Подписи: названия у краёв экрана. Только точки: коснитесь точки для названия и пояснения. Без меток: чистое изображение. При большом числе подписей используйте «ещё» или фильтры в меню «Анатомия».</p><p>Сплошная линия и заполненная точка — исходная метка. Пунктир и контурная точка — ориентировочная. Исходные метки также могут требовать проверки специалистом.</p><div class="colorLegend"></div></div>';
 const content=info.querySelector('.infoContent');for(const el of [...main.querySelectorAll(':scope>.hint,:scope>details')])content.append(el);
 info.querySelector('button').onclick=()=>info.close();info.addEventListener('click',e=>{if(e.target===info)info.close()});document.body.append(info);
 const button=document.createElement('button');button.className='infoButton';button.innerHTML=iconMarkup('info');button.setAttribute('aria-label','Информация');button.onclick=()=>info.showModal();bar.append(button);main.prepend(bar);
 const globalReset=document.querySelector('#reset');if(globalReset)globalReset.hidden=true;
 window.AtlasNative?.setImmersive(true);
 window.addEventListener('pagehide',()=>window.AtlasNative?.setImmersive(false));
 return info;
}
// Bounds are a presentation layer; source pixels and all annotation coordinates stay intact.
export async function applySeriesFit(data,moduleName){
 const response=await fetch('viewer-fit-bounds.json');if(!response.ok)throw Error('fit bounds');
 const bounds=(await response.json())[moduleName]||{};
 for(const series of data.series)if(bounds[series.id])series.fitBounds=bounds[series.id];
}
export function fittedView(viewer,width,height){
 const f=viewer.series.frames[viewer.index],w=width||viewer.stage?.clientWidth||360,h=height||viewer.stage?.clientHeight||500,k=Math.min(w/700,h/760);
 const [x,y,bw,bh]=viewer.series.fitBounds||[0,0,f.width,f.height],a=viewer.rotation*Math.PI/180,c=Math.cos(a),s=Math.sin(a),unit=400/f.width*k;
 const iw=unit*(Math.abs(bw*c)+Math.abs(bh*s)),ih=unit*(Math.abs(bw*s)+Math.abs(bh*c));
 const zoom=Math.max(1,Math.min(5,(w-8)/iw,(h-8)/ih));
 const cx=(x+bw/2-f.width/2)*unit*viewer.flipX,cy=(y+bh/2-f.height/2)*unit*viewer.flipY;
 return {zoom,x:-(cx*c-cy*s)*zoom,y:-(cx*s+cy*c)*zoom};
}
export function fitZoom(viewer){return fittedView(viewer).zoom}
export function fitViewer(viewer){Object.assign(viewer,fittedView(viewer))}
// The canvas and its overlays use a 700 x 760 coordinate system, centred in the stage.
// Keep the same point in canvas coordinates, even if the limiting axis changes.
const unit=(w,h)=>Math.min(w/700,h/760);
const bounded=z=>Math.max(1,Math.min(5,z));
export function relativePose(p,w=p.stage.clientWidth,h=p.stage.clientHeight,fit=fittedView(p,w,h)){
 const scale=unit(w,h)*p.zoom;
 return scale>0?{ratio:p.zoom/fit.zoom,dx:p.x/scale,dy:p.y/scale}:null;
}
export function placePose(p,pose){
 if(!pose||![pose.ratio,pose.dx,pose.dy].every(Number.isFinite)||pose.ratio<=0)return false;
 const scale=unit(p.stage.clientWidth,p.stage.clientHeight);
 if(!scale)return false;
 p.zoom=bounded(fitZoom(p)*pose.ratio);
 p.x=pose.dx*scale*p.zoom;p.y=pose.dy*scale*p.zoom;
 return true;
}
export function watchViewerSize(viewer){
 if(typeof ResizeObserver==='undefined')return;
 let width,height,baseline;
 viewer.syncFitBaseline=()=>{
  width=viewer.stage.clientWidth;height=viewer.stage.clientHeight;
  baseline=fittedView(viewer,width,height);
 };
 viewer.syncFitBaseline();
 let pending=false;
 function reflow(){
  pending=false;
  if(viewer.stage.isConnected===false)return;
  const w=viewer.stage.clientWidth,h=viewer.stage.clientHeight;
  if(!w||!h||(w===width&&h===height))return;
  const pose=relativePose(viewer,width,height,baseline);
  if(!placePose(viewer,pose))fitViewer(viewer);
  viewer.syncFitBaseline();viewer.transform();
 }
 const observer=new ResizeObserver(()=>{
  if(pending)return;
  if(typeof requestAnimationFrame!=='function'){reflow();return}
  pending=true;requestAnimationFrame(reflow);
 });
 observer.observe(viewer.stage);viewer.sizeObserver=observer;
}

export function zoomAtCenter(viewer,z){
 const next=bounded(z),ratio=next/viewer.zoom;
 viewer.x*=ratio;viewer.y*=ratio;viewer.zoom=next;viewer.transform();
}
export function saveDisplay(viewer){
 const value=k=>Number(viewer.el.querySelector(k).value);
 return {bright:value('.bright'),ct:value('.ct')};
}
export function applyDisplay(viewer,values){
 if(!values)return;
 const {bright,ct}=values;
 if(!Number.isFinite(bright)||!Number.isFinite(ct)||bright<50||bright>180||ct<50||ct>200)return;
 viewer.el.querySelector('.bright').value=bright;
 viewer.el.querySelector('.ct').value=ct;
 viewer.img.style.filter=bright===100&&ct===100?'none':'brightness('+bright+'%) contrast('+ct+'%)';
}
export function setupAtlasControls(v){
 const q=s=>v.el.querySelector(s);
 q('.bright').oninput=q('.ct').oninput=()=>{applyDisplay(v,saveDisplay(v));v.ann?.transform()};
 q('.minus').onclick=()=>v.scale(v.zoom/1.3);
 q('.plus').onclick=()=>v.scale(v.zoom*1.3);
 q('.fit').onclick=()=>v.reset(true);
 const full=document.createElement('button');
 full.type='button';full.textContent='Весь кадр';full.className='fullFrame22';
 full.onclick=()=>{
  v.reset(true);
  Object.assign(v,fittedView({...v,series:{...v.series,fitBounds:null}}));
  v.transform();v.syncFitBaseline?.();
 };
 q('.panelHead').append(full);
 const label=(css,name)=>q(css)?.setAttribute('aria-label',name);
 label('.prev','Предыдущий срез');label('.next','Следующий срез');
 label('.slice','Срез в выбранной серии');
 const failed=q('.failed');
 failed.setAttribute('role','button');failed.tabIndex=0;
 failed.textContent='Кадр не загрузился · Повторить';
 failed.onpointerdown=e=>e.stopPropagation();
 failed.onpointerup=e=>e.stopPropagation();
 failed.onclick=e=>{
  e.stopPropagation();
  if(v.ann)v.ann.render();
  else v.img.src=v.series.frames[v.index].src;
 };
 failed.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();failed.click()}
 };
 // A late event from the raw <img> must not override a failed canvas/mask load.
 v.img.onerror=()=>{if(!v.ann)failed.hidden=false};
 v.img.onload=()=>{if(!v.ann)failed.hidden=true};
}
