import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=async n=>JSON.parse(await readFile(resolve(root,n)));
const local=n=>import(new URL(n,'file://'+root));
const {withSellar,sellarGroups,sellarRoots,sellarDefinitions,sellarIds,newSellarIds,sellarSharedIds,sellarFrame,sellarPointVisible,drawSellarFields,isSellarFrame,sellarMaskChoices,suppressSellarRaster}=await local('sellar-anatomy-menu.js');
const {withSinonasal}=await local('sinonasal-menu.js');
const {withOrbits}=await local('orbits-menu.js');
const {withSkullBones}=await local('skull-bones-menu.js');
const {withSkullBaseSpaces}=await local('skull-base-spaces.js');
const {withHeadMuscles}=await local('head-muscles.js');
const {withCranialNerves}=await local('cranial-nerves.js');
const {withMeningesMenu}=await local('meninges-menu.js');
const {setFieldOrientation}=await local('field-interaction.js');
const {scopedRasterMasks}=await local('brain-layer-controls.js');
const [original,regional,manifest,ct,ctLabels]=await Promise.all(['brain-labels.json','brain-regional-masks.json','brain-data.json','head-ct-data.json','head-ct-labels.json'].map(read));
const slices={...original.slices};
for(const [id,s]of Object.entries(regional.slices)){const old=slices[id]??{points:[],masks:[]};slices[id]={...old,points:[...old.points,...s.points],masks:[...old.masks,...s.masks]};}
manifest.series.forEach(setFieldOrientation);
const searchSeries=manifest.series.filter(s=>s.module==='brain3dmri');
const base={...original,slices,searchSeries,filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri,...regional.filters]},structureNotes:{...original.structureNotes,...regional.structureNotes},structureLinks:regional.structureLinks};
const before=withSinonasal(withOrbits(withSkullBones(withMeningesMenu(withSkullBaseSpaces(withHeadMuscles(withCranialNerves(base,manifest.series),manifest.series),manifest.series)))));
const data=withSellar(before),fs=data.filters.brain3dmri;
assert.equal(sellarRoots.length,4);assert.equal(sellarDefinitions.length,8);assert.equal(newSellarIds.size,12);
for(const key of ['sinonasalFields','orbitalFields','headMuscleFields','cranialNerveFields','boneFields','skullSpaceFields'])assert.equal(data[key],before[key]);
for(const id of sellarIds)assert.equal(fs.filter(f=>f.id===id).length,1,'unique '+id);
for(const id of sellarSharedIds)assert.equal(fs.find(f=>f.id===id),before.filters.brain3dmri.find(f=>f.id===id),'reused identity '+id);
for(const [group,,,ids]of sellarGroups)for(const id of ids.filter(id=>newSellarIds.has(id)))assert.equal(fs.find(f=>f.id===id).parent,group);
const count={},seen=new Set(),markers=new Set();let reusedCistern=0,links=0,suppressed=0;
for(const s of searchSeries){
 let frames=0,points=0,fields=0,leftCavernous=0;
 for(const [i,f]of s.frames.entries()){
  const old=before.slices[f.annotation],now=data.slices[f.annotation];
  assert.deepEqual(now.masks,old.masks);assert.deepEqual(now.points.slice(0,old.points.length),old.points);
  const added=now.points.slice(old.points.length);if(added.length){frames++;assert.ok(isSellarFrame(s,i));}
  for(const p of added){
   assert.ok(p.approximate&&p.name.startsWith('≈'));assert.ok(p.x>=0&&p.x<f.width&&p.y>=0&&p.y<f.height);assert.ok(!markers.has(p.id));markers.add(p.id);seen.add(p.filter);points++;
   if(s.id==='sag')assert.notEqual(p.sellarSide,'R');
   if(!sellarPointVisible(p,new Set(sellarIds),f)){suppressed++;assert.ok(sellarPointVisible(p,new Set([p.filter]),f));}
   if(p.filter===4114){assert.equal(p.sellarSide,'L');leftCavernous++;}
   if(p.filter===6030){assert.ok(old.masks.some(m=>m.filter===1001&&m.structure===5644));reusedCistern++;}
   if(p.sourceStructure&&old.points.some(q=>q.structure===p.sourceStructure&&q.x===p.x&&q.y===p.y)&&[6030,6041,6042,6043].includes(p.filter)){
    const q=old.points.find(q=>q.structure===p.sourceStructure&&q.x===p.x&&q.y===p.y);
    assert.ok(!sellarPointVisible(q,new Set([p.filter])));
   }
  }
  for(const e of data.sellarFields[f.annotation]??[]){
   fields++;assert.ok([6010,6011,6012].includes(e.filter));assert.ok(e.rx>0&&e.ry>0&&e.x-e.rx>=0&&e.x+e.rx<f.width&&e.y-e.ry>=0&&e.y+e.ry<f.height);
   assert.ok(added.some(p=>p.filter===e.filter&&p.x===e.x&&p.y===e.y));
   if(e.filter===6012)assert.equal(s.id,'sag');
  }
 }
 count[s.id]={frames,points,fields,leftCavernous};assert.ok(frames>10&&fields>=8);
}
assert.ok(reusedCistern>=20);assert.ok(suppressed>0);
for(const [id,,,,aliases]of sellarDefinitions){
 assert.ok(seen.has(id),'missing '+id);assert.ok(sellarFrame(data,searchSeries[0],0,[id]));
 assert.ok(data.searchAliases[id].includes(aliases));
 const dest=data.structureLinks[880000+id];assert.ok(dest.some(l=>l.url==='sellar.html'));
 for(const l of dest.filter(l=>l.url.startsWith('head-ct.html?'))){
  const q=new URL(l.url,'https://local.test/'),sid=q.searchParams.get('series'),frame=Number(q.searchParams.get('frame')),structure=Number(q.searchParams.get('structure'));
  const series=ct.series.find(s=>s.id===sid), f=series.frames.find(f=>f.sourceFrame===frame);
  assert.ok(ctLabels.slices[f.annotation].points.some(p=>p.structure===structure));links++;
 }
}
for(const id of sellarSharedIds)assert.ok(sellarFrame(data,searchSeries[0],0,[id]),'shared landmark in sellar region '+id);
const chosen=new Map(),active=new Set([6030]);const scoped=sellarMaskChoices(active,chosen);
assert.equal(chosen.size,0);assert.equal(scoped.size,1);assert.equal(scoped.get(5644).filter,1001);
const f=searchSeries.find(s=>s.id==='cor').frames[55];
const masks=scopedRasterMasks(data.slices[f.annotation].masks,active,scoped);
assert.ok(masks.some(m=>m.structure===5644&&m.onlyStructures.has(5644)));
assert.ok(masks.filter(m=>m.filter===1001).every(m=>m.structure===5644));
assert.equal(sellarMaskChoices(new Set([1001,6030]),chosen),chosen);
const raster=new Set([4115,4302,4114,6010,6030]);suppressSellarRaster(raster,raster);
assert.ok(!raster.has(4115)&&!raster.has(4302)&&raster.has(4114));
const alone=new Set([4115,4302,4114]);suppressSellarRaster(alone,alone);assert.equal(alone.size,3);
const drawn=[],fakeNode=()=>({dataset:{},classList:{add(){}},attributes:{},setAttribute(k,v){this.attributes[k]=v}});
globalThis.document={createElementNS(){return fakeNode()}};
const frame=searchSeries.find(s=>s.id==='sag').frames[2],layer={masks:true,data,active:()=>new Set([6010,6011,6012]),overlay:{append(n){drawn.push(n)}}};
drawSellarFields(layer,frame,{zoom:1,rotation:0,flipX:1,flipY:1,x:0,y:0},393,600);
assert.equal(drawn.length,3);assert.equal(drawn.find(n=>n.dataset.filter==='6010').attributes.fill,'none');
layer.masks=false;drawn.length=0;drawSellarFields(layer,frame,{},393,600);assert.equal(drawn.length,0);
delete globalThis.document;
console.log('Sellar anatomy',count,'shared filters',sellarSharedIds.size,'reused cistern points',reusedCistern,'verified CT links',links,'suppressed right details',suppressed);
