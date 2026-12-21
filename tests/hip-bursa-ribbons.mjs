import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {addJointAnatomy} from '../build/runtime-assets/joint-anatomy.js';
import {addJointLines} from '../build/runtime-assets/joint-lines.js';
import {addHipBursae} from '../build/runtime-assets/hip-bursae.js';
import {annotationSlice} from '../build/runtime-assets/anatomy-regions-layer.js';
import {bursaPaths} from '../build/runtime-assets/hip-bursa-paths.js';

const read=file=>JSON.parse(readFileSync('build/runtime-assets/'+file,'utf8'));
globalThis.fetch=async file=>({ok:true,json:()=>read(file)});
const data=read('hip-mri-labels.json');
data.seriesIndex=read('hip-mri-data.json').series;
await addJointAnatomy('hip-mri',data);
await addJointLines('hip-mri',data);
const original=read('hip-mri-anatomy149.json').seriesSlices;
addHipBursae(data);
const colors=new Map(),counts=[],structures=new Set();
let marked=0,retained=0,added=0;
for(const series of data.seriesIndex.filter(s=>s.group==='multiplanar')){
 let total=0;
 for(const f of series.frames){
  const slice=annotationSlice(data,series,f);
  const pts=slice.points.filter(p=>p.filter===1167);
  const paths=(slice.regions||[]).filter(r=>r.filter===1167);
  assert.deepEqual(paths.map(r=>r.structure).sort(),pts.map(p=>p.structure).sort());
  if(paths.length)marked++;
  for(const p of pts){
   const r=paths.find(r=>r.structure===p.structure);
   assert.equal(r.kind,'bursa');
   assert(r.approximate&&!r.closed&&r.labelAnchor&&r.preserveColor);
   assert(r.vertices.every(([x,y])=>x>=0&&y>=0&&x<f.width&&y<f.height));
   const previous=original[series.id]?.[f.annotation]?.regions?.find(x=>x.structure===r.structure);
   if(previous){
    assert.deepEqual(r.vertices,previous.vertices);
    assert.equal(r.color,previous.color);
    retained++;
   }else{
    assert.deepEqual(r.vertices[1],[p.x,p.y]);
    added++;
   }
   if(colors.has(r.structure))assert.equal(colors.get(r.structure),r.color);
   colors.set(r.structure,r.color);
   structures.add(series.id+'/'+p.structure);
   total++;
  }
 }
 counts.push(total);
}
assert.deepEqual(counts,[77,77,42,42,51,55]);
assert.equal(added,Object.values(bursaPaths).flatMap(Object.values).length);
assert.deepEqual([colors.size,structures.size,marked,retained,added],[12,72,142,36,308]);
console.log('Hip bursae', {counts,marked,retained,added});
