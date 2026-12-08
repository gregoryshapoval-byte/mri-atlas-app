import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve('build/runtime-assets');
const {targets,dimensions,differential}=await import(path.join(root,'endometrial-stage8-data.js'));
const {depthCategory,cropRect,normals}=await import(path.join(root,'endometrial-stage8.js'));
const {uterineCases}=await import(path.join(root,'uterine281-data.js'));
const clinical=uterineCases.filter(c=>c.organ==='endometrial');assert.equal(clinical.length,16);
assert.equal(clinical.reduce((n,c)=>n+c.panels.length,0),42);
assert.equal(differential.length,11);assert.equal(differential.reduce((n,c)=>n+c.panels.length,0),39);
assert.equal(Object.keys(targets).length,45);
for(const p of [...clinical,...differential].flatMap(c=>c.panels)){assert(fs.existsSync(path.join(root,p.src)));assert(dimensions[p.src]);for(const f of [false,true]){const {x,y,w,h,width,height}=cropRect(p,f);assert(width>0&&height>0&&w>0&&h>0&&x>=0&&y>=0&&x+w<=1.000001&&y+h<=1.000001,p.src);}}
assert.equal(depthCategory('0','10').category,'Видимой инвазии нет');assert.equal(depthCategory('4.99','10').category,'<50%');assert.equal(depthCategory('5','10').category,'≥50%');assert.equal(depthCategory('10','10').percent,100);
for(const [d,w] of [['','10'],['10',''],['-1','9'],['11','10'],['0','0'],['abc','9']])assert.equal(depthCategory(d,w),null);
const ds=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-data.json'))),labels=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-labels.json')));
for(const [,id,f] of normals){const frame=ds.series.find(s=>s.id===id).frames.find(x=>x.sourceFrame===f);assert(labels.slices[frame.annotation].points.some(p=>p.structure===3482));}
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json')).additions;
for(const c of differential)assert(routes.some(r=>r.url==='endometrial-cancer.html?ecdiff='+c.id+'#ec8-differential'));
const attr=JSON.parse(fs.readFileSync(path.join(root,'endometrial-stage8/ATTRIBUTION.json')));const crypto=await import('node:crypto');assert.equal(attr.length,4);for(const f of attr)assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f.file))).digest('hex'),f.sha256);
console.log('PASS stage 8: 16 legacy cases / 42 panels, 11 differential cases / 39 panels; measurement and routes');
