import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=path.resolve('build/runtime-assets');
const {floorTopics,fistTopics,panelRect,normalTargets,femaleFloorNormUrl}=await import(path.join(root,'floor-stage12.js'));
const {cases}=await import(path.join(root,'pelvic-prolapse-data.js'));
assert.equal(cases.length,9);assert(cases.every(c=>floorTopics.some(t=>t.id===c.id)));
const topics=[...floorTopics,...fistTopics];assert.equal(topics.length,27);assert.equal(topics.reduce((n,t)=>n+t.panels.length,0),70);
for(const t of topics){assert(t.report&&t.signs&&t.trap&&t.scheme);for(const p of t.panels){assert(fs.existsSync(path.join(root,p.src)));assert(['МРТ','КТ-урография'].includes(p.modality));assert(p.credit&&p.url&&p.licenseUrl);for(const full of [true,false]){const {x,y,w,h}=panelRect(p,full);assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=1.00001&&y+h<=1.00001);}}}
const a=JSON.parse(fs.readFileSync(path.join(root,'floor-stage12/ATTRIBUTION.json')));assert.equal(a.length,22);for(const row of a){assert.equal(row.license,'CC BY 4.0');assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,row.file))).digest('hex'),row.sha256);}
const {indexFemalePelvisStructures}=await import(path.join(root,'female-pelvis-profiles.js'));
const {series}=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-data.json'))),labels=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-labels.json'))),ix=indexFemalePelvisStructures(series,labels);
for(const target of Object.keys(normalTargets)) for(const plane of ['AX','SAG','COR']){const u=new URL(femaleFloorNormUrl('floor','normal',1,plane,target),'http://local'),p=u.searchParams;assert(ix.get(+p.get('structure')).planes.get(p.get('series')).frames.includes(+p.get('frame')));}
const {stage8NormalLink}=await import(path.join(root,'perianal-stage8-data.js'));assert(stage8NormalLink('aly-1',1,'ax','female').startsWith('female-pelvis-mri.html?'));assert(stage8NormalLink('aly-1',1,'ax','male').startsWith('male-pelvis-mri.html?'));
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json')).additions;for(const [key,ts] of [['floorCase',floorTopics],['fistCase',fistTopics]])for(const t of ts)assert(routes.some(r=>r.url.includes(key+'='+t.id)));
console.log('PASS floor stage 12: 27 topics, 70 positions, 22 originals; original scenarios, crop bounds, real normal points, routes and SHA');
