import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),imp=f=>import(pathToFileURL(path.join(root,f)).href);
const {orbitProfiles}=await imp('orbits-anatomy-profiles.js'),{searchEntries}=await imp('search252-data.js'),{orbitsGroups}=await imp('orbits-region-menu.js');
let total=0,mr=0,ct=0,empty=0;
for(const [group,count,views] of [['lacrimal',11,23],['globe',14,42]]){
 const {topics,credits,comparison,references}=await imp('orbit-'+group+'-data.js');
 assert.equal(topics.length,count);assert.equal(new Set(topics.map(t=>t.id)).size,count);assert(comparison.length>=5);assert(references.length>=4);
 let n=0;
 for(const t of topics){
  assert(t.signs&&t.diff&&t.limit&&t.report&&t.conclusion&&t.scheme,t.id);assert(searchEntries.some(e=>e.url==='orbit-'+group+'.html?topic='+t.id),t.id);
  if(!t.frames.length)empty++;
  for(const f of t.frames){
   n++;total++;assert(fs.existsSync(path.join(root,f.src)));assert(f.caption&&credits[f.credit].url&&credits[f.credit].licenseUrl);
   assert(['МРТ','КТ'].includes(f.method));if(f.method==='МРТ')mr++;else ct++;
   const [x,y,w,h]=f.focus,[px,py,pw,ph]=f.panel;
   assert(px>=0&&py>=0&&pw>0&&ph>0&&px+pw<=1.00001&&py+ph<=1.00001,t.id);
   assert(x>=px-.00001&&y>=py-.00001&&w>0&&h>0&&x+w<=px+pw+.00001&&y+h<=py+ph+.00001,t.id);
   assert(orbitProfiles.find(p=>p.id===f.orbit)?.planes[f.plane],t.id);
  }
 }
 assert.equal(n,views,group);
}
assert.equal(total,65);assert.equal(mr,64);assert.equal(ct,1);assert.equal(empty,7);
for(const url of ['orbit-lacrimal.html?topic=dacryoadenitis','orbit-lacrimal.html?topic=dacryocystocele','orbit-globe.html?topic=retinoblastoma','orbit-globe.html?topic=melanoma','orbit-globe.html?topic=coloboma'])assert(orbitsGroups.flatMap(g=>g.urls).includes(url));
console.log('PASS stages 9–10: 25 topics, 65 views (64 MR / 1 CT); 7 topics transparently text-only, search and normal anchors.');
