import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
const base=process.env.SHOULDER_FIXTURES||'app/src/main/assets';
const runtime=process.env.SHOULDER_RUNTIME||'runtime-overrides/380';
const read=(p)=>fs.readFileSync(p,'utf8');
const json=(p)=>JSON.parse(read(p));
const data=json(base+'/shoulder-mri-data.json');
const labels=json(base+'/shoulder-mri-labels.json');
const extra=json(runtime+'/shoulder-mri-anatomy146.json');
const source=read(runtime+'/shoulder-anatomy.js');
// Only the unused knee guide dependency is replaced; execute actual shoulder functions.
const code=source.replace('./shoulder-corridors.js','data:text/javascript;base64,'+Buffer.from(read(runtime+'/shoulder-corridors.js')).toString('base64')).replace(/^import .*knee-tendon-guide264\.js';/m,'const renderKneeTendonGuide=()=>{};');
const {configureShoulderStage2,shoulderLandmarkTargets,showShoulderLandmark}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const before=structuredClone(labels.slices);
Object.assign(labels,{seriesIndex:data.series,shoulderGuide:extra,seriesSlices:extra.seriesSlices,displayNames:extra.displayNames,shortNames:extra.shortNames,pointPresentation:extra.pointPresentation,structureNotes:extra.structureNotes});
labels.filters.shoulder.push(...extra.filters);
configureShoulderStage2(labels,extra);
function slice(frame,series){
 const original=labels.slices[frame.annotation];
 const e=extra.seriesSlices[series.id]?.[frame.annotation]||{};
 return {points:[...original.points.filter(p=>!e.suppress?.includes(p.structure)).map(p=>({...p,filter:extra.pointPresentation[p.structure]?.filter??p.filter})),...e.points||[]],regions:e.regions||[]};
}
const layer={data:labels,slice};
const guideIds=extra.guideChapters.flatMap(x=>x[1]);
assert.equal(guideIds.length,new Set(guideIds).size);
assert.equal(data.series.length,6);
assert.equal(data.series.reduce((n,s)=>n+s.frames.length,0),230);
const ids=new Set(labels.filters.shoulder.map(x=>x.id));
for(const [ann,s]of Object.entries(before)){
 assert.deepEqual(labels.slices[ann].points.map(p=>[p.id,p.structure,p.x,p.y]),s.points.map(p=>[p.id,p.structure,p.x,p.y]));
 for(const p of s.points)assert(guideIds.includes(p.structure),'Missing source ID '+p.structure);
}
let markers=0,regions=0,targets=0;
for(const series of data.series)for(const frame of series.frames){
 const p=process.env.SHOULDER_IMAGES?process.env.SHOULDER_IMAGES+'/'+frame.original+'.jpg':base+'/'+frame.src;
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'),frame.sha256);
 const sl=slice(frame,series);
 for(const p of sl.points){
  assert(ids.has(p.filter));assert(p.x>=0&&p.x<frame.width&&p.y>=0&&p.y<frame.height);
  if(p.provenance==='manual-shoulder-stage2'){markers++;assert(p.approximate)}
  if(extra.approximateSourceIds.includes(p.structure))assert(p.approximate);
 }
 for(const r of sl.regions){
  assert(ids.has(r.filter));assert(r.vertices.every(([x,y])=>x>=0&&x<frame.width&&y>=0&&y<frame.height));
  assert(sl.points.some(p=>p.structure===r.structure),'Ribbon dot absent');
  if(r.provenance==='manual-shoulder-stage2'){regions++;assert(r.approximate)}
 }
}
for(const id of guideIds){const ts=shoulderLandmarkTargets(layer,id);assert(ts.length,'No control frame for '+id);for(const t of ts){targets++;assert(slice(t.view.frames[t.index],t.view).points.some(p=>p.structure===id)||slice(t.view.frames[t.index],t.view).regions.some(p=>p.structure===id))}}
assert.equal(markers,50);assert.equal(regions,16);
for(const n of [88,89,90,91,92,93]){const f=data.series.find(s=>s.id==='658-contraste_dp').frames.find(f=>f.sourceFrame===n);assert(!extra.seriesSlices['658-contraste_dp'][f.annotation].regions.some(r=>[143102,143103].includes(r.structure)))}
const t=shoulderLandmarkTargets(layer,146201)[0];let moved=-1;const enabled=new Set([1227,1230]);
Object.assign(layer,{v:{series:t.view,move(i){moved=i}},hiddenStructures:new Set(),active:()=>enabled,on:true,names:false,masks:false,markers:true,syncSwitches(){}});
showShoulderLandmark(layer,t.view,t.index,146201);
assert.equal(moved,t.index);assert(enabled.has(1227)&&enabled.has(1230)&&enabled.has(14602));assert(!layer.names&&!layer.masks);
const shared=read(runtime+'/brain-labels.js');
assert(shared.includes("['pointsPlain',this.data.wristProfileModes?'Только точки':'Точки без полей',false]"));
assert(shared.includes("(this.data.shoulderStage2||this.data.pelvicProfileModes||this.data.wristProfileModes)&&!this.masks?'pointsPlain'"));
assert(labels.masksInPoints&&labels.shoulderStage2);
console.log('PASS 230 image hashes; source coordinates preserved; '+markers+' new points, '+regions+' new regions; '+guideIds.length+' guide entries, '+targets+' valid series transitions; multi-selection and mode preservation.');
