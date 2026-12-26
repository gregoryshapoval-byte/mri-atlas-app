import {makeBrainMenuIcon,anatomyGlyph19} from './brain-menu-icons.js';
import {brainRasterPlan,brainRasterOpacity,BrainFieldCache} from './brain-raster-plan.js';
import {majorBrainCategory,majorBrainPath,majorBrainChildren,majorBrainLabel,majorBrainFilterPath,majorBrainTarget,sourceStructureIds,sourceStructureEntries,groupMajorPoints} from './brain-major-menu.js';
import {softTissueRoots,softTissueIds,newSoftTissueIds,softTissueGroupFor,softTissueFrame,softTissueDetailVisible,drawHeadSoftTissueFields} from './head-soft-tissue-menu.js';
import {sellarRoots,sellarIds,newSellarIds,sellarGroupFor,sellarFrame,sellarPointVisible,drawSellarFields} from './sellar-anatomy-menu.js';
import {sinonasalRoots,sinonasalIds,sinonasalGroupFor,sinonasalFrame,sinonasalPointVisible,drawSinonasalFields} from './sinonasal-menu.js';
import {orbitalRoots,orbitalGroupFor,newOrbitalIds,orbitalIds,orbitFrame,orbitMarkerVisible,drawOrbitalFields} from './orbits-menu.js';
import {boneRoots,boneGroups,boneGroupFor,newBoneIds,boneIds,boneFrame,drawBoneFields,boneDetailVisible} from './skull-bones-menu.js';
import {meningesRoots,meningesIds,nearestMeningealFrame,drawMeningealLines} from './meninges-menu.js';
import {whiteMatterRoots,whiteMatterIds,whiteMatterMenuOnly,isWhiteMatterRoot,whiteMatterHasMask} from './white-matter-menu.js';
import {skullSpaceGroups,skullSpaceIds,isSkullSpaceGroup,skullSpaceGroupFor,skullDetailVisible,drawSkullBaseSpaces} from './skull-base-spaces.js';
import {muscleGroups,headMuscleFilterIds,isHeadMuscleFilter,drawHeadMuscleFields} from './head-muscles.js';
import {nerveFilterIds,isNerveFilter,drawCranialNerveFields} from './cranial-nerves.js';
import {arterialPointName,addFieldComparison,canCompareFields,compareFieldSelection,composeFields,fieldCoordinates,fieldPointVisible} from './field-interaction.js';
import {mountBrainLayerControls,refreshBrainLayerControls,restoreMaskChoices} from './brain-layer-controls.js';
import {searchBrain} from './brain-search.js';
import {corticalLobes,corticalLobeDetails,limbicCortex} from './gyrus-menu.js';
import {drawMaskSubset,setMaskFamily} from './brain-mask-palette.js';
import {numberPlacements} from './segment-numbers.js';
import {DEFAULT_SLICE_STEP,SLICE_STEPS} from './brain-gestures.js';
import {drawTraining} from './perianal-training.js';
import {drawPerianalOrientation} from './perianal-orientation.js';
import {annotationSlice,drawRegions} from './anatomy-regions-layer.js';
import {shoulderGuide} from './shoulder-anatomy.js';
import {paintPoint,marker,normalizeRegion,extraCategories} from './atlas-point-colors.js';
import {categories} from './anatomy-colors.js';
import {setupBlocks,syncBlocks,catalogMenu,catalogSearch,wristGroupTarget,wristStructureButton} from './wrist-catalog.js';
import {wristLabels} from './wrist-viewer.js';
import {decodedImage,LatestFrame} from './brain-frame-cache.js';
import {visiblePoints,screenLayout,distinctReviewPoints} from './brain-screen-labels.js';
import {anatomyGroupIcon,anatomyIconKey} from './anatomy-icons.js';
const NS='http://www.w3.org/2000/svg';
const brainAnatomyGroups = [
 {id:'hemispheres', name:'Доли и кора', filters:[976,...corticalLobes,977]},
 majorBrainCategory('deep'),
 {id:'white-matter', name:'Белое вещество и проводящие пути', filters:whiteMatterRoots},
 majorBrainCategory('brainstem'),
 majorBrainCategory('cerebellum'),
 {id:'fluid', name:'Желудочки и цистерны', filters:[4490,1001]},
 {id:'meninges',name:'Оболочки мозга',filters:meningesRoots},
 {id:'nerves', name:'Черепные нервы', filters:nerveFilterIds},
 {id:'muscles', name:'Мышцы', filters:muscleGroups.map(g=>g.id)},
 {id:'orbits',name:'Орбиты',filters:orbitalRoots},
 {id:'sinonasal',name:'Пазухи и полость носа',filters:sinonasalRoots},
 {id:'sellar-anatomy',name:'Гипофиз и параселлярная область',filters:sellarRoots},
 {id:'head-soft-tissues',name:'Мягкие ткани головы и лица',filters:softTissueRoots},
 {id:'skull-bones',name:'Кости черепа',filters:boneRoots},
 {id:'skull-base', name:'Пространства основания черепа', filters:skullSpaceGroups.map(g=>g.id)},
 majorBrainCategory('other'),
 {id:'additional', name:'Дополнительно', filters:[1011]},
];
const brainAnatomyDetails = {
 988:[4210,4211,4212,4213,4214,4209],
 994:[4215,4216,4217],
 989:[4219,4220,4221],
};
const normalizeSearch=s=>s.toLocaleLowerCase('ru').replace(/[асмр]/g,c=>({'а':'a','с':'c','м':'m','р':'p'}[c]));
const svgEl=(name,attrs={})=>{const e=document.createElementNS(NS,name);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);return e};
export function wrapName(s,n=10){const lines=[];let line='';for(const word of s.split(/\s+/).flatMap(w=>w.length>n?w.match(new RegExp('.{1,'+n+'}','g')):[w])){if(line&&(line+' '+word).length>n){lines.push(line);line=word}else line+=(line?' ':'')+word}if(line)lines.push(line);return lines}
export function layoutLabels(points){
 const sides=[[],[]],ordered=[...points].sort((a,b)=>a.x-b.x);ordered.forEach((p,i)=>sides[i<Math.ceil(ordered.length/2)?0:1].push({...p,lines:wrapName(p.name)}));
 for(const side of sides)side.sort((a,b)=>a.y-b.y||a.x-b.x);
 const heights=sides.map(s=>s.reduce((h,p)=>h+Math.max(48,p.lines.length*23+16),24)),height=Math.max(760,...heights);
 for(const side of sides){let y=(height-side.reduce((h,p)=>h+Math.max(48,p.lines.length*23+16),0))/2;for(const p of side){p.labelY=y+12;p.rowHeight=Math.max(48,p.lines.length*23+16);y+=p.rowHeight}}
 return {sides,height};
}
export class AnnotationLayer{
 constructor(viewer,data,storageKey=data.storageKey||'brain-anatomy-v2'){
  this.v=viewer;this.data=data;this.storageKey=storageKey;this.on=true;this.names=true;this.masks=true;this.selected=null;this.enabled=new Map();
  this.hiddenStructures=new Set();this.maskChoices=new Map();this.markers=true;this.regionOnly=false;
  this.fieldComparison=data.defaultFieldComparison??false;
  this.atlasDefaultsApplied=false;
  try{const saved=JSON.parse(localStorage.getItem(this.storageKey)??localStorage.getItem(data.storageKey||'brain-anatomy-v2'));if(saved){this.atlasDefaultsApplied=saved.atlasDefaultsApplied===true;for(const [k,v]of Object.entries(saved.groups||{}))this.enabled.set(k,new Set(v));this.hiddenStructures=new Set(saved.hidden||[]);if(data.searchSeries)this.maskChoices=restoreMaskChoices(saved.maskChoices);this.on=saved.on??true;this.names=saved.names??true;this.masks=saved.masks??true;this.markers=saved.markers??true;this.regionOnly=saved.regionOnly??false;if(typeof saved.fieldComparisonOverride==='boolean'){this.fieldComparisonOverride=saved.fieldComparisonOverride;this.fieldComparison=saved.fieldComparisonOverride;}if(SLICE_STEPS.includes(saved.scrollStep))viewer.gestures.step=saved.scrollStep}}catch{}
  if(data.searchSeries){
   const brainFilters=this.enabled.get('brain3dmri');
   if(data.meningesIds && brainFilters?.delete(1002))for(const id of meningesRoots)brainFilters.add(id);
   if(data.nerveFilterIds && brainFilters){
    if(brainFilters.has(999)&&!data.nerveFilterIds.some(id=>brainFilters.has(id)))for(const id of data.nerveFilterIds)brainFilters.add(id);
    brainFilters.delete(999);brainFilters.delete(998);
   }
   if(brainFilters?.has(limbicCortex)){
    for(const filter of corticalLobeDetails(data.filters.brain3dmri,limbicCortex))brainFilters.add(filter.id);
   }
   for(const [id,choice] of this.maskChoices){
    if(choice.filter===limbicCortex)this.maskChoices.delete(id);
   }
  }
  if(data.retiredBrainFilters){
   const activeBrain=this.enabled.get('brain3dmri');
   if(activeBrain)for(const [legacy,part] of [[4401,4481],[4402,4482],[4403,4483]])if(activeBrain.has(legacy))activeBrain.add(part);
   for(const id of data.retiredBrainFilters)this.enabled.get('brain3dmri')?.delete(id);
   for(const [id,choice] of this.maskChoices){
    if(data.retiredBrainFilters.includes(choice.filter))this.maskChoices.delete(id);
   }
  }
  if(data.atlasDefaultFilters && !this.atlasDefaultsApplied){
   const previous=this.enabled.get('brain3dmri');
   if(previous?.has(976))for(const id of data.atlasDefaultFilters)previous.add(id);
   this.atlasDefaultsApplied=true;
  }
  // Migrate this module's old segmentation defaults once; later choices persist.
  if(data.defaultsRevision){try{const key=this.storageKey+'-defaults';if(localStorage.getItem(key)!==data.defaultsRevision){this.enabled.get('abdomen')?.add(4);this.masks=true;localStorage.setItem(key,data.defaultsRevision)}}catch{}}
  this.controls=document.createElement('dialog');this.controls.className='anatomyDrawer';this.controls.innerHTML='<div class="drawerHead"><h2>Анатомия и вид</h2><button class="closeMenu" aria-label="Закрыть меню">✕</button></div><div class="drawerBody"><input class="search" type="search" placeholder="Найти структуру в этой серии…" aria-label="Поиск анатомической структуры"><div class="searchResults"></div><h3>Анатомические структуры</h3><div class="filterButtons"><button class="all">Выбрать все</button><button class="none">Снять выбор</button></div><div class="filterList"></div><h3>Режим просмотра</h3><div class="annotationSwitches"><label><span>Разметка</span><input type="checkbox" class="show" checked></label><label><span>Маркеры</span><input type="checkbox" class="markers" checked></label><label><span>Подписи</span><input type="checkbox" class="names" checked></label><label><span>Подписи в увеличенной области</span><input type="checkbox" class="regionOnly"></label><label><span>Цветные слои</span><input type="checkbox" class="masks" checked></label></div><h3>Преобразования</h3><div class="transformButtons"><button data-transform="left" aria-label="Повернуть влево">↶ 90°</button><button data-transform="right" aria-label="Повернуть вправо">↷ 90°</button><button data-transform="flipX">Отразить ↔</button><button data-transform="flipY">Отразить ↕</button><button data-transform="reset">Сброс вида</button></div><p class="annotationHint">Поворачивается изображение. Подписи остаются читаемыми у краёв экрана.</p><h3>Управление</h3><label class="modeLabel">Один палец<select class="gestureMode"><option value="slices">Листание срезов</option><option value="pan">Перемещение области</option></select></label><label class="modeLabel">Чувствительность листания<select class="sensitivity"><option value="30">Медленно</option><option value="18">Обычно</option><option value="10" selected>Быстро</option><option value="6">Очень быстро</option></select></label><p class="annotationHint">Вниз — следующий срез, вверх — предыдущий. Два пальца — масштаб и перемещение. Двойное касание — сброс вида.</p><h3>Дополнительно</h3><div class="drawerDisplay"></div><p>Язык подписей: русский</p><button class="settingsReset">Сброс настроек меню</button></div>';
  this.menuButton=document.createElement('button');this.menuButton.className='anatomyMenuButton';this.menuButton.textContent='☰ Анатомия';this.menuButton.setAttribute('aria-haspopup','dialog');this.menuButton.onclick=()=>{this.filterPath=[];this.switchTab('anatomy');this.filtersUI();this.controls.showModal()};viewer.el.querySelector('.panelHead').append(this.menuButton);viewer.el.append(this.controls);viewer.stage.before(viewer.el.querySelector('.controls'));
  const body=this.controls.querySelector('.drawerBody'),anatomy=document.createElement('div'),settings=document.createElement('div');anatomy.className='drawerAnatomy';settings.className='drawerSettings';let isSettings=false;for(const el of [...body.children]){if(el.tagName==='H3'&&el.textContent==='Режим просмотра')isSettings=true;(isSettings?settings:anatomy).append(el)}body.append(anatomy,settings);const tabs=document.createElement('div');tabs.className='drawerTabs';tabs.innerHTML='<button data-tab="anatomy">Анатомия</button><button data-tab="settings">Вид и жесты</button>';body.before(tabs);this.switchTab=tab=>{anatomy.hidden=tab!=='anatomy';settings.hidden=tab!=='settings';for(const b of tabs.querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.tab===tab)};for(const b of tabs.querySelectorAll('button'))b.onclick=()=>this.switchTab(b.dataset.tab);this.switchTab('anatomy');this.controls.querySelector('.regionOnly').closest('label').hidden=true;
  if(data.searchSeries && this.v.series.module==='brain3dmri'){
   mountBrainLayerControls(this,anatomy);
   this.controls.classList.add('brainMenuDrawer');
   this.controls.querySelector('.drawerHead h2').textContent='Анатомия · слои и вид';
   const hint=document.createElement('p');hint.className='brainSelectionHint';hint.textContent='Название — открыть раздел. Переключатель — включить или убрать его слои. Разделы можно сочетать. Режим точек и полей общий.';
   anatomy.querySelector('.filterButtons').after(hint);
   this.menuButton.addEventListener('click',()=>{
    refreshBrainLayerControls(this);
    this.search();
   });
  }
  this.controls.querySelector('.closeMenu').onclick=()=>this.controls.close();this.controls.addEventListener('click',e=>{if(e.target===this.controls)this.controls.close()});
  this.controls.querySelector('.drawerDisplay').append(viewer.el.querySelector('.displayControls'));
  this.controls.querySelector('.sensitivity').value=String(viewer.gestures.step);this.controls.querySelector('.gestureMode').onchange=e=>{viewer.gestures.mode=e.target.value};this.controls.querySelector('.sensitivity').onchange=e=>{viewer.gestures.step=+e.target.value;this.persist()};
  for(const button of this.controls.querySelectorAll('[data-transform]'))button.onclick=()=>{const t=button.dataset.transform;if(t==='reset')viewer.reset();else{if(t==='left')viewer.rotation-=90;if(t==='right')viewer.rotation+=90;if(t==='flipX')viewer.flipX*=-1;if(t==='flipY')viewer.flipY*=-1;viewer.transform()}};
  this.controls.querySelector('.settingsReset').onclick=()=>{this.enabled.clear();this.hiddenStructures.clear();this.maskChoices.clear();this.on=this.names=this.masks=this.markers=true;this.regionOnly=false;this.fieldComparisonOverride=undefined;this.fieldComparison=this.data.defaultFieldComparison??false;this.fieldSelection=null;viewer.gestures.mode='slices';viewer.gestures.step=DEFAULT_SLICE_STEP;this.controls.querySelector('.gestureMode').value='slices';this.controls.querySelector('.sensitivity').value=String(DEFAULT_SLICE_STEP);this.filtersUI();this.syncSwitches();viewer.reset();this.render()};
  this.scene=document.createElement('canvas');this.scene.className='anatomyScene';this.scene.width=1400;this.scene.height=1520;this.scene.setAttribute('aria-label',(document.body.dataset.modality==='CT'?'КТ':'МРТ')+' и анатомические слои');this.frameLoader=new LatestFrame();viewer.stage.append(this.scene);
  this.overlay=svgEl('svg',{class:'screenLabels','aria-label':'Подписи видимых структур'});viewer.stage.append(this.overlay);this.labelPage=0;this.labelPager=document.createElement('button');this.labelPager.className='labelPager';this.labelPager.hidden=true;this.labelPager.onclick=()=>{this.selected=null;this.labelPage=(this.labelPage+1)%this.totalPages;this.drawOverlay()};viewer.stage.after(this.labelPager);
  this.info=document.createElement('div');this.info.className='selectedStructure';viewer.stage.after(this.info);
  if(data.perianalOrientation){
   const label=document.createElement('label');label.className='orientationSetting';const input=document.createElement('input');input.type='checkbox';input.className='orientationToggle';try{viewer.orientation=localStorage.getItem(this.storageKey+'-orientation')!=='off'}catch{viewer.orientation=true}input.checked=viewer.orientation;label.append(document.createTextNode('Циферблат и стороны'),input);this.controls.querySelector('.annotationSwitches').append(label);input.onchange=()=>{viewer.orientation=input.checked;try{localStorage.setItem(this.storageKey+'-orientation',input.checked?'on':'off')}catch{}this.drawOverlay()};
  }
  this.setupModes();this.syncSwitches();
  for(const key of ['show','names','masks','markers','regionOnly'])this.controls.querySelector('.'+key).onchange=e=>{this[key==='show'?'on':key]=e.target.checked;this.render()};
  const all=this.controls.querySelector('.all');
  if(data.interactiveFields)all.textContent='Обзор';
  all.onclick=()=>{
   if(this.data.interactiveFields && this.v.series.module==='brain3dmri'){
    this.enabled.delete(this.v.series.module);
    this.maskChoices.clear();
    this.hiddenStructures.clear();
    this.on=this.masks=true;
    this.filterPath=[];
    this.syncSwitches();
    this.filtersUI();
    this.render();
    this.search();
    return;
   }
   this.hiddenStructures.clear();for(const f of this.filters())if(!f.gyrus)this.active().add(f.id);this.filtersUI();this.render()};
  this.controls.querySelector('.none').onclick=()=>{this.active().clear();this.maskChoices.clear();this.hiddenStructures.clear();this.filtersUI();this.render();if(this.activeLayerList)this.search()};
  const searchInput=this.controls.querySelector('.search');
  if(this.data.searchSeries)searchInput.placeholder='Найти структуру или маску в 3D T1…';
  searchInput.oninput=()=>this.search();
  viewer.stage.addEventListener('pointerdown',e=>{this.down={x:e.clientX,y:e.clientY}});
  viewer.stage.addEventListener('click',e=>{if(Date.now()<(this.v.gestures?.suppressClickUntil||0))return;if(this.down&&Math.hypot(e.clientX-this.down.x,e.clientY-this.down.y)>12)return;const el=e.target.closest('[data-structure]');if(e.target.closest('.pointPopup,button,input,select,a'))return;
   this.fieldSelection=null;
   if(el){this.selected=+el.dataset.structure;this.render();return}
   if(viewer.tissueLayer&&!this.on&&this.displayedFrame===viewer.series.frames[viewer.index]){
    const f=this.displayedFrame,at=fieldCoordinates(e.clientX,e.clientY,viewer.stage.getBoundingClientRect(),f,viewer);
    clearTimeout(this.zoneTap);
    if(at)this.zoneTap=setTimeout(()=>{
     if(viewer.el.isConnected&&viewer.series.frames[viewer.index]===f&&viewer.gestures.lastTap&&!viewer.gestures.points.size)
      viewer.tissueLayer.locate(at[0]/f.width,at[1]/f.height);
    },310);
   }
   const hit=this.fieldHits;
   if(!this.on||!this.masks||!hit||hit.frame!==this.displayedFrame||hit.frame!==this.v.series.frames[this.v.index])return;
   const pixel=fieldCoordinates(e.clientX,e.clientY,this.v.stage.getBoundingClientRect(),hit.frame,this.v);
   this.selected=null;
   if(pixel)this.fieldSelection=hit.metadata[hit.labels[pixel[1]*hit.frame.width+pixel[0]]];
   this.drawOverlay();});
  data.temporalUI?.setup(this);
  setupBlocks(this);this.render();
 }
 setupModes(){
  this.modeBar=document.createElement('div');this.modeBar.className='labelModes';this.modeBar.setAttribute('role','group');this.modeBar.setAttribute('aria-label','Режим меток');
  for(const [mode,title,fields]of ((this.data.faceUI||this.data.shoulderStage2||this.data.pelvicProfileModes||this.data.wristProfileModes||this.data.footModes||this.data.kneeNerveModes||this.data.bursaMenu&&this.v.series.group==='multiplanar')?[['labels','Подписи'],['points','Точки + поля',true],['pointsPlain',this.data.faceUI||this.data.wristProfileModes?'Только точки':'Точки без полей',false],['off','Без меток']]:[['labels','Подписи'],['points','Только точки'],['off','Без меток']])){const b=document.createElement('button');b.textContent=title;b.dataset.mode=mode;b.onclick=()=>this.setMode(mode==='pointsPlain'?'points':mode,fields);this.modeBar.append(b)}
  this.v.el.querySelector('.panelHead').after(this.modeBar);
  this.data.biceps?.setup(this);
  if(this.data.segmentControls){const b=document.createElement('button');b.className='segmentToggle';b.textContent='Сегменты печени';b.onclick=()=>{const enabled=this.masks&&this.active().has(4);this.masks=!enabled;this.active().add(4);if(!enabled)this.on=true;this.syncSwitches();this.render()};this.v.el.querySelector('.controls').append(b);this.segmentToggle=b;}

  this.popup=document.createElement('div');this.popup.className='pointPopup';this.popup.hidden=true;this.popup.setAttribute('role','status');
  let popupTouch=null;this.popup.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.pointerType==='touch')popupTouch={id:e.pointerId,y:e.clientY,top:this.popup.scrollTop}});this.popup.addEventListener('pointermove',e=>{e.stopPropagation();if(popupTouch?.id===e.pointerId)this.popup.scrollTop=popupTouch.top+popupTouch.y-e.clientY});for(const event of ['pointerup','pointercancel'])this.popup.addEventListener(event,e=>{e.stopPropagation();popupTouch=null});this.popup.addEventListener('wheel',e=>e.stopPropagation());
  const close=document.createElement('button');close.textContent='✕';close.setAttribute('aria-label','Закрыть описание');close.onclick=()=>{this.selected=null;this.fieldSelection=null;this.drawOverlay()};this.popupText=document.createElement('div');this.popup.append(close,this.popupText);this.v.stage.append(this.popup);
  const legend=document.querySelector('.colorLegend');
  if(legend&&!legend.children.length){
   const keys=new Set([...(this.data.infoCategories??Object.keys(categories)),...Object.keys(extraCategories)]);
   const guide=document.createElement('p');
   guide.textContent='● Исходная метка · ≈ Ориентировочная локализация · Белый ободок — выбор';
   legend.append(guide);
   for(const key of keys){
    const category=categories[key];
    const row=document.createElement('p'),dot=document.createElement('span');
    dot.style.background=category.color;
    row.append(dot,document.createTextNode(this.data.infoCategoryNames?.[key] ?? category.name));
    legend.append(row);
   }
  }
 }
 setMode(mode,showMasks){this.lhbt?.stop();this.fieldSelection=null;this.on=mode!=='off';this.names=mode==='labels';this.markers=mode!=='off';if(this.data.masksInPoints&&this.on)this.masks=showMasks??true;this.selected=null;this.syncSwitches();this.render()}
 updateModeButtons(){if(this.segmentToggle)this.segmentToggle.setAttribute('aria-pressed',String(this.on&&this.masks&&this.active().has(4)));const mode=!this.on?'off':this.names?'labels':(this.data.faceUI||this.data.shoulderStage2||this.data.pelvicProfileModes||this.data.wristProfileModes||this.data.footModes||this.data.kneeNerveModes||this.data.bursaMenu&&this.v.series.group==='multiplanar')&&!this.masks?'pointsPlain':'points';for(const b of this.modeBar?.children||[])b.setAttribute('aria-pressed',String(b.dataset.mode===mode&&!(this.data.faceUI&&this.on&&!this.names&&!this.markers)));this.v.el.dataset.labelMode=mode}
 slice(frame,series=this.v.series){if(this.check&&this.data.faceUI)return this.data.review[frame.annotation];const a=annotationSlice(this.data,series,frame);return this.data.biceps?.slice(a,series,frame)??a}
 filters(){return this.data.filters[this.v.series.module]||[]}
 active(){const mod=this.v.series.module;if(!this.enabled.has(mod)){const fs=this.filters();this.enabled.set(mod,new Set(fs.filter(f=>(this.data.useSourceDefaults||mod==='cerveau'||mod.startsWith('vascular'))?f.default:(!f.parent && (f.id===1001 || f.id!==4490 && /Желудочки|Доли/.test(f.name)))).map(f=>f.id)));if(mod==='brain3dmri')for(const id of this.data.atlasDefaultFilters??[])this.enabled.get(mod).add(id)}return this.enabled.get(mod)}
 syncSwitches(){this.updateModeButtons();if(this.segmentToggle)this.segmentToggle.setAttribute('aria-pressed',String(this.on&&this.masks&&this.active().has(4)));for(const key of ['show','names','masks','markers','regionOnly'])this.controls.querySelector('.'+key).checked=this[key==='show'?'on':key]}
 persist(){if(this.profileTransient)return;try{localStorage.setItem(this.storageKey,JSON.stringify({groups:Object.fromEntries([...this.enabled].map(([k,v])=>[k,[...v]])),hidden:[...this.hiddenStructures],maskChoices:this.data.searchSeries?[...this.maskChoices.values()]:undefined,on:this.on,names:this.names,masks:this.masks,markers:this.markers,regionOnly:this.regionOnly,fieldComparisonOverride:this.fieldComparisonOverride,atlasDefaultsApplied:this.atlasDefaultsApplied,scrollStep:this.v.gestures.step}))}catch{}}
 filterChildren(id,overview){
  const major=overview?majorBrainChildren(id):undefined;
  if(major!==undefined)return major.map(part=>this.filters().find(f=>f.id===part)).filter(Boolean);
  if(overview && this.data.softTissueIds && softTissueGroupFor(id))return softTissueGroupFor(id)[3].map(part=>this.filters().find(f=>f.id===part)).filter(Boolean);
  if(overview && this.data.sellarIds && sellarGroupFor(id))return sellarGroupFor(id)[3].map(part=>this.filters().find(f=>f.id===part)).filter(Boolean);
  if(overview && this.data.sinonasalIds && sinonasalGroupFor(id))return sinonasalGroupFor(id)[3].map(part=>this.filters().find(f=>f.id===part)).filter(Boolean);
  if(overview && this.data.orbitalIds && orbitalGroupFor(id))return orbitalGroupFor(id)[3].map(part=>this.filters().find(f=>f.id===part)).filter(Boolean);
  if(overview && this.data.skullBoneIds && boneGroupFor(id))return boneGroupFor(id)[3].map(part=>this.filters().find(f=>f.id===part)).filter(Boolean);
  if(overview && corticalLobes.includes(id))return corticalLobeDetails(this.filters(),id);
  return this.filters().filter(f=>!f.gyrus && (f.parent===id || (overview && brainAnatomyDetails[id]?.includes(f.id))));
 }
 filterDescendants(id,overview){
  return this.filterChildren(id,overview).flatMap(f=>[f,...this.filterDescendants(f.id,overview)]);
 }
 // Group switches are additive; explicit overview/reset and search focus are separate actions.
 enableBrainFilters(ids){
  const active=this.active(),chosen=new Set(ids);
  const composite=this.data.maskParts?.[976]?.filter(p=>!p.suppressed).map(p=>p.filter)??[];
  if(!chosen.has(976)&&composite.some(id=>chosen.has(id))&&active.delete(976))for(const id of composite)active.add(id);
  for(const id of chosen){
   active.add(id);this.hiddenStructures.delete(800000+id);
   for(const [structure] of this.structureCache?.get(id)??[])this.hiddenStructures.delete(structure);
  }
  if(this.hiddenStructures.size)for(const slice of Object.values(this.data.slices))for(const point of [...(slice.points??[]),...(slice.regions??[])])if(chosen.has(point.filter))this.hiddenStructures.delete(point.structure);
  for(const [structure,choice] of this.maskChoices)if(chosen.has(choice.filter))this.maskChoices.delete(structure);
 }
 disableBrainFilters(ids){
  const active=this.active(),chosen=new Set(ids);
  const composite=this.data.maskParts?.[976]?.filter(p=>!p.suppressed).map(p=>p.filter)??[];
  if(!chosen.has(976)&&composite.some(id=>chosen.has(id))&&active.delete(976))for(const id of composite)active.add(id);
  if(chosen.has(976))for(const id of composite)active.delete(id);
  const arterial=this.data.arterialFields?.fields??[];
  if(!chosen.has(1004)&&arterial.some(f=>chosen.has(f.id))&&active.delete(1004))for(const f of arterial)active.add(f.id);
  if(chosen.has(1004))for(const f of arterial)active.delete(f.id);
  for(const id of chosen)active.delete(id);
  for(const [structure,choice] of this.maskChoices)if(chosen.has(choice.filter))this.maskChoices.delete(structure);
 }
 brainCategoryIds(group){
  // The full cerebral composite (976) contains non-cortical fields too.
  const roots=[...group.filters,...(group.show??[])].filter(id=>id!==976);
  const available=new Set(this.filters().map(f=>f.id));
  return [...new Set([...roots.flatMap(id=>[id,...this.filterDescendants(id,true).map(f=>f.id)]),...(group.subsections??[]).flatMap(id=>this.brainCategoryIds(majorBrainCategory(id)))])].filter(id=>available.has(id));
 }
 brainCategoryRow(group){
  const row=document.createElement('div');row.className='brainSectionRow compactGroup';
  const open=document.createElement('button');open.className='groupOpen brainSectionOpen';
  const glyph=makeBrainMenuIcon(group.id);if(glyph)open.append(glyph);
  const title=document.createElement('span');title.textContent=group.name;open.setAttribute('aria-label',group.name);
  const arrow=document.createElement('span');arrow.className='chevron';arrow.textContent='›';open.append(title,arrow);
  open.onclick=()=>{this.filterPath.push(group.id);this.filtersUI();};
  const ids=this.brainCategoryIds(group);
  const active=this.active(),composite=this.data.maskParts?.[976]?.filter(p=>!p.suppressed).map(p=>p.filter)??[];
  const selected=ids.filter(id=>active.has(id)||(active.has(976)&&composite.includes(id))||(active.has(1004)&&this.data.arterialFields?.fields.some(f=>f.id===id))).length;
  const toggle=document.createElement('input');toggle.type='checkbox';toggle.setAttribute('aria-label','Слои: '+group.name);
  toggle.checked=ids.length>0&&selected===ids.length;toggle.indeterminate=!toggle.checked&&(selected>0||[...this.maskChoices.values()].some(c=>ids.includes(c.filter)));
  toggle.disabled=!ids.length;
  toggle.onchange=()=>{if(toggle.checked){const wasOff=!this.on;this.enableBrainFilters(ids);this.on=this.markers=true;if(wasOff&&!this.names&&!this.masks)this.names=this.masks=true;}else this.disableBrainFilters(ids);this.selected=this.fieldSelection=null;this.syncSwitches();this.filtersUI();this.render();this.search();};
  row.append(open,toggle);return row;
 }
 setFilterEnabled(filter,checked,overview,forceWhite=false){
  const ids=[filter.id,...this.filterDescendants(filter.id,overview).map(f=>f.id)];
  const corticalLobe=overview && corticalLobes.includes(filter.id);
  const active=this.active();
  if(checked&&overview&&majorBrainPath(this.filterPath??[])&&majorBrainFilterPath(filter.id,new Map(this.filters().map(f=>[f.id,f])))){
   this.selectMajorBrainSelection(ids,true);this.filtersUI();this.search();return;
  }
  if(overview && this.data.softTissueIds && (newSoftTissueIds.has(filter.id)||this.filterPath.includes('head-soft-tissues')&&softTissueIds.has(filter.id))){
   if(checked)this.selectHeadSoftTissues(ids,true);else this.disableBrainFilters(ids);
   this.filtersUI();this.render();this.search();return;
  }
  if(overview && this.data.sellarIds && (newSellarIds.has(filter.id)||this.filterPath.includes('sellar-anatomy')&&sellarIds.has(filter.id))){
   if(checked)this.selectSellar(ids,true);else this.disableBrainFilters(ids);
   this.filtersUI();this.render();this.search();return;
  }
  if(overview && this.data.sinonasalIds && sinonasalIds.has(filter.id)){
   if(checked)this.selectSinonasal(ids,true);else this.disableBrainFilters(ids);
   this.filtersUI();this.render();this.search();return;
  }
  if(overview && this.data.orbitalIds && (newOrbitalIds.has(filter.id)||this.filterPath.includes('orbits')&&orbitalIds.has(filter.id))){
   if(checked){const wasOff=!this.on;const fields=this.masks;this.selectOrbits(ids,wasOff||this.names);if(!wasOff&&!this.names){this.masks=fields;this.syncSwitches();}}else this.disableBrainFilters(ids);
   this.filtersUI();this.render();this.search();return;
  }
  if(overview && this.data.skullBoneIds && (newBoneIds.has(filter.id)||this.filterPath.includes('skull-bones')&&boneIds.has(filter.id))){
   if(checked)this.selectBones(newBoneIds.has(filter.id)?ids:[5609,...ids],true);else this.disableBrainFilters(ids);
   this.filtersUI();this.render();this.search();return;
  }
  if(overview && this.data.meningesIds && meningesIds.has(filter.id)){
   if(checked){this.selectMeninges(ids,true);}else this.disableBrainFilters(ids);
   this.filtersUI();this.render();this.search();return;
  }
  if(overview && ((this.data.skullSpaceIds && skullSpaceIds.has(filter.id)) || (this.data.whiteMatterIds && whiteMatterIds.has(filter.id) && (forceWhite||whiteMatterMenuOnly.has(filter.id)||this.filterPath.includes('white-matter'))))){
   // A single detail is deliberately independent from the comparative parent.
   if(checked){
    this.enableBrainFilters(ids);
    this.on=this.masks=this.markers=this.names=true;
    this.selected=this.fieldSelection=null;
    this.syncSwitches();
    const series=this.v.series,has=f=>{const slice=this.slice(f,series);return slice?.points.some(p=>ids.includes(p.filter))||slice?.masks.some(m=>ids.includes(m.filter)||(this.data.maskParts?.[m.filter]??[]).some(p=>ids.includes(p.filter)&&(m.filter!==1012||(this.data.colorLegend?.coverage[f.annotation]?.[1012]??[]).includes(p.filter))));};
    if(!has(series.frames[this.v.index])){
     const candidates=series.frames.map((f,i)=>has(f)?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-this.v.index)-Math.abs(b-this.v.index));
     if(candidates.length)this.v.move(candidates[0]);
    }
   }else {this.disableBrainFilters(ids);if(filter.parent===1012)active.delete(1012);}
   this.filtersUI();this.render();this.search();return;
  }
  const arterialFields=this.data.arterialFields;
  const arterialField=arterialFields?.fields.find(field=>field.id===filter.id);
  const composite=overview?this.data.maskParts?.[976]?.filter(part=>!part.suppressed).map(part=>part.filter):null;
  if(!ids.includes(976) && composite?.some(id=>ids.includes(id)) && active.delete(976)){
   for(const id of composite)active.add(id);
  }
  if(filter.parent===4450 && !checked)active.delete(4450);
  if(arterialField && !checked && active.delete(1004)){
   for(const field of arterialFields.fields)active.add(field.id);
  }
  if(arterialField && checked)this.hiddenStructures.delete(filter.id);
  if(overview && filter.id===976 && !checked)for(const id of composite??[])active.delete(id);
  for(const id of ids){
   if(checked){
    active.add(id);
    if(corticalLobe)this.hiddenStructures.delete(800000+id);
    for(const [structure] of this.structureCache?.get(id)??[])this.hiddenStructures.delete(structure);
   }else active.delete(id);
  }
  for(const [id,choice] of this.maskChoices){
   if(ids.includes(choice.filter))this.maskChoices.delete(id);
  }
  if(corticalLobe){
   this.selected=this.fieldSelection=null;
   if(checked && filter.id!==limbicCortex && canCompareFields(this.v.series))this.fieldComparison=this.fieldComparisonOverride=true;
  }
  if(checked && (overview || filter.id===4200 || [4200,4400,4208,4212,4450,4460,4470,4490].includes(filter.parent)
   || [4450,4460,4490,1004].includes(filter.id) || arterialField)){
   this.on=this.masks=true;
   this.syncSwitches();
  }
  if(checked && this.data.maskParts)setMaskFamily(active,ids,this.data.maskParts);
  if(this.data.headMuscleFilterIds&&isHeadMuscleFilter(filter.id)&&filter.parent){
   const children=this.filterChildren(filter.parent,true);
   if(children.every(f=>active.has(f.id)))active.add(filter.parent);else active.delete(filter.parent);
  }
  if(checked&&this.data.headMuscleFilterIds&&(isHeadMuscleFilter(filter.id)||muscleGroups.some(g=>g.id===filter.id))){
   const wasOff=!this.names&&!this.markers;this.on=this.markers=true;if(wasOff)this.names=this.masks=true;this.syncSwitches();
   const series=this.v.series,has=f=>this.slice(f,series)?.points.some(p=>p.headMuscle&&ids.includes(p.filter));
   if(!has(series.frames[this.v.index])){const candidates=series.frames.map((f,i)=>has(f)?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-this.v.index)-Math.abs(b-this.v.index));if(candidates.length)this.v.move(candidates[0]);}
  }
  if(checked&&this.data.nerveFilterIds&&isNerveFilter(filter.id)){
   const wasOff=!this.names&&!this.markers;this.on=this.markers=true;if(wasOff)this.names=this.masks=true;this.syncSwitches();
   const series=this.v.series,has=f=>this.data.cranialNerveFields[f.annotation]?.some(r=>r.filter===filter.id);
   if(!has(series.frames[this.v.index])){const candidates=series.frames.map((f,i)=>has(f)?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-this.v.index)-Math.abs(b-this.v.index));if(candidates.length)this.v.move(candidates[0]);}
  }
  this.filtersUI();
  this.render();
  if(overview)this.search();
 }
 selectMajorBrainSelection(ids,labels){
  const active=this.active();
  const available=new Set(this.filters().map(f=>f.id));
  this.enableBrainFilters(ids.filter(id=>available.has(id)));
  this.selected=this.fieldSelection=null;this.on=this.markers=true;this.names=this.masks=labels;
  if(labels&&[4208,4209,989,4450].some(id=>active.has(id)))this.fieldComparison=this.fieldComparisonOverride=true;
  const target=majorBrainTarget(this.data,this.v.series,this.v.index,ids);
  if(target){if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}if(target.index!==this.v.index)this.v.move(target.index);}
  this.syncSwitches();this.render();
 }
 selectMajorPoint(filter,structure,target=majorBrainTarget(this.data,this.v.series,this.v.index,[filter],structure)){
  if(!target)return false;
  const active=this.active();active.clear();active.add(filter);this.maskChoices.clear();this.hiddenStructures.clear();
  for(const id of sourceStructureIds(this.data,filter))if(id!==structure)this.hiddenStructures.add(id);
  this.selected=structure;this.fieldSelection=null;this.on=this.markers=this.names=true;this.masks=false;
  if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}
  if(target.index!==this.v.index)this.v.move(target.index);
  this.syncSwitches();this.render();this.controls.close();return true;
 }
 selectHeadSoftTissues(ids,labels){
  this.enableBrainFilters(ids);
  this.selected=this.fieldSelection=null;this.on=this.markers=true;this.names=this.masks=labels;
  const target=softTissueFrame(this.data,this.v.series,this.v.index,ids);
  if(target){if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}if(target.index!==this.v.index)this.v.move(target.index);}
  this.syncSwitches();this.render();
 }
 selectSellar(ids,labels){
  this.enableBrainFilters(ids);
  this.selected=this.fieldSelection=null;this.on=this.markers=true;this.names=this.masks=labels;
  const target=sellarFrame(this.data,this.v.series,this.v.index,ids);
  if(target){if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}if(target.index!==this.v.index)this.v.move(target.index);}
  this.syncSwitches();this.render();
 }
 selectSinonasal(ids,labels){
  this.enableBrainFilters(ids);
  this.selected=this.fieldSelection=null;this.on=this.markers=true;this.names=this.masks=labels;
  const target=sinonasalFrame(this.data,this.v.series,this.v.index,ids);
  if(target){if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}if(target.index!==this.v.index)this.v.move(target.index);}
  this.syncSwitches();this.render();
 }
 selectOrbits(ids,labels){
  this.enableBrainFilters(ids);
  this.selected=this.fieldSelection=null;this.on=this.markers=true;this.names=this.masks=labels;
  const target=orbitFrame(this.data,this.v.series,this.v.index,ids);
  if(target){if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}if(target.index!==this.v.index)this.v.move(target.index);}
  this.syncSwitches();this.render();
 }
 selectBones(ids,labels){
  this.enableBrainFilters(ids);
  this.selected=this.fieldSelection=null;this.on=this.markers=true;this.names=this.masks=labels;
  const target=boneFrame(this.data,this.v.series,this.v.index,ids);
  if(target){if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}if(target.index!==this.v.index)this.v.move(target.index);}
  this.syncSwitches();this.render();
 }
 selectMeninges(ids,labels){
  this.enableBrainFilters(ids);
  this.selected=this.fieldSelection=null;this.on=this.markers=true;this.names=this.masks=labels;
  const target=nearestMeningealFrame(this.data,this.v.series,this.v.index,ids);
  if(target){if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}if(target.index!==this.v.index)this.v.move(target.index);}
  this.syncSwitches();this.render();
 }
 filtersUI(){
  const box=this.controls.querySelector('.filterList');box.replaceChildren();this.filterPath??=[];const fs=this.filters();
  if(this.cacheSeries!==this.v.series.id){this.cacheSeries=this.v.series.id;this.structureCache=new Map();for(const frame of this.v.series.frames)for(const p of [...(this.slice(frame)?.points||[]),...(this.slice(frame)?.regions||[])]){if(!this.structureCache.has(p.filter))this.structureCache.set(p.filter,new Map());this.structureCache.get(p.filter).set(p.structure,p.name)}this.filterPath=[]}
  const structures=this.structureCache,parent=this.filterPath.at(-1);
  const overview=this.v.series.module==='brain3dmri' && this.data.interactiveFields;
  const children=id=>this.filterChildren(id,overview);
  if(overview)refreshBrainLayerControls(this);
  const category=overview?(majorBrainCategory(parent)??brainAnatomyGroups.find(group=>group.id===parent)):null;
  const majorPath=overview&&majorBrainPath(this.filterPath);
  if(parent){const back=document.createElement('button');back.className='groupBack';back.textContent='‹ '+(category?.name||(majorPath?majorBrainLabel(parent,fs.find(f=>f.id===parent)?.name):fs.find(f=>f.id===parent)?.name)||'Анатомия');back.onclick=()=>{this.filterPath.pop();this.filtersUI()};box.append(back)}
  if(this.data.bursaMenu?.render(this,box,parent)||wristGroupTarget(this,box,parent))return;
  if(overview && !parent){
   const anatomy=document.createElement('button');
   anatomy.className='groupOpen brainMainFields';
   const overviewIcon=makeBrainMenuIcon('overview');if(overviewIcon)anatomy.append(overviewIcon);
   const overviewTitle=document.createElement('span');overviewTitle.textContent='Основные цветовые поля';anatomy.append(overviewTitle);
   anatomy.onclick=()=>{
    this.enableBrainFilters(this.data.primaryAnatomyFilters);
    this.on=this.masks=true;
    this.selected=this.fieldSelection=null;
    this.syncSwitches();
    this.render();
    this.controls.close();
   };
   box.append(anatomy);
   for(const group of brainAnatomyGroups)box.append(this.brainCategoryRow(group));
   return;
  }
  if(overview&&majorBrainCategory(parent)){
   const part=majorBrainCategory(parent);
   for(const childId of part.subsections??[])box.append(this.brainCategoryRow(majorBrainCategory(childId)));
   if(part.show){
    const mode=document.createElement('div');mode.className='cranialNerveModes';
    const show=document.createElement('button');show.type='button';show.textContent=part.showLabel;show.onclick=()=>{this.selectMajorBrainSelection(part.show,true);this.controls.close()};
    const dots=document.createElement('button');dots.type='button';dots.textContent='Только точки группы без полей';dots.onclick=()=>{this.selectMajorBrainSelection(part.show,false);this.controls.close()};mode.append(show,dots);box.append(mode);
   }
   if(part.id==='cerebellum'){
    const lobes=document.createElement('button');lobes.className='groupOpen';lobes.textContent='Только цветные поля долей';lobes.onclick=()=>{this.selectMajorBrainSelection([989,4219,4220,4221,4224],true);this.controls.close()};box.append(lobes);
   }
   if(['deep-basal','deep-mesial'].includes(part.id)){
    const link=document.createElement('button');link.className='groupOpen';link.textContent=part.id==='deep-basal'?'Капсулы · белое вещество':'Свод и лимбические пути · белое вещество';
    link.onclick=()=>{this.filterPath=part.id==='deep-basal'?['white-matter',5401,4470]:['white-matter',5402];this.filtersUI()};box.append(link);
   }
   if(part.note){const note=document.createElement('p');note.className='annotationHint';note.textContent=part.note;box.append(note);}
  }
  if(majorPath&&typeof parent==='number'){
   const definition=fs.find(f=>f.id===parent);
   if(definition){
    const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать выбранную группу';
    all.onclick=()=>{this.selectMajorBrainSelection([parent,...this.filterDescendants(parent,true).map(x=>x.id)],true);this.controls.close()};box.append(all);
   }
   if(parent===1005){
    const jugular=document.createElement('button');jugular.className='groupOpen';jugular.textContent='Внутренняя яремная вена · исходная точка';
    jugular.onclick=()=>this.selectMajorPoint(1006,4942);box.append(jugular);
   }
  }
  if(category?.id==='nerves' && this.data.nerveFilterIds){
   const selectAllNerves=()=>this.enableBrainFilters(this.data.nerveFilterIds);
   const revealNerves=()=>{const series=this.v.series,frame=series.frames[this.v.index],active=this.active();if(this.data.cranialNerveFields[frame.annotation]?.some(r=>active.has(r.filter)))return;const preferred={ax:100,cor:79,sag:17}[series.id];if(preferred!==undefined){const target=series.frames[preferred];if(target&&this.data.cranialNerveFields[target.annotation]?.some(r=>active.has(r.filter))){this.v.move(preferred);return;}}const available=series.frames.map((f,i)=>({i,found:this.data.cranialNerveFields[f.annotation]?.some(r=>active.has(r.filter))})).filter(x=>x.found).sort((a,b)=>Math.abs(a.i-this.v.index)-Math.abs(b.i-this.v.index));if(available.length)this.v.move(available[0].i);};
   const mode=document.createElement('div');mode.className='cranialNerveModes';
   for(const [name,kind] of [['Жёлтые поля + подписи','labels'],['Только точки хода','points']]){
    const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-pressed',String(this.on&&(kind==='labels'?this.names&&this.masks:!this.names&&this.markers&&!this.masks)&&this.data.nerveFilterIds.some(id=>this.active().has(id))));
    b.onclick=()=>{const active=this.active();const selected=this.data.nerveFilterIds.filter(id=>active.has(id));if(!selected.length)selectAllNerves();revealNerves();this.setMode(kind,kind==='labels');this.controls.close()};mode.append(b);
   }
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Все нервы, ветви V, хиазма';all.onclick=()=>{selectAllNerves();revealNerves();this.masks=true;this.setMode('labels');this.controls.close()};
   const note=document.createElement('p');note.className='annotationHint';note.textContent='Жёлтые ориентиры с названиями сегментов: все исходные метки, в том числе внечерепные отделы. Хиазма и зрительные тракты — отдельно. Пунктир — ожидаемое положение, не точный контур. Сагиттальная исходная серия содержит одну половину головы; AX и COR — обе стороны.';
   box.append(mode,all,note);
  }
  if(category?.id==='muscles'&&this.data.headMuscleFilterIds){
   const enableMuscles=all=>{
    const active=this.active(),selected=all?this.data.headMuscleFilterIds:this.data.headMuscleFilterIds.filter(id=>active.has(id));
    this.enableBrainFilters(selected.length?selected:this.data.headMuscleFilterIds);
    for(const g of muscleGroups)if(this.filterChildren(g.id,true).every(f=>active.has(f.id)))active.add(g.id);
   };
   const revealMuscles=(showAll=false)=>{
    const series=this.v.series,active=this.active(),count=f=>this.slice(f,series)?.points.filter(p=>p.headMuscle&&active.has(p.filter)).length??0,has=f=>count(f)>0;
    if(count(series.frames[this.v.index])>=(showAll?5:1))return;
    const preferred={ax:110,cor:52,sag:45}[series.id];
    if(preferred!==undefined&&has(series.frames[preferred])){this.v.move(preferred);return;}
    const indices=series.frames.map((f,i)=>has(f)?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-this.v.index)-Math.abs(b-this.v.index));
    if(indices.length)this.v.move(indices[0]);
   };
   const mode=document.createElement('div');mode.className='cranialNerveModes headMuscleModes';
   for(const [name,kind] of [['Цветные поля + подписи','labels'],['Только точки мышц','points']]){
    const b=document.createElement('button');b.type='button';b.textContent=name;b.setAttribute('aria-pressed',String(this.on&&(kind==='labels'?this.names&&this.masks:!this.names&&this.markers&&!this.masks)&&this.data.headMuscleFilterIds.some(id=>this.active().has(id))));
    b.onclick=()=>{enableMuscles(false);revealMuscles();this.setMode(kind,kind==='labels');this.controls.close()};mode.append(b);
   }
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Все мышцы головы и основания';all.onclick=()=>{enableMuscles(true);revealMuscles(true);this.masks=true;this.setMode('labels');this.controls.close()};
   const note=document.createElement('p');note.className='annotationHint';note.textContent='Сиреневый цвет — область мышцы на нашей T1; ≈ — ориентировочная позиция. Мелкие мышцы, для которых границы не подтверждены, обозначены точками. Сверено с отдельным атласом лица и шеи. Сагиттальная серия односторонняя.';
   box.append(mode,all,note);
  }
  if(category?.id==='head-soft-tissues'&&this.data.softTissueIds){
   const mode=document.createElement('div');mode.className='cranialNerveModes';
   for(const [name,labels] of [['Цветные поля и подписи',true],['Только точки без полей',false]]){
    const button=document.createElement('button');button.type='button';button.textContent=name;button.onclick=()=>{const selected=[...softTissueIds].filter(id=>this.active().has(id));this.selectHeadSoftTissues(selected.length?selected:[...softTissueIds],labels);this.controls.close()};mode.append(button);
   }
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать все мягкие ткани';all.onclick=()=>{this.selectHeadSoftTissues([...softTissueIds],true);const p={ax:128,cor:76,sag:50}[this.v.series.id];if(p!==undefined)this.v.move(p);this.controls.close()};
   const ref=document.createElement('a');ref.className='groupOpen';ref.textContent='Полный атлас МРТ лица и шеи';ref.href='face-neck-mri.html';
   const glands=document.createElement('a');glands.className='groupOpen';glands.textContent='Слюнные железы · клинический раздел';glands.href='salivary-glands.html';
   const spaces=document.createElement('a');spaces.className='groupOpen';spaces.textContent='Глубокие пространства шеи · клинический раздел';spaces.href='neck-spaces.html';
   const note=document.createElement('p');note.className='annotationHint';note.textContent='Локальные цветные поля жира и верхнего отдела околоушной железы, не полная сегментация. Тонкие фасции и потенциальные пространства — точки ≈. Нижние отделы шеи, поднижнечелюстная и подъязычная железы не дополнены фиктивными метками; смотрите отдельную МРТ лица и шеи. SAG — только срединные/левые срезы. Мышцы и орбитальные структуры переиспользованы.';
   box.append(mode,all,ref,glands,spaces,note);
  }
  if(this.filterPath.includes('head-soft-tissues')&&softTissueGroupFor(parent)){
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать всю группу';all.onclick=()=>{this.selectHeadSoftTissues([parent,...softTissueGroupFor(parent)[3]],true);this.controls.close()};box.append(all);
  }
  if(category?.id==='sellar-anatomy'&&this.data.sellarIds){
   const mode=document.createElement('div');mode.className='cranialNerveModes';
   for(const [name,labels] of [['Цветные поля и подписи',true],['Только точки без полей',false]]){
    const button=document.createElement('button');button.type='button';button.textContent=name;button.onclick=()=>{const selected=[...sellarIds].filter(id=>this.active().has(id));this.selectSellar(selected.length?selected:[...sellarIds],labels);this.controls.close()};mode.append(button);
   }
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать всю селлярную область';all.onclick=()=>{this.selectSellar([...sellarIds],true);const p={ax:89,cor:55,sag:2}[this.v.series.id];if(p!==undefined)this.v.move(p);this.controls.close()};
   const gland=document.createElement('button');gland.className='groupOpen';gland.textContent='Гипофиз крупно · контрольный срез';gland.onclick=()=>{this.selectSellar([6000,6010,6011,6012,6013],true);const p={ax:89,cor:55,sag:2}[this.v.series.id];if(p!==undefined)this.v.move(p);this.v.scale(Math.max(this.v.zoom,2));this.controls.close()};
   const clinical=document.createElement('a');clinical.className='groupOpen';clinical.textContent='Гипофиз · клинический МРТ-раздел';clinical.href='sellar.html';
   const ct=document.createElement('a');ct.className='groupOpen';ct.textContent='КТ · турецкое седло';ct.href='head-ct.html?series=sag-bone&frame=118&structure=556';
   const note=document.createElement('p');note.className='annotationHint';note.textContent='Гипофиз — непарная структура. Локальные поля передней доли и яркого сигнала нейрогипофиза не равны полной сегментации. Слева кавернозная область дополнена точками, справа сохранено существующее поле. Хиазма, нервы, кость и маска цистерны переиспользованы. Для тонких границ и патологии нужна прицельная МРТ; SAG содержит срединные/левые срезы.';
   box.append(mode,all,gland,clinical,ct,note);
  }
  if(this.filterPath.includes('sellar-anatomy')&&sellarGroupFor(parent)){
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать всю группу';all.onclick=()=>{this.selectSellar([parent,...sellarGroupFor(parent)[3]],true);this.controls.close()};box.append(all);
  }
  if(category?.id==='sinonasal'&&this.data.sinonasalIds){
   const mode=document.createElement('div');mode.className='cranialNerveModes';
   for(const [name,labels] of [['Цветные поля и подписи',true],['Только точки без полей',false]]){
    const button=document.createElement('button');button.type='button';button.textContent=name;button.onclick=()=>{const selected=[...sinonasalIds].filter(id=>this.active().has(id));this.selectSinonasal(selected.length?selected:[...sinonasalIds],labels);this.controls.close()};mode.append(button);
   }
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать все пазухи и полость носа';all.onclick=()=>{this.selectSinonasal([...sinonasalIds],true);const p={ax:108,cor:20,sag:9}[this.v.series.id];if(p!==undefined)this.v.move(p);this.controls.close()};
   const ct=document.createElement('a');ct.className='groupOpen';ct.textContent='КТ · костное окно и соустья';ct.href='head-ct.html?series=cor-bone';
   const note=document.createElement('p');note.className='annotationHint';note.textContent='Цветные участки — локальные ориентиры внутри видимого воздушного просвета, не полная сегментация пазух. ≈ — приблизительная точка. Соустья и тонкие стенки сверяйте на КТ; проходимость по общей T1 не определяем. В общем режиме справа — полость носа, слева — детали; пазухи подписаны с обеих сторон. SAG: срединные и левые срезы.';
   box.append(mode,all,ct,note);
  }
  if(this.filterPath.includes('sinonasal')&&sinonasalGroupFor(parent)){
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать всю группу';all.onclick=()=>{this.selectSinonasal([parent,...sinonasalGroupFor(parent)[3]],true);this.controls.close()};box.append(all);
  }
  if(category?.id==='orbits'&&this.data.orbitalIds){
   const mode=document.createElement('div');mode.className='cranialNerveModes';
   for(const [name,labels,fields] of [['Цветные поля и подписи',true,true],['Точки + поля',false,true],['Только точки без полей',false,false]]){
    const button=document.createElement('button');button.type='button';button.textContent=name;button.onclick=()=>{const selected=[...orbitalIds].filter(id=>this.active().has(id));this.selectOrbits(selected.length?selected:[...orbitalIds],labels);this.setMode(labels?'labels':'points',fields);this.controls.close()};mode.append(button);
   }
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Все структуры орбит';all.onclick=()=>{this.selectOrbits([...orbitalIds],true);const p={ax:80,cor:24,sag:28}[this.v.series.id];if(p!==undefined)this.v.move(p);this.controls.close()};
   const ref=document.createElement('button');ref.className='groupOpen';ref.textContent='Контрольные срезы орбит';ref.onclick=()=>{this.selectOrbits([...orbitalIds],true);const p={ax:80,cor:24,sag:28}[this.v.series.id];if(p!==undefined)this.v.move(p);this.controls.close()};
   const ct=document.createElement('a');ct.className='groupOpen';ct.textContent='КТ головы · анатомия стенок';ct.href='head-ct.html?series=cor-bone';
   const note=document.createElement('p');note.className='annotationHint';note.textContent='Справа пациента — общий контур яблока и ориентир жира; слева — детали. При индивидуальном выборе доступны метки обеих сторон. Локальные поля жира не являются полной сегментацией компартментов. ≈ — учебный ориентир. Мышцы и нервы — действующие общие слои. SAG: только левая половина и срединные срезы.';
   box.append(mode,all,ref,ct,note);
  }
  if(this.filterPath.includes('orbits')&&orbitalGroupFor(parent)){
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать всю группу';all.onclick=()=>{this.selectOrbits([parent,...orbitalGroupFor(parent)[3]],true);this.controls.close()};box.append(all);
  }
  if(category?.id==='skull-bones'&&this.data.skullBoneIds){
   const mode=document.createElement('div');mode.className='cranialNerveModes';
   for(const [name,labels] of [['Цветные ориентиры и подписи',true],['Только точки без полей',false]]){
    const button=document.createElement('button');button.type='button';button.textContent=name;button.onclick=()=>{const ids=[...boneIds].filter(id=>this.active().has(id));this.selectBones(ids.length?ids:[...boneIds],labels);this.controls.close()};mode.append(button);
   }
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Все кости подробно';all.onclick=()=>{this.selectBones([...boneIds],true);this.controls.close()};
   const ref=document.createElement('button');ref.className='groupOpen';ref.textContent='Контрольные поля костного мозга';ref.onclick=()=>{this.selectBones([...boneIds],true);const s=this.v.series;const indexes=s.frames.map((f,i)=>this.data.boneFields[f.annotation]?.length?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-this.v.index)-Math.abs(b-this.v.index));if(indexes.length)this.v.move(indexes[0]);this.controls.close()};
   const ct=document.createElement('a');ct.className='groupOpen';ct.textContent='КТ головы · костное окно';ct.href='head-ct.html';
   const note=document.createElement('p');note.className='annotationHint';note.textContent='≈ — ориентир на T1, не точная сегментация кости. При выборе всей кости справа пациента общий ориентир, слева детали; при выборе части — доступные точки обеих сторон. Цветные тонкие полоски только на контрольных срезах в видимом диплоэ; кортикальные пластинки, швы и каналы — точки. Костные границы проверяйте в костном окне КТ. SAG содержит срединные срезы и левую половину.';
   box.append(mode,all,ref,ct,note);
  }
  if(this.filterPath.includes('skull-bones')&&boneGroupFor(parent)){
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать всю группу';all.onclick=()=>{this.selectBones([parent,...boneGroupFor(parent)[3]],true);this.controls.close()};box.append(all);
  }
  if(category?.id==='meninges'&&this.data.meningesIds){
   const mode=document.createElement('div');mode.className='cranialNerveModes';
   for(const [name,labels] of [['Контуры и подписи',true],['Только точки без полей',false]]){
    const button=document.createElement('button');button.type='button';button.textContent=name;
    button.onclick=()=>{const ids=meningesRoots.filter(id=>this.active().has(id));this.selectMeninges(ids.length?ids:meningesRoots,labels);this.controls.close()};mode.append(button);
   }
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Все оболочки подробно';
   all.onclick=()=>{this.selectMeninges(meningesRoots,true);this.controls.close()};
   const reference=document.createElement('button');reference.className='groupOpen';reference.textContent='Контрольные контуры серпа и намёта';
   reference.onclick=()=>{this.selectMeninges([5503,5504],true);const series=this.v.series;const indexes=series.frames.map((f,i)=>this.data.meningealLines[f.annotation]?.length?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-this.v.index)-Math.abs(b-this.v.index));if(indexes.length)this.v.move(indexes[0]);this.controls.close()};
   const cistern=document.createElement('button');cistern.className='groupOpen';cistern.textContent='Перейти к цистернам';
   cistern.onclick=()=>{this.filterPath=['fluid',1001];this.filtersUI()};
   const note=document.createElement('p');note.className='annotationHint';note.textContent='≈ — исходный атласный ориентир, пунктир — проверенный участок серпа или намёта на контрольных срезах. На общей T1 1,5 Т листки не разделяются; эпидуральное и субдуральное пространства потенциальные, без заливки. Цистерны — в существующем разделе. SAG: срединные срезы и левая половина.';
   box.append(mode,all,reference,note,cistern);
  }
  if(category?.id==='white-matter'&&this.data.whiteMatterIds){
   const note=document.createElement('p');note.className='annotationHint';note.textContent='Цветные поля и точки на исходных T1. Пучки — атласные ориентиры, не индивидуальная трактография. Раздельный выбор показывает доступные структуры обеих сторон. Неразличимые волокна — только точки.';
   box.append(note);
  }
  if(this.filterPath.includes('white-matter')&&isWhiteMatterRoot(parent)&&this.data.whiteMatterIds){
   const all=document.createElement('button');all.className='groupOpen';all.textContent='Показать всю группу';
   all.onclick=()=>{this.setFilterEnabled(fs.find(f=>f.id===parent),true,true,true);this.controls.close()};box.append(all);
  }
  if(category?.id==='skull-base' && this.data.skullSpaceIds){
   const showAll=document.createElement('button');showAll.className='groupOpen';showAll.textContent='Все пространства подробно';
   showAll.onclick=()=>{
    this.enableBrainFilters([...skullSpaceIds]);
    this.selected=this.fieldSelection=null;this.on=this.masks=this.markers=this.names=true;this.syncSwitches();
    const series=this.v.series,preferred={ax:90,cor:55,sag:14}[series.id];
    if(!this.data.skullSpaceFields[series.frames[this.v.index].annotation]?.length && preferred!==undefined)this.v.move(preferred);
    this.render();this.controls.close();
   };
   const note=document.createElement('p');note.className='annotationHint';note.textContent='Справа пациента — общие топографические поля ямок, слева — их отдельные области и отверстия. Выбор отдельной структуры показывает доступные метки с обеих сторон. ≈ и пунктир — ориентировочные границы, не сегментация кости. SAG: только срединные срезы и левая половина.';
   box.append(showAll,note);
  }
  if(isSkullSpaceGroup(parent)&&this.data.skullSpaceIds){
   const show=document.createElement('button');show.className='groupOpen';show.textContent='Показать область и её части';show.onclick=()=>{this.setFilterEnabled(fs.find(f=>f.id===parent),true,true);this.controls.close()};box.append(show);
  }
  if(category?.id==='hemispheres' && canCompareFields(this.v.series) && this.data.maskParts?.[4500]){
   const button=document.createElement('button');
   button.className='groupOpen';
   button.textContent='Все доли подробно';
   button.onclick=()=>{
    const active=this.active();
    const ids=new Set(corticalLobes.flatMap(id=>[id,...corticalLobeDetails(fs,id).map(f=>f.id)]));
    for(const id of ids){
     active.add(id);
     this.hiddenStructures.delete(800000+id);
    }
    for(const [id,choice] of this.maskChoices){
     if(ids.has(choice.filter))this.maskChoices.delete(id);
    }
    this.fieldComparison=this.fieldComparisonOverride=true;
    this.selected=this.fieldSelection=null;
    this.on=this.masks=true;
    this.syncSwitches();
    this.render();
    this.controls.close();
   };
   box.append(button);
  }
  if(!majorPath&&(parent===986 || parent===4400) && this.data.maskParts){
   const button=document.createElement('button');button.className='groupOpen';button.textContent='Показать базальные ядра с обеих сторон';
   button.onclick=()=>{const ids=[4223,4421,4422,4423,4424];this.active().delete(4208);setMaskFamily(this.active(),ids,this.data.maskParts);for(const id of ids){this.active().add(id);this.hiddenStructures.delete(800000+id)}this.on=this.masks=this.markers=true;this.syncSwitches();this.render();this.controls.close()};box.append(button);
  }
  if((category?.id==='deep-basal'||[986,4208,4223,4400,4421,4422,4423,4424].includes(parent)) && this.data.maskParts){
   const note=document.createElement('p');note.textContent='Цветные поля — проекция атласа CIT168. Границы хвоста хвостатого ядра и внутреннего сегмента бледного шара ориентировочные. Исходные точки доступны отдельно. Pauli, Nili, Tyszka (2018), DOI 10.1038/sdata.2018.63.';box.append(note);
  }
  if(parent===4208){
   const note=document.createElement('p');
   note.textContent='Скорлупа — насыщенный бирюзовый, наружный сегмент бледного шара — светлее, внутренний — самый светлый. Границы сегментов на T1 ориентировочные.';
   box.append(note);
  }
  if(!parent || ['deep','deep-basal','deep-diencephalon','deep-mesial','cerebellum'].includes(category?.id) || category?.id==='hemispheres' || parent===4200 || parent===4400 || [4204,4441,4442].includes(parent)) addFieldComparison(this,box);
  if(parent===4100){
   const hint=document.createElement('p');hint.textContent='Цветное поле показывает область. Для мелких костных каналов выбирайте исходную точку МРТ и сопоставляйте с костным окном КТ.';box.append(hint);
  }
  if(parent && this.data.structureLinks?.[parent] && this.filters().some(f=>f.id===parent && f.parent===4100)){
   for(const item of this.data.structureLinks[parent]){const link=document.createElement('a');link.href=item.url;link.textContent=item.title;link.className='groupOpen';box.append(link)}
  }
  const palette=this.data.colorLegend?.palettes[parent];
  if(palette){
   const note=document.createElement('p');
   note.textContent=parent===1000
    ? 'Цвет обозначает группу ядер. Название отдельного ядра доступно по точечной метке.'
    : 'Часть затылочных пучков имеет общий цвет. Названия отдельных пучков доступны по точечным меткам.';
   const legend=document.createElement('ul');
   legend.className='colorLegend';
   legend.style.cssText='list-style:none;padding-inline-start:0';
   for(const {name,colors} of palette){
    const row=document.createElement('li');
    const swatch=document.createElement('span');
    swatch.setAttribute('aria-hidden','true');
    swatch.style.cssText='display:inline-block;width:.8em;height:.8em;border-radius:50%;margin-inline-end:.5em';
    swatch.style.backgroundColor='rgb('+colors[0].join(',')+')';
    row.append(swatch,document.createTextNode(name));
    legend.append(row);
   }
   box.append(note,legend);
  }
  if(parent===1011 && this.data.brodmannNote){
   const note=document.createElement('p');note.textContent=this.data.brodmannNote;box.append(note);
  }
  const arterialFields=this.data.arterialFields;
  const arterialCoverage=arterialFields?.coverage[this.v.series.frames[this.v.index].annotation];
  if(parent===1004 && arterialFields){
   const note=document.createElement('p');
   note.append('Цветовые поля ориентировочные. В подписи указана сторона пациента. Дополнение слева совмещено с 3D T1 по атласу ');
   const source=document.createElement('a');
   source.href='https://doi.org/10.1038/s41597-022-01923-0';
   source.textContent='Liu et al. (2023)';
   const license=document.createElement('a');
   license.href='arterial-fields/LICENSE.txt';
   license.textContent='CC BY-SA 4.0';
   note.append(source,' · ',license);
   box.append(note);
  }
  if(parent===4490 && this.data.ventricularFields){
   const note=document.createElement('p');
   note.textContent='Цветом показан различимый просвет на 3D T1. Переходы между отделами боковых желудочков ориентировочные.';
   box.append(note);
  }
  const ventricle=this.data.ventricularFields?.find(field=>field.id===parent);
  if(ventricle){
   const button=document.createElement('button');
   button.className='groupOpen';
   button.textContent='Перейти к срезу';
   button.onclick=()=>{
    const [plane,index]=ventricle.reference;
    if(this.v.series.id!==plane){this.v.select.value=plane;this.v.select.onchange()}
    this.active().add(ventricle.id);
    this.selected=this.fieldSelection=null;
    this.on=this.masks=true;
    this.syncSwitches();
    this.v.move(index);
    this.render();
    this.controls.close();
   };
   box.append(button);
  }
  if(parent===1001 && this.data.cisternCatalog){
   const list=document.createElement('details');list.open=true;
   const summary=document.createElement('summary');summary.textContent='Цистерны · перейти к срезу';list.append(summary);
   for(const item of this.data.cisternCatalog){
    const button=document.createElement('button');button.className='groupOpen';
    const image=document.createElement('img');image.src=item.icon;image.alt='';image.width=image.height=40;button.append(image,document.createTextNode(item.name));
    button.onclick=()=>{
     const plane=item.referencePlane;
     if(this.v.series.id!==plane){this.v.select.value=plane;this.v.select.onchange()}
     this.active().add(1001);this.hiddenStructures.delete(item.structure);this.on=this.masks=this.markers=true;
     this.selected=item.structure;this.syncSwitches();this.v.move(item.frames[plane]);this.render();this.controls.close();
    };list.append(button);
   }
   const references=document.createElement('div');references.innerHTML='<details><summary>Глазодвигательная цистерна</summary><img width="128" height="128" alt="МР-ориентир: Глазодвигательный нерв" src="section-thumbnails/cistern-reference-0.jpg"><p>Область хода III нерва. Ликворная манжета у крыши кавернозного синуса на этом T1 отдельно не очерчена.</p></details><details><summary>Цистерна промежуточного паруса</summary><img width="128" height="128" alt="МР-ориентир: Третий (III) желудочек" src="section-thumbnails/cistern-reference-1.jpg"><p>Ориентир — III желудочек; промежуточный парус лежит над его крышей. Отдельная полость промежуточного паруса на этой серии не подтверждена.</p></details>';list.append(references);box.append(list);
  }
  if(parent===1003&&this.data.icaSegments){const nav=document.createElement('div');nav.className='icaNav';const caption=document.createElement('p');caption.textContent=this.v.series.group==='vascular'?'ВСА C1–C7: выбрать сегмент. ≈ — ручная учебная привязка C3, C5–C7; границы сегментов ориентировочные.':'ВСА: перейти к контрольному срезу. ≈ — ориентировочная учебная метка, не граница сегмента.';nav.append(caption);for(const item of this.data.icaSegments){const matches=[];this.v.series.frames.forEach((f,i)=>{if(this.data.slices[f.annotation]?.points.some(p=>p.structure===item.structure))matches.push(i)});const button=document.createElement('button');button.textContent=(item.approximate?'≈ ':'')+item.segment;button.title=matches.length+(this.v.series.group==='vascular'?' ракурсов':' срезов в этой плоскости');button.disabled=majorPath?!majorBrainTarget(this.data,this.v.series,this.v.index,[1003],item.structure):!matches.length;if(majorPath&&!matches.length&&!button.disabled)button.title='Доступен срез в другой плоскости';button.onclick=()=>{if(majorPath){this.selectMajorPoint(1003,item.structure);return}this.active().add(1003);this.hiddenStructures.delete(item.structure);this.on=this.names=this.markers=true;this.selected=item.structure;this.v.reset();this.v.move(matches[Math.floor(matches.length/2)]);this.render();this.syncSwitches();this.controls.close()};nav.append(button)}box.append(nav)}
  const callosum=fs.find(f=>f.id===4460);
  const callosumParts=this.data.maskParts?.[4469];
  if(parent===callosum?.id && callosumParts){
   const show=document.createElement('button');show.className='groupOpen';
   show.textContent='Показать все четыре части';
   show.onclick=()=>{
    for(const id of [callosum.id,...callosumParts.map(part=>part.filter)])this.active().add(id);
    this.on=this.masks=true;
    this.syncSwitches();
    this.render();
    this.controls.close();
   };
   box.append(show);
  }
  if(!parent){catalogMenu(this,box);shoulderGuide(this,box)}
  const rows=category?category.filters.map(id=>fs.find(f=>f.id===id)).filter(Boolean)
    :parent?children(parent):fs.filter(f=>!f.parent);
  if(!parent && callosum && callosumParts)rows.unshift(callosum);
  for(const f of rows){
   if(this.data.faceUI&&f.id===9320&&!this.check)continue;
   const row=document.createElement('div');row.className='compactGroup';const open=document.createElement('button');open.className='groupOpen';
   if(overview){const glyph=makeBrainMenuIcon(f.id);if(glyph)open.append(glyph);}
   const arterialField=arterialFields?.fields.find(field=>field.id===f.id);
   const color=parent===callosum?.id?callosumParts?.find(part=>part.filter===f.id)?.colors[0]
    : this.data.ventricularFields?.find(field=>field.id===f.id)?.color ?? arterialField?.color;
   if(color){
    const swatch=document.createElement('span');swatch.setAttribute('aria-hidden','true');
    swatch.style.cssText='width:1rem;height:1rem;border-radius:50%;flex:0 0 1rem;margin-inline-end:.5rem';
    swatch.style.backgroundColor='rgb('+color.join(',')+')';
    open.append(swatch);
   }else if(overview && (newOrbitalIds.has(f.id)||sinonasalIds.has(f.id)||newSellarIds.has(f.id)||newSoftTissueIds.has(f.id))){const swatch=document.createElement('span');swatch.style.cssText='width:.8rem;height:.8rem;border-radius:50%;flex:0 0 .8rem;margin-inline-end:.5rem;background:'+f.color;open.append(swatch);
   }else if(overview && newBoneIds.has(f.id)){const swatch=document.createElement('span');swatch.style.cssText='width:.8rem;height:.8rem;border-radius:50%;flex:0 0 .8rem;margin-inline-end:.5rem;background:'+f.color;open.append(swatch);
   }else if(overview && meningesIds.has(f.id)){const swatch=document.createElement('span');swatch.style.cssText='width:.8rem;height:.8rem;border-radius:50%;flex:0 0 .8rem;margin-inline-end:.5rem;background:'+f.color;open.append(swatch);
   }else if(overview && isSkullSpaceGroup(f.id)){const swatch=document.createElement('span');swatch.style.cssText='width:.8rem;height:.8rem;border-radius:50%;flex:0 0 .8rem;margin-inline-end:.5rem;background:'+f.color;open.append(swatch);
   }else if(overview && isHeadMuscleFilter(f.id)){const swatch=document.createElement('span');swatch.style.cssText='width:.8rem;height:.8rem;border-radius:50%;flex:0 0 .8rem;margin-inline-end:.5rem;background:#CF9BFF';open.append(swatch);
   }else if(overview && isNerveFilter(f.id)){const swatch=document.createElement('span');swatch.style.cssText='width:.8rem;height:.8rem;border-radius:50%;flex:0 0 .8rem;margin-inline-end:.5rem;background:#FFE34B';open.append(swatch);
   }else if(f.atlasIcon){open.append(makeBrainMenuIcon(f.atlasIcon));
   }else if(f.menuGlyph){
    open.append(anatomyGlyph19(f.menuGlyph,f.name));
   }else if(!overview&&['foot-mri','wrist-mri','hand-mri','shoulder-mri','knee-mri','male-pelvis-mri','female-pelvis-mri','orbits-anatomy','breast-mri'].includes(document.body.dataset.module)){
    const glyph=anatomyGlyph19(anatomyIconKey(f,this.v.series.module),f.name);
    glyph.style.cssText='display:block;flex:0 0 27px;width:27px;height:27px;margin-inline-end:6px';
    open.append(glyph);
   }else if(!overview){
    const im=document.createElement('img');im.src=anatomyGroupIcon(f,this.v.series.module);
    im.alt='';im.width=40;im.height=40;im.decoding='async';open.append(im);
   }
   const title=document.createElement('span');title.textContent=overview&&f.id===976?'Общий цветной слой':majorPath?majorBrainLabel(f.id,f.name):f.name;if(arterialField){
    const sides=arterialCoverage?.[f.id];
    if(sides===1 || sides===2)title.append(sides===1?' · справа':' · слева');
   }
   if(this.filterPath.includes('white-matter')&&f.whiteTract){const mode=document.createElement('small');mode.textContent=whiteMatterHasMask(f.id)?' · поле':' · точки';title.append(mode);}
   open.append(title);
   const corticalLobe=overview && corticalLobes.includes(f.id);
   const whiteLeaf=this.filterPath.includes('white-matter')&&whiteMatterIds.has(f.id)&&!children(f.id).length;
   const softLeaf=this.filterPath.includes('head-soft-tissues')&&softTissueIds.has(f.id)&&!softTissueGroupFor(f.id);
   const sellarLeaf=this.filterPath.includes('sellar-anatomy')&&sellarIds.has(f.id)&&!sellarGroupFor(f.id);
   const sinusLeaf=this.filterPath.includes('sinonasal')&&sinonasalIds.has(f.id)&&!sinonasalGroupFor(f.id);
   const orbitLeaf=this.filterPath.includes('orbits')&&orbitalIds.has(f.id)&&!orbitalGroupFor(f.id);
   const boneLeaf=this.filterPath.includes('skull-bones')&&boneIds.has(f.id)&&!boneGroupFor(f.id);
   const detail=!softLeaf && !sellarLeaf && !sinusLeaf && !orbitLeaf && !boneLeaf && !meningesIds.has(f.id) && !whiteLeaf && !corticalLobe && (!skullSpaceIds.has(f.id)||isSkullSpaceGroup(f.id)) && (children(f.id).length>0 || structures.has(f.id) ||
    [4441,4442,1001,1003,1011,1012,1000].includes(f.id) ||
    this.data.ventricularFields?.some(field=>field.id===f.id) || this.data.structureLinks?.[f.id]?.length);
   if(!overview || detail){
    const chevron=document.createElement('span');chevron.className='chevron';chevron.textContent='›';
    open.append(chevron);
    open.onclick=()=>{if(isSkullSpaceGroup(f.id)||this.filterPath.includes('white-matter')&&isWhiteMatterRoot(f.id))this.setFilterEnabled(f,true,true);this.filterPath.push(f.id);this.filtersUI()};
   }
   const input=document.createElement('input');input.type='checkbox';input.setAttribute('role','switch');input.setAttribute('aria-label',majorPath?majorBrainLabel(f.id,f.name):f.name);const ids=[f.id,...this.filterDescendants(f.id,overview).map(x=>x.id)];
   const compositeParts=overview?this.data.maskParts?.[976]?.filter(part=>!part.suppressed).map(part=>part.filter):null;
   const active=this.active();
   const arterialGroup=f.id===1004 && arterialFields;
   const relevantIds=arterialGroup||this.data.faceUI&&ids.length>1?ids.slice(1):ids;
   const groupEnabled=(arterialGroup || arterialField) && active.has(1004);
   const selected=relevantIds.filter(id=>groupEnabled || active.has(id)
    || (active.has(976)&&compositeParts?.includes(id))).length;
   input.checked=selected===relevantIds.length;input.indeterminate=selected>0&&selected<relevantIds.length;
   input.onchange=()=>this.setFilterEnabled(f,input.checked,overview);
   if(overview && !detail)open.onclick=()=>{this.setFilterEnabled(f,majorPath||softLeaf||sellarLeaf||sinusLeaf||orbitLeaf||boneLeaf||meningesIds.has(f.id)||whiteLeaf||skullSpaceGroupFor(f.id)&&active.has(skullSpaceGroupFor(f.id))?true:!input.checked,overview);if(majorPath||softLeaf||sellarLeaf||sinusLeaf||orbitLeaf||boneLeaf||meningesIds.has(f.id)||skullSpaceIds.has(f.id)||whiteLeaf)this.controls.close()};
   row.append(open,input);
   box.append(row);
  }
  if(parent && !category && !(parent===1004 && arterialFields)){
   const sourceEntries=majorPath?sourceStructureEntries(this.data,parent):(structures.get(parent)||new Map());
   const entries=[...sourceEntries].sort((a,b)=>{const order=id=>this.data.icaSegments?.findIndex(s=>s.structure===id)??-1;const x=order(a[0]),y=order(b[0]);return x>=0||y>=0?(x<0?99:x)-(y<0?99:y):a[1].localeCompare(b[1],'ru')});
   const groups=majorPath?groupMajorPoints(parent,entries):[{name:null,entries}];
   for(const group of groups){
    if(group.name){const heading=document.createElement('h4');heading.className='majorPointHeading';heading.textContent=group.name;box.append(heading);}
    for(const [id,name]of group.entries){
     const label=document.createElement(majorPath||this.data.wristLandmarks?'div':'label');label.className='individualRow';const check=document.createElement('input');check.type='checkbox';check.setAttribute('aria-label',name);check.checked=this.active().has(parent)&&!this.hiddenStructures.has(id);
     check.onchange=()=>{
      if(check.checked){if(!this.active().has(parent))for(const [sid]of entries)this.hiddenStructures.add(sid);this.active().add(parent);this.hiddenStructures.delete(id);
       if(majorPath){this.on=this.markers=true;this.selected=id;this.fieldSelection=null;this.syncSwitches();const target=majorBrainTarget(this.data,this.v.series,this.v.index,[parent],id);if(target){if(target.series!==this.v.series){this.v.select.value=target.series.id;this.v.select.onchange()}if(target.index!==this.v.index)this.v.move(target.index);}}
      }else this.hiddenStructures.add(id);this.render();
     };
     if(majorPath){const jump=document.createElement('button');jump.type='button';jump.className='groupOpen majorPointJump';jump.textContent=name;jump.onclick=()=>this.selectMajorPoint(parent,id);label.append(check,jump);}
     else if(this.data.wristLandmarks)label.append(check,wristStructureButton(this,id,name));
     else label.append(check,document.createTextNode(name));
     box.append(label);
    }
   }
   if(!entries.length&&!children(parent).length){const note=document.createElement('p');note.textContent=fs.find(f=>f.id===parent)?.maskOnly?'На срезах этой области отображается цветная маска.':'В этой серии структур группы нет.';box.append(note)}
  }
 }
 search(){if(this.data.catalog)return catalogSearch(this);const q=normalizeSearch(this.controls.querySelector('.search').value.trim()),box=this.controls.querySelector('.searchResults');box.replaceChildren();
  if(this.v.series.module==='brain3dmri' && this.data.searchSeries){
   return searchBrain(this,this.controls.querySelector('.search').value,box,brainAnatomyGroups);
  }
  if(q.length<2)return;
  const callosum=this.filters().find(f=>f.id===4460);
  if(callosum && this.data.maskParts?.[4469] && this.filters().some(f=>(f.id===callosum.id||f.parent===callosum.id)&&normalizeSearch(f.name).includes(q))){
   const button=document.createElement('button');button.textContent='Мозолистое тело · цветные поля';
   button.onclick=()=>{this.filterPath=this.data.interactiveFields?['deep',callosum.id]:[callosum.id];box.replaceChildren();this.controls.querySelector('.search').value='';this.filtersUI()};
   box.append(button);
  }
  const found=new Map();for(let i=0;i<this.v.series.frames.length;i++){const a=this.slice(this.v.series.frames[i]);for(const p of [...(a?.points||[]),...(a?.regions||[])])if(normalizeSearch(p.name+' '+(this.data.searchAliases?.[p.structure]||'')).includes(q)&&!found.has(p.structure))found.set(p.structure,{...p,index:i})}for(const p of [...found.values()].slice(0,40)){const b=document.createElement('button');b.textContent=p.name+' · кадр '+(p.index+1);b.onclick=()=>{this.active().add(p.filter);this.hiddenStructures.delete(p.structure);if(this.data.faceUI){this.on=this.markers=true;this.syncSwitches()}this.selected=p.structure;this.v.move(p.index);this.render();this.filtersUI();this.controls.close()};box.append(b)}if(!box.childElementCount)box.textContent='В этой серии не найдено.'}
 transform(){this.scene.style.transform=this.v.img.style.transform;this.scene.style.filter=this.v.img.style.filter;this.drawOverlay()}
 drawOverlay(){
  if(!this.overlay)return;const v=this.v,f=this.displayedFrame;if(!f)return;let a=this.slice(f,this.displayedSeries||v.series);this.overlay.dataset.frame=f.src;const w=v.stage.clientWidth||360,h=v.stage.clientHeight||500;
  this.overlay.replaceChildren();this.overlay.setAttribute('viewBox',`0 0 ${w} ${h}`);this.overlay.hidden=!this.on;this.overlay.style.display=this.on?'block':'none';this.labelPager.hidden=true;
  if(this.data.biceps?.draw(this,this.displayedSeries||v.series,f,w,h))return;
  drawTraining(this,this.displayedSeries||v.series,f,w,h);if(!this.on){this.popup.hidden=true;this.info.textContent='';return;}
  drawPerianalOrientation(this.overlay,this.data,this.displayedSeries||v.series,f,v,w,h);
  const compare=this.fieldComparison && this.data.interactiveFields && canCompareFields(this.displayedSeries||v.series);const fieldFilters=this.filters();const active=compare?compareFieldSelection(this.active()):this.active(),seen=new Set();const atlasLabels=new Set(this.masks?(a?.points||[]).filter(p=>p.atlasLabel).map(p=>p.structure):[]);
  if(this.data.skullSpaceFields)drawSkullBaseSpaces(this,f,v,w,h);
  if(this.data.meningealLines)drawMeningealLines(this,f,v,w,h);
  if(this.data.boneFields)drawBoneFields(this,f,v,w,h);
  if(this.data.headSoftTissueFields)drawHeadSoftTissueFields(this,f,v,w,h);
  if(this.data.sellarFields)drawSellarFields(this,f,v,w,h);
  if(this.data.sinonasalFields)drawSinonasalFields(this,f,v,w,h);
  if(this.data.orbitalFields)drawOrbitalFields(this,f,v,w,h);
  if(this.data.headMuscleFields)drawHeadMuscleFields(this,f,v,w,h);
  if(this.data.cranialNerveFields)drawCranialNerveFields(this,f,v,w,h);
  if(this.data.bursaMenu&&a){
   const keep=p=>!this.bursaeOnly||p.filter===this.data.bursaMenu.filter;
   const regions=(a.regions||[]).filter(keep);
   const covered=new Set(this.masks?regions.filter(r=>r.kind==='bursa').map(r=>r.structure):[]);
   a={...a,regions,points:a.points.filter(p=>keep(p)&&!covered.has(p.structure))};
  }
  const pts=(a?.points||[]).filter(p=>{if(p.nerveTrajectory&&this.names)return false;if(p.structure===6340&&active.has(4917)&&p.filter!==4917)return false;if([6811,6813].includes(p.structure)&&active.has(4901)&&p.filter!==4901)return false;if(p.structure===6342&&active.has(4918)&&p.filter!==4918)return false;if((!active.has(p.filter) && !(active.has(1012)&&this.data.whiteMatterIds&&p.filter>=6886&&p.filter<=6899) && !(p.filter===1004 && this.data.arterialFields && active.has(p.structure))) || this.hiddenStructures.has(p.structure))return false;if(compare&&p.filter>=4600&&p.filter<4800&&!this.active().has(p.filter))return false;if(!boneDetailVisible(p,f,active)||!orbitMarkerVisible(p,f,active,a?.points??[],this.hiddenStructures)||!sinonasalPointVisible(p,active,f)||!sellarPointVisible(p,active,f)||!softTissueDetailVisible(p.filter,p.x,p.y,f,active))return false;if(skullSpaceGroupFor(p.filter)&&!skullDetailVisible(p.filter,active,f,p.x,p.y))return false;if(compare&&p.structure!==this.selected&&!fieldPointVisible(p,f,fieldFilters,active))return false;if(p.filter===1011 && (p.atlasLabel?!this.masks:atlasLabels.has(p.structure)))return false;const key=p.structure+'|'+p.x+'|'+p.y;if(seen.has(key))return false;seen.add(key);return true}).map(p=>paintPoint(p.filter===1004 && this.data.arterialFields
   ? {...p,name:arterialPointName(p,f)} : p,this.filters())),allVisible=distinctReviewPoints(visiblePoints(pts,f,v,w,h),this.selected),
   visible=this.data.temporalUI?.shown(this,allVisible)??allVisible;
  visible.push(...drawRegions(this.overlay,(a?.regions||[]).filter(r=>(r.lineMarker?this.markers:(this.names||this.data.masksInPoints)&&this.masks)&&this.active().has(r.filter)&&!this.hiddenStructures.has(r.structure)).map(normalizeRegion),f,v,w,h,this.selected));
  if(this.lastFrame!==f.annotation){this.lastFrame=f.annotation;this.labelPage=0;this.fieldSelection=null}
  const pending=this.pendingPosition;
  if(pending&&this.displayedSeries?.id===pending.series&&this.displayedIndex===pending.index){
   this.labelPage=pending.page||0;
   if(pending.field!=null)this.fieldSelection=this.fieldHits?.metadata?.[pending.field]??null;
   this.pendingPosition=null;
  }
  this.textMeasure??=document.createElement('canvas').getContext('2d');this.textMeasure.font='12px sans-serif';
  // Three posterior elbow ribbons can otherwise put the last caption behind the detail card.
  const elbowBursae=this.bursaeOnly&&this.data.bursaMenu?.filter===1198;
  if(elbowBursae&&w>540)for(const p of visible){
   if(p.structure===2390)p.name='≈ Двуглаволучевая';
   if(p.structure===2389)p.name='≈ Под сухожилием';
  }
  const labelHeight=elbowBursae&&visible.length>2&&visible.some(p=>p.structure===this.selected)
   ?Math.floor(h*.72)-6:h;
  const captions=wristLabels(this,visible).map(p=>p.approximate&&!/^≈/.test(p.name)?{...p,name:'≈ '+p.name}:p);
  const layout=screenLayout(captions,w,labelHeight,this.labelPage,this.selected,t=>this.textMeasure.measureText(t).width);this.labelPage=layout.page;this.totalPages=layout.pages;
  const labelWidth=layout.labelWidth,font=12;
  if(this.names)for(const p of layout.labels.filter(p=>!p.requiresFilter)){const g=svgEl('g',{'data-structure':p.structure,tabindex:0,role:'button','aria-label':p.name});const tx=p.side?w-8:8,edge=p.side?w-labelWidth-8:labelWidth+8;
   g.append(svgEl('polyline',{points:`${p.sx},${p.sy} ${edge},${p.ly}`,fill:'none',stroke:p.color,'stroke-width':p.structure===this.selected?2:1,opacity:.85,'stroke-dasharray':p.approximate?'4 3':'none'}));
   const lines=p.lines,bh=p.bh,top=p.ly-bh/2;
   this.textMeasure??=document.createElement('canvas').getContext('2d');this.textMeasure.font=font+'px sans-serif';const textWidth=Math.max(...lines.map(line=>this.textMeasure.measureText(line).width));
   g.append(svgEl('rect',{class:'labelBackdrop',x:p.side?tx-textWidth-3:tx-3,y:top+2,width:textWidth+6,height:lines.length*15+4,rx:3,fill:'#07141c','fill-opacity':p.structure===this.selected?.94:.76,stroke:p.structure===this.selected?'#fff':'none','pointer-events':'none'}));
   const text=svgEl('text',{x:tx,y:top+15,fill:p.color,'text-anchor':p.side?'end':'start','font-size':font,'font-family':'sans-serif',stroke:'#000','stroke-width':.7,'stroke-linejoin':'round','paint-order':'stroke'});
   lines.forEach((line,i)=>{const t=svgEl('tspan',{x:tx,dy:i?15:0});t.textContent=line;text.append(t)});g.append(text);g.onkeydown=e=>{if(e.key==='Enter'){this.selected=p.structure;this.drawOverlay()}};this.overlay.append(g);
  }
  const numberPositions=numberPlacements(visible.filter(p=>this.data.numberedStructures?.[p.structure]),w,h);if(this.markers)for(const p of visible.filter(p=>!p.region)){const g=svgEl('g',{'data-structure':p.structure,'aria-label':p.fullName||p.name});const number=this.data.numberedStructures?.[p.structure];if(number){const pos=numberPositions.get(p.structure);g.classList.add('segmentNumber');g.append(svgEl('line',{x1:p.sx,y1:p.sy,x2:pos.x,y2:pos.y,stroke:p.color,'stroke-width':1}),...marker(svgEl,p,p.structure===this.selected));g.append(svgEl('rect',{x:pos.x-(number.length>3?29:23),y:pos.y-11,width:number.length>3?58:46,height:22,rx:5,fill:'#071014','fill-opacity':.72,stroke:p.color,'stroke-width':1}));const text=svgEl('text',{x:pos.x,y:pos.y+5,'text-anchor':'middle','font-size':14,'font-weight':700,'font-family':'sans-serif',fill:p.color});text.textContent=(p.approximate?'≈':'')+number;g.append(text);this.overlay.append(g);continue}g.append(...marker(svgEl,p,p.structure===this.selected));this.overlay.append(g)}
  this.labelPager.hidden=!this.names||(layout.pages<=1&&!layout.labels.some(p=>p.requiresFilter));this.labelPager.textContent=layout.labels.some(p=>p.requiresFilter)?'Плотная разметка · выберите группы в «Анатомии»':`Подписи ${layout.page+1}/${layout.pages} · ещё ›`;
  const selected=this.fieldSelection || visible.find(p=>p.structure===this.selected);
  this.popup.hidden=!selected;
  if(selected){
   const title=document.createElement('strong');
   title.textContent=(selected.approximate?'≈ ':'')+(selected.fullName||selected.name).replace(/^≈\s*/,'');
   title.style.color=selected.color||'';
   this.popupText.replaceChildren(title);
   const detail=selected.segmentNote||this.data.structureNotes?.[selected.structure];
   const origin=selected.approximate?'≈ Учебный ориентир ожидаемого хода или прикрепления.':'Исходная метка атласа.';
   const paragraphs=this.data.wristLandmarks
    ? [origin,detail].filter(Boolean)
    : [detail||(categories[selected.category]?.name||'Цветная область')+' · '+(selected.approximate?'Ориентировочная учебная метка.':'Исходная метка атласа.')];
   for(const text of paragraphs){
    const note=document.createElement('p');
    note.textContent=text;
    this.popupText.append(note);
   }
   for(const link of this.data.structureLinks?.[selected.structure]||[]){
    const a=document.createElement('a');a.href=link.url;a.textContent=link.title;a.style.display='block';this.popupText.append(a);
   }
   this.data.temporalUI?.related(this,selected,visible);
   this.popup.style.borderColor=selected.color}
  this.info.textContent=this.names?`В области: ${visible.filter(p=>!p.region).length} точек${visible.some(p=>p.region)?" · "+visible.filter(p=>p.region).length+" лент":""} · ${layout.total} структур`:'';
 }
 render(sliceOnly=false){
  const v=this.v,series=v.series,f=series.frames[v.index],a=this.slice(f);if(this.module!==v.series.module){this.module=v.series.module;this.filtersUI();this.controls.querySelector('.search').value='';this.controls.querySelector('.searchResults').replaceChildren();this.selected=null}
  if(!sliceOnly){
  v.stage.style.touchAction='none';this.updateModeButtons();syncBlocks(this);this.persist();v.img.style.visibility='hidden';this.scene.style.display='block';v.stage.classList.toggle('annotated',this.on);
  }
  const interactive=this.data.interactiveFields && !f.crop;
  const compare=interactive && this.fieldComparison && canCompareFields(series);
  const {active,forSlice:masksFor}=brainRasterPlan(this.data,this.active(),{interactive,compare,showMasks:!this.lhbt?.enabled&&this.on&&(this.names||this.data.masksInPoints)&&this.masks,maskChoices:this.maskChoices,hidden:this.hiddenStructures});
  this.refreshFace?.();
  const masks=this.data.faceUI?(this.on&&this.masks?[{src:f.field}]:[]):masksFor(a);
  const fieldKey=interactive&&masks.length?[...active].sort((a,b)=>a-b).join(',')+'|':'';
  const key=(v.tissueLayer?'layers'+v.tissueLayer.serial+'|':'')+fieldKey+(compare?'compare|':'')+f.src+(f.crop?'|crop:'+f.crop.join(','):'')+'|'+masks.map(m=>(m.cacheKey||m.src)+(m.onlyStructures?':'+[...m.onlyStructures].join(','):'')).join('|');
  const ready=()=>{
   delete v.stage.dataset.rasterError;
   v.el.querySelector('.failed').hidden=true;
  };
  if(key===this.rasterKey){ready();this.frameLoader.version++;this.displayedIndex=v.index;this.displayedFrame=f;this.displayedSeries=series;v.nodalFrameChanged?.();this.transform();refreshBrainLayerControls(this);return}
  const index=v.index,previous=series===this.displayedSeries?this.displayedIndex:index;
  const direction=index<previous?-1:1;
  const cache=interactive&&this.data.searchSeries?(this.brainFieldCache??=new BrainFieldCache()):null;
  const cached=cache?.get(key);
  this.frameLoader.run(()=>Promise.all([decodedImage(f.src),...(cached?[]:masks.map(m=>decodedImage(m.src)))]),images=>{
   if(v.series!==series || v.series.frames[v.index]!==f)return;
   const layers=images.slice(1).map((image,i)=>{
    const mask=masks[i];
    const opacity=brainRasterOpacity(mask,this.data);
    const layer=mask.parts ? drawMaskSubset(image,{...mask,asPixels:interactive,strictPalette:interactive && mask.filter===976}) : (this.data.maskTransform?.(image,a)||image);
    return {mask,image:layer,opacity};
   });
   const fields=cached||(interactive && layers.length?composeFields(layers,this.data,f,compare,active,this.filters(),a?.points||[]):null);
   if(!cached)cache?.set(key,fields);
   const ctx=this.scene.getContext('2d');
   ctx.setTransform(2,0,0,2,0,0);
   ctx.clearRect(0,0,this.scene.width/2,this.scene.height/2);
   ctx.globalAlpha=1;
   const iw=400,ih=iw*f.height/f.width,ix=(700-iw)/2,iy=(760-ih)/2;
   if(f.crop){const [x0,y0,x1,y1]=f.crop;ctx.drawImage(images[0],x0,y0,x1-x0,y1-y0,ix,iy,iw,ih)}
   else ctx.drawImage(images[0],ix,iy,iw,ih);
   if(fields)ctx.drawImage(fields.canvas,ix,iy,iw,ih);
   else for(const {image,opacity} of layers){
    ctx.globalAlpha=opacity;ctx.drawImage(image,ix,iy,iw,ih);
   }
   v.tissueLayer?.paint(ctx,[ix,iy,iw,ih],series.id,f,a?.points);
   this.fieldHits=fields;
   this.fieldSelection=null;
   this.rasterKey=key;this.displayedFrame=f;this.displayedIndex=index;this.displayedSeries=series;v.nodalFrameChanged?.();ready();this.transform();refreshBrainLayerControls(this);
   for(const offset of [direction,-direction]){
    const next=v.neighborFrame?v.neighborFrame(offset):series.frames[index+offset];
    if(!next)continue;
    decodedImage(next.src).catch(()=>{});
    if(interactive && offset===direction){
     const upcoming=masksFor(this.slice(next,series));
     for(const mask of upcoming.slice(0,8))decodedImage(mask.src).catch(()=>{});
    }
   }
  },()=>{
   if(v.series!==series||v.series.frames[v.index]!==f)return;
   // Do not display a previous raster, label or colour field under a new frame number.
   v.stage.dataset.rasterError='1';
   this.rasterKey=null;this.displayedFrame=null;this.fieldHits=null;
   this.info.textContent='';
   v.el.querySelector('.failed').hidden=false;
  });
 }
}
