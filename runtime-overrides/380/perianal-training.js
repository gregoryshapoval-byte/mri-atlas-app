import {clinicalFistulaLinks,clinicalCaseUrl} from './perianal-clinical-links.js';
import {projectPoint} from './brain-screen-labels.js';
import {trainingCases,trainingState,currentTrainingCase,targetForFrame} from './perianal-training-models.js';
const NS='http://www.w3.org/2000/svg';
const levatorContours = {
 // Coronal teaching frames, in cropped-image coordinates.
 '8186': [
  [[83,99],[102,111],[120,130],[133,153],[140,170],[145,188],[138,185],[132,168],[125,151],[112,132],[98,119],[82,107]],
  [[241,91],[226,104],[214,120],[205,141],[198,162],[193,184],[188,184],[192,160],[199,138],[209,116],[222,100],[238,86]],
 ],
 '8190': [
  [[83,82],[109,101],[124,118],[136,136],[141,151],[149,176],[141,182],[135,157],[129,139],[116,121],[102,109],[81,90]],
  [[254,75],[231,88],[211,106],[199,125],[195,147],[191,173],[184,179],[187,146],[192,121],[205,102],[227,82],[251,70]],
 ],
};
const anatomyColors = {
 internalSphincter: '#49E0CF',
 externalSphincter: '#F28BCB',
 levator: '#CF9BFF',
};
const el=(name,attrs={})=>{const e=document.createElementNS(NS,name);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);return e};
export function trainingPoint([x,y],frame,view,w,h){return projectPoint({x:x-(frame.crop?.[0]||0),y:y-(frame.crop?.[1]||0)},frame,view,w,h)}
export function drawTraining(layer,series,frame,w,h){
 if(!layer.data.perianalOrientation)return;
 const v=layer.v,model=currentTrainingCase(),target=targetForFrame(series,frame);
 if(!v.trainingBanner){v.trainingBanner=document.createElement('div');v.trainingBanner.className='trainingWatermark';v.trainingBanner.setAttribute('role','status');v.stage.append(v.trainingBanner)}
 v.trainingBanner.hidden=!model||!layer.on;
 v.el.dataset.trainingCase=model?.key||'';v.el.dataset.trainingTarget=target?.annotation||'';
 if(!model||!layer.on)return;
 v.trainingBanner.textContent=target?'УЧЕБНАЯ СХЕМА НА МРТ НОРМЫ · ≈ '+model.label:'УЧЕБНЫЙ РЕЖИМ · на этом срезе ход не размечен';
 if(!target)return;
 const g=el('g',{class:'trainingOverlay','pointer-events':'none','data-case':model.key,'data-annotation':target.annotation,'aria-label':'Приблизительный учебный ход, не выявленная патология'}),project=p=>trainingPoint(p,frame,v,w,h),path=points=>points.map((p,i)=>{const q=project(p);return(i?'L':'M')+q.sx+' '+q.sy}).join(' ');
 const toSource = vertices => vertices.map(([x, y]) => [x + (frame.crop?.[0] || 0), y + (frame.crop?.[1] || 0)]);
 const anatomy = layer.data.seriesSlices?.[series.id]?.[frame.annotation]?.regions || [];
 const contours = [
  ...anatomy.filter(region => anatomyColors[region.category]),
  ...(levatorContours[frame.annotation] || []).map(vertices => ({vertices, category:'levator', filter:15803})),
 ];
 for (const region of contours) {
  if (!layer.active().has(region.filter)) continue;
  const outline = [region.vertices, ...(region.holes || [])].map(vertices => path(toSource(vertices)) + ' Z').join(' ');
  const color = anatomyColors[region.category];
  g.append(el('path',{class:'trainingContext','data-anatomy':region.category,d:outline,fill:color,'fill-rule':'evenodd',
   'fill-opacity':.20,stroke:color,'stroke-width':1.5,'stroke-dasharray':'4 3',opacity:.85}));
 }
 const d=path(target.tract);g.append(el('path',{d,fill:'none',stroke:'#080808','stroke-width':7,opacity:.7,'stroke-linecap':'round','stroke-linejoin':'round'}),el('path',{class:'trainingPrimary',d,fill:'none',stroke:'#FF6B6B','stroke-width':3.5,'stroke-linecap':'round','stroke-linejoin':'round'}));
 if(target.branch)g.append(el('path',{class:'trainingSecondary',d:path(target.branch),fill:'none',stroke:'#FF9B92','stroke-width':3,'stroke-dasharray':'4 3','stroke-linecap':'round'}));
 if(target.abscess){const a=target.abscess,points=Array.from({length:40},(_,i)=>[a.cx+a.rx*Math.cos(i*Math.PI/20),a.cy+a.ry*Math.sin(i*Math.PI/20)]);g.append(el('path',{class:'trainingAbscess','data-compartment':a.compartment,d:path(points)+' Z',fill:'#FFB35C','fill-opacity':.38,stroke:'#FFB35C','stroke-width':2}))}
 const start=project(target.tract[0]),end=project(target.tract.at(-1)),prev=project(target.tract.at(-2)),angle=Math.atan2(end.sy-prev.sy,end.sx-prev.sx),arrow=[end,...[-.5,.5].map(a=>({sx:end.sx-9*Math.cos(angle+a),sy:end.sy-9*Math.sin(angle+a)}))];
 g.append(el('circle',{cx:start.sx,cy:start.sy,r:4,fill:'#152124',stroke:'#FF6B6B','stroke-width':2}),el('polygon',{class:'trainingDirection',points:arrow.map(p=>p.sx+','+p.sy).join(' '),fill:'#FF6B6B'}));layer.overlay.append(g);
}
export async function setupTrainingUI({getPanels,navigate}){
 const {createFistulaLesson} = await import('./perianal-lesson.js');
 const renderLesson = createFistulaLesson();
 const initialType = new URLSearchParams(location.search).get('fistula');
 const bar=document.createElement('div');bar.className='trainingBar';bar.innerHTML='<label>Учебный ход<select class="trainingSelect" aria-label="Выбор учебного свища"><option value="">Выкл · МРТ нормы</option></select></label><button class="trainingPrevious" aria-label="Предыдущий учебный срез">‹</button><button class="trainingNext" aria-label="Следующий учебный срез">›</button><button class="trainingReturn" title="Перейти к размеченному срезу">К модели</button><button class="trainingClear" aria-label="Выключить учебный ход">✕</button>';
 const select=bar.querySelector('select');for(const system of['Parks','St James']){const group=document.createElement('optgroup');group.label=system;for(const c of trainingCases.filter(c=>c.label.startsWith(system))){const o=document.createElement('option');o.value=c.key;o.textContent=c.label;group.append(o)}select.append(group)}
 const note=document.createElement('p');note.className='trainingNote';note.setAttribute('aria-live','polite');document.querySelector('#viewers').before(bar,note);
 const legend = document.createElement('div');
 legend.className = 'guideLegend trainingLegend';
 legend.innerHTML = '<span style="--swatch:#49E0CF">Внутренний сфинктер</span><span style="--swatch:#F28BCB">Наружный сфинктер</span><span style="--swatch:#CF9BFF">Леваторы</span><span style="--swatch:#FF6B6B">Учебный ход</span>';
 note.after(legend);
 const update = () => {
  const model = currentTrainingCase();
  const panel = getPanels()[0];
  const target = panel && targetForFrame(panel.series, panel.series.frames[panel.index]);
  select.value = model?.key || '';
  for (const button of bar.querySelectorAll('button')) button.disabled = !model;
  note.hidden = legend.hidden = !model;
  note.textContent = model ? (target?.note || 'На этом срезе модель не размечена. Нажмите «К модели».') : '';
  for (const panel of getPanels()) panel.ann?.drawOverlay();
 };
 const selectCase = key => {
  trainingState.key = key;
  const model = currentTrainingCase();
  if (model) {
   navigate(model.targets[0]);
   const annotation = getPanels()[0]?.ann;
   if (annotation) {
    annotation.on = true;
    for (const filter of [15801, 15802, 15803]) annotation.active().add(filter);
    annotation.syncSwitches();
    annotation.render();
   }
  }
  document.body.classList.toggle('fistulaLessonOpen', Boolean(model) || initialType !== null);
  renderLesson(model);
  update();
 };
 select.onchange=()=>selectCase(select.value);
 const step=delta=>{const model=currentTrainingCase(),p=getPanels()[0];if(!model||!p)return;const i=model.targets.findIndex(t=>t.series===p.series.id&&t.annotation===p.series.frames[p.index].annotation);navigate(model.targets[i<0?0:(i+delta+model.targets.length)%model.targets.length]);update()};
 bar.querySelector('.trainingPrevious').onclick=()=>step(-1);bar.querySelector('.trainingNext').onclick=()=>step(1);bar.querySelector('.trainingReturn').onclick=()=>{const m=currentTrainingCase();if(m)navigate(m.targets[0]);update()};bar.querySelector('.trainingClear').onclick=()=>selectCase('');
 window.addEventListener('perianal-training-select',e=>{document.querySelector('#perianalGuide')?.close();selectCase(e.detail.key)});window.addEventListener('perianal-view-change',update);update();

 const requested = new URLSearchParams(location.search).get('clinicalCase');
 const paired = Object.hasOwn(clinicalFistulaLinks,requested) ? clinicalFistulaLinks[requested] : null;
 const link = document.createElement('a');
 link.className = 'trainingClinicalLink';
 if (initialType !== null) {
  document.title = 'Перианальные свищи · МРТ Атлас';
  document.querySelector('.intro h1').textContent = 'Перианальные свищи';
  selectCase(trainingCases.some(model => model.key === initialType) ? initialType : 'parks-1');
 } else if(paired){
  link.href = clinicalCaseUrl(requested);
  link.textContent = 'К клиническому случаю →';
  link.title = paired.landmark;
  if(paired.model)selectCase(paired.model);
  navigate(paired.target);
  update();
 }else{
  link.href = '#perianalClinicalChoices';
  link.textContent = 'МРТ свищей →';
  link.onclick = event => {
   const guide = document.querySelector('#perianalGuide');
   const choices = guide?.querySelector('#perianalClinicalChoices');
   if(!choices)return;
   event.preventDefault();
   choices.closest('details').open = true;
   guide.showModal();
   choices.scrollIntoView({block:'nearest'});
  };
 }
 if (initialType === null) bar.append(link);
 const choices = document.querySelector('#perianalClinicalChoices');
 if(choices){
  for(const [id,item] of Object.entries(clinicalFistulaLinks)){
   const row = document.createElement('li');
   const a = document.createElement('a');
   a.href = clinicalCaseUrl(id);
   a.textContent = item.label;
   row.append(a);
   choices.append(row);
  }
 }
 if(paired){
  const p = document.createElement('p');
  p.className = 'trainingNote';
  p.textContent = paired.landmark+' Атлас показывает нормальную анатомию.';
  document.querySelector('#viewers').before(p);
 }
}
