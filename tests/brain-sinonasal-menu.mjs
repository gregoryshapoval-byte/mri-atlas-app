import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=async n=>JSON.parse(await readFile(resolve(root,n)));
const local=n=>import(new URL(n,'file://'+root));
const {withSinonasal,sinonasalGroups,sinonasalRoots,sinonasalDefinitions,sinonasalIds,sinonasalFrame,sinonasalPointVisible,drawSinonasalFields}=await local('sinonasal-menu.js');
const {withOrbits}=await local('orbits-menu.js');
const {withSkullBones}=await local('skull-bones-menu.js');
const {withSkullBaseSpaces}=await local('skull-base-spaces.js');
const {withHeadMuscles}=await local('head-muscles.js');
const {withCranialNerves}=await local('cranial-nerves.js');
const {withMeningesMenu}=await local('meninges-menu.js');
const {setFieldOrientation}=await local('field-interaction.js');
const [original,regional,manifest,ct,ctLabels]=await Promise.all(['brain-labels.json','brain-regional-masks.json','brain-data.json','head-ct-data.json','head-ct-labels.json'].map(read));
const slices={...original.slices};
for(const [id,s]of Object.entries(regional.slices)){const old=slices[id]??{points:[],masks:[]};slices[id]={...old,points:[...old.points,...s.points],masks:[...old.masks,...s.masks]};}
manifest.series.forEach(setFieldOrientation);
const searchSeries=manifest.series.filter(s=>s.module==='brain3dmri');
const base={...original,slices,searchSeries,filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri,...regional.filters]}};
const before=withOrbits(withSkullBones(withMeningesMenu(withSkullBaseSpaces(withHeadMuscles(withCranialNerves(base,manifest.series),manifest.series),manifest.series))));
const data=withSinonasal(before),fs=data.filters.brain3dmri;
assert.equal(sinonasalRoots.length,4);assert.equal(sinonasalDefinitions.length,22);assert.equal(sinonasalIds.size,26);
for(const key of ['orbitalFields','headMuscleFields','cranialNerveFields','boneFields','skullSpaceFields'])assert.equal(data[key],before[key]);
for(const id of sinonasalIds)assert.equal(fs.filter(f=>f.id===id).length,1);
for(const g of sinonasalGroups)for(const id of g[3])assert.equal(fs.find(f=>f.id===id).parent,g[0]);
const count={},seen=new Set(),markers=new Set();let links=0,suppressed=0;
for(const s of searchSeries){
 let frames=0,points=0,fields=0;
 for(const [i,f]of s.frames.entries()){
  const old=before.slices[f.annotation],now=data.slices[f.annotation];
  assert.deepEqual(now.masks,old.masks);assert.deepEqual(now.points.slice(0,old.points.length),old.points);
  const added=now.points.slice(old.points.length);if(added.length)frames++;
  for(const p of added){
   assert.ok(p.approximate&&p.name.startsWith('≈'));assert.ok(p.x>=0&&p.x<f.width&&p.y>=0&&p.y<f.height);assert.ok(!markers.has(p.id));markers.add(p.id);seen.add(p.filter);points++;
   if(s.id==='sag')assert.notEqual(p.sinonasalSide,'R');
   if(!sinonasalPointVisible(p,new Set(sinonasalIds),f)){suppressed++;assert.ok(sinonasalPointVisible(p,new Set([p.filter]),f));}
  }
  const shapes=data.sinonasalFields[f.annotation]??[];
  for(const e of shapes){
   fields++;assert.ok([5910,5911,5912].includes(e.filter));assert.ok(e.rx>0&&e.ry>0&&e.x-e.rx>=0&&e.x+e.rx<f.width&&e.y-e.ry>=0&&e.y+e.ry<f.height);
   assert.ok(added.some(p=>p.filter===e.filter&&p.sinonasalSide===e.side&&p.x===e.x&&p.y===e.y));
   for(const other of shapes.filter(x=>x!==e))assert.ok(Math.abs(e.x-other.x)>=e.rx+other.rx||Math.abs(e.y-other.y)>=e.ry+other.ry,'lumen patches overlap');
  }
 }
 count[s.id]={frames,points,fields};assert.ok(frames>20&&fields>20);
}
assert.ok(suppressed>0);
for(const [id,,,,aliases]of sinonasalDefinitions){
 assert.ok(seen.has(id));assert.ok(sinonasalFrame(data,searchSeries[0],0,[id]));
 assert.ok(data.searchAliases[id].includes(aliases));
 const dest=data.structureLinks[870000+id];assert.equal(dest.length,3);
 for(const l of dest){
  const q=new URL(l.url,'https://local.test/'),sid=q.searchParams.get('series'),frame=Number(q.searchParams.get('frame')),structure=Number(q.searchParams.get('structure'));
  const f=ct.series.find(s=>s.id===sid).frames.find(f=>f.sourceFrame===frame);
  assert.ok(ctLabels.slices[f.annotation].points.some(p=>p.structure===structure));links++;
 }
}
const drawn=[],fakeNode=()=>({dataset:{},classList:{add(){}},attributes:{},setAttribute(k,v){this.attributes[k]=v}});
globalThis.document={createElementNS(){return fakeNode()}};
const frame=searchSeries.find(s=>s.id==='cor').frames[20],layer={masks:true,data,active:()=>new Set([5911]),overlay:{append(n){drawn.push(n)}}};
drawSinonasalFields(layer,frame,{zoom:1,rotation:0,flipX:1,flipY:1,x:0,y:0},393,600);
assert.equal(drawn.length,2);assert.ok(drawn.every(n=>n.dataset.filter==='5911'));
layer.masks=false;drawn.length=0;drawSinonasalFields(layer,frame,{},393,600);assert.equal(drawn.length,0);
delete globalThis.document;
console.log('Sinonasal',count,'suppressed details',suppressed,'verified CT links',links);
