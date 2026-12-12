import {addCorridors} from './shoulder-corridors.js';
import {renderKneeTendonGuide} from './knee-tendon-guide264.js';
// Separate augmentation: original shoulder JSON, images and coordinates stay intact.
export async function addShoulderAnatomy(data){
 const res=await fetch('shoulder-pd-anatomy.json');if(!res.ok)throw Error('shoulder anatomy');const extra=await res.json();
 data.filters.shoulder.push(...extra.filters);data.structureNotes={...data.structureNotes,...extra.structureNotes};data.displayNames=extra.displayNames;data.seriesSlices=extra.seriesSlices;data.shoulderGuide=extra;
 try{const key=data.storageKey+':r143';if(!localStorage.getItem(key)){const saved=JSON.parse(localStorage.getItem(data.storageKey));if(saved?.groups?.shoulder){saved.groups.shoulder=[...new Set([...saved.groups.shoulder,14301])];localStorage.setItem(data.storageKey,JSON.stringify(saved))}localStorage.setItem(key,'1')}}catch{}
}
export function shoulderGuide(layer,box){
 if(!layer.data.shoulderGuide)return;
 if(layer.v.series.module==='shoulder'&&layer.data.shoulderGuide.guideTargets){renderShoulderGuide(layer,box);return}
 renderKneeTendonGuide(layer,box);
 const section=document.createElement('details');section.className='shoulderGuide';const summary=document.createElement('summary');summary.textContent=layer.data.shoulderGuide.guideTitle||'Связки, аксиллярный карман и сумки · подробнее';section.append(summary);
 const hint=document.createElement('p');hint.textContent=layer.data.shoulderGuide.guideHint||'Дополнительные ориентиры доступны на PD-SPIR. ≈ и пунктир — ожидаемая топография, не сегментация. Нажми на название, чтобы прочитать описание и перейти к контрольному срезу.';section.append(hint);
 const chapters=layer.data.shoulderGuide.guideChapters||[['Связки плеча',[9863,9864,9865,1620,1596,1601,1604,1605,1597,1621]],['Аксиллярный карман',[143201,143202,143203,143204,143205,143206]],['Сумки и подсухожильная область',[143101,143102,143103]]];
 for(const [title,ids]of chapters){const sub=document.createElement('details'),head=document.createElement('summary');head.textContent=title;sub.append(head);
  for(const id of ids){let found;const candidates=[layer.v.series,...layer.data.seriesIndex.filter(s=>s!==layer.v.series&&(layer.data.shoulderGuide.preferredSeries?layer.data.shoulderGuide.preferredSeries.includes(s.id):/_dp(?:fs)?$/.test(s.id)))];
   for(const s of candidates){const matches=[];s.frames.forEach((f,index)=>{const a=layer.slice(f,s);const p=[...(a.points||[]),...(a.regions||[])].find(p=>p.structure===id);if(p)matches.push({p,s,index})});if(matches.length){found=matches[Math.floor(matches.length/2)];break}}
   const row=document.createElement('details'),name=document.createElement('summary');name.textContent=layer.data.shoulderGuide.catalogNames?.[id]||layer.data.displayNames?.[id]||found?.p.name||String(id);row.append(name);const note=document.createElement('p');note.textContent=layer.data.structureNotes[id];row.append(note);
   if(found){const button=document.createElement('button');button.textContent='Показать · '+found.s.title+' · '+(found.index+1);button.onclick=()=>{layer.active().add(found.p.filter);layer.hiddenStructures.delete(id);layer.on=layer.names=layer.markers=layer.masks=true;layer.v.select.value=found.s.id;layer.v.select.onchange();layer.selected=id;layer.v.move(found.index);layer.syncSwitches();layer.controls.close()};row.append(button)}else{const missing=document.createElement('p');missing.textContent='Отдельная покадровая метка не добавлена.';row.append(missing)}sub.append(row);
  }section.append(sub);
 }
 const refs=document.createElement('details'),refTitle=document.createElement('summary');refTitle.textContent='Литература и ограничения';refs.append(refTitle);for(const source of layer.data.shoulderGuide.sources||[]){const p=document.createElement('p'),a=document.createElement('a');a.textContent=source.title;a.href=source.url;a.target='_blank';a.rel='noopener noreferrer';p.append(a);refs.append(p)}section.append(refs);
 const limits=document.createElement('p');limits.textContent=layer.data.shoulderGuide.limitations.join(' ');refs.append(limits);box.append(section);
}

function onFrame(layer, series, frame, id) {
 const { points = [], regions = [] } = layer.slice(frame, series);
 return points.find(p => p.structure === id) || regions.find(p => p.structure === id);
}

export function showShoulderLandmark(layer, series, index, id) {
 const marker = onFrame(layer, series, series.frames[index], id);
 if (!marker) return;
 const viewer = layer.v;
 if (viewer.series !== series) {
  viewer.select.value = series.id;
  viewer.select.onchange();
 }
 layer.active().add(marker.filter);
 if([146501,146502,146503].includes(id))layer.masks=true;
 layer.hiddenStructures.delete(id);
 if(!layer.on){layer.on=true;layer.names=true;layer.masks=true;}
 layer.markers=true;
 layer.regionOnly = false;
 layer.labelPage = 0;
 layer.selected = id;
 layer.syncSwitches();
 viewer.move(index, false);
}

