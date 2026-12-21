import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {addJointAnatomy} from '../build/runtime-assets/joint-anatomy.js';
import {addJointLines} from '../build/runtime-assets/joint-lines.js';
import {addElbowBursae} from '../build/runtime-assets/elbow-bursae.js';
import {annotationSlice} from '../build/runtime-assets/anatomy-regions-layer.js';
import {bursaPaths} from '../build/runtime-assets/elbow-bursa-paths.js';

const read=file=>JSON.parse(readFileSync('build/runtime-assets/'+file,'utf8'));
globalThis.fetch=async file=>({ok:true,json:()=>read(file)});
const data=read('elbow-mri-labels.json');
data.seriesIndex=read('elbow-mri-data.json').series;
await addJointAnatomy('elbow-mri',data);
await addJointLines('elbow-mri',data);
addElbowBursae(data);
const colors=new Map(),counts=[],structures=new Set();
let marked=0,added=0;
for(const series of data.seriesIndex.filter(s=>s.group==='multiplanar')){
 let total=0;
 for(const f of series.frames){
  const slice=annotationSlice(data,series,f);
  const pts=slice.points.filter(p=>p.filter===1198);
  const paths=(slice.regions||[]).filter(r=>r.filter===1198);
  assert.deepEqual(paths.map(r=>r.structure).sort(),pts.map(p=>p.structure).sort());
  if(paths.length)marked++;
  for(const p of pts){
   const r=paths.find(r=>r.structure===p.structure);
   assert.equal(r.kind,'bursa');
   assert(r.approximate&&!r.closed&&r.labelAnchor&&r.preserveColor);
   assert(r.vertices.every(([x,y])=>x>=0&&y>=0&&x<f.width&&y<f.height));
   assert.deepEqual(r.vertices[1],[p.x,p.y]);
   if(series.id.startsWith('644'))assert.notEqual(p.structure,2391);
   added++;
   if(colors.has(r.structure))assert.equal(colors.get(r.structure),r.color);
   colors.set(r.structure,r.color);
   structures.add(series.id+'/'+p.structure);
   total++;
  }
 }
 counts.push(total);
}
assert.deepEqual(counts,[30,30,13,13,16,16]);
assert.equal(added,Object.values(bursaPaths).flatMap(Object.values).length);
assert.deepEqual([colors.size,structures.size,marked,added],[5,28,72,118]);
assert.equal(new Set(colors.values()).size,5);
console.log('Elbow bursae', {counts,marked,added});
