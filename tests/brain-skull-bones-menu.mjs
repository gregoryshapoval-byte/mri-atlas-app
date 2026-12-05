import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=async n=>JSON.parse(await readFile(resolve(root,n)));
const local=n=>import(new URL(n,'file://'+root));
const {withSkullBones,boneGroups,boneRoots,boneDefinitions,newBoneIds,boneIds,boneFrame,boneDetailVisible,drawBoneFields}=await local('skull-bones-menu.js');
const {withSkullBaseSpaces,skullLateral}=await local('skull-base-spaces.js');
const {setFieldOrientation}=await local('field-interaction.js');
const [original,regional,manifest,ct,ctLabels]=await Promise.all(['brain-labels.json','brain-regional-masks.json','brain-data.json','head-ct-data.json','head-ct-labels.json'].map(read));
const slices={...original.slices};
for(const [id,s]of Object.entries(regional.slices)){const old=slices[id]??{points:[],masks:[]};slices[id]={...old,points:[...old.points,...s.points],masks:[...old.masks,...s.masks]};}
manifest.series.forEach(setFieldOrientation);
const searchSeries=manifest.series.filter(s=>s.module==='brain3dmri');
const before=withSkullBaseSpaces({...original,slices,searchSeries,filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri,...regional.filters]}},manifest.series);
const data=withSkullBones(before),fs=data.filters.brain3dmri;
assert.equal(boneRoots.length,10);
assert.equal(boneDefinitions.length,29);
assert.equal(newBoneIds.size,39);
for(const id of boneIds)assert.equal(fs.filter(f=>f.id===id).length,1,'unique filter '+id);
for(const [id,, ,parts]of boneGroups)for(const part of parts){if(newBoneIds.has(part))assert.equal(fs.find(f=>f.id===part).parent,id);else assert.equal(fs.find(f=>f.id===part),before.filters.brain3dmri.find(f=>f.id===part));}
const counts={},seen=new Set();
let overviewCount=0,detailCount=0;
for(const series of searchSeries){
 let frames=0,points=0,fields=0;
 for(const f of series.frames){
  const old=before.slices[f.annotation],now=data.slices[f.annotation];
  assert.deepEqual(now.masks,old.masks,'no previous raster edits');
  assert.deepEqual(now.points.slice(0,old.points.length),old.points,'native and skull-base points retained');
  const added=now.points.slice(old.points.length);
  if(added.length)frames++;
  for(const p of added){
   assert.ok(p.approximate&&p.name.startsWith('≈'));assert.ok(p.x>=0&&p.x<f.width&&p.y>=0&&p.y<f.height);seen.add(p.filter);
   if(p.boneOverview){overviewCount++;assert.notEqual(series.id,'sag');assert.ok(skullLateral(f,p.x,p.y)<-25);}
   else{points++;if(!boneDetailVisible(p,f,new Set(boneRoots))){detailCount++;assert.ok(boneDetailVisible(p,f,new Set([p.filter])));assert.notEqual(series.id,'sag');}}
  }
  for(const field of data.boneFields[f.annotation]??[]){assert.ok([5710,5712,5713].includes(field.filter));assert.ok(field.coordinates.every(([x,y])=>x>=0&&x<f.width&&y>=0&&y<f.height));fields++;}
 }
 counts[series.id]={frames,points,fields};assert.ok(frames>40);assert.ok(fields>0);
}
assert.ok(overviewCount>0&&detailCount>0);
for(const [id,,ctIds]of boneDefinitions){
 assert.ok(seen.has(id),'missing MRI detail '+id);const loc=boneFrame(data,searchSeries[0],0,[id]);assert.ok(loc);
 const links=data.structureLinks[850000+id];assert.ok(links.length>0);
 for(const link of links){
  const q=new URL(link.url,'https://local.test/'),series=q.searchParams.get('series'),frame=Number(q.searchParams.get('frame')),structure=Number(q.searchParams.get('structure'));
  if(!series){assert.equal(ctIds.length,0);continue;}
  assert.ok(ctIds.includes(structure));
  const f=ct.series.find(s=>s.id===series).frames.find(f=>f.sourceFrame===frame);
  assert.ok(ctLabels.slices[f.annotation].points.some(p=>p.structure===structure),'invalid CT link');
 }
}
const frame=searchSeries.find(s=>s.id==='ax').frames[25],drawn=[];
const fakeNode=()=>({dataset:{},classList:{add(){}},attributes:{},setAttribute(k,v){this.attributes[k]=v}});
globalThis.document={createElementNS(){return fakeNode()}};
const layer={masks:true,data,active:()=>new Set([5710]),overlay:{append(n){drawn.push(n)}}};
drawBoneFields(layer,frame,{zoom:1,rotation:0,flipX:1,flipY:1,x:0,y:0},393,600);
assert.equal(drawn.length,1);assert.equal(drawn[0].attributes.fill,'none');
layer.masks=false;drawn.length=0;drawBoneFields(layer,frame,{},393,600);assert.equal(drawn.length,0);delete globalThis.document;
console.log('Skull bones:',counts,'overview points',overviewCount,'hidden right detail in overview',detailCount,'shared filter references and CT destination points verified');
