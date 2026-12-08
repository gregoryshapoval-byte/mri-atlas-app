import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';
const root=path.resolve('build/runtime-assets');
const {targets,dimensions,normals,differential}=await import(path.join(root,'cervical-stage9-data.js'));
const {sizeBand,cropRect}=await import(path.join(root,'cervical-stage9.js'));
const {uterineCases}=await import(path.join(root,'uterine281-data.js'));
const cases=uterineCases.filter(c=>c.organ==='cervical');
assert.equal(cases.length,12);assert.equal(cases.reduce((n,c)=>n+c.panels.length,0),21);
assert.equal(differential.length,13);assert.equal(differential.reduce((n,c)=>n+c.panels.length,0),17);
for(const p of [...cases,...differential].flatMap(c=>c.panels)){assert(fs.existsSync(path.join(root,p.src)));assert(dimensions[p.src]);assert(p.focus||targets[p.src]);for(const full of [false,true]){const {x,y,w,h}=cropRect(p,full);assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=1.000001&&y+h<=1.000001,p.src)}}
for(const [v,ib,iia] of [[20,'IB1','IIA1'],[20.01,'IB2','IIA1'],[40,'IB2','IIA1'],[40.01,'IB3','IIA2']]){const b=sizeBand([12,v,10]);assert.equal(b.ib,ib);assert.equal(b.iia,iia);}
for(const v of [['',5,3],[0,4,3],[-1,4,3],[Infinity,4,3],[1,3]])assert.equal(sizeBand(v),null);
const ds=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-data.json'))),labels=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-labels.json')));
for(const [,id,f] of normals){const frame=ds.series.find(s=>s.id===id).frames.find(x=>x.sourceFrame===f);assert(labels.slices[frame.annotation].points.some(p=>p.structure===3466));}
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json')).additions;for(const c of differential)assert(routes.some(r=>r.url==='cervical-cancer.html?ccdiff='+c.id+'#cc9-diff'));
console.log('PASS stage 9: 12 cancer cases / 21 MR panels, 13 differential topics / 17 positions, size and routes');
