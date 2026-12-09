import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),imp=f=>import(pathToFileURL(path.join(root,f)).href);
const {topics,credits,comparison}=await imp('orbit-inflammation-data.js'),{orbitProfiles}=await imp('orbits-anatomy-profiles.js'),{searchEntries}=await imp('search252-data.js'),{orbitsGroups}=await imp('orbits-region-menu.js');
assert.equal(topics.length,14);assert.equal(new Set(topics.map(t=>t.id)).size,14);assert.equal(comparison.length,5);
let mr=0,ct=0;const imgs=new Set();
for(const t of topics){
 assert(t.signs&&t.diff&&t.limit&&t.report&&t.conclusion&&t.scheme);
 assert(searchEntries.some(e=>e.url==='orbit-inflammation.html?topic='+t.id),t.id);
 for(const f of t.frames){
  imgs.add(f.src);assert(fs.existsSync(path.join(root,f.src)));assert(f.caption&&credits[f.credit].url&&credits[f.credit].licenseUrl);
  assert(['МРТ','КТ'].includes(f.method));if(f.method==='МРТ')mr++;else ct++;
  const [x,y,w,h]=f.focus,[px,py,pw,ph]=f.panel;
  assert(px>=0&&py>=0&&pw>0&&ph>0&&px+pw<=1.000001&&py+ph<=1.000001,t.id);
  assert(x>=px-.00001&&y>=py-.00001&&w>0&&h>0&&x+w<=px+pw+.00001&&y+h<=py+ph+.00001,t.id);
  assert(orbitProfiles.find(p=>p.id===f.orbit)?.planes[f.plane],t.id);
 }
}
assert.equal(mr,28);assert.equal(ct,4);assert.equal(imgs.size,22);assert.equal(topics.filter(x=>!x.frames.length).length,0);
for(const t of ['cellulitis','idiopathic'])assert(orbitsGroups.flatMap(g=>g.urls).includes('orbit-inflammation.html?topic='+t));
console.log('PASS stage 6: 14 topics, 32 positions (28 MR, 4 CT), 22 licensed files, valid individual windows, search and normal anchors');
