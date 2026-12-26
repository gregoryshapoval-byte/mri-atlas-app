import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {addJointAnatomy} from '../build/runtime-assets/joint-anatomy.js';
import {installNerves} from '../build/runtime-assets/knee-nerve-levels.js';
import {installFields} from '../build/runtime-assets/ankle-fields.js';
import {addElbowBursae} from '../build/runtime-assets/elbow-bursae.js';
import {addHipBursae} from '../build/runtime-assets/hip-bursae.js';
import {annotationSlice,regionGeometry} from '../build/runtime-assets/anatomy-regions-layer.js';

const root='build/runtime-assets/', overrides='runtime-overrides/380/';
const json=name=>JSON.parse(readFileSync(root+name,'utf8'));
const manifest=JSON.parse(readFileSync('release-inputs/current.json'));
for(const name of ['space-masks22','peritoneum262','abdomen-mri','joint-anatomy','shoulder-anatomy','hip-bursae','elbow-bursae','elbow-bursa-paths']){
 const file=name+'.js';
 assert.ok([...manifest.additions,...manifest.overrides].includes(file));
 assert.equal(readFileSync(root+file,'utf8'),readFileSync(overrides+file,'utf8'),file);
}
const stats={atlases:0,frames:0,sourcePoints:0,excluded:0,masks:0,additionalPoints:0,regions:0,corrected:0};
const within=([x,y],w,h)=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<w&&y>=0&&y<h;
// The native T2 and pelvic layers are tested against the current slice geometry.
execFileSync(process.execPath,['tests/anatomy-layers.mjs'],{stdio:'inherit'});
globalThis.fetch=async name=>({ok:true,json:async()=>json(name)});
const joints=['knee','hip','shoulder','foot','elbow','wrist'].map(n=>n+'-mri');
for(const file of readdirSync(root).filter(n=>n.endsWith('-labels.json')&&!n.includes('-ct-'))){
 const name=file.split('-labels')[0],labels=json(file),{series}=json(name+'-data.json');
 const frames=new Map();
 for(const s of series)for(const f of s.frames){
  assert.ok(existsSync(root+f.src),f.src);
  if(frames.has(f.annotation)){
   const prev=frames.get(f.annotation);
   assert.deepEqual([f.width,f.height],[prev.width,prev.height],f.src);
  }
  frames.set(f.annotation,f);stats.frames++;
 }
 stats.atlases++;
 const layers=[labels];
 if(name==='brain')layers.push(json('brain-regional-masks.json'),json('brain-anatomy-refinements.json'));
 for(const layer of layers)for(const [id,slice] of Object.entries(layer.slices)){
  const f=frames.get(id);
  assert.ok(f,name+'/'+id);
  for(const p of slice.points||[]){
   if(name==='foot-mri'&&p.structure===277&&p.x===-1){
    // Out-of-FOV source placeholders removed by footAtlas before presentation.
    stats.excluded++;continue;
   }
   assert.ok(within([p.x,p.y],f.width,f.height),[name,id,p.name,p.x,p.y].join('/'));
   stats.sourcePoints++;
  }
  for(const m of slice.masks||[]){
   const png=readFileSync(root+m.src);
   assert.equal(png.toString('ascii',1,4),'PNG',m.src);
   assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[f.width,f.height],m.src);
   stats.masks++;
  }
 }
 if(name==='female-pelvis-mri'){
  const {addFemalePelvisAnatomy}=await import('../build/runtime-assets/female-pelvis-anatomy.js');
  await addFemalePelvisAnatomy(labels);
  for(const s of series)for(const f of s.frames){
   const slice=annotationSlice(labels,s,f);
   assert.ok(!slice.points.some(p=>p.structure===2103));
   for(const p of labels.seriesSlices[s.id]?.[f.annotation]?.points||[]){
    assert.ok(within([p.x,p.y],f.width,f.height),f.src);stats.additionalPoints++;
   }
  }
 }
 if(!joints.includes(name))continue;
 labels.seriesIndex=series;
 await addJointAnatomy(name,labels);
 if(name==='knee-mri'){
  globalThis.document={querySelector:()=>null};
  (await import('../build/runtime-assets/knee-meniscal-anatomy.js')).addKneeMeniscalAnatomy(labels,series);
  installNerves(labels,series);
 }
 if(name==='foot-mri')installFields(labels);
 if(name==='hip-mri')addHipBursae(labels);
 if(name==='elbow-mri')addElbowBursae(labels);
 const raw=json(name+'-anatomy'+({'foot-mri':151,'knee-mri':149,'hip-mri':149}[name]||146)+'.json');
 let changed=0,fields=0;
 for(const [sid,cuts] of Object.entries(labels.seriesSlices))for(const [id,slice] of Object.entries(cuts)){
  const s=series.find(v=>v.id===sid),f=s?.frames.find(v=>v.annotation===id);
  const key=name+'/'+sid+'/'+id;
  assert.ok(f,key);
  const view={flipX:1,flipY:1,rotation:0,zoom:1,x:0,y:0};
  for(const p of slice.points||[]){
   assert.ok(within([p.x,p.y],f.width,f.height),key);
   stats.additionalPoints++;
  }
  for(const [j,r] of (slice.regions||[]).entries()){
   if(name==='hip-mri'&&r.structure>=7000&&r.structure<7500){
    const p=annotationSlice(labels,s,f).points.find(v=>v.structure===r.structure);
    assert.ok(p?.approximate&&p.shortName.startsWith('≈ '),key);
   }
   const original=raw.seriesSlices[sid]?.[id]?.regions?.[j];
   if(original&&JSON.stringify(original.vertices)!==JSON.stringify(r.vertices)){
    assert.equal(r.structure,original.structure);
    assert.ok([144202,144203,144207,144208,144301,144303,144305,144307,144308,151103].includes(r.structure));
    changed++;
   }
   assert.ok(r.vertices.length>=2&&r.vertices.every(p=>within(p,f.width,f.height)),key+'/'+r.structure);
   const g=regionGeometry(r,f,view,700,760);
   assert.ok(g.visible&&Number.isFinite(g.width),key);
   fields++;
  }
 }
 if(name==='shoulder-mri'){
  const commands=[];
  globalThis.document={createElementNS:(_,tag)=>({tag,attrs:{},setAttribute(k,v){this.attrs[k]=v},append(){}})};
  for(const s of series){
   const segments=new Set();
   let cuts=0;
   const layer={v:{series:s,zoom:1,flipX:1,flipY:1,x:0,y:0,rotation:0},
    lhbt:{bar:{},select:{},enabled:true},overlay:{style:{},append:n=>commands.push(n)},popup:{},info:{}};
   for(const [i,f] of s.frames.entries()){
    commands.length=0;layer.v.index=i;
    const show=labels.biceps.draw(layer,s,f,700,760);
    assert.equal(show,s.id.endsWith('_dp'));
    const groups=commands.filter(n=>n.tag==='g');
    if(groups.length)cuts++;
    for(const g of groups)segments.add(g.attrs['data-lhbt']);
    if(s.sourceSeries===657&&i>=5&&i<=7)assert.equal(groups.length,0);
   }
   if(s.id.endsWith('_dp')){
    assert.equal(cuts,({656:21,657:13,658:4})[s.sourceSeries]);
    assert.deepEqual([...segments].sort(),[0,1,2,3,4,5]);
   }
  }
  for(const s of series.filter(v=>v.sourceSeries===657))for(const i of [5,6,7]){
   const f=s.frames[i],slice=annotationSlice(labels,s,f);
   assert.ok(!labels.biceps.slice(slice,s,f).points.some(p=>p.structure===9344));
  }
 }
 assert.equal(changed,({'knee-mri':16,'foot-mri':30}[name]||0),name);
 stats.regions+=fields;stats.corrected+=changed;
 console.log(name,fields,changed);
}
assert.equal(stats.excluded,14);
assert.ok(stats.atlases>=21);
console.log(stats);
assert.equal(stats.regions,1276+308+118); // additional per-image ribbons for hip and elbow
