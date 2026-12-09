import {orbitSelection,orbitalPlaneFrame} from './orbits-menu.js';
import {withRegionalMasks} from './brain-anatomy-data.js';
import {setFieldOrientation} from './field-interaction.js';
import {setupViewerPage,fitZoom,iconMarkup,applySeriesFit,fitViewer,watchViewerSize} from './viewer-ui.js';
import {SliceGestures} from './brain-gestures.js';
import {AnnotationLayer} from './brain-labels.js';

setupViewerPage();
const $=s=>document.querySelector(s), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let data,annotationData,regionalAnnotations,group=['contrast','vascular'].includes(new URLSearchParams(location.search).get('set'))?new URLSearchParams(location.search).get('set'):'multiplanar',panels=[];
let saveTimer;
const orbitParams=new URLSearchParams(location.search),orbitIds=orbitSelection(orbitParams.get('orbit')),orbitEntry=Boolean(orbitIds)&&group==='multiplanar';
function save(){clearTimeout(saveTimer);if(orbitEntry)return;try{localStorage.setItem('brain-view-v1',JSON.stringify({group,ids:panels.map(p=>p.series.id),indices:panels.map(p=>p.index)}))}catch{}}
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
  p.ann=new AnnotationLayer(p,anatomy,orbitEntry?'brain-orbits-transient':panelStorageKey);if(orbitEntry&&group==='multiplanar'){p.ann.profileTransient=true;p.ann.active().clear();p.ann.hiddenStructures.clear();p.ann.maskChoices.clear();p.ann.fieldComparison=false;p.ann.regionOnly=false;p.ann.selectOrbits(orbitIds,false);p.ann.setMode('points',true);}p.reset();watchViewerSize(p)}
 $('#vascular').setAttribute('aria-pressed',group==='vascular');$('#multi').setAttribute('aria-pressed',group==='multiplanar');$('#contrast').setAttribute('aria-pressed',group==='contrast');$('#linkLabel').hidden=!(count===2&&group==='contrast');if(group!=='contrast')$('#link').checked=false;
 $('#summary').textContent=group==='vascular'?'8 готовых 3D-ракурсов · артерии, вены и синусы. Листай ракурсы жестом; масштаб доступен двумя пальцами.':group==='multiplanar'?'353 кадра · аксиальная, коронарная и сагиттальная плоскости.':'144 кадра · T1, T1 Гадолиний, T2, T2*, FLAIR и DWI. Названия из базы атласа.';save();
}
$('#vascular').onclick=()=>{group='vascular';build()};$('#multi').onclick=()=>{group='multiplanar';build()};$('#contrast').onclick=()=>{group='contrast';build()};
$('#compare').onchange=()=>build({ids:panels.map(p=>p.series.id),indices:panels.map(p=>p.index)});
$('#link').onchange=()=>{if($('#link').checked&&panels[0])panels[0].move(panels[0].index)};$('#reset').onclick=()=>panels.forEach(p=>p.reset());
try{const res=await fetch('brain-data.json');if(!res.ok)throw Error('manifest');data=await res.json();data.series.forEach(setFieldOrientation);await applySeriesFit(data,'brain');const labels=await fetch('brain-labels.json');if(!labels.ok)throw Error('labels');annotationData=await labels.json();regionalAnnotations=await withRegionalMasks(annotationData,data.series);let saved;try{saved=JSON.parse(localStorage.getItem('brain-view-v1'));if(saved?.group!==group)saved=null}catch{}const params=new URLSearchParams(location.search),requested=params.get('series');const requestedSeries=data.series.find(s=>s.id===requested&&s.group===group);if(requestedSeries){const frame=Number(params.get('frame'));saved={ids:[requested],indices:[Number.isInteger(frame)&&frame>=1&&frame<=requestedSeries.frames.length?frame-1:0]}}if(orbitEntry){const plane=requestedSeries??data.series.find(s=>s.id==='ax'&&s.group==='multiplanar');const candidate=orbitalPlaneFrame(regionalAnnotations,plane,orbitIds);if(candidate)saved={ids:[plane.id],indices:[candidate.index]};}
build(saved);
if(orbitEntry){const main=document.querySelector('main'),nav=document.createElement('nav');nav.setAttribute('aria-label','Орбиты · контрольные плоскости');const link=(label,href)=>{const a=document.createElement('a');a.textContent=label;a.href=href;nav.append(a);};link('‹ Норма орбит','orbits-anatomy.html');const from=orbitParams.get('returnOrbit');const validReturn=new Set(['optic-neuritis','ms-pattern','mog-pattern','aqp4-pattern','sheath','ted','myositis','igg4','lymphoma','cvm','lacrimal','cellulitis']);if(validReturn.has(from))link('‹ К клинической теме','orbits-optic.html?focus254='+from);const optic=orbitParams.get('returnOptic'),opticFrame=orbitParams.get('opticFrame'),opticReturn=new Set(['nerve','chiasm','tracts','optic-neuritis','ms-pattern','mog-pattern','aqp4-pattern','perineuritis','meningioma','mimics','atrophy']);const opticTail=opticReturn.has(optic)&&/^\d{1,2}$/.test(opticFrame||'')?'&returnOptic='+optic+'&opticFrame='+opticFrame:'';if(opticTail)link('‹ К выбранному МР-кадру','optic-pathway.html?topic='+optic+'&frame='+opticFrame);const muscle=orbitParams.get('returnMuscle'),muscleFrame=orbitParams.get('muscleFrame'),muscleReturn=new Set(['normal','medial','lateral','superior','inferior','oblique','ted','activity','fat','apex','myositis','mimics','denervation']);const muscleTail=muscleReturn.has(muscle)&&/^\d{1,2}$/.test(muscleFrame||'')?'&returnMuscle='+muscle+'&muscleFrame='+muscleFrame:'';if(muscleTail)link('‹ К выбранному мышечному МР-кадру','orbit-muscles.html?topic='+muscle+'&frame='+muscleFrame);const inflammation=orbitParams.get('returnInflammation'),inflFrame=orbitParams.get('inflammationFrame'),inflReturn=new Set(['cellulitis','preseptal','subperiosteal','abscess','complications','idiopathic','myositis','igg4','sclerosing','dacryoadenitis','scleritis','gpa','fungal','sarcoid']);const inflTail=inflReturn.has(inflammation)&&/^\d{1,2}$/.test(inflFrame||'')?'&returnInflammation='+inflammation+'&inflammationFrame='+inflFrame:'';if(inflTail)link('‹ К выбранному кадру воспаления','orbit-inflammation.html?topic='+inflammation+'&frame='+inflFrame);const tumor=orbitParams.get('returnTumor'),tumorFrame=orbitParams.get('tumorFrame'),tumorReturn=new Set(['lymphoma','dlbcl','glioma','sheath-meningioma','secondary-meningioma','schwannoma','neurofibroma','metastasis','rms','dermoid','epidermoid','pleomorphic','adenoid-cystic','lacrimal-carcinoma']);const tumorTail=tumorReturn.has(tumor)&&/^\d{1,2}$/.test(tumorFrame||'')?'&returnTumor='+tumor+'&tumorFrame='+tumorFrame:'';if(tumorTail)link('‹ К выбранному кадру опухоли','orbit-tumors.html?topic='+tumor+'&frame='+tumorFrame);for(const [id,label]of [['ax','Аксиальная'],['cor','Корональная'],['sag','Сагиттальная']]){const s=data.series.find(x=>x.id===id&&x.group==='multiplanar');if(orbitalPlaneFrame(regionalAnnotations,s,orbitIds))link(label,'brain.html?set=multiplanar&series='+id+'&orbit='+orbitParams.get('orbit')+(validReturn.has(from)?'&returnOrbit='+from:'')+opticTail+muscleTail+inflTail+tumorTail);}main.prepend(nav);const head=document.querySelector('.viewerBack');head.href='orbits-anatomy.html';head.textContent='‹ Орбиты';document.querySelector('h1').textContent='Орбиты · нормальная анатомия';}
const point=Number(params.get('point'));if(group==='multiplanar'&&requestedSeries&&Number.isInteger(point)&&point>0){const p=panels[0],ann=p.ann,entry=ann.slice(p.series.frames[p.index])?.points?.find(x=>x.structure===point);if(entry&&ann.filters().some(f=>f.id===entry.filter)){ann.active().clear();ann.active().add(entry.filter);ann.hiddenStructures.clear();ann.maskChoices.clear();ann.masks=false;ann.setMode('points',false);ann.selected=point;ann.render()}}
if(!orbitEntry&&params.get('returnOptic')==='tracts'&&point===964240&&/^\d{1,2}$/.test(params.get('opticFrame')||'')){const a=document.createElement('a');a.href='optic-pathway.html?topic=tracts&frame='+params.get('opticFrame');a.textContent='‹ К зрительным путям';a.style.display='block';document.querySelector('main').prepend(a)}
const navRegion=params.get('navRegion'),navPatterns=params.get('navPatterns');if(navRegion&&/^[a-z]{1,24}$/.test(navRegion)){const q=new URLSearchParams({region:navRegion});if(navPatterns&&/^[a-z,]{1,120}$/.test(navPatterns))q.set('patterns',navPatterns);const navFeatures=params.get('navFeatures');if(navFeatures&&/^[a-z,:]{1,260}$/.test(navFeatures))q.set('features',navFeatures);const navCompare=params.get('navCompare');if(navCompare&&/^[A-Za-z0-9,/_-]{1,280}$/.test(navCompare))q.set('compare',navCompare);const a=document.createElement('a');a.href='brain-nav-anatomy.html?'+q.toString();a.textContent='‹ К подбору по локализации';a.style.display='block';a.style.margin='8px 0';document.querySelector('main').prepend(a)}
const back=params.get('returnCase');if(back&&/^[a-z0-9-]+\.html\?[^#]*#(?:neuro306|cases)$/.test(back)){const target=new URL(back,location.href);const allowed=new Set(['glioblastoma','meningioma','diffuse-gliomas','sellar','vestibular','cns-lymphoma','ependymal','pilocytic','craniopharyngioma','glioneuronal','hemangioblastoma','neurocytoma','brain-oncology-reference327','brain-tumor-cases','brain-metastases','brain-mimics331','brain-cortical330','glioma-followup','brain-metastases-followup','demyelination','small-vessel','stroke','vascular-malformations','venous-aneurysm-sah','rcvs306','pacns306','moyamoya306','vascular-mimics306','brain-infections','atrophy','csf-disorders','brain-cysts','chiari','epilepsy','brain-trauma','toxic-hypoxic','nvc310','neurofibromatosis','brain-clinical299']);if(target.origin===location.origin&&allowed.has(target.pathname.split('/').pop().replace(/\.html$/,''))){const a=document.createElement('a');a.href=target.href;a.textContent='‹ К исходному клиническому случаю';a.style.display='block';a.style.margin='8px 0';document.querySelector('main').prepend(a)}}}catch(e){$('#summary').textContent='Не удалось открыть набор изображений.';$('#error').hidden=false;$('#error').textContent='Вернись в меню и открой раздел повторно.';console.error(e)}

window.addEventListener('resize',()=>panels.forEach(p=>p.ann?.render()));

window.exitAtlasFullscreen=()=>{const p=panels.find(p=>p.el.classList.contains('fullscreenViewer'));if(!p)return false;p.setFullscreen(false);return true};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))window.exitAtlasFullscreen()});
