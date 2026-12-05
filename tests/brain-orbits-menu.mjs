import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=async n=>JSON.parse(await readFile(resolve(root,n)));
const local=n=>import(new URL(n,'file://'+root));
const {withOrbits,orbitalGroups,orbitalRoots,orbitalDefinitions,orbitalIds,newOrbitalIds,orbitalSharedIds,orbitFrame,orbitPointVisible,drawOrbitalFields,isOrbitalFrame}=await local('orbits-menu.js');
const {withSkullBaseSpaces}=await local('skull-base-spaces.js');
const {withHeadMuscles}=await local('head-muscles.js');
const {withCranialNerves}=await local('cranial-nerves.js');
const {withMeningesMenu}=await local('meninges-menu.js');
const {withSkullBones}=await local('skull-bones-menu.js');
const {setFieldOrientation}=await local('field-interaction.js');
const [original,regional,manifest,ct,ctLabels]=await Promise.all(['brain-labels.json','brain-regional-masks.json','brain-data.json','head-ct-data.json','head-ct-labels.json'].map(read));
const slices={...original.slices};
for(const [id,s]of Object.entries(regional.slices)){const old=slices[id]??{points:[],masks:[]};slices[id]={...old,points:[...old.points,...s.points],masks:[...old.masks,...s.masks]};}
manifest.series.forEach(setFieldOrientation);
const searchSeries=manifest.series.filter(s=>s.module==='brain3dmri');
const base={...original,slices,searchSeries,filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri,...regional.filters]}};
const before=withSkullBones(withMeningesMenu(withSkullBaseSpaces(withHeadMuscles(withCranialNerves(base,manifest.series),manifest.series),manifest.series)));
const data=withOrbits(before),fs=data.filters.brain3dmri;
assert.equal(orbitalRoots.length,6);assert.equal(orbitalDefinitions.length,19);assert.equal(newOrbitalIds.size,25);
assert.equal(data.headMuscleFields,before.headMuscleFields);
assert.equal(data.cranialNerveFields,before.cranialNerveFields);
assert.equal(data.boneFields,before.boneFields);
assert.equal(data.skullSpaceFields,before.skullSpaceFields);
for(const id of orbitalIds)assert.equal(fs.filter(f=>f.id===id).length,1,'unique filter '+id);
for(const id of orbitalSharedIds)assert.equal(fs.find(f=>f.id===id),before.filters.brain3dmri.find(f=>f.id===id),'reused filter identity '+id);
function segmentDistance(x,y,a,b){
 const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
 return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);
}
function insidePrior(x,y,f){
 for(const m of data.headMuscleFields[f.annotation]??[]){
  if(m.filter<5014||m.filter>5020)continue;
  const a=m.angle*Math.PI/180,dx=x-m.x,dy=y-m.y;
  if(((dx*Math.cos(a)+dy*Math.sin(a))/m.rx)**2+((-dx*Math.sin(a)+dy*Math.cos(a))/m.ry)**2<=1)return true;
 }
 for(const n of data.cranialNerveFields[f.annotation]??[]){
  if(![4902,4903,4904,4906,4914].includes(n.filter))continue;
  if(n.points){if(n.points.slice(1).some((b,j)=>segmentDistance(x,y,n.points[j],b)<=4))return true;}
  else if(Math.hypot(x-n.center[0],y-n.center[1])<=n.radius)return true;
 }
 return false;
}
const count={},seen=new Set();let suppressed=0,links=0,fatChecked=0;
for(const s of searchSeries){
 let frames=0,points=0,fields=0;
 for(const [i,f]of s.frames.entries()){
  const old=before.slices[f.annotation],now=data.slices[f.annotation];
  assert.deepEqual(now.masks,old.masks);
  assert.deepEqual(now.points.slice(0,old.points.length),old.points);
  const added=now.points.slice(old.points.length);
  if(added.length){frames++;assert.ok(isOrbitalFrame(s,i));}
  for(const p of added){assert.ok(p.approximate&&p.name.startsWith('≈'));assert.ok(p.x>=0&&p.x<f.width&&p.y>=0&&p.y<f.height);seen.add(p.filter);points++;
   if(s.id==='sag')assert.equal(p.orbitalSide,'L');
   if(!orbitPointVisible(p,f,new Set(orbitalRoots))){suppressed++;assert.ok(orbitPointVisible(p,f,new Set([p.filter])));}
  }
  for(const l of data.orbitalFields[f.annotation]??[]){fields++;
   if(l.shape==='ellipse'){assert.ok([5810,5811,5820,5821,5822].includes(l.filter));assert.ok(l.x-l.rx>=0&&l.y-l.ry>=0&&l.x+l.rx<f.width&&l.y+l.ry<f.height);
    if([5820,5821,5822].includes(l.filter)){
     fatChecked++;
     for(let y=Math.ceil(l.y-l.ry);y<=l.y+l.ry;y++)for(let x=Math.ceil(l.x-l.rx);x<=l.x+l.rx;x++)
      if(((x-l.x)/l.rx)**2+((y-l.y)/l.ry)**2<=1)assert.ok(!insidePrior(x,y,f),'fat intersects existing muscle/nerve '+f.annotation);
    }
   }
   else {assert.equal(l.filter,5823);assert.equal(s.id,'cor');assert.ok(l.polygon.every(([x,y])=>x>=0&&x<f.width&&y>=0&&y<f.height));}
  }
 }
 count[s.id]={frames,points,fields};assert.ok(frames>20&&fields>20);
}
assert.ok(suppressed>0);
for(const [id,, ,ctId]of orbitalDefinitions){
 assert.ok(seen.has(id),'missing orbit detail '+id);assert.ok(orbitFrame(data,searchSeries[0],0,[id]));
 const dest=data.structureLinks[860000+id];assert.ok(dest.length);
 for(const l of dest){
  const q=new URL(l.url,'https://local.test/'),sid=q.searchParams.get('series'),frame=Number(q.searchParams.get('frame')),structure=Number(q.searchParams.get('structure'));
  if(!sid){assert.equal(ctId,0);continue;}
  assert.equal(ctId,structure);
  const f=ct.series.find(s=>s.id===sid).frames.find(f=>f.sourceFrame===frame);assert.ok(ctLabels.slices[f.annotation].points.some(p=>p.structure===structure));links++;
 }
}
const drawn=[],fakeNode=()=>({dataset:{},classList:{add(){}},attributes:{},setAttribute(k,v){this.attributes[k]=v}});
globalThis.document={createElementNS(){return fakeNode()}};
const frame=searchSeries.find(s=>s.id==='cor').frames[24],layer={masks:true,data,active:()=>new Set([5823]),overlay:{append(n){drawn.push(n)}}};
drawOrbitalFields(layer,frame,{zoom:1,rotation:0,flipX:1,flipY:1,x:0,y:0},393,600);
assert.equal(drawn.length,2);assert.ok(drawn.every(n=>n.attributes.fill==='none'&&n.attributes['stroke-dasharray']));
layer.masks=false;drawn.length=0;drawOrbitalFields(layer,frame,{},393,600);assert.equal(drawn.length,0);
delete globalThis.document;
console.log('Orbits',count,'shared filters',orbitalSharedIds.size,'suppressed details',suppressed,'verified CT links',links,'fat patches checked',fatChecked);
for(const id of orbitalSharedIds)if(!orbitFrame(data,searchSeries[0],0,[id]))console.log('Shared filter has no orbital-plane point',id);
