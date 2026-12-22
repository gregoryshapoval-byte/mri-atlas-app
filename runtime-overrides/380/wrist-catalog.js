import {annotationSlice} from './anatomy-regions-layer.js';
import {mountWristLandmarks} from './wrist-viewer.js';
const norm=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[асмр]/g,c=>({'а':'a','с':'c','м':'m','р':'p'}[c]));
function ids(layer,root){const out=[root];for(const id of out)for(const f of layer.filters())if(f.parent===id&&!out.includes(f.id))out.push(f.id);return out}
export function setupBlocks(layer){
 if(layer.data.wristLandmarks)mountWristLandmarks(layer);
 if(!layer.data.blocks)return;
 const bar=document.createElement('div');bar.className='anatomyBlocks';bar.setAttribute('aria-label','Блоки связок');layer.blockInputs=[];
 for(const block of layer.data.blocks){const label=document.createElement('label'),input=document.createElement('input');input.type='checkbox';input.setAttribute('role','switch');input.dataset.block=block.id;input.onchange=()=>{const groupIds=ids(layer,block.id);for(const id of groupIds)input.checked?layer.active().add(id):layer.active().delete(id);if(input.checked){layer.on=true;for(const s of layer.data.seriesIndex||[])for(const f of s.frames)for(const p of annotationSlice(layer.data,s,f).points)if(groupIds.includes(p.filter))layer.hiddenStructures.delete(p.structure)}layer.syncSwitches();layer.filtersUI();layer.render()};label.append(input,document.createTextNode(block.name));bar.append(label);layer.blockInputs.push({input,root:block.id})}
 layer.v.el.querySelector('.panelHead').after(bar);syncBlocks(layer);
}
export function syncBlocks(layer){for(const {input,root}of layer.blockInputs||[]){const groupIds=ids(layer,root),used=groupIds.filter(id=>layer.filters().some(f=>f.id===id&&!layer.filters().some(x=>x.parent===id)));input.checked=layer.on&&used.some(id=>layer.active().has(id));input.indeterminate=input.checked&&used.some(id=>!layer.active().has(id))}}
const seriesIndexes = new WeakMap();

function seriesIndex(data) {
  if (!seriesIndexes.has(data)) {
    const index = new Map();
    for (const series of data.seriesIndex ?? []) {
      const byStructure = new Map();
      series.frames.forEach((frame,index)=>{
        const slice = annotationSlice(data,series,frame);
        for (const point of [...slice.points,...(slice.regions ?? [])]) {
          if (!byStructure.has(point.structure)) byStructure.set(point.structure,[]);
          byStructure.get(point.structure).push({p:point,index,series});
        }
      });
      index.set(series,byStructure);
    }
    seriesIndexes.set(data,index);
  }
  return seriesIndexes.get(data);
}

function activeSeries(layer) {
  const current = layer.v.series;
  const others = (layer.data.seriesIndex ?? []).filter(series=>series!==current && series.group===current.group);
  return [current,...others];
}

function match(layer, structures, preferredSeries) {
  const index = seriesIndex(layer.data);
  const [current,...others] = activeSeries(layer);
  const pd = others.filter(series=>/_dp(?:fs)?$/.test(series.id));
  const order = [current,...pd,...others.filter(series=>!pd.includes(series))];
  const preferred = order.findIndex(series=>series.id===preferredSeries);
  if (preferred>0) order.unshift(...order.splice(preferred,1));
  for (const series of order) {
    const hits = structures.flatMap(id=>index.get(series)?.get(id) ?? []).sort((a,b)=>a.index-b.index);
    if (hits.length) return hits[Math.floor(hits.length/2)];
  }
  return null;
}

function jump(layer, hit) {
  const viewer = layer.v;
  if (viewer.series!==hit.series) {
    viewer.select.value = hit.series.id;
    viewer.select.onchange();
  }
  layer.active().add(hit.p.filter);
  layer.hiddenStructures.delete(hit.p.structure);
  layer.setMode('labels',true);
  layer.selected = hit.p.structure;
  viewer.move(hit.index);
  if(!hit.p.vertices){
    viewer.focusedStructure=hit.p.structure;
    viewer.focusAnatomyPoint();
  }else viewer.reset(true);
  layer.syncSwitches();
  layer.filtersUI();
  layer.render();
  layer.controls.close();
}

function destination({series,index}) {
  const plane = series.plane==='Фронтальный' ? 'Корональная' : series.plane==='Аксиальный' ? 'Аксиальная' : 'Сагиттальная';
  if (series.group==='vascular') return series.title+' · ракурс '+(index+1);
  const sequence = series.title.split(' · ')[0];
  return plane+' · '+sequence+' · кадр '+(index+1);
}

