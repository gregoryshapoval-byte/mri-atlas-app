import {clinicalFistulaLinks,clinicalCaseUrl,fistulaSectionUrl} from './perianal-clinical-links.js';
import {projectPoint} from './brain-screen-labels.js';
import {trainingCases} from './perianal-training-models.js';

let selectedVariant;
let showTrainingOverlay = true;
const targetForFrame = (series, frame) => selectedVariant?.targets
 .find(target => target.series === series.id && target.annotation === frame.annotation);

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
 const v=layer.v,model=selectedVariant,target=targetForFrame(series,frame);
 if(!v.trainingBanner){v.trainingBanner=document.createElement('div');v.trainingBanner.className='trainingWatermark';v.trainingBanner.setAttribute('role','status');v.stage.append(v.trainingBanner)}
 v.trainingBanner.hidden=!model||!layer.on;
 v.el.dataset.trainingCase=model?.key||'';v.el.dataset.trainingTarget=target?.annotation||'';
 if(!model||!layer.on)return;
 v.trainingBanner.textContent=!showTrainingOverlay?'МРТ НОРМЫ · учебный ход скрыт':
  target?'УЧЕБНАЯ СХЕМА НА МРТ НОРМЫ · ≈ '+model.label:'УЧЕБНЫЙ РЕЖИМ · на этом срезе ход не размечен';
 if(!target||!showTrainingOverlay)return;
 const g=el('g',{class:'trainingOverlay','pointer-events':'none','data-case':model.key,'data-variant':model.variant,'data-annotation':target.annotation,'aria-label':'Приблизительный учебный ход, не выявленная патология'}),project=p=>trainingPoint(p,frame,v,w,h),path=points=>points.map((p,i)=>{const q=project(p);return(i?'L':'M')+q.sx+' '+q.sy}).join(' ');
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
 const {createFistulaLesson, fistulaMenu, fistulaVariants} = await import('./perianal-lesson.js');
 const renderLesson = createFistulaLesson();
 const variantsByType = new Map(trainingCases.map(model => [model.key,fistulaVariants(model)]));
 const groupsById = new Map(fistulaMenu.map(group => [group.id,group]));
 const groupsByVariant = new Map(fistulaMenu.flatMap(group => group.choices.map(([,id]) => [id,group])));
 const params = new URLSearchParams(location.search);
 const initialType = params.get('fistula');
 const viewers = document.getElementById('viewers');
 const workspace = document.createElement('section');
 workspace.id = 'fistula-model';
 workspace.setAttribute('aria-label','Выбор учебного хода');
 workspace.innerHTML = '<div class="trainingBar"><label>Тип свища<select class="trainingSelect" aria-label="Анатомический тип"><option value="">МРТ нормы</option></select></label><div class="trainingVariantControls"><label for="trainingVariant">Вариант хода</label><select id="trainingVariant"></select></div></div>';
 const bar = workspace.querySelector('.trainingBar');
 const select = bar.querySelector('.trainingSelect');
 select.append(...fistulaMenu.map(group => new Option(group.label,group.id)));
 const controls = bar.querySelector('.trainingVariantControls');
 const variantSelect = bar.querySelector('#trainingVariant');
 const jump = document.createElement('nav');
 jump.className = 'fistulaJumps';
 jump.setAttribute('aria-label','Связанные материалы по свищу');
 jump.innerHTML = '<a href="#fistula-model">К ходу</a><a href="#fistulaExamples">К снимкам</a><a href="#fistulaDiagram">К схеме</a><a href="#fistulaWorkedReport">К описанию</a><a data-fistula-followup href="perianal-cases.html#followup">После лечения</a>';
 viewers.before(workspace,jump);

 const tools = document.createElement('div');
 tools.className = 'fistulaFrameTools';
 tools.innerHTML = '<div class="trainingActions"><button type="button" class="trainingPrevious" aria-label="Предыдущий учебный срез">‹</button><button type="button" class="trainingNext" aria-label="Следующий учебный срез">›</button><button type="button" class="trainingReturn" title="Перейти к размеченному срезу">К модели</button><button type="button" class="trainingVisibility" aria-pressed="true">Учебный ход</button><button type="button" class="trainingClear" aria-label="Выключить учебный ход">✕</button></div><p class="trainingNote trainingFrameNote" tabindex="0" aria-live="polite"></p><div class="guideLegend trainingLegend"><span style="--swatch:#49E0CF">Внутренний сфинктер</span><span style="--swatch:#F28BCB">Наружный сфинктер</span><span style="--swatch:#CF9BFF">Леваторы</span><span style="--swatch:#FF6B6B">Учебный ход</span></div>';
 viewers.after(tools);
 const note = tools.querySelector('.trainingFrameNote');
 const previous = tools.querySelector('.trainingPrevious');
 const next = tools.querySelector('.trainingNext');
 const returnToModel = tools.querySelector('.trainingReturn');
 const clear = tools.querySelector('.trainingClear');
 const visibility = tools.querySelector('.trainingVisibility');

 const context = () => {
  const panel = getPanels()[0];
  return selectedVariant && {
   type: selectedVariant.key,
   variant: selectedVariant.variant,
   series: panel?.series.id,
   frame: panel?.index,
   visible: showTrainingOverlay,
  };
 };
 const followupLink = jump.querySelector('[data-fistula-followup]');
 const galleryLink = document.querySelector('.fistulaLinks a[href^="perianal-cases.html"]');
 const knownClinicalCases = new Set((await import('./perianal-case-gallery.js')).cases.map(item => item.id));
 const updateRoutes = () => {
  const model = context();
  followupLink.href = fistulaSectionUrl('followup', undefined, model);
  if (galleryLink) {
   const caseId = knownClinicalCases.has(model?.variant) ? model.variant : undefined;
   galleryLink.href = fistulaSectionUrl('cases',caseId,model);
  }
 };
 const saveFrame = () => {
  const frame = context();
  if (frame) history.replaceState({...history.state, fistulaFrame:frame}, '');
 };
 jump.addEventListener('click', event => {
  if (event.target.closest('a')) saveFrame();
 });
 galleryLink?.addEventListener('click',saveFrame);
 window.addEventListener('pagehide',saveFrame);
 const update = () => {
  const model = selectedVariant;
  const panel = getPanels()[0];
  const target = panel && targetForFrame(panel.series, panel.series.frames[panel.index]);
  previous.disabled = next.disabled = !model || model.targets.length < 2;
  tools.hidden = jump.hidden = !model;
  visibility.setAttribute('aria-pressed',String(showTrainingOverlay));
  const frameNote = !showTrainingOverlay ? 'Учебный ход скрыт. Нажмите «Учебный ход», чтобы показать его.' :
   (target?.note || 'На этом срезе модель не размечена. Нажмите «К модели».');
  if (note.textContent !== frameNote) {
   note.textContent = frameNote;
   note.scrollTop = 0;
  }
  updateRoutes();
  for (const panel of getPanels()) panel.ann?.drawOverlay();
 };
 const selectCase = (key, variant, writeUrl = false) => {
  showTrainingOverlay = true;
  const variants = variantsByType.get(key) ?? [];
  const match = variants.find(model => model.variant === variant) ?? variants[0];
  const group = groupsByVariant.get(match?.variant);
  const choices = group?.choices ?? [];
  const label = choices.find(([,id]) => id === match?.variant)?.[2];
  selectedVariant = match && {...match, label:choices.length > 1 ? group.label+' · '+label : group.label};
  const model = selectedVariant;
  select.value = group?.id ?? '';
  controls.hidden = choices.length < 2;
  variantSelect.replaceChildren(...choices.map(([,id,title]) => new Option(title,id)));
  variantSelect.value = model?.variant ?? '';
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
  if (writeUrl && (initialType !== null || model)) {
   const url = new URL(location.href);
   url.searchParams.set('fistula', model?.key || 'off');
   if (model) url.searchParams.set('variant', model.variant);
   else url.searchParams.delete('variant');
   url.searchParams.delete('lessonSeries');
   url.searchParams.delete('lessonFrame');
   url.searchParams.delete('lessonOverlay');
   history.replaceState({...history.state, fistulaFrame:null}, '', url.href);
  }
  document.body.classList.toggle('fistulaLessonOpen', Boolean(model) || initialType !== null);
  renderLesson(model);
  update();
 };
 const selectAnatomy = variant => {
  const choices = groupsById.get(select.value)?.choices ?? [];
  const choice = choices.find(([,id]) => id === variant) ?? choices[0];
  selectCase(choice?.[0],choice?.[1],true);
 };
 select.onchange = () => selectAnatomy();
 variantSelect.onchange = () => selectAnatomy(variantSelect.value);
 const step = delta => {
  const model = selectedVariant;
  const panel = getPanels()[0];
  if (!model || !panel) return;
  const frame = panel.series.frames[panel.index];
  const i = model.targets.indexOf(targetForFrame(panel.series, frame));
  navigate(model.targets[i < 0 ? 0 : (i + delta + model.targets.length) % model.targets.length]);
  update();
 };
 previous.onclick = () => step(-1);
 next.onclick = () => step(1);
 returnToModel.onclick = () => {
  showTrainingOverlay = true;
  if (selectedVariant) navigate(selectedVariant.targets[0]);
  update();
 };
 visibility.onclick = () => {
  showTrainingOverlay = !showTrainingOverlay;
  update();
 };
 clear.onclick = () => selectCase('', undefined, true);
 window.addEventListener('perianal-training-select', event => {
  document.querySelector('#perianalGuide')?.close();
  selectCase(event.detail.key, undefined, true);
 });
 window.addEventListener('perianal-view-change', update);

 const requested = params.get('clinicalCase');
 const paired = Object.hasOwn(clinicalFistulaLinks,requested) ? clinicalFistulaLinks[requested] : null;
 const link = document.createElement('a');
 link.className = 'trainingClinicalLink';
 if (initialType !== null) {
  document.title = 'Перианальные свищи · МРТ Атлас';
  document.querySelector('.intro h1').textContent = 'Перианальные свищи';
  const valid = initialType === 'off' || trainingCases.some(model => model.key === initialType);
  selectCase(valid ? initialType : 'parks-1', params.get('variant'));
  const saved = history.state?.fistulaFrame;
  if (saved?.variant && saved.variant === selectedVariant?.variant) {
   navigate(saved);
   showTrainingOverlay = saved.visible !== false;
   update();
  } else if (selectedVariant && params.has('lessonFrame') && params.has('lessonSeries')) {
   navigate({series:params.get('lessonSeries'), frame:Number(params.get('lessonFrame'))});
   showTrainingOverlay = params.get('lessonOverlay') !== 'off';
   update();
  }
  const anchor = location.hash.slice(1);
  if (selectedVariant && ['fistula-model','fistulaExamples','fistulaDiagram','fistulaWorkedReport'].includes(anchor)) {
   requestAnimationFrame(() => document.getElementById(anchor).scrollIntoView());
  }
 } else if(paired){
  link.href = clinicalCaseUrl(requested);
  link.textContent = 'К клиническому случаю →';
  link.title = paired.landmark;
  if (paired.model) selectCase(paired.model, requested);
  else {
   selectCase('');
   navigate(paired.target);
  }
  update();
 }else{
  selectCase('');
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
  tools.after(p);
 }
}
