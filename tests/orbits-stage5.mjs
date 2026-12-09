import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),imp=f=>import(pathToFileURL(path.join(root,f)).href),r=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const {topics,credits,comparison}=await imp('orbit-muscles-data.js'),{orbitProfiles}=await imp('orbits-anatomy-profiles.js'),{searchEntries}=await imp('search252-data.js');
const {withRegionalMasks}=await imp('brain-anatomy-data.js'),{setFieldOrientation}=await imp('field-interaction.js'),{orbitSelection}=await imp('orbits-menu.js');
const manifest=r('brain-data.json');manifest.series.forEach(setFieldOrientation);const data=await withRegionalMasks(r('brain-labels.json'),manifest.series,async f=>r(f));
assert.equal(topics.length,13);assert.equal(comparison.length,5);assert.equal(new Set(topics.map(t=>t.id)).size,13);
let count=0,clinical=0,normal=0;const images=new Set(),normalSources=new Set();
for(const t of topics){
 assert(t.signs&&t.diff&&t.limit&&t.report&&t.conclusion);
 assert(searchEntries.some(e=>e.url==='orbit-muscles.html?topic='+t.id),t.id);
 for(const f of t.frames){count++;assert(fs.existsSync(path.join(root,f.src)));assert(f.caption&&credits[f.credit]);
  for(const b of [f.panel,f.focus]){const [x,y,w,h]=b;assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=1.000001&&y+h<=1.000001,t.id);}
  const [x,y,w,h]=f.focus,[px,py,pw,ph]=f.panel;assert(x>=px-.00001&&y>=py-.00001&&x+w<=px+pw+.00001&&y+h<=py+ph+.00001,t.id);
  const profile=orbitProfiles.find(p=>p.id===f.orbit);assert(profile?.planes[f.plane],t.id);
  if(f.credit==='normal'){
   normal++;normalSources.add(f.src);const series=data.searchSeries.find(s=>s.id===f.plane),frame=series.frames[f.frame-1];assert.equal(frame.src,f.src);
   const pts=data.slices[frame.annotation].points.filter(p=>orbitSelection(String(f.orbit)).includes(p.filter));assert(pts.length,t.id);
  }else{clinical++;images.add(f.src);assert(credits[f.credit].licenseUrl&&credits[f.credit].url);}
 }
}
assert.equal(count,34);assert.equal(clinical,17);assert.equal(normal,17);assert.equal(images.size,10);assert.equal(topics.filter(x=>!x.frames.length).length,2);
assert.equal(topics.filter(x=>x.frames.some(f=>f.credit==='pict')).length,2);
const {orbitsGroups}=await imp('orbits-region-menu.js');for(const id of ['normal','ted'])assert(orbitsGroups.flatMap(g=>g.urls).includes('orbit-muscles.html?topic='+id));
console.log('PASS 13 topics, 34 positions (17 normal, 17 published), '+normalSources.size+' base images, 10 licensed published files, normal anchors, search routes');