function row(layer,item) {
  const hit = match(layer,item.structures,item.preferredSeries);
  const details = document.createElement('details');
  details.className = 'catalogRow';
  const summary = document.createElement('summary');
  const provenance = hit ? (hit.p.approximate?'≈ учебный ориентир':'Исходная метка') : 'Нет отдельной метки';
  summary.append(document.createTextNode(item.name));
  const caption = document.createElement('small');
  caption.textContent = hit ? provenance+' · '+destination(hit) : provenance;
  caption.className = 'wrist-result-detail';
  summary.append(caption);
  details.append(summary);
  const note = document.createElement('p');
  note.textContent = item.reason;
  details.append(note);
  if (hit) {
    const button = document.createElement('button');
    button.textContent = 'Показать · '+destination(hit);
    button.onclick = ()=>jump(layer,hit);
    details.append(button);
  }
  return details;
}

export function catalogMenu(layer,box) {
  if (!layer.data.catalog) return;
  const details = document.createElement('details');
  details.className = 'wristCatalog';
  const summary = document.createElement('summary');
  summary.textContent = 'Каталог связок ('+layer.data.catalog.length+')';
  details.append(summary);
  details.addEventListener('toggle',()=>{
    if (details.open && details.children.length===1) {
      for (const item of layer.data.catalog) details.append(row(layer,item));
    }
  });
  box.append(details);
}

export function catalogSearch(layer) {
  const box = layer.controls.querySelector('.searchResults');
  const q = norm(layer.controls.querySelector('.search').value.trim());
  box.replaceChildren();
  if (q.length<2) return;
  const matched = layer.data.catalog.filter(item=>norm(item.name+' '+item.structures.map(id=>layer.data.searchAliases?.[id] || '').join(' ')).includes(q));
  for (const item of matched) box.append(row(layer,item));
  const seen = new Set(matched.flatMap(item=>item.structures));
  const index = seriesIndex(layer.data);
  for (const series of activeSeries(layer)) {
    for (const [id,hits] of index.get(series) ?? []) {
      if (seen.has(id)) continue;
      const hit = hits[Math.floor(hits.length/2)];
      const {p} = hit;
      if (!norm(p.name+' '+(layer.data.searchAliases?.[id] || '')).includes(q)) continue;
      seen.add(id);
      if (box.children.length>=45) return;
      const button = document.createElement('button');
      button.textContent = p.name+' · '+destination(hit);
      button.onclick = ()=>jump(layer,hit);
      box.append(button);
    }
  }
  if (!box.childElementCount) box.textContent = 'В текущем наборе не найдено.';
}

// Some ligament components only have PD-SPIR landmarks, occasionally in one plane.
// Resolve against the visible point/region index, never reuse a slice number across series.
export function wristGroupTarget(layer,box,parent){
 if(!layer.data.wristLandmarks)return false;
 const v=layer.v;
 layer.controls.classList.toggle('wristNested',!!parent);
 if(!parent||layer.structureCache.has(parent)||layer.filters().some(f=>f.parent===parent))return false;
 const map=seriesIndex(layer.data);
 const candidates=[];
 for(const series of layer.data.seriesIndex.filter(s=>s.group==='multiplanar')){
  const hits=[...map.get(series).values()].flat().filter(h=>h.p.filter===parent).sort((a,b)=>a.index-b.index);
  if(hits.length)candidates.push(hits[Math.floor(hits.length/2)]);
 }
 const info=document.createElement('p');
 info.className='wristHint';
 info.textContent='В этой серии нет отдельных меток. '+(candidates.length?'Открыть размеченный срез':'');
 box.append(info);
 candidates.sort((a,b)=>Number(b.series.plane===v.series.plane)-Number(a.series.plane===v.series.plane));
 for(const hit of candidates){
  const button=document.createElement('button');
  button.className='wristJump';button.type='button';
  button.textContent=destination(hit);
  button.onclick=()=>{
   if(v.series.group!=='multiplanar'){
    location.href='wrist-mri.html?'+new URLSearchParams({series:hit.series.id,frame:hit.series.frames[hit.index].sourceFrame,structure:hit.p.structure});
   }else jump(layer,hit);
  };
  box.append(button);
 }
 return true;
}

export function wristStructureButton(layer,id,name){
 const b=document.createElement('button');
 b.type='button';b.textContent=name;b.className='wristStructure';
 b.setAttribute('aria-label','Показать на срезе · '+name);
 b.onclick=()=>{
  const hit=match(layer,[id]);
  if(hit)jump(layer,hit);
 };
 return b;
}
