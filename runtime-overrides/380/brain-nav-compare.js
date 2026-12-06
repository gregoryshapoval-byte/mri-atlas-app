import {sequenceLabels,compareCases} from './brain-nav-compare-data.js';
import {featureDefinitions,caseEvidence} from './brain-nav-features-data.js';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
const $=id=>document.getElementById(id);
export function caseKey(row){
 if(row?.type!=='case')return null;const url=new URL(row.url,'https://atlas.invalid/');
 const page=url.pathname.slice(1,-5).replace('brain-oncology-reference327','brain-oncology247');
 const id=url.searchParams.get('case306');return id?page+'/'+id:null;
}
export function canCompare(row){const key=caseKey(row);return !!key&&Object.hasOwn(compareCases,key);}
export function availableKeys(region){
 return new Set((region?.blocks||[]).flatMap(b=>b.entries.map(caseKey)).filter(k=>Object.hasOwn(compareCases,k)));
}
export function readCompare(raw,region){
 const allowed=availableKeys(region);return [...new Set((raw||'').split(',').filter(k=>allowed.has(k)))].slice(0,3);
}
export function sequenceChoices(cases,preferred=[]){
 return Object.keys(sequenceLabels).map(seq=>({seq,count:cases.filter(c=>c.panels.some(p=>p.seq===seq)).length}))
 .filter(x=>x.count).sort((a,b)=>b.count-a.count||(preferred.indexOf(a.seq)<0?999:preferred.indexOf(a.seq))-(preferred.indexOf(b.seq)<0?999:preferred.indexOf(b.seq)));
}
export function preferredSequenceOrder(patterns,features={}){
 const by={enhance:['t1post','flairpost','t1postfs'],diff:['dwi','adc'],blood:['swi','swan','t2star'],flair:['flair','t2'],csf:['heavyt2','t2','flair'],mass:['t1post','t2','flair'],nerve:['ciss','fiesta','mrta'],vascular:['tofmip','tof','mra','cemrvsrc','cemrv'],atrophy:['t1pre','t1unknown'],t1:['t1pre','t1unknown']};
 const out=[];if(features.diffusion)out.push(...by.diff);if(features.enhancement)out.push(...by.enhance);if(features.swan)out.push(...by.blood);for(const p of patterns||[])out.push(...(by[p]||[]));return [...new Set([...out,'t1post','t2','flair','dwi','adc','swi'])];
}
export function planeChoices(cases,seq){
 const planes=['ax','cor','sag','unknown'];return planes.map(plane=>({plane,count:cases.filter(c=>c.panels.some(p=>p.seq===seq&&p.plane===plane)).length})).filter(p=>p.count).sort((a,b)=>b.count-a.count);
}
export function panelsFor(c,seq,plane='any'){return c.panels.filter(p=>p.seq===seq&&(plane==='any'||p.plane===plane));}
export function panelURL(row,panel){
 const u=new URL(row.url,'https://atlas.invalid/');u.searchParams.set('panel306',String(panel.index+1));return u.pathname.slice(1)+u.search+u.hash;
}
const planes={any:'Любая плоскость',ax:'Аксиальная',cor:'Корональная',sag:'Сагиттальная',unknown:'Плоскость не указана'};
function sourceLine(c){
 const p=el('p',null,'compare-attribution');
 p.append(el('small',[c.authors,c.license].filter(Boolean).join(' · ')||'Атрибуция в профильном примере'));
 if(c.source&&/^https?:\/\//.test(c.source)){const a=el('a','Источник');a.href=c.source;a.target='_blank';a.rel='noopener';p.append(a);}
 return p;
}
function profileRow(region,key){
 for(const b of region?.blocks||[])for(const row of b.entries)if(caseKey(row)===key)return row;
 return null;
}
async function appendExistingScheme(root,c){
 // Use the same existing diagram providers as the clinical viewer. No new segmentation.
 const page=c.page,entry={id:c.id,condition:c.condition,title:c.title,note:c.note,phase:c.phase};
 try{
  if(page==='brain-infections'){
   const m=await import('./infection-console.js');if(m.appendInfectionScheme(root,entry,c.condition))return true;
  }
  if(['demyelination','small-vessel'].includes(page)){
   const m=await import('./white-matter-console.js');if(m.appendWhiteMatterScheme(root,page,entry,c.condition))return true;
  }
  if(['glioblastoma','brain-metastases'].includes(page)){
   const m=await import('./tumor-console.js');if(m.appendTumorScheme(root,page,c.condition,entry))return true;
  }
  if(['epilepsy','brain-trauma','toxic-hypoxic','nvc310','neurofibromatosis','brain-clinical299'].includes(page)){
   let figs={};try{
    if(page==='epilepsy')figs=(await import('./epilepsy-figures.js')).figures;
    else if(page==='brain-trauma')figs=(await import('./brain-trauma-figures.js')).figures;
    else if(page==='toxic-hypoxic')figs=(await import('./toxic-hypoxic-figures.js')).figures;
   }catch{}
   if(figs?.[c.condition]){const m=await import('./brain-stage8-console.js');if(m.appendStage8Scheme(root,page,entry,c.condition,figs))return true;}
  }
  try{const m=await import('./case-schemes341.js');if(m.appendCaseScheme(root,'neuro',c.condition,page))return true;}catch{}
  if(['stroke','vascular-malformations','venous-aneurysm-sah','rcvs306','pacns306','moyamoya306','vascular-mimics306'].includes(page)){
   const m=await import('./vascular-console.js');if(m.appendVascularScheme(root,page,entry,c.condition))return true;
  }
  if(['atrophy','csf-disorders','brain-cysts','chiari'].includes(page)){
   const m=await import('./atrophy-csf-console.js');if(m.appendStage7Scheme(root,page,entry,c.condition))return true;
  }
  if(['epilepsy','brain-trauma','toxic-hypoxic','nvc310','neurofibromatosis','brain-clinical299'].includes(page)){
   const m=await import('./brain-stage8-console.js');if(m.appendStage8Scheme(root,page,entry,c.condition))return true;
  }
 }catch(e){console.warn('Existing diagram unavailable',c.id,e)}
 return false;
}
export function installComparison({getRegion,getFeatures,getPatterns=()=>new Set(),matchCase,onChange}){
 let keys=[],currentSeq='',currentPlane='any',panelIndexes=new Map(),generation=0;
 const dialog=$('compare-dialog'),zoom=$('compare-zoom'),tray=$('compare-tray');
 function restore(raw){keys=readCompare(raw,getRegion());}
 function clear(){keys=[];refresh();}
 function encoded(){return keys.join(',');}
 function rowFor(key){return profileRow(getRegion(),key);}
 function eligible(row){return canCompare(row);}
 function toggle(row){const key=caseKey(row);if(!eligible(row))return;
  if(keys.includes(key))keys=keys.filter(k=>k!==key);else if(keys.length<3)keys.push(key);else return;
  refresh();onChange();
 }
 function buttonFor(row){
  if(!eligible(row))return null;
  const button=el('button',null,'compare-toggle');button.type='button';button.dataset.compareKey=caseKey(row);
  button.onclick=()=>toggle(row);updateButton(button);return button;
 }
 function updateButton(b){const selected=keys.includes(b.dataset.compareKey);b.setAttribute('aria-pressed',String(selected));b.textContent=selected?'В сравнении ✓':'＋ К сравнению';b.disabled=keys.length===3&&!selected;}
 function refresh(){
  keys=keys.filter(k=>availableKeys(getRegion()).has(k)).slice(0,3);
  tray.hidden=!keys.length;$('compare-count').textContent='Выбрано '+keys.length+' / 3';
  $('compare-open').disabled=keys.length<2;
  $('compare-selected').replaceChildren(...keys.map((k,i)=>{const b=el('button',(i+1)+'. '+compareCases[k].title+' ×');b.type='button';b.title='Убрать из сравнения';b.setAttribute('aria-label','Убрать из сравнения: '+compareCases[k].title);b.onclick=()=>{keys=keys.filter(x=>x!==k);refresh();onChange();};return b;}));
  for(const b of document.querySelectorAll('[data-compare-key]'))updateButton(b);
 }
 function selectedCases(){return keys.map(k=>compareCases[k]);}
 function openZoom(panel,c){$('compare-zoom-title').textContent=c.title;$('compare-zoom-image').src=panel.file;$('compare-zoom-image').alt=panel.label;$('compare-zoom-label').textContent=panel.label;zoom.showModal();}
 function renderSequence(){
  const cases=selectedCases(),options=sequenceChoices(cases,preferredSequenceOrder(getPatterns(),getFeatures()));
  if(!options.some(x=>x.seq===currentSeq))currentSeq=options[0]?.seq||'';
  const select=$('compare-sequence');select.replaceChildren(...options.map(x=>new Option(sequenceLabels[x.seq]+' · '+x.count+'/'+cases.length,x.seq)));
  select.value=currentSeq;
  const available=planeChoices(cases,currentSeq);
  const plane=$('compare-plane');plane.replaceChildren(new Option(planes.any,'any'),...available.map(x=>new Option(planes[x.plane]+' · '+x.count+'/'+cases.length,x.plane)));
  if(currentPlane!=='any'&&!available.some(x=>x.plane===currentPlane))currentPlane='any';plane.value=currentPlane;
  const common=cases.filter(c=>panelsFor(c,currentSeq,currentPlane).length).length;
  $('compare-series-status').textContent=common===cases.length?'Последовательность представлена у всех выбранных примеров. Срезы не зарегистрированы.':'Выбранная серия / плоскость доступна у '+common+' из '+cases.length+' примеров; отсутствующие кадры не заменяются.';
  const grid=$('compare-images');grid.style.setProperty('--compare-cols',cases.length);
  grid.replaceChildren(...cases.map((c,i)=>{
   const row=rowFor(keys[i]);const container=el('article',null,'compare-column');container.append(el('h3',(i+1)+'. '+c.title));
   const panels=panelsFor(c,currentSeq,currentPlane);const viewport=el('div',null,'compare-frame');
   if(!panels.length){viewport.append(el('p','Нет отдельно подписанной панели этой серии / плоскости.','muted'));container.append(viewport);return container;}
   const key=keys[i]+'|'+currentSeq+'|'+currentPlane;let index=Math.min(panelIndexes.get(key)||0,panels.length-1);const p=panels[index];
   const b=el('button',null,'compare-image-button');b.type='button';b.setAttribute('aria-label','Увеличить: '+p.label);const image=el('img');image.decoding='async';image.src=p.file;image.alt=p.label;image.onerror=()=>{b.disabled=true;viewport.replaceChildren(el('p','Не удалось открыть исходную панель.','muted'));};b.append(image);b.onclick=()=>openZoom(p,c);viewport.append(b);container.append(viewport,el('p',p.label,'compare-panel-label'));
   if(panels.length>1){const controls=el('div',null,'compare-controls');const prev=el('button','‹'),next=el('button','›');prev.type=next.type='button';prev.disabled=index===0;next.disabled=index===panels.length-1;prev.setAttribute('aria-label','Предыдущая панель');next.setAttribute('aria-label','Следующая панель');prev.onclick=()=>{panelIndexes.set(key,index-1);renderSequence();};next.onclick=()=>{panelIndexes.set(key,index+1);renderSequence();};controls.append(prev,el('small',(index+1)+'/'+panels.length),next);container.append(controls);}
   if(p.note)container.append(el('p',p.note,'compare-panel-note'));
   if(c.phase)container.append(el('small',c.phase,'compare-panel-note'));
   if(row){const a=el('a','Открыть кадр ↗');a.href=panelURL(row,p);container.append(a);}
   container.append(sourceLine(c));return container;
  }));
 }
 function renderDifferences(){
  const cases=selectedCases(),grid=$('compare-differences');grid.replaceChildren();
  for(const f of featureDefinitions){
   if(!cases.some((c,i)=>caseEvidence[keys[i]]?.[f.id]?.length))continue;
   const section=el('section',null,'compare-diff-row');section.append(el('h4',f.label));
   const cols=el('div',null,'comparison-grid');cols.style.setProperty('--compare-cols',cases.length);
   cases.forEach((c,i)=>{const records=caseEvidence[keys[i]]?.[f.id]||[];const box=el('div',null,'compare-diff-cell');
    box.append(el('small','Пример '+(i+1)));
    if(!records.length)box.append(el('p','Не уточнено','muted'));else{
     box.append(el('p',[...new Set(records.map(r=>f.options.find(o=>o[0]===r.value)?.[1]||r.value))].join(' · ')));
     const detail=el('details');detail.append(el('summary','Подпись источника'),...records.map(r=>el('p','«'+r.quote+'»','muted')));box.append(detail);
    }
    const row=rowFor(keys[i]);const wanted=getFeatures()[f.id];if(wanted&&row){const match=matchCase(row,{[f.id]:wanted}).details[0];if(match)box.append(el('small',({match:'Совпало с уточнением',different:'Отличается от уточнения',unknown:'Не подтверждено'})[match.status],'compare-status-'+match.status));}
    cols.append(box);
   });section.append(cols);grid.append(section);
  }
  if(!grid.childElementCount)grid.append(el('p','Для выбранных примеров нет размеченных уточнений. Смотрите исходные подписи и профильные материалы.','muted'));
 }
 function renderProfiles(){
  const cases=selectedCases(),grid=$('compare-profiles');grid.style.setProperty('--compare-cols',cases.length);
  grid.replaceChildren(...cases.map((c,i)=>{const box=el('article',null,'compare-column');box.append(el('h3',(i+1)+'. '+c.title));if(c.note)box.append(el('p',c.note,'compare-panel-note'));const row=rowFor(keys[i]);if(row){const a=el('a','Случай, критерии и схемы →');a.href=row.url;box.append(a);}return box;}));
 }
 async function renderSchemes(){
  const token=++generation,cases=selectedCases(),grid=$('compare-scheme-grid');grid.style.setProperty('--compare-cols',cases.length);
  const cells=cases.map((c,i)=>{const box=el('article',null,'compare-column');box.append(el('h3','Пример '+(i+1)));return box;});grid.replaceChildren(...cells);
  await Promise.all(cases.map(async(c,i)=>{const host=el('div',null,'compare-scheme');const ok=await appendExistingScheme(host,c);if(token!==generation)return;if(ok)cells[i].append(host);else cells[i].append(el('p','Встроенная схема не найдена. Откройте профильный разбор.','muted'));const row=rowFor(keys[i]);if(row){const a=el('a','Профильная схема / разбор →');a.href=row.url;cells[i].append(a);}}));
 }
 function open(){
  if(keys.length<2)return;currentSeq=sequenceChoices(selectedCases(),preferredSequenceOrder(getPatterns(),getFeatures()))[0]?.seq||'';currentPlane='any';
  panelIndexes.clear();const known=planeChoices(selectedCases(),currentSeq).find(p=>p.plane!=='unknown'&&p.count===keys.length);if(known)currentPlane=known.plane;
  $('compare-schemes').open=false;$('compare-scheme-grid').replaceChildren();renderSequence();renderDifferences();renderProfiles();if(!dialog.open)dialog.showModal();
 }
 $('compare-open').onclick=open;$('compare-clear').onclick=()=>{clear();onChange();};
 $('compare-close').onclick=()=>dialog.close();$('compare-zoom-close').onclick=()=>zoom.close();
 dialog.addEventListener('close',()=>{generation++;$('compare-images').replaceChildren();$('compare-scheme-grid').replaceChildren();$('compare-open').focus({preventScroll:true});});
 zoom.addEventListener('close',()=>$('compare-zoom-image').removeAttribute('src'));
 $('compare-sequence').onchange=e=>{currentSeq=e.target.value;currentPlane='any';const common=planeChoices(selectedCases(),currentSeq).find(p=>p.plane!=='unknown'&&p.count===keys.length);if(common)currentPlane=common.plane;renderSequence();};
 $('compare-plane').onchange=e=>{currentPlane=e.target.value;renderSequence();};
 $('compare-schemes').addEventListener('toggle',()=>{if($('compare-schemes').open&&!$('compare-scheme-grid').childElementCount)void renderSchemes();});
 return {restore,clear,encoded,refresh,buttonFor};
}
