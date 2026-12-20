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
 data.biceps={setup:bicepsSetup,slice:bicepsSlice,draw:bicepsOverlay};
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


// Long head of biceps, source coordinates (458 × 554). Each reviewed cut is
// independent. Do not copy the PD landmarks to the paired T1 or other planes.
import {projectPoint as projectBiceps} from './brain-screen-labels.js';
const parts=[
 ['Якорь','#E5A4FF','Верхняя губа и надсуставной бугорок. Здесь начинается сухожилие. Граница отдельных пучков прикрепления условна.'],
 ['Внутрисуставной ход','#5BDEFA','Горизонтальный отдел над головкой плечевой кости. На косой сагиттальной PD ищите его под надостным сухожилием, у поверхности хряща.'],
 ['Поворот · pulley','#FFCC63','В ротаторном интервале сухожилие меняет направление. Удерживающий комплекс образуют верхняя суставно-плечевая и клювовидно-плечевая связки с прилежащими волокнами манжеты. Отмечена зона поворота, а не отдельные связки.'],
 ['Вход в борозду','#7CE6B3','У верхнего края малого бугорка. Сопоставьте положение сухожилия с верхними волокнами подлопаточной мышцы.'],
 ['В борозде','#FF997B','Вертикальный внесуставной отдел между бугорками. На поперечном срезе ищите тёмный овал сухожилия внутри влагалища.'],
 ['Нижний отдел','#B2B9FF','Продолжение сухожилия у нижнего края борозды. Проследите его дистально к мышце. Точная граница мышечно-сухожильного перехода в этой серии не размечена.']
];
// Part, anchor x/y, optional in-plane course. Frame numbers are local, one-based.
const track={
 '656-contraste_dp':{
  13:[[0,221,290]],
  14:[[2,137,237],[1,170,238]],
  15:[[2,129,234],[3,125,240]],
  16:[[3,122,232]],17:[[3,122,232]],18:[[3,122,232]],
  19:[[4,125,232]],20:[[4,126,232]],21:[[4,129,231]],22:[[4,129,232]],
  23:[[4,131,231]],24:[[4,132,231]],25:[[4,134,230]],26:[[4,135,230]],
  27:[[4,137,230]],28:[[5,137,230]],29:[[5,141,229]],30:[[5,139,232]],
  31:[[5,139,232]],32:[[5,138,233]],33:[[5,138,233]]
 },
 '657-contraste_dp':{
  // At the lateral edge the superior low-signal band cannot be
  // separated from the cuff. Retain the visible distal course on cut 9.
  9:[[4,243,210],[5,255,273]],
  10:[[2,262,124],[3,236,158],[4,237,201]],11:[[1,262,123],[2,244,137],[3,231,162]],
  12:[[1,262,122]],13:[[1,262,121]],14:[[1,262,120]],15:[[1,265,121]],
  16:[[1,269,122]],17:[[1,272,123]],18:[[1,276,124]],
  19:[[0,276,125]],20:[[0,276,126]],21:[[0,276,128]]
 },
 '658-contraste_dp':{
  14:[[5,85,294,[[88,271],[85,294],[79,321]]]],
  15:[[0,158,130],[1,129,126],[4,76,216],[5,80,277,[[80,250],[80,277],[76,310]]]],
  16:[[0,163,139],[1,124,122],[2,80,136],[3,68,164],[4,71,211,[[68,180],[69,195],[71,211],[76,228]]],[5,80,268,[[79,246],[80,268],[79,291]]]],
  17:[[2,66,149],[1,122,124],[0,162,139]]
 }
};
const targets={'656-contraste_dp':[13,14,14,16,22,29],'657-contraste_dp':[19,14,10,10,10,9],'658-contraste_dp':[16,16,16,16,16,15]};
function bicepsRows(series,frame){
 const cuts=track[series?.id];
 return cuts&&frame?cuts[series.frames.indexOf(frame)+1]:null;
}
function bicepsSlice(slice,series,frame){
 const rows=bicepsRows(series,frame);
 if(!slice?.points)return slice;
 // Suppress the source fallback as well as the segment label on lateral cuts.
 if(series?.sourceSeries===657&&frame&&[5,6,7].includes(series.frames.indexOf(frame))){
  return {...slice,points:slice.points.filter(p=>p.structure!==9344)};
 }
 if(!rows)return slice;
 return {...slice,points:slice.points.map(p=>{
  if(p.structure!==9344)return p;
  const distance=r=>Math.hypot(r[1]-p.x,r[2]-p.y);
  const [i,x,y]=rows.reduce((a,b)=>distance(a)<=distance(b)?a:b), [name,color,segmentNote]=parts[i];
  return {...p,x,y,name:'Длинная головка бицепса · '+name,shortName:'Бицепс · '+name,color,preserveColor:true,segmentNote};
 })};
}
function bicepsSetup(layer){
 const viewer=layer.v;
 const bar=make('div');bar.className='lhbtCourse';
 const toggle=make('button','Бицепс · сегменты'),select=make('select');
 toggle.type='button';toggle.setAttribute('aria-pressed','false');
 select.setAttribute('aria-label','Перейти к отделу сухожилия длинной головки бицепса');
 select.add(new Option('К отделу…',''));
 parts.forEach(([label],i)=>select.add(new Option((i+1)+' · '+label,String(i))));
 bar.append(toggle,select);layer.modeBar.after(bar);
 const state=layer.lhbt={bar,toggle,select,enabled:false,part:null};
 function sync(){
  bar.hidden=!track[viewer.series.id];select.hidden=!state.enabled;
  toggle.textContent=state.enabled?'× Бицепс':'Бицепс · сегменты';
  toggle.setAttribute('aria-pressed',String(state.enabled));
 }
 function stop(){
  state.enabled=false;state.part=null;select.value='';sync();
 }
 state.stop=stop;
 const go=part=>{
  const frame=targets[viewer.series.id]?.[part];if(!frame)return;
  state.part=part;select.value=String(part);
  viewer.move(frame-1,false);
  const row=track[viewer.series.id][frame].find(r=>r[0]===part);
  const f=viewer.series.frames[frame-1],w=viewer.stage.clientWidth,h=viewer.stage.clientHeight;
  const point=projectBiceps({x:row[1],y:row[2]},f,{...viewer,x:0,y:0},w,h);
  viewer.x=w/2-point.sx;viewer.y=h/2-point.sy;viewer.transform();
 };
 toggle.onclick=()=>{
  if(state.enabled){stop();layer.render();return}
  state.enabled=true;state.part=null;layer.selected=layer.fieldSelection=null;
  sync();
  if(!track[viewer.series.id]?.[viewer.index+1])go(2);
  layer.render();
 };
 select.onchange=()=>{if(select.value!=='')go(+select.value)};
 layer.controls?.addEventListener('click',e=>{if(state.enabled&&e.target.closest('button,input,select')){stop();layer.render()}},true);
 viewer.select.addEventListener('change',()=>{
  if(!track[viewer.series.id])stop();
  else if(state.enabled)go(state.part??2);
  sync();
 });
 sync();
}
function bicepsOverlay(layer,series,frame,w,h){
 const state=layer.lhbt;
 if(!state)return false;
 state.bar.hidden=!track[layer.v.series.id];
 if(!state.enabled||!track[series.id])return false;
 layer.overlay.hidden=false;layer.overlay.style.display='block';
 layer.popup.hidden=true;layer.info.textContent='';
 const rows=bicepsRows(series,frame)||[];
 const ns='http://www.w3.org/2000/svg';
 function svg(tag,attrs,label){
  const n=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
  if(label)n.textContent=label;
  layer.overlay.append(n);return n;
 }
 const project=([x,y])=>projectBiceps({x,y},frame,layer.v,w,h);
 const current=rows.find(r=>r[0]===state.part)||rows[0];
 if(current&&series===layer.v.series&&frame===series.frames[layer.v.index])state.part=current[0];
 state.select.value=current?String(current[0]):'';
 const points=rows.map(([i,x,y,path])=>({i,...project([x,y]),path})).filter(p=>p.sx>3&&p.sx<w-3&&p.sy>3&&p.sy<h-3);
 if(!points.length){
  svg('text',{x:w/2,y:24,fill:'white',stroke:'#081820','stroke-width':4,'paint-order':'stroke','font-size':12,'text-anchor':'middle'},rows.length?'Метка за краем · выберите отдел':series.sourceSeries===657&&[5,6,7].includes(series.frames.indexOf(frame))?'Сухожилие неотчётливо · выберите отдел':'Вне разметки · выберите отдел');
  return true;
 }
 const mid=points.reduce((s,p)=>s+p.sx,0)/points.length;
 const right=mid<w/2;
 const sorted=points.sort((a,b)=>a.sy-b.sy);
 const gap=Math.min(34,(h-40)/Math.max(1,points.length-1));
 let last=0;
 for(const [idx,p] of sorted.entries()){
  const [label,color,note]=parts[p.i],selected=p.i===current[0];
  const y=last=Math.min(h-18-gap*(points.length-1-idx),Math.max(18,last+gap,p.sy));
  const x=right?w-7:7;
  const group=svg('g',{'data-lhbt':p.i,role:'button',tabindex:0,'aria-label':label,style:'pointer-events:auto;cursor:pointer'});
  const put=(tag,attrs,text)=>group.append(svg(tag,attrs,text));
  const text=(p.i+1)+' · '+label;
  const width=Math.min(w*.46,15+text.length*6.6);
  const edge=right?x-width:x+width;
  if(p.path)put('polyline',{points:p.path.map(xy=>{const a=project(xy);return a.sx+','+a.sy}).join(' '),fill:'none',stroke:color,'stroke-width':3,opacity:0.72,'stroke-dasharray':'4 3'});
  const dx=edge-p.sx,dy=y-p.sy,len=Math.hypot(dx,dy),radius=selected?6:4;
  if(len>radius)put('line',{x1:p.sx+dx*radius/len,y1:p.sy+dy*radius/len,x2:edge,y2:y,stroke:color,'stroke-width':1.2,'stroke-dasharray':'4 3'});
  put('circle',{cx:p.sx,cy:p.sy,r:9,fill:'transparent'});
  put('circle',{cx:p.sx,cy:p.sy,r:radius,stroke:color,'stroke-width':2,fill:'none'});
  put('rect',{x:right?edge:x,y:y-13,width,height:26,rx:7,fill:'#091923','fill-opacity':.91,stroke:selected?color:'none'});
  put('text',{x:right?x-5:x+5,y:y+4,'text-anchor':right?'end':'start',fill:color,'font-size':12,'font-weight':600,...(text.length*7>width-10?{textLength:width-10,lengthAdjust:'spacingAndGlyphs'}:{})},text);
  const describe=e=>{
   e.stopPropagation();state.part=p.i;state.select.value=String(p.i);
   layer.drawOverlay?.();
   layer.popupText.replaceChildren(make('strong','Сухожилие длинной головки бицепса · '+label),make('p',note),make('small','Учебный ориентир. Границы отделов условны.'));
   layer.popup.style.borderColor=color;layer.popup.hidden=false;
  };
  group.onclick=describe;group.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')describe(e)};
 }
 return true;
}
