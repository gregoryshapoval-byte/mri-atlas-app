import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=path.resolve('build/runtime-assets');
const {catalog,cropRect}=await import(path.join(root,'vaginal-stage10.js'));
const {dimensions}=await import(path.join(root,'vaginal-stage10-data.js'));
const {cysts}=await import(path.join(root,'female-pelvis-clinical-data.js'));
assert.equal(catalog.length,26);assert.equal(catalog.reduce((n,t)=>n+t.panels.length,0),89);
for(const c of cysts){const t=catalog.find(t=>t.id===c.id);assert(t);assert(t.panels.some(p=>p.src.includes('female-clinical/')));}
assert.equal(catalog.find(t=>t.id==='mullerian').panels[0].modality,'УЗИ');
for(const t of catalog){assert(t.title&&t.signs&&t.where&&t.report&&t.trap);for(const p of t.panels){assert(dimensions[p.src]);assert(fs.existsSync(path.join(root,p.src)));for(const full of [false,true]){const {x,y,w,h}=cropRect(p,full);assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=1.000001&&y+h<=1.000001,p.src);}}}
const a=JSON.parse(fs.readFileSync(path.join(root,'vaginal-stage10/ATTRIBUTION.json')));
for(const row of a){assert.equal(row.license,'CC BY 4.0');assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,row.file))).digest('hex'),row.sha256);}
const ds=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-data.json'))),labels=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-labels.json')));
for(const [series,f] of [['629-contraste_',18],['630-contraste_',35],['631-contraste_',58]]){const frame=ds.series.find(s=>s.id===series).frames.find(x=>x.sourceFrame===f);assert(labels.slices[frame.annotation].points.some(p=>p.structure===3492));}
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json')).additions;
for(const t of catalog)assert(routes.some(r=>r.url==='female-pelvis-clinical.html?vagcase='+t.id+'#cysts'||r.url==='female-pelvis-clinical.html#'+t.id));
console.log('PASS stage 10: 26 topics / 89 positions, licensing, crop bounds, anatomy and search routes');
