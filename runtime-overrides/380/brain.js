import {withHeadSoftTissues} from './head-soft-tissue-menu.js';
import {withSellar} from './sellar-anatomy-menu.js';
import {withSinonasal} from './sinonasal-menu.js';
import {withOrbits} from './orbits-menu.js';
import {withSkullBones} from './skull-bones-menu.js';
import {withMeningesMenu} from './meninges-menu.js';
import {withWhiteMatterMenu} from './white-matter-menu.js';
import {withSkullBaseSpaces} from './skull-base-spaces.js';
import {withHeadMuscles} from './head-muscles.js';
import {withCranialNerves} from './cranial-nerves.js';
import {setFieldOrientation} from './field-interaction.js';
import {setupViewerPage,fitZoom,iconMarkup,applySeriesFit,fitViewer,watchViewerSize} from './viewer-ui.js';
import {SliceGestures} from './brain-gestures.js';
import {AnnotationLayer} from './brain-labels.js';
import {limbicCortex} from './gyrus-menu.js';
setupViewerPage();
const $=s=>document.querySelector(s), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let data,annotationData,regionalAnnotations,group=['contrast','vascular'].includes(new URLSearchParams(location.search).get('set'))?new URLSearchParams(location.search).get('set'):'multiplanar',panels=[];
let saveTimer;
function save(){clearTimeout(saveTimer);try{localStorage.setItem('brain-view-v1',JSON.stringify({group,ids:panels.map(p=>p.series.id),indices:panels.map(p=>p.index)}))}catch{}}
window.addEventListener('pagehide',save);
class Viewer{
 constructor(series,index=0){
  this.series=series;this.index=clamp(index,0,series.frames.length-1);this.zoom=1;this.x=0;this.y=0;this.rotation=0;this.flipX=1;this.flipY=1;this.points=new Map();
  this.el=document.createElement('section');this.el.className='panel';
  this.el.innerHTML='<div class="panelHead"><span>СЕРИЯ</span><select aria-label="Выбор серии"></select></div><div class="stage"><img alt="МРТ головного мозга" draggable="false"><span class="status"></span><span class="failed" hidden>Не удалось загрузить кадр</span></div><div class="controls"><div class="paging"><button class="prev" aria-label="Предыдущий кадр">‹</button><input class="slice" type="range" min="0" step="1" aria-label="Номер кадра"><button class="next" aria-label="Следующий кадр">›</button></div><div class="pageCount" aria-live="polite"></div><div class="displayControls"><label>Яркость<input class="bright" type="range" min="50" max="180" value="100"></label><label>Контраст<input class="ct" type="range" min="50" max="200" value="100"></label></div><div class="zoomBar"><button class="minus" aria-label="Уменьшить">−</button><button class="fit">100% · вписать</button><button class="plus" aria-label="Увеличить">+</button></div></div>';
  const q=s=>this.el.querySelector(s);this.img=q('img');this.stage=q('.stage');this.range=q('.slice');this.select=q('select');
  for(const s of data.series.filter(s=>s.group===group)){const o=document.createElement('option');o.value=s.id;o.textContent=s.title;this.select.append(o)}this.select.value=series.id;
  this.select.onchange=()=>{this.cancelSliceRender();this.series=data.series.find(s=>s.id===this.select.value);this.index=clamp(this.index,0,this.series.frames.length-1);this.reset();this.render();save()};
  q('.prev').onclick=()=>this.move(this.index-1);q('.next').onclick=()=>this.move(this.index+1);this.range.oninput=()=>this.move(+this.range.value);
  q('.bright').oninput=q('.ct').oninput=()=>{this.img.style.filter=`brightness(${q('.bright').value}%) contrast(${q('.ct').value}%)`;this.ann?.transform()};
  q('.minus').onclick=()=>this.scale(this.zoom/1.3);q('.plus').onclick=()=>this.scale(this.zoom*1.3);q('.fit').onclick=()=>this.reset();
  this.img.onerror=()=>{q('.failed').hidden=false};this.img.onload=()=>{q('.failed').hidden=true};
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
 toggleZoom(){const base=fitZoom(this);if(this.zoom>base*1.1)this.reset();else this.scale(base*1.65)}
 distance(){const [a,b]=[...this.points.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 transform(){this.stage.style.touchAction='none';const maxX=this.stage.clientWidth*(this.zoom-1)/2,maxY=this.stage.clientHeight*(this.zoom-1)/2;this.x=clamp(this.x,-maxX,maxX);this.y=clamp(this.y,-maxY,maxY);this.img.style.transform=`translate(${this.x}px,${this.y}px) scale(${this.zoom}) rotate(${this.rotation}deg) scale(${this.flipX},${this.flipY})`;this.el.querySelector('.fit').textContent='↺ '+Math.round(this.zoom/fitZoom(this)*100)+'%';this.el.querySelector('.fit').setAttribute('aria-label','Сбросить масштаб');this.ann?.transform()}
 scale(z){this.zoom=clamp(z,1,5);this.transform()}
 reset(){this.rotation=0;this.flipX=this.flipY=1;fitViewer(this);this.el.querySelector('.bright').value=this.el.querySelector('.ct').value=100;this.img.style.filter='none';this.transform()}
 cancelSliceRender(){
  if(this.sliceRenderId===undefined)return;
  cancelAnimationFrame(this.sliceRenderId);
  this.sliceRenderId=undefined;
 }
 move(i,sync=true){
  const next=clamp(i,0,this.series.frames.length-1);
  if(next!==this.index){
   this.index=next;
   if(this.sliceRenderId===undefined)this.sliceRenderId=requestAnimationFrame(()=>{
    this.sliceRenderId=undefined;
    this.render(true);
   });
   clearTimeout(saveTimer);
   saveTimer=setTimeout(save,200);
  }
  if(sync&&group==='contrast'&&$('#link').checked)for(const p of panels)if(p!==this)p.move(this.index,false);
 }
 render(sliceOnly=false){const n=this.series.frames.length;if(!this.ann)this.img.src=this.series.frames[this.index].src;this.img.alt=`${this.series.title}, кадр ${this.index+1} из ${n}`;this.range.max=n-1;this.range.value=this.index;this.el.querySelector('.status').textContent=this.series.plane;this.el.querySelector('.pageCount').textContent=`${group==='vascular'?'Ракурс':'Кадр'} ${this.index+1} / ${n}`;this.el.querySelector('.prev').disabled=this.index===0;this.el.querySelector('.next').disabled=this.index===n-1;this.ann?.render(sliceOnly);if(!sliceOnly)this.transform();}
}
function build(restore){
 const ss=data.series.filter(s=>s.group===group),count=$('#compare').checked?2:1;for(const p of panels){p.cancelSliceRender();p.ann.frameLoader.version++;p.sizeObserver?.disconnect();p.setFullscreen(false)}panels=[];$('#viewers').replaceChildren();$('#viewers').classList.toggle('compare',count===2);
 for(let i=0;i<count;i++){const series=ss.find(s=>s.id===restore?.ids?.[i])||ss[i===1?(group==='contrast'?3:1):0];const p=new Viewer(series,restore?.indices?.[i]??(group==='vascular'?0:Math.floor(series.frames.length/2)));panels.push(p);$('#viewers').append(p.el);const anatomy=group==='multiplanar'?regionalAnnotations:annotationData;
  const panelStorageKey=group==='multiplanar'&&i===1?'brain-anatomy-v2-secondary':undefined;
  p.ann=new AnnotationLayer(p,anatomy,panelStorageKey);p.reset();watchViewerSize(p)}
 $('#vascular').setAttribute('aria-pressed',group==='vascular');$('#multi').setAttribute('aria-pressed',group==='multiplanar');$('#contrast').setAttribute('aria-pressed',group==='contrast');$('#linkLabel').hidden=!(count===2&&group==='contrast');if(group!=='contrast')$('#link').checked=false;
 $('#summary').textContent=group==='vascular'?'8 готовых 3D-ракурсов · артерии, вены и синусы. Листай ракурсы жестом; масштаб доступен двумя пальцами.':group==='multiplanar'?'353 кадра · аксиальная, коронарная и сагиттальная плоскости.':'144 кадра · T1, T1 Гадолиний, T2, T2*, FLAIR и DWI. Названия из базы атласа.';save();
}
$('#vascular').onclick=()=>{group='vascular';build()};$('#multi').onclick=()=>{group='multiplanar';build()};$('#contrast').onclick=()=>{group='contrast';build()};
$('#compare').onchange=()=>build({ids:panels.map(p=>p.series.id),indices:panels.map(p=>p.index)});
$('#link').onchange=()=>{if($('#link').checked&&panels[0])panels[0].move(panels[0].index)};$('#reset').onclick=()=>panels.forEach(p=>p.reset());
// Correct only atlas-generated points affected by the reviewed T1 contours.
const reviewedPointEdits = {
 201321807: [288, 288],
 1600132481: [264, 310],
 1600132491: [265, 310],
 1600132501: null,
 1600132520: [226, 380],
 1600132530: [228, 387],
 1600132531: [281, 357],
 1600132540: [227, 388],
 1600132550: [230, 398],
 1600132570: [225, 397],
 1600132580: [224, 401],
 1600133641: null,
 1600133651: null,
 1600133661: [270, 377],
 1600133671: null,
 1600133681: [208, 392],
 1600133691: [276, 399],
 1600133880: [225, 371],
 1600133890: [226, 373],
 1600133900: [226, 376],
 1600133930: [225, 387],
 1600134501: null,
 1600134502: null,
 1600134511: null,
 1600134521: null,
 1600134531: null,
 1600134541: null,
 1600134551: null,
 1600134561: null,
 1600134571: null,
 1600134581: [223, 294],
 1600134590: [270, 298],
 1600134591: [228, 308],
 1600134601: [265, 334],
 950132270: null,
 950132280: null,
 950132290: null,
 950132291: null,
 950133492: null,
 950133502: null,
 950133512: null,
 950133513: null,
 950133523: [177, 336],
 950133550: null,
 950133551: null,
 950133560: null,
 950133561: null,
 950133570: [169, 363],
 950133571: [319, 368],
 950133673: [317, 320],
 950134590: [298, 254],
 950134600: [299, 254],
 950134610: [296, 256],
 950134620: [295, 255],
 950134632: [206, 272],
 950134642: [203, 271],
 950134840: null,
};
const mesialFieldNote = 'Проекция Harvard–Oxford уточнена по исходной 3D T1. Видимый ликвор вдоль височного рога и цистерн исключён. Граница головки гиппокампа с миндалевидным телом ориентировочная.';

const peduncleFieldNote = 'Проекция JHU ICBM-DTI-81, уточнённая на исходной 3D T1. Цветное поле показывает видимую область ножки. Центральная поперечная часть моста и прилежащий видимый ликвор исключены.';

const retiredHindbrainField = 4218;
const deepWhiteMatter = 4455;
const deepWhiteColor = [184,174,230];
const deepWhiteName = 'Глубокое белое вещество полушарий';
const primaryAnatomyFilters = [976, 4471, 4472, 4473, 4474, 4475, 4476, 4477, 4478, 4450, 4451, 4452, 4453, 4460, 4461, 4462, 4463, 4464];
// Original landmarks for these three filters are already exposed by the detailed fields.
const duplicateBasalPointFilters = new Set([4404,4405,4406]);
const cerebellarLobes = new Set([4219,4220,4221]);
const retiredRegionalLayers = new Set([
 'cerebellar-fields','cerebellar-opposite','cerebellum-coverage','basal-coverage'
]);
const cerebellarLobeNote = 'Учебное поле на исходной 3D T1 с ориентирами AAL. Границы долек I–V, VI–IX и X ориентировочные; в области X показаны видимые клочки и узелок.';

const ventricularGroup = 4490;
const ventricularRaster = 4499;

async function withRegionalMasks(original) {
 const [added, cerebellarSlices, ventricular, arterial, colorLegend, brainMaskCoverage, whiteMatterSlices, refinements, frontalBoundaries, temporalBoundaries, parietalBoundaries, occipitalBoundaries, hindbrainBoundaries, deepWhiteBoundaries] = await Promise.all([
  'brain-regional-masks.json', 'cerebellar-lobes.json', 'ventricular-fields.json', 'arterial-fields.json', 'brain-color-legend.json', 'brain-mask-coverage.json', 'deep-white-matter.json', 'brain-anatomy-refinements.json', 'frontal-boundaries.json', 'temporal-boundaries.json', 'parietal-boundaries.json', 'occipital-boundaries.json', 'hindbrain-boundaries.json', 'deep-white-matter-boundaries.json'
 ].map(async path => {
  const response = await fetch(path);
  if(!response.ok) throw Error(path);
  return response.json();
 }));
 added.filters.push(...refinements.filters);
 added.maskParts[4479].push(...refinements.capsuleParts);
 Object.assign(added.structureNotes,refinements.structureNotes);
 Object.assign(added.searchAliases,refinements.searchAliases);
 for(const [id,{masks=[],points=[],pointEdits={}}] of Object.entries(refinements.slices)){
  const slice=added.slices[id];
  slice.masks.push(...masks);
  slice.points=slice.points.flatMap(point=>Object.hasOwn(pointEdits,point.id)?pointEdits[point.id]??[]:point);
  slice.points.push(...points);
 }
 // Keep the retired color in the palette so the general layer masks it out
 // even when displaying the rest of the original composite.
 const ventricularParts = ventricular.fields.map(({id, color}) => ({filter:id, colors:[color]}));
 const maskParts = {...added.maskParts, [ventricularRaster]:ventricularParts, 976:[
  ...added.maskParts[976].map(part=>[retiredHindbrainField,limbicCortex].includes(part.filter)
   ? {...part,suppressed:true} : part),
  {filter:deepWhiteMatter, colors:[deepWhiteColor], displayColor:deepWhiteColor}
 ]};
 const limbicGroup=added.filters.find(filter=>filter.id===limbicCortex);
 limbicGroup.name='Лимбическая кора';
 for(const coverage of Object.values(brainMaskCoverage)){
  const old=coverage.indexOf(limbicCortex);
  if(old!==-1)coverage.splice(old,1);
 }
 const lobeNames = new Map(added.filters.filter(f => cerebellarLobes.has(f.id)).map(f => [f.id,f.name]));
 const slices={...original.slices};
 for(const [id,patch] of Object.entries(added.slices)){
  const old=slices[id]??{points:[],masks:[]};
  const regionalPoints=patch.points.flatMap(point=>{
   if(point.filter===retiredHindbrainField || point.filter===limbicCortex || duplicateBasalPointFilters.has(point.filter)) return [];
   if(cerebellarLobes.has(point.filter) && point.structure===800000+point.filter) return [];
   const edit=reviewedPointEdits[point.id];
   if(edit===null)return [];
   return edit?[{...point,x:edit[0],y:edit[1]}]:[point];
  });
  slices[id]={...old,points:[...old.points.filter(q=>q.structure!==6628).map(q=>q.filter===1011 && added.brodmannColors?.[q.structure]?{...q,color:added.brodmannColors[q.structure],preserveColor:true}:q),...regionalPoints],masks:[...old.masks,...patch.masks.filter(mask=>!retiredRegionalLayers.has(mask.src.split('/')[0]))]};
  if(Object.hasOwn(cerebellarSlices,id)){
   slices[id].masks.push({filter:976,src:`cerebellar-lobes/${id}.png`});
   cerebellarSlices[id].forEach(([filter,x,y],index)=>{
    slices[id].points.push({id:1700000000+Number(id)*10+index,structure:800000+filter,
     filter,x,y,name:lobeNames.get(filter),approximate:true});
   });
  }
 }
 for(const id of whiteMatterSlices){
  slices[id].masks.push({filter:deepWhiteMatter,src:`deep-white-matter/${id}.png`,lobeFallback:true});
 }
 for(const id of ventricular.slices){
  const old=slices[id]??{points:[],masks:[]};
  slices[id]={...old,masks:[...old.masks,{filter:ventricularRaster,src:`ventricular-fields/${id}.png`}]};
 }
 for(const id of arterial.rasters){
  const old=slices[id]??{points:[],masks:[]};
  const src=`arterial-fields/${id}.png`;
  const masks=old.masks.filter(mask=>mask.filter!==1004);
  const position=old.masks.findIndex(mask=>mask.filter===1004);
  masks.splice(position<0?masks.length:position,0,{filter:1004,src});
  slices[id]={...old,masks};
 }
 const arterialFilters=arterial.fields.map(({id,name,color}) => ({
  id,name,color:'rgb('+color.join(',')+')',parent:1004,maskOnly:true
 }));
 const ventricularFilters=ventricular.fields.map(({id,name,color}) => ({
  id,name,color:'rgb('+color.join(',')+')',parent:ventricularGroup,maskOnly:true
 }));
 const fieldNames={...added.fieldNames};
 for(const parts of Object.values(colorLegend.palettes))for(const part of parts)fieldNames[part.filter]=part.name;
 return withHeadSoftTissues(withSellar(withSinonasal(withOrbits(withSkullBones(withMeningesMenu(withWhiteMatterMenu(withSkullBaseSpaces(withHeadMuscles(withCranialNerves({
  ...original,slices,colorLegend,brainMaskCoverage,hindbrainBoundaries,deepWhiteBoundaries,lobeBoundaries:{4202:frontalBoundaries,4203:parietalBoundaries,4204:temporalBoundaries,4205:occipitalBoundaries},primaryAnatomyFilters,retiredBrainFilters:[4201,retiredHindbrainField,...duplicateBasalPointFilters],searchSeries:data.series.filter(series=>series.module==='brain3dmri'),arterialFields:arterial,ventricularFields:ventricular.fields,interactiveFields:true,defaultFieldComparison:true,atlasDefaultFilters:[4450,4451,4452,4453,4460,4461,4462,4463,4464],namedCompositeColors:{...added.namedCompositeColors,...colorLegend.palettes},fieldNames,brodmannNote:added.brodmannNote,cisternCatalog:added.cisternCatalog,structureLinks:added.structureLinks,masksInPoints:true,maskParts,
  filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri.map(filter=>filter.id===1001?{...filter,name:'Цистерны и ликворные ориентиры'}:
    filter.id===1000?{...filter,name:'Ядра черепных нервов'}:filter),
   {id:deepWhiteMatter,name:deepWhiteName,maskOnly:true},
   {id:ventricularGroup,name:'Желудочки · цветные поля'},...ventricularFilters,...arterialFilters,...added.filters.filter(filter=>filter.id!==retiredHindbrainField && !duplicateBasalPointFilters.has(filter.id))]},
  structureNotes:{...original.structureNotes,...added.structureNotes,4455:'Учебное поле глубокого белого вещества на исходной T1. Различимые ядра, капсулы и размеченный ликвор исключены. Граница покрытия ориентировочная.',804441:mesialFieldNote,804442:mesialFieldNote,804451:peduncleFieldNote,804452:peduncleFieldNote,804453:peduncleFieldNote,804219:cerebellarLobeNote,804220:cerebellarLobeNote,804221:cerebellarLobeNote},
  searchAliases:{...original.searchAliases,...added.searchAliases}
 },data.series),data.series),data.series))))))));
}
try{const res=await fetch('brain-data.json');if(!res.ok)throw Error('manifest');data=await res.json();data.series.forEach(setFieldOrientation);await applySeriesFit(data,'brain');const labels=await fetch('brain-labels.json');if(!labels.ok)throw Error('labels');annotationData=await labels.json();regionalAnnotations=await withRegionalMasks(annotationData);let saved;try{saved=JSON.parse(localStorage.getItem('brain-view-v1'));if(saved?.group!==group)saved=null}catch{}const requested=new URLSearchParams(location.search).get('series');if(data.series.some(s=>s.id===requested&&s.group===group))saved={ids:[requested],indices:[0]};build(saved)}catch(e){$('#summary').textContent='Не удалось открыть набор изображений.';$('#error').hidden=false;$('#error').textContent='Вернись в меню и открой раздел повторно.';console.error(e)}

window.addEventListener('resize',()=>panels.forEach(p=>p.ann?.render()));

window.exitAtlasFullscreen=()=>{const p=panels.find(p=>p.el.classList.contains('fullscreenViewer'));if(!p)return false;p.setFullscreen(false);return true};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))window.exitAtlasFullscreen()});
