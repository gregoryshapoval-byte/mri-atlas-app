import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {masks,abdomenAnchor,linkedSpace} from '../runtime-overrides/380/space-masks22.js';
import {addJointAnatomy} from '../build/runtime-assets/joint-anatomy.js';
import {installNerves} from '../build/runtime-assets/knee-nerve-levels.js';
import {installFields} from '../build/runtime-assets/ankle-fields.js';
import {addElbowBursae} from '../build/runtime-assets/elbow-bursae.js';
import {addHipBursae} from '../build/runtime-assets/hip-bursae.js';
import {annotationSlice,regionGeometry} from '../build/runtime-assets/anatomy-regions-layer.js';
import {spaces} from '../build/runtime-assets/peritoneum262-data.js';

const root='build/runtime-assets/', overrides='runtime-overrides/380/';
const json=name=>JSON.parse(readFileSync(root+name,'utf8'));
const manifest=JSON.parse(readFileSync('release-inputs/current.json'));
for(const name of ['space-masks22','peritoneum262','abdomen-mri','joint-anatomy','shoulder-anatomy','hip-bursae','elbow-bursae','elbow-bursa-paths']){
 const file=name+'.js';
 assert.ok([...manifest.additions,...manifest.overrides].includes(file));
 assert.equal(readFileSync(root+file,'utf8'),readFileSync(overrides+file,'utf8'),file);
}
const stats={atlases:0,frames:0,sourcePoints:0,excluded:0,masks:0,additionalPoints:0,regions:0,corrected:0,spaces:0};
const within=([x,y],w,h)=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<w&&y>=0&&y<h;
const orient=([x,y],[u,v],[p,q])=>(u-x)*(q-y)-(v-y)*(p-x);
function polygon(points,w,h,key){
 assert.ok(points.length>=3&&points.every(p=>within(p,w,h)),key);
 const edges=points.map((a,i)=>[a,points[(i+1)%points.length]]);
 assert.ok(Math.abs(edges.reduce((s,[a,b])=>s+orient([0,0],a,b),0))>0,key);
 for(const [a,b] of edges)for(const [c,d] of edges)
  assert.ok(orient(a,b,c)*orient(a,b,d)>=0||orient(c,d,a)*orient(c,d,b)>=0,key);
 return ([x,y])=>edges.filter(([[u,v],[a,b]])=>(v>y)!==(b>y)&&x<u+(a-u)*(y-v)/(b-v)).length%2===1;
}
for(const [group,entries] of Object.entries(masks)){
 const abd=group==='abd',female=group==='female';
 const series=!abd&&json(group+'-pelvis-mri-data.json').series;
 for(const [id,row] of Object.entries(entries)){
  assert.ok(spaces.some(s=>s.id===id),id);
  for(let a=0;a<3;a++){
   const [k,path]=row[a],key=[group,id,a].join('/');
   const inside=polygon(path.split(' ').map(p=>p.split(',').map(Number)),abd?256:200,abd?192:200,key);
   if(abd){
    assert.ok(Number.isInteger(k)&&k>=0&&k<(a?256:36));
    assert.ok(inside(abdomenAnchor(row,a)),key);
    const link=linkedSpace(id,row[0][0]);
    assert.deepEqual([link.x,link.y],[row[1][0]+.5,row[2][0]+.5]);
    assert.equal(linkedSpace(id,row[0][0]+1),null);
   }else{
    const num=(female?629:312)+a,frame=female?k:k+[0,65,145][a];
    const src=series.find(s=>s.id===num+'-contraste_').frames.find(f=>f.sourceFrame===frame)?.src;
    const name=female?num+'-contraste_-'+String(k).padStart(4,'0'):['ax','sag','cor'][a]+'-'+String(k).padStart(3,'0');
    assert.equal(src,group+'-pelvis-mri-images/'+name+'.jpg',key);
   }
   stats.spaces++;
  }
 }
}
assert.equal(stats.spaces,183);
assert.equal(linkedSpace('__proto__',0),null);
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

// Exercise the real event handlers with a recording 2D context. No browser
// layout or Android pixel rendering is implied by these assertions.
const noop=()=>{},arcs=[],ui={};
const ctx=new Proxy({
 getImageData:()=>({data:new Uint8ClampedArray(4)}),
 arc:(x,y,r)=>arcs.push([x,y,r]),
 setTransform:()=>{arcs.length=0}
},{get:(target,key)=>target[key]??noop});
const element=()=>({append:noop,add:noop,setAttribute:noop,getContext:()=>ctx});
globalThis.document={getElementById:id=>ui[id]??=element(),createElement:element,addEventListener:noop};
globalThis.Option=class {};
globalThis.Image=class {async decode(){}};
globalThis.history={replaceState:noop};
globalThis.sessionStorage={getItem:()=>null,setItem:noop};
for(const [id,row] of Object.entries(masks.abd)){
 globalThis.location={search:'?slice='+row[0][0]+'&space262='+id};
 await import('../build/runtime-assets/abdomen-mri.js?space='+id);
 const centre=[row[1][0]+.5,row[2][0]+.5,3.8];
 assert.deepEqual(arcs,[centre],id);
 ui.mask.onclick();assert.equal(arcs.length,0);
 ui.mask.onclick();assert.deepEqual(arcs,[centre]);
 ui.next.onclick();assert.ok(!ui.txt.textContent.includes(row[3]));
 ui.prev.onclick();assert.deepEqual(arcs,[centre]);
 ui.t1.onclick();assert.equal(arcs.length,0);
 ui.t2.onclick();assert.deepEqual(arcs,[centre],id);
}
let n=0;
for(const [i,[t1,t2]] of [[0,5],[4,9],[6,10],[8,12],[11,15],[14,18],[20,21]].entries()){
 ui.level.onchange({target:{value:String(i)}});
 const expected=arcs.slice();
 const marks=expected.filter(p=>p[2]===3.8),numbers=expected.filter(p=>p[2]===5.6);
 assert.equal(marks.length,numbers.length);
 for(const [x,y] of numbers)for(const [u,v] of marks)assert.ok(Math.hypot(x-u,y-v)>9.4);
 n+=marks.length;
 assert.equal(ui.pos.value,t2);
 ui.t1.onclick();assert.equal(ui.pos.value,t1);
 ui.t2.onclick();assert.equal(ui.pos.value,t2);
 assert.deepEqual(arcs,expected);
}
assert.equal(n,25);
console.log('23 abdominal targets, seven T1/T2 pairs and 25 markers OK');
