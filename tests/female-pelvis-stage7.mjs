import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=path.resolve('build/runtime-assets'),{cases}=await import(path.join(root,'myoma-stage7-data.js'));
assert.equal(cases.length,28);assert.equal(new Set(cases.map(x=>x.id)).size,28);
assert.deepEqual(cases.filter(x=>x.figo!==null).map(x=>x.figo),[0,1,2,3,4,5,6,7,8,9]);
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json')).additions;
let n=0;for(const c of cases){assert(c.finding&&c.trap&&c.report);assert(routes.some(r=>r.url==='fibroids.html?caseMyoma='+c.id));for(const p of c.panels){assert(fs.existsSync(path.join(root,p.src)));assert(p.label&&p.box.length===4&&p.focus.length===3&&p.focus.every(x=>x>0&&x<=1));n++;}}
assert.equal(n,38);assert(cases.find(x=>x.id==='lms').panels.length===3);assert(cases.find(x=>x.id==='cellular').panels.length===3);
const a=JSON.parse(fs.readFileSync(path.join(root,'myoma-stage7/ATTRIBUTION.json')));for(const f of a.files)assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'myoma-stage7',f.file))).digest('hex'),f.sha256);
assert.equal(a.files.length,6);console.log('PASS',cases.length,n,a.files.length);
