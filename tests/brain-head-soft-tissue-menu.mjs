import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=async n=>JSON.parse(await readFile(resolve(root,n)));
const local=n=>import(new URL(n,'file://'+root));
const {withHeadSoftTissues,softTissueGroups,softTissueDefinitions,softTissueIds,newSoftTissueIds,softTissueSharedIds,softTissueFrame,softTissueDetailVisible,drawHeadSoftTissueFields,softTissueReferences,softTissueStructure}=await local('head-soft-tissue-menu.js');
const {withSellar}=await local('sellar-anatomy-menu.js');
const {withSinonasal}=await local('sinonasal-menu.js');
const {withOrbits}=await local('orbits-menu.js');
const {withSkullBones}=await local('skull-bones-menu.js');
const {withSkullBaseSpaces}=await local('skull-base-spaces.js');
const {withHeadMuscles}=await local('head-muscles.js');
const {withCranialNerves}=await local('cranial-nerves.js');
const {withMeningesMenu}=await local('meninges-menu.js');
const {setFieldOrientation}=await local('field-interaction.js');
const [original,regional,manifest,ct,ctLabels,mr,mrLabels]=await Promise.all(['brain-labels.json','brain-regional-masks.json','brain-data.json','head-ct-data.json','head-ct-labels.json','face-neck-mri-data.json','face-neck-mri-labels.json'].map(read));
const slices={...original.slices};
for(const [id,s]of Object.entries(regional.slices)){const old=slices[id]??{points:[],masks:[]};slices[id]={...old,points:[...old.points,...s.points],masks:[...old.masks,...s.masks]};}
manifest.series.forEach(setFieldOrientation);
const searchSeries=manifest.series.filter(s=>s.module==='brain3dmri');
const base={...original,slices,searchSeries,filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri,...regional.filters]},structureNotes:{...original.structureNotes,...regional.structureNotes},structureLinks:regional.structureLinks};
const before=withSellar(withSinonasal(withOrbits(withSkullBones(withMeningesMenu(withSkullBaseSpaces(withHeadMuscles(withCranialNerves(base,manifest.series),manifest.series),manifest.series))))));
const data=withHeadSoftTissues(before),fs=data.filters.brain3dmri;
assert.equal(softTissueGroups.length,5);assert.equal(softTissueDefinitions.length,23);assert.equal(newSoftTissueIds.size,28);assert.equal(softTissueSharedIds.size,8);
for(const key of ['sellarFields','sinonasalFields','orbitalFields','headMuscleFields','cranialNerveFields','boneFields','skullSpaceFields'])assert.equal(data[key],before[key]);
for(const id of softTissueIds)assert.equal(fs.filter(f=>f.id===id).length,1,'unique '+id);
for(const id of softTissueSharedIds)assert.equal(fs.find(f=>f.id===id),before.filters.brain3dmri.find(f=>f.id===id),'reuse '+id);
for(const [group,,,ids]of softTissueGroups)for(const id of ids.filter(id=>newSoftTissueIds.has(id)))assert.equal(fs.find(f=>f.id===id).parent,group);
const count={},seen=new Set(),markers=new Set(),priorStructures=new Set(Object.values(before.slices).flatMap(s=>s.points.map(p=>p.structure)));let suppressed=0;
for(const s of searchSeries){
 let frames=0,points=0,fields=0;
 for(const f of s.frames){
  const old=before.slices[f.annotation],now=data.slices[f.annotation];
  assert.deepEqual(now.masks,old.masks);assert.deepEqual(now.points.slice(0,old.points.length),old.points);
  const added=now.points.slice(old.points.length);if(added.length)frames++;
  for(const p of added){
   assert.ok(p.approximate&&p.name.startsWith('≈'));assert.ok(p.x>=0&&p.x<f.width&&p.y>=0&&p.y<f.height);assert.ok(!markers.has(p.id));markers.add(p.id);seen.add(p.filter);points++;
   assert.ok(!priorStructures.has(p.structure),'structure ID collision '+p.structure);
   if(s.id==='sag')assert.notEqual(p.softTissueSide,'R');
   if(!softTissueDetailVisible(p.filter,p.x,p.y,f,new Set(softTissueIds))){suppressed++;assert.ok(softTissueDetailVisible(p.filter,p.x,p.y,f,new Set([p.filter])));}
  }
  const shapes=data.headSoftTissueFields[f.annotation]??[];
  for(const e of shapes){
   fields++;assert.ok([6111,6112,6113,6120,6121,6130,6141,6155].includes(e.filter));assert.ok(e.rx>0&&e.ry>0&&e.x-e.rx>=0&&e.x+e.rx<f.width&&e.y-e.ry>=0&&e.y+e.ry<f.height);
   assert.ok(added.some(p=>p.structure===e.structure&&p.x===e.x&&p.y===e.y));
   for(const other of shapes.filter(x=>x!==e))assert.ok(Math.abs(e.x-other.x)>=e.rx+other.rx||Math.abs(e.y-other.y)>=e.ry+other.ry,'patch overlap');
   for(const m of data.headMuscleFields[f.annotation]??[]){
    if(Math.abs(m.x-e.x)>Math.max(m.rx,m.ry)+e.rx||Math.abs(m.y-e.y)>Math.max(m.rx,m.ry)+e.ry)continue;
    const a=m.angle*Math.PI/180;
    for(let y=Math.ceil(e.y-e.ry);y<=e.y+e.ry;y++)for(let x=Math.ceil(e.x-e.rx);x<=e.x+e.rx;x++)
     if(((x-e.x)/e.rx)**2+((y-e.y)/e.ry)**2<=1+1e-9){
      const dx=x-m.x,dy=y-m.y;
      assert.ok(((dx*Math.cos(a)+dy*Math.sin(a))/m.rx)**2+((-dx*Math.sin(a)+dy*Math.cos(a))/m.ry)**2>1,'patch meets prior muscle '+f.annotation);
     }
   }
  }
 }
 count[s.id]={frames,points,fields};assert.ok(frames>50&&fields>100);
}
assert.ok(suppressed>0);
let links=0;
for(const [id,,,,,aliases]of softTissueDefinitions){
 assert.ok(seen.has(id),'missing '+id);assert.ok(softTissueFrame(data,searchSeries[0],0,[id]));
 assert.ok(data.searchAliases[id].includes(aliases));
 const dest=data.structureLinks[softTissueStructure(id,'L')];assert.ok(dest.length);
 for(const l of dest.filter(l=>l.url.includes('?series='))){
  const q=new URL(l.url,'https://local.test/'),sid=q.searchParams.get('series'),frame=Number(q.searchParams.get('frame')),structure=Number(q.searchParams.get('structure'));
  const [source,labels]=q.pathname.endsWith('face-neck-mri.html')?[mr,mrLabels]:[ct,ctLabels];
  const f=source.series.find(s=>s.id===sid).frames.find(f=>f.sourceFrame===frame);
  assert.ok(labels.slices[f.annotation].points.some(p=>p.structure===structure));links++;
 }
}
assert.equal(links,Object.values(softTissueReferences).flat().length);
assert.ok(links>=90);
for(const id of softTissueSharedIds)assert.ok(softTissueFrame(data,searchSeries[0],0,[id]));
const drawn=[],fakeNode=()=>({dataset:{},classList:{add(){}},attributes:{},setAttribute(k,v){this.attributes[k]=v}});
globalThis.document={createElementNS(){return fakeNode()}};
const frame=searchSeries.find(s=>s.id==='cor').frames[76],layer={masks:true,data,active:()=>new Set([6130]),overlay:{append(n){drawn.push(n)}}};
drawHeadSoftTissueFields(layer,frame,{zoom:1,rotation:0,flipX:1,flipY:1,x:0,y:0},393,600);
assert.equal(drawn.length,2);assert.ok(drawn.every(n=>n.dataset.filter==='6130'));
layer.masks=false;drawn.length=0;drawHeadSoftTissueFields(layer,frame,{},393,600);assert.equal(drawn.length,0);
delete globalThis.document;
console.log('Head soft tissues',count,'shared',softTissueSharedIds.size,'verified source links',links,'suppressed right detail',suppressed);