function make(tag, label) {
 const node = document.createElement(tag);
 if (label) node.textContent = label;
 return node;
}

// Shoulder-only presentation. The underlying source coordinates and identifiers are retained.
export function configureShoulderStage2(data,extra){
 addCorridors(data,extra);
 const approximate=new Set(extra.approximateSourceIds||[]);
 data.masksInPoints=true;
 data.shoulderStage2=true;
 for(const id of approximate){
  const existing=data.displayNames?.[id],short=data.shortNames?.[id];
  if(existing&&!existing.startsWith('≈'))data.displayNames[id]='≈ '+existing;
  if(short&&!short.startsWith('≈'))data.shortNames[id]='≈ '+short;
 }
 for(const slice of Object.values(data.slices)){
  slice.points=(slice.points||[]).map(p=>approximate.has(p.structure)?{
   ...p,approximate:true,name:p.name.startsWith('≈')?p.name:'≈ '+p.name
  }:p);
 }
 // A ribbon can also be shown as a true hollow point in the points-only mode.
 // Its anchor is on the reviewed polyline; no projection between sequences.
 for(const ss of Object.values(extra.seriesSlices||{}))for(const slice of Object.values(ss)){
  slice.points??=[];
  for(const r of slice.regions||[]){
   if(r.nervePath)continue;
   if(!r.vertices?.length)continue;
   if(slice.points.some(p=>p.structure===r.structure)){r.labelAnchor=false;continue;}
   const [x,y]=r.vertices[Math.floor(r.vertices.length/2)];
   slice.points.push({structure:r.structure,name:r.name,shortName:r.shortName,filter:r.filter,
    category:r.category,x,y,approximate:true,provenance:'existing-ribbon-anchor'});
   r.labelAnchor=false;
  }
 }
}
const shoulderIndex=new WeakMap();
export function indexShoulderLandmarks(layer){
 let cache=shoulderIndex.get(layer.data);if(cache)return cache;
 cache=new Map();
 for(const view of layer.data.seriesIndex)for(const [index,frame]of view.frames.entries()){
  const slice=layer.slice(frame,view);
  const seen=new Set();
  for(const marker of [...(slice.points||[]),...(slice.regions||[])]){
   if(seen.has(marker.structure))continue;seen.add(marker.structure);
   if(!cache.has(marker.structure))cache.set(marker.structure,new Map());
   const bySeries=cache.get(marker.structure);
   if(!bySeries.has(view.id))bySeries.set(view.id,[]);
   bySeries.get(view.id).push({view,index,marker});
  }
 }
 shoulderIndex.set(layer.data,cache);return cache;
}
export function shoulderLandmarkTargets(layer,id){
 const indexed=indexShoulderLandmarks(layer).get(id);
 if(!indexed)return [];
 const presets=layer.data.shoulderGuide.guideTargets[id]||[];
 return layer.data.seriesIndex.flatMap(view=>{
  const matches=indexed.get(view.id)||[];if(!matches.length)return [];
  const preset=presets.find(([key])=>key===view.id);
  return [matches.find(x=>view.frames[x.index].sourceFrame===preset?.[1])||matches[Math.floor(matches.length/2)]];
 });
}
function renderShoulderGuide(layer, box) {
 const {guideTitle, guideHint, guideChapters, catalogNames, sources, limitations} = layer.data.shoulderGuide;
 const section = make('details');
 section.className = 'shoulderGuide';
 section.append(make('summary', guideTitle), make('p', guideHint));
 for (const [title, ids] of guideChapters) {
  const group = make('details');
  group.append(make('summary', title));
  for (const id of ids) {
   const targets=shoulderLandmarkTargets(layer,id);
   const row=make('details');row.dataset.landmark=id;
   const name=catalogNames[id]||targets[0]?.marker.name||String(id);
   row.append(make('summary', name));
   const note=layer.data.structureNotes[id];
   if(note)row.append(make('p',note));
   if(targets.some(t=>t.marker.approximate))row.append(make('p','≈ Ориентировочная топография; на нативной МРТ структура может отдельно не различаться.'));
   for(const {view,index,marker} of targets){
    const button=make('button',(marker.approximate?'≈ ':'')+view.title+' · '+(index+1));
    button.type='button';button.dataset.landmarkSeries=view.id;
    button.onclick=()=>{showShoulderLandmark(layer,view,index,id);layer.controls.close()};
    row.append(button);
   }
   if(!targets.length)row.append(make('p','Отдельная покадровая метка не подтверждена.'));
   group.append(row);
  }
  section.append(group);
 }
 const refs=make('details');refs.append(make('summary','Источники и границы разметки'));
 for(const text of limitations)refs.append(make('p',text));
 for(const source of sources){
  const a=make('a',source.title);a.href=source.url;a.target='_blank';a.rel='noopener noreferrer';
  const line=make('p');line.append(a);refs.append(line);
 }
 section.append(refs);box.append(section);
}
