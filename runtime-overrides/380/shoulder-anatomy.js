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
 layer.hiddenStructures.delete(id);
 layer.on = layer.names = layer.markers = layer.masks = true;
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

function renderShoulderGuide(layer, box) {
 const {guideTitle, guideHint, guideChapters, guideTargets, catalogNames, sources, limitations} = layer.data.shoulderGuide;
 const section = make('details');
 section.className = 'shoulderGuide';
 section.append(make('summary', guideTitle), make('p', guideHint));
 const series = layer.data.seriesIndex;
 for (const [title, ids] of guideChapters) {
  const group = make('details');
  group.append(make('summary', title));
  for (const id of ids) {
   const presets = guideTargets[id];
   const targets = [];
   for (const view of series) {
    const preset = presets?.find(([key]) => key === view.id);
    if (presets && !preset || !presets && !view.id.endsWith('_dp')) continue;
    const matches = view.frames.flatMap((frame, index) => {
     const marker = (!preset || frame.sourceFrame === preset[1]) && onFrame(layer, view, frame, id);
     return marker ? [{index, marker}] : [];
    });
    const match = matches[Math.floor(matches.length / 2)];
    if (match) targets.push({view, ...match});
   }
   const row = make('details');
   row.dataset.landmark = id;
   row.append(make('summary', catalogNames[id] || targets[0]?.marker.name || String(id)));
   const note = layer.data.structureNotes[id];
   if (note) row.append(make('p', note));
   for (const {view, index} of targets) {
    const button = make('button', view.title + ' · ' + (index + 1));
    button.type = 'button';
    button.dataset.landmarkSeries = view.id;
    button.onclick = () => {
     showShoulderLandmark(layer, view, index, id);
     layer.controls.close();
    };
    row.append(button);
   }
   if (!targets.length) row.append(make('p', 'Ориентир описан в справочнике.'));
   group.append(row);
  }
  section.append(group);
 }
 const refs = make('details');
 refs.append(make('summary', 'Источники и границы разметки'));
 for (const text of limitations) refs.append(make('p', text));
 for (const source of sources) {
  const a = make('a', source.title);
  a.href = source.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  const line = make('p');
  line.append(a);
  refs.append(line);
 }
 section.append(refs);
 box.append(section);
}
