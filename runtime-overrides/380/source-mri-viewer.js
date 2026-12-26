import {projectPoint} from './brain-screen-labels.js';
import './webview421.js';
import {setupPosition} from './anatomy-position.js';
import {zoneSeries,resolveSeriesFrame,flowPosition} from './viewer-series-flow.js';
import {setupAtlasControls,zoomAtCenter,applyDisplay,setupViewerPage,fitZoom,iconMarkup,applySeriesFit,fitViewer,watchViewerSize} from './viewer-ui.js';
import {SliceGestures} from './brain-gestures.js';
import {AnnotationLayer} from './brain-labels.js';
setupViewerPage();
const $=s=>document.querySelector(s), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const moduleName=document.body.dataset.module;
const ctTarget={'knee-mri':'knee','face-neck-mri':'face','shoulder-mri':'shoulder','elbow-mri':'elbow'}[moduleName];
if(moduleName==='ct-face'){
 const b=document.createElement('a');b.href='face-neck-mri.html';b.textContent='МРТ';b.className='faceMR';
 document.querySelector('.viewerTop .viewerSets')?.prepend(b);
}
if(ctTarget){
 const b=document.createElement('a');
 b.href=ctTarget==='face'?'ct-face.html':'ct6.html?area='+ctTarget;b.textContent='КТ';
 b.style.cssText='display:inline-flex;align-items:center;padding:5px 8px;min-height:32px;font-size:12px;color:#83dfcf;border:1px solid #375c62;border-radius:9px;text-decoration:none';
 document.querySelector('.viewerTop .viewerSets')?.prepend(b);
}
let footView;
let data,annotationData,group=['contrast','vascular'].includes(new URLSearchParams(location.search).get('set'))?new URLSearchParams(location.search).get('set'):'multiplanar',panels=[];
let viewSaveTimer, nodalLayer, malePelvisProfileController;
const viewKey = moduleName+'-view-'+(document.body.dataset.viewRevision||'v1');
const malePelvis = moduleName==='male-pelvis-mri';
const femalePelvis = moduleName==='female-pelvis-mri';
const wrist = moduleName==='wrist-mri';
const hand = moduleName==='hand-mri';
// Keep the radial/ulnar sides unchanged. The label and mask layers use the same flip.
function defaultFlipY(series){
 const longitudinal = (wrist && [668,669].includes(series.sourceSeries)) ||
                      (hand && [166,167].includes(series.sourceSeries));
 return longitudinal ? -1 : 1;
}
const pelvicAtlas = malePelvis || femalePelvis;
const nodalOverview = moduleName==='abdomen-pelvis-ct' && new URLSearchParams(location.search).has('nodes');
let pelvisStart = {}, pelvisPositions = {};
function initialIndex(series){
 const fallback = group==='vascular'?0:(series.id===document.body.dataset.defaultSeries?+(document.body.dataset.defaultIndex||0):Math.floor(series.frames.length/2));
 if(!pelvicAtlas)return fallback;
 const start = series.frames.findIndex(frame=>frame.sourceFrame===pelvisStart[series.id]);
 return pelvisPositions[series.id]??(start<0?fallback:start);
}
function highlightStructure(viewer,structure){
 const frame=viewer.series.frames[viewer.index];
 if(viewer.ann.data.bursaMenu?.focus(viewer.ann,structure))return;
 if(moduleName==='hip-mri'&&[147101,147102,147103].includes(structure)){
  const r=viewer.ann.slice(frame)?.regions?.find(r=>r.structure===structure);
  if(r){
   viewer.ann.active().add(r.filter);viewer.ann.hiddenStructures.delete(structure);
   viewer.ann.selected=structure;viewer.ann.setMode('labels',true);viewer.ann.filtersUI();viewer.ann.render();
   return;
  }
 }
 const point=footView?footView.footPoint(viewer.ann.slice(frame),structure):viewer.ann.slice(frame)?.points.find(p=>p.structure===structure);
 if(!point)return;
 if(moduleName==='hip-mri'&&[7255,7256,7428,7412,7413,7421,7432,7449].includes(structure)){
  const ann=viewer.ann;
  if(!ann.hipFocusButton){
   const button=document.createElement('button');button.type='button';button.textContent='Все метки';button.style.cssText='min-height:44px;color:#90e2d7;background:#142833;border:1px solid #375966;border-radius:10px';
   const orig=ann.slice.bind(ann);
   ann.slice=(f,s)=>{const slice=orig(f,s);if(!slice||!ann.hipSolo)return slice;
    return {...slice,points:slice.points.filter(p=>p.structure===structure),regions:(slice.regions||[]).filter(p=>p.structure===structure),masks:[]}};
   ann.hipSolo=true;ann.hipFocusButton=button;
   button.onclick=()=>{ann.hipSolo=!ann.hipSolo;button.textContent=ann.hipSolo?'Все метки':'Только нерв';ann.render()};
   viewer.ann.bursaSwitch?.after(button);
   if(!button.isConnected)document.querySelector('main').prepend(button);
   ann.setMode('labels',true);
  }
 }
 if(!viewer.ann.on||!viewer.ann.markers)viewer.ann.setMode('points');
 if(footView) viewer.ann.setMode('labels',true);
 viewer.ann.active().add(point.filter);
 viewer.ann.hiddenStructures.delete(point.structure);
 viewer.ann.selected=point.structure;
 viewer.ann.filtersUI();
 viewer.ann.render();
 if(femalePelvis||footView||['hip-mri','spine-mri','brachial-plexus-mri'].includes(moduleName)){viewer.focusedStructure=structure;viewer.focusAnatomyPoint();}
}
function jumpToPelvisLandmark(seriesId,frame,structure){
 const viewer=panels[0];
 const series=data.series.find(s=>s.id===seriesId);
 const index=series?.frames.findIndex(f=>f.sourceFrame===frame);
 if(!viewer||index==null||index<0)return;
 malePelvisProfileController?.allowFocus(structure);
 if(viewer.series!==series){
  viewer.select.value=seriesId;
  viewer.select.onchange();
 }
 viewer.move(index);
 highlightStructure(viewer,structure);
}
function save(){clearTimeout(viewSaveTimer);viewSaveTimer=undefined;try{localStorage.setItem(viewKey,JSON.stringify({group,ids:panels.map(p=>p.series.id),indices:panels.map(p=>p.index),...(pelvicAtlas?{positions:pelvisPositions}:{})}))}catch{}}
function saveAfterPaging(){
 clearTimeout(viewSaveTimer);
 viewSaveTimer=setTimeout(save,200);
}
window.addEventListener('pagehide',()=>{if(viewSaveTimer!==undefined)save()});
const position=setupPosition(viewKey,()=>panels,()=>group);
class Viewer{
 constructor(series,index=0){
  this.nodalFrameChanged=nodalLayer?.render;
  this.series=series;this.index=clamp(index,0,series.frames.length-1);this.zoom=1;this.x=0;this.y=0;this.rotation=0;this.flipX=1;this.flipY=1;this.points=new Map();this.applyDefaultView();
  this.el=document.createElement('section');this.el.className='panel';
  this.el.innerHTML='<div class="panelHead"><span>СЕРИЯ</span><select aria-label="Выбор серии"></select></div><div class="stage"><img alt="Изображение атласа" draggable="false"><span class="status"></span><span class="failed" hidden>Не удалось загрузить кадр</span></div><div class="controls"><div class="paging"><button class="prev" aria-label="Предыдущий кадр">‹</button><input class="slice" type="range" min="0" step="1" aria-label="Номер кадра"><button class="next" aria-label="Следующий кадр">›</button></div><div class="pageCount" aria-live="polite"></div><div class="displayControls"><label>Яркость<input class="bright" type="range" min="50" max="180" value="100"></label><label>Контраст<input class="ct" type="range" min="50" max="200" value="100"></label></div><div class="zoomBar"><button class="minus" aria-label="Уменьшить">−</button><button class="fit">100% · вписать</button><button class="plus" aria-label="Увеличить">+</button></div></div>';
  const q=s=>this.el.querySelector(s);this.img=q('img');this.stage=q('.stage');this.range=q('.slice');this.select=q('select');
  for(const s of data.series.filter(s=>s.group===group)){const o=document.createElement('option');o.value=s.id;o.textContent=s.title;this.select.append(o)}this.select.value=series.id;
  this.select.onchange=()=>{
   const old=this.series;
   this.series=data.series.find(s=>s.id===this.select.value);
   if(moduleName==='ct-face'&&old.sourceSeries===this.series.sourceSeries){this.render();updateViewerPair();save();return}
   this.index=clamp(pelvicAtlas?initialIndex(this.series):this.index,0,this.series.frames.length-1);
   if(pelvicAtlas&&this.ann){
    this.ann.selected=null;
    const index=this.layerIndex?.(this.series);
    if(index>=0)this.index=index;
   }
   this.reset();this.render();updateViewerPair();save();
  };
  q('.prev').onclick=()=>this.move(this.index-1);q('.next').onclick=()=>this.move(this.index+1);this.range.oninput=()=>this.move(+this.range.value);
  setupAtlasControls(this);
  this.gestures=new SliceGestures(this);this.gestures.bind(this.stage);
  this.stage.onwheel=e=>{e.preventDefault();if(e.ctrlKey)this.scale(this.zoom*(e.deltaY<0?1.1:1/1.1));else this.move(this.index+(e.deltaY>0?1:-1))};
  this.stage.tabIndex=0;this.stage.setAttribute('aria-label','Изображение. Стрелки вверх и вниз листают кадры.');this.stage.onkeydown=e=>{if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();this.move(this.index+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1))}};
  this.fullButton=document.createElement('button');this.fullButton.className='fullscreenButton';this.fullButton.innerHTML=iconMarkup('fullscreen');this.fullButton.setAttribute('aria-label','На весь экран');q('.panelHead').append(this.fullButton);this.fullButton.onclick=()=>this.setFullscreen(!this.el.classList.contains('fullscreenViewer'));
  this.render();
 }
 setFullscreen(on){
  if(on)for(const p of panels)if(p!==this)p.setFullscreen(false);
  this.el.classList.toggle('fullscreenViewer',on);document.body.classList.toggle('viewerFullscreen',on);this.fullButton.innerHTML=iconMarkup(on?'close':'fullscreen');this.fullButton.setAttribute('aria-label',on?'Выйти из полного экрана':'На весь экран');this.fullButton.setAttribute('aria-pressed',String(on));
  window.AtlasNative?.setImmersive(true);requestAnimationFrame(()=>this.transform());
 }
 toggleZoom(){const base=fitZoom(this);if(this.zoom>base*1.1)this.reset(true);else this.scale(base*1.65)}
 distance(){const [a,b]=[...this.points.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 transform(){this.stage.style.touchAction='none';const maxX=this.stage.clientWidth*(this.zoom-1)/2,maxY=this.stage.clientHeight*(this.zoom-1)/2;this.x=clamp(this.x,-maxX,maxX);this.y=clamp(this.y,-maxY,maxY);this.img.style.transform=`translate(${this.x}px,${this.y}px) scale(${this.zoom}) rotate(${this.rotation}deg) scale(${this.flipX},${this.flipY})`;this.el.querySelector('.fit').textContent='↺ '+Math.round(this.zoom/fitZoom(this)*100)+'%';this.el.querySelector('.fit').setAttribute('aria-label','Сбросить масштаб');this.ann?.transform();nodalLayer?.transform(this)}
 scale(z){zoomAtCenter(this,z)}
 applyDefaultView(){const frontal=moduleName==='wrist-mri'&&this.series.sourceSeries===668;this.rotation=0;this.flipX=1;this.flipY=defaultFlipY(this.series);this.x=this.y=0;if(this.stage)fitViewer(this);else this.zoom=frontal?2.14:1}
 focusAnatomyPoint(){
  const f=this.series.frames[this.index],point=footView?footView.footPoint(this.ann.slice(f),this.focusedStructure):this.ann?.slice(f)?.points.find(p=>p.structure===this.focusedStructure),w=this.stage.clientWidth,h=this.stage.clientHeight;
  if(!point){this.reset();return;}
  if(wrist&&w&&h){
   // Use the same orientation as the marker, including fingers-up series.
   this.zoom=Math.min(5,fitZoom(this)*1.65);
   this.x=this.y=0;
   const {sx,sy}=projectPoint(point,f,this,w,h);
   this.x=w/2-sx;this.y=h/2-sy;
   this.transform();return;
  }
  if(w&&h){const k=Math.min(w/700,h/760),zoom=Math.min(5,fitZoom(this)*1.65);this.zoom=zoom;this.x=-(point.x-f.width/2)*400*k/f.width*zoom;this.y=-(point.y-f.height/2)*400*k/f.width*zoom;this.transform();}
 }
 reset(keepDisplay=false){this.focusedStructure=null;if(this.gestures)this.gestures.lastTap=0;this.applyDefaultView();if(!keepDisplay)applyDisplay(this,{bright:100,ct:100});this.transform();this.syncFitBaseline?.()}
 applyFrame(target){
  if(target.series!==this.series){const ratio=this.zoom/fitZoom(this);this.series=target.series;this.index=target.index;this.select.value=this.series.id;if(wrist||hand){this.rotation=0;this.flipX=1;this.flipY=defaultFlipY(this.series);}fitViewer(this);const fitted=this.zoom;this.zoom=clamp(fitted*ratio,1,5);const r=this.zoom/fitted;this.x*=r;this.y*=r;this.syncFitBaseline?.();if(this.ann){this.ann.selected=null;this.ann.labelPage=0}}
  else this.index=target.index;
 }
 neighborFrame(delta){const t=resolveSeriesFrame(data,moduleName,this.series,this.index+delta);return t.series.frames[t.index]}
 move(i,sync=true){
  this.applyFrame(resolveSeriesFrame(data,moduleName,this.series,i));
  this.renderFrame();
  // Focus only on explicit landmark jumps. Paging must preserve manual pan and zoom.
  if(pelvicAtlas)pelvisPositions[this.series.id]=this.index;
  if(sync&&$('#link')?.checked)for(const p of panels)if(p!==this){
   if(zoneSeries(data,moduleName,this.series).includes(p.series)){
    p.applyFrame({series:this.series,index:this.index});p.renderFrame();
   }else if(p.series.sourceSeries===this.series.sourceSeries){
    const linkedIndex=(femalePelvis||wrist) ? p.series.frames.findIndex(frame=>frame.sourceFrame===this.series.frames[this.index].sourceFrame) : this.index;
    if(linkedIndex>=0)p.move(linkedIndex,false);
   }
  }
  saveAfterPaging();
 }
 renderFrame(){
  if(this.series===this.renderedSeries&&this.index===this.renderedIndex)return;
  this.render(this.series===this.renderedSeries);
 }
 render(sliceOnly=false){this.renderedSeries=this.series;this.renderedIndex=this.index;const n=this.series.frames.length;if(!this.ann)this.img.src=this.series.frames[this.index].src;this.img.alt=`${this.series.title}, кадр ${this.index+1} из ${n}`;this.range.max=n-1;this.range.value=this.index;this.el.querySelector('.status').textContent=this.series.plane;this.el.querySelector('.pageCount').textContent=`${group==='vascular'?'Ракурс':'Кадр'} ${this.index+1} / ${n}`;const position=flowPosition(data,moduleName,this.series,this.index);this.el.querySelector('.prev').disabled=position?position.index===0:this.index===0;this.el.querySelector('.next').disabled=position?position.index===position.total-1:this.index===n-1;this.el.querySelector('.pageCount').title=position?'Сквозной кадр '+(position.index+1)+' из '+position.total:'';this.el.dataset.flowIndex=position?position.index:'';this.ann?.render(sliceOnly);if(!sliceOnly)this.transform();if(moduleName==='perianal-mri')window.dispatchEvent(new CustomEvent('perianal-view-change'));}
}
function pairedSequence(first,second){
 return first!==second && first?.sourceSeries===second?.sourceSeries;
}
function updateViewerPair(){
 if(moduleName==='ct-face'){
  const [a,b]=panels,link=$('#link');
  link.disabled=!b||a.series.sourceSeries!==b.series.sourceSeries;
  if(link.disabled)link.checked=false;
  return;
 }
 if(!femalePelvis&&!wrist)return;
 const status=$('#pairStatus'), link=$('#link');
 const [first,second]=panels.map(p=>p.series);
 status.hidden=!second;
 const canLink=!!second&&pairedSequence(first,second);
 link.disabled=!canLink;
 if(!canLink)link.checked=false;
 if(wrist){
  status.textContent=canLink ? (link.checked ? 'Совместное листание включено' : 'Можно связать T1 и протонную плотность') : 'Серии листаются отдельно. Для связи выберите T1 и протонную плотность одной плоскости.';
  return;
 }
 status.textContent=canLink
  ? (link.checked?'Сопоставленная пара T1/T2. Совместное листание включено.':'Сопоставленная пара T1/T2.')
  : 'Серии листаются независимо.';
}
let elbowModule,layerTools;
function build(restore,opening=false){
 const ss=data.series.filter(s=>s.group===group),count=$('#compare').checked?2:1;for(const p of panels){p.ann.frameLoader.version++;p.sizeObserver?.disconnect();p.setFullscreen(false)}panels=[];$('#viewers').replaceChildren();$('#viewers').classList.toggle('compare',count===2);
 for(let i=0;i<count;i++){const series=ss.find(s=>s.id===restore?.ids?.[i])||(i===0&&ss.find(s=>s.id===document.body.dataset.defaultSeries))||((femalePelvis||wrist||moduleName==='ct-face')&&i===1&&ss.find(s=>pairedSequence(panels[0].series,s)))||((pelvicAtlas||wrist)&&i===1&&ss.find(s=>s!==panels[0].series))||ss[i]||ss[0];const p=new Viewer(series,restore?.indices?.[i]??(i===1&&moduleName==='ct-face'?panels[0].index:initialIndex(series)));panels.push(p);if(pelvicAtlas&&!Object.hasOwn(pelvisPositions,series.id))pelvisPositions[series.id]=p.index;$('#viewers').append(p.el);p.ann=new AnnotationLayer(p,annotationData);annotationData.faceUI?.attach(p);
 if(pelvicAtlas)layerTools.attachPelvis(p,femalePelvis?'female':'male',ss);
 p.reset();
 if(group==='multiplanar')annotationData.bursaMenu?.attach(p,i===0&&opening&&location.hash===annotationData.bursaMenu.hash);
 if(elbowModule&&group==='multiplanar'){
  try{elbowModule.attachElbow(p,ss,new URLSearchParams(location.search),i===0&&opening)}catch(error){console.error('Elbow landmarks',error)}
 }
 watchViewerSize(p)}
 for(const id of ['vascular','multi','contrast']){
  const button=$('#'+id);
  if(!button)continue;
  const kind=id==='multi'?'multiplanar':id;
  button.setAttribute('aria-pressed',String(group===kind));
  button.hidden=id==='contrast'||!data.series.some(s=>s.group===kind);
 }
 if($('#linkLabel'))$('#linkLabel').hidden=count!==2;
 if(moduleName==='ct-face'&&count===2&&!restore?.ids?.[1])$('#link').checked=true;
 updateViewerPair();
 malePelvisProfileController?.refresh();
 nodalLayer?.render();
 $('#summary').textContent=ss.reduce((n,s)=>n+s.frames.length,0)+(group==='vascular'?' готовый 3D-ракурс · исходные покадровые метки':((data.modality==='CT'?' КТ-кадров':' МРТ-кадров')+' · '+(document.body.dataset.annotationDescription||'исходные покадровые метки')));save();
}
for(const [id,kind] of [['vascular','vascular'],['multi','multiplanar'],['contrast','contrast']]){
 const button=$('#'+id);
 if(button)button.onclick=()=>{group=kind;build()};
}
$('#compare').onchange=()=>position.rebuild(build);
if($('#link'))$('#link').onchange=()=>{updateViewerPair();if($('#link').checked&&panels[0])panels[0].move(panels[0].index)};$('#reset').onclick=()=>panels.forEach(p=>p.reset());
async function readViewerJSON(suffix){
 if(moduleName==='ct-face')return (await import('./ct-face.js')).loadFace(suffix);
 const response=await fetch(moduleName+suffix);
 if(!response.ok)throw Error(suffix);
 return response.json();
}
try{
 [data,annotationData]=await Promise.all([
  readViewerJSON('-data.json').then(async manifest=>{await applySeriesFit(manifest,moduleName);if(femalePelvis)for(const s of manifest.series)delete s.fitBounds;return manifest}),
  readViewerJSON('-labels.json')
 ]);
 if(moduleName==='temporal-bone-ct')annotationData.temporalUI=await import('./temporal-ct-ui.js');
 if(pelvicAtlas)layerTools=await import('./anatomy-layers.js');
 if(pelvicAtlas||nodalOverview){
  const {preparePelvicNodes}=await import('./pelvic-nodes.js');
  nodalLayer=preparePelvicNodes(moduleName,()=>panels,data.series,(seriesId,sourceFrame)=>{
    const viewer=panels[0], series=data.series.find(s=>s.id===seriesId);
    const index=series?.frames.findIndex(f=>f.sourceFrame===sourceFrame);
    if(!viewer||index==null||index<0)return;
    if(viewer.series!==series){viewer.select.value=seriesId;viewer.select.onchange();}
    viewer.move(index);
  });
 }
 if(malePelvis){
  const {startFrames,prepareMalePelvis}=await import('./male-pelvis-mri.js');
  pelvisStart=startFrames;
  malePelvisProfileController=prepareMalePelvis(data.series,annotationData,jumpToPelvisLandmark,()=>panels);
 }
 if(moduleName==='abdomen-ct')(await import('./abdomen-anatomy.js')).addAbdomenAnatomy(annotationData);if(femalePelvis){
  const {addFemalePelvisAnatomy}=await import('./female-pelvis-anatomy.js');
  const {startFrames,prepareFemalePelvis}=await import('./female-pelvis-landmarks.js');
  await addFemalePelvisAnatomy(annotationData);
  pelvisStart=startFrames;
  prepareFemalePelvis(jumpToPelvisLandmark);
  const {setupFemalePelvisProfiles}=await import("./female-pelvis-profiles.js");
  annotationData.pelvicProfileModes=true;annotationData.masksInPoints=true;
  malePelvisProfileController=setupFemalePelvisProfiles(data.series,annotationData,jumpToPelvisLandmark,()=>panels);
 }
 if(moduleName==='hand-mri')await (await import('./hand-anatomy.js')).addHandAnatomy(annotationData);if(['shoulder-mri','knee-mri','foot-mri','wrist-mri','elbow-mri','hip-mri'].includes(moduleName))await (await import('./joint-anatomy.js')).addJointAnatomy(moduleName,annotationData);if(moduleName==='knee-mri')await (await import('./knee-tendons263.js')).addKneeTendons(annotationData);if(moduleName==='knee-mri')(await import('./knee-tendons264.js')).addKneeTendonReview(annotationData);if(moduleName==='knee-mri')(await import('./knee-anatomy-review.js')).addKneeAnatomyReview(annotationData);annotationData.seriesIndex=data.series;if(['hand-mri','wrist-mri','elbow-mri','knee-mri','hip-mri'].includes(moduleName))await (await import('./joint-lines.js')).addJointLines(moduleName,annotationData);
 if(moduleName==='knee-mri'){
  const {addKneeMeniscalAnatomy,renderMeniscalGuide}=await import('./knee-meniscal-anatomy.js');
  addKneeMeniscalAnatomy(annotationData,data.series);
  (await import('./knee-nerve-levels.js')).installNerves(annotationData,data.series);
  renderMeniscalGuide();
 }
 if(moduleName==='hip-mri')(await import('./hip-bursae.js')).addHipBursae(annotationData);
 if(moduleName==='foot-mri'){
  footView=await import('./ankle-view.js');
  footView.installFootBounds(data.series);
  footView.footAtlas(annotationData);
 }
 if(moduleName==='wrist-mri'){await (await import('./wrist-capitate.js')).addWristCapitate(annotationData);await (await import('./wrist-ligaments.js')).addWristLigaments(annotationData);await (await import('./wrist-review.js')).addWristReview(annotationData);(await import('./wrist-viewer.js')).configureWristViewer(annotationData);}annotationData.useSourceDefaults=true;annotationData.storageKey||=moduleName+'-anatomy-v1';if(moduleName==='female-pelvis-mri')for(const f of Object.values(annotationData.filters).flat())f.icon='female-pelvis-mri-icons/group-'+f.id+'.png';if(!data.series.some(s=>s.group===group))group=data.series[0].group;let saved;try{saved=JSON.parse(localStorage.getItem(viewKey));if(saved?.group!==group)saved=null;if(pelvicAtlas&&saved?.positions)pelvisPositions=saved.positions}catch{}const params=new URLSearchParams(location.search);const seriesParam=params.get('series');const temporalCT=moduleName==='temporal-bone-ct';const legacyFacial=temporalCT&&seriesParam==='cn-vii-reference';const requested=legacyFacial?'cor':seriesParam;const matchingSeries=data.series.find(s=>s.id===requested&&s.group===group);if(matchingSeries){const frame=legacyFacial?74:Number(params.get('frame'));const frameLinks=['spine-mri','brachial-plexus-mri'].includes(moduleName)||temporalCT||nodalOverview||moduleName==='face-neck-mri'||document.body.hasAttribute('data-frame-links');const index=frameLinks?matchingSeries.frames.findIndex(f=>f.sourceFrame===frame):0;if(pelvicAtlas&&index>=0)pelvisPositions[requested]=index;saved={ids:[requested],indices:[index<0&&pelvicAtlas?initialIndex(matchingSeries):Math.max(index,0)]}}const beforePosition=saved;saved=position.initial(data,saved);group=saved?.group||group;
 if(moduleName==='elbow-mri'){
  elbowModule=await import('./elbow-atlas.js');
  (await import('./elbow-bursae.js')).addElbowBursae(annotationData);
 }
 build(saved,saved===beforePosition?true:'restored');
 // Do not replay an incoming landmark over a restored series and slice on Back.
 if(saved===beforePosition&&wrist&&params.has('landmark')){
  const {selectWristLandmark}=await import('./wrist-viewer.js');
  selectWristLandmark(panels[0].ann,params.get('landmark'));
 }

if(saved===beforePosition&&moduleName==='shoulder-mri'&&matchingSeries&&params.has('structure')){
 const {showShoulderLandmark}=await import('./shoulder-anatomy.js');
 showShoulderLandmark(panels[0].ann, matchingSeries, panels[0].index, Number(params.get('structure')));
}
if(saved===beforePosition&&(wrist||moduleName==='spine-mri'||moduleName==='brachial-plexus-mri'||moduleName==='head-ct'||moduleName==='face-neck-mri'||moduleName==='hip-mri'||moduleName==='foot-mri'||moduleName==='knee-mri'||pelvicAtlas)&&matchingSeries&&params.has('structure')){
 if(femalePelvis)malePelvisProfileController?.allowFocus(Number(params.get('structure')));
 highlightStructure(panels[0],Number(params.get('structure')));
}
if(moduleName==='knee-mri')(await import('./knee-tendon-guide264.js')).openKneeTendonGuide(panels[0]);if(moduleName==='perianal-mri'){
 const {setupTrainingUI}=await import('./perianal-training.js');
 await setupTrainingUI({
  getPanels:()=>panels,
  navigate:target=>{
   const panel=panels[0];
   const series=data.series.find(item=>item.id===target.series);
   if(!panel||!series||![...panel.select.options].some(option=>option.value===series.id))return;
   const index=Number.isSafeInteger(target.frame)
    ? target.frame : series.frames.findIndex(frame=>frame.annotation===target.annotation);
   if(index<0||index>=series.frames.length)return;
   if(panel.series.id!==series.id){
    panel.select.value=series.id;
    panel.select.onchange();
   }
   panel.move(index);
   panel.reset();
  }
 });
}}catch(e){$('#summary').textContent='Не удалось открыть набор изображений.';$('#error').hidden=false;$('#error').textContent='Вернись в меню и открой раздел повторно.';console.error(e)}

requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>position.apply())));
window.addEventListener('resize',()=>panels.forEach(p=>{p.ann?.render();nodalLayer?.transform(p)}));

window.exitAtlasFullscreen=()=>{const p=panels.find(p=>p.el.classList.contains('fullscreenViewer'));if(!p)return false;p.setFullscreen(false);return true};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))window.exitAtlasFullscreen()});
