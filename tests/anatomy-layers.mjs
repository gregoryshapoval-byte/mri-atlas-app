import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const root=resolve(process.argv[2]||'build/runtime-assets');
const asset=name=>import(pathToFileURL(resolve(root,name)));
process.chdir(root);
import assert from 'node:assert/strict';
const {anchor,axisFor,catalog,shapes}=await asset('space-geometry.js');
const {zones,regions,territory,normalURL,caseURL}=await asset('esur-zones.js');
const {masks}=await asset('space-masks22.js');
const {cases}=await asset('endometriosis-cases-data.js');
const {esurCases,legacyPanels}=await asset('endo-stage5-data.js');
const json=path=>JSON.parse(fs.readFileSync(path));
const examples=new Map([...cases,...esurCases].map(c=>[c.id,c]));
for(const z of regions)for(const id of z[3].split(' ').filter(Boolean))assert(examples.has(id),id);
for(const c of examples.values())for(const p of c.panels||legacyPanels[c.id])assert(fs.existsSync(p.src),p.src);
for(const [id] of zones){
 const url=new URL(normalURL(id),'https://atlas.test/');
 assert.equal(url.searchParams.get('zone'),id);
 assert(territory(0,Number(url.searchParams.get('frame'))).some(s=>s.id===id));
}
for(const sex of ['abd','female','male']){
 const series=sex==='abd'?[{id:'t2',frames:Array.from({length:36},(_,sourceFrame)=>({sourceFrame}))}]:json(sex+'-pelvis-mri-data.json').series;
 const labels=sex==='abd'?{}:json(sex+'-pelvis-mri-labels.json').slices;
 const extra=sex==='female'?json('female-pelvis-mri-anatomy162.json').seriesSlices:{};
 for(const s of series){
  const axis=sex==='abd'?0:axisFor(sex,s.id);
  let count=0,n=0,esur=0;
  if(axis>=0)for(const id in masks[sex])assert(s.frames.some(f=>f.sourceFrame===anchor(sex,id,axis)),id);
  for(const f of s.frames){
   const points=[...labels[f.annotation]?.points||[],...extra[s.id]?.[f.annotation]?.points||[]];
   const list=shapes(sex,axis,f.sourceFrame,points,f);
   if(axis<0)assert(!list.length);
   if(list.some(x=>x.kind!=='esur'))count++;
   if(list.some(x=>x.kind==='esur'))esur++;
   for(const item of list){
    assert(catalog.has(item.id));
    if(item.kind!=='esur')n++;
    for(const point of item.points)assert(point.length===2&&point.every(v=>Number.isFinite(v)&&v>=0&&v<=item.unit),item.id);
    if(item.kind==='esur'){
     const url=new URL(caseURL('test',item.id,s.id,f.sourceFrame),'https://atlas.test/');
     assert.equal(+url.searchParams.get('normalFrame'),f.sourceFrame);
     assert.equal(url.searchParams.get('normalSeries'),s.id);
    }
   }
  }
  if(axis>=0)assert(count>0);
  if(sex==='female'&&axis>=0)assert(esur>0);
  console.log(sex,s.id,count,s.frames.length,n,esur);
 }
}
