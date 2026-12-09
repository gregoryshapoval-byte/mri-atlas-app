import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),imp=f=>import(pathToFileURL(path.join(root,f)).href);
const {topics,credits,comparison}=await imp('orbit-vascular-data.js'),{orbitProfiles}=await imp('orbits-anatomy-profiles.js'),{searchEntries}=await imp('search252-data.js'),{orbitsGroups}=await imp('orbits-region-menu.js');
assert.equal(topics.length,10);assert.equal(new Set(topics.map(t=>t.id)).size,10);assert.equal(comparison.length,7);
let mr=0,ct=0;const imgs=new Set();
for(const t of topics){
 assert(t.signs&&t.diff&&t.limit&&t.report&&t.conclusion&&t.scheme&&t.frames.length,t.id);
 assert(searchEntries.some(e=>e.url==='orbit-vascular.html?topic='+t.id),t.id);
 for(const f of t.frames){
  imgs.add(f.src);assert(fs.existsSync(path.join(root,f.src)));assert(f.caption&&credits[f.credit].url&&credits[f.credit].licenseUrl);
  assert(['МРТ','КТ'].includes(f.method));if(f.method==='МРТ')mr++;else ct++;
  const [x,y,w,h]=f.focus,[px,py,pw,ph]=f.panel;
  assert(px>=0&&py>=0&&pw>0&&ph>0&&px+pw<=1.00001&&py+ph<=1.00001,t.id);
  assert(x>=px-.00001&&y>=py-.00001&&w>0&&h>0&&x+w<=px+pw+.00001&&y+h<=py+ph+.00001,t.id);
  assert(orbitProfiles.find(p=>p.id===f.orbit)?.planes[f.plane],t.id);
 }
}
assert.equal(mr,27);assert.equal(ct,5);assert.equal(imgs.size,9);
for(const t of ['cvm','avm','sov-thrombosis'])assert(orbitsGroups.flatMap(g=>g.urls).includes('orbit-vascular.html?topic='+t));
assert.equal(topics.find(t=>t.id==='cvm').frames.length,6);
console.log('PASS stage 8: 10 topics, 32 views (27 MR, 5 CT), 9 licensed files, search and normal anchors');
