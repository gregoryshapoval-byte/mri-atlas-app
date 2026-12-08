import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=path.resolve('build/runtime-assets');
const {cases}=await import(path.join(root,'adeno-stage6-data.js'));
assert.equal(cases.length,19);assert.equal(new Set(cases.map(x=>x.id)).size,19);assert.equal(new Set(cases.map(x=>x.pattern)).size,8);
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json')).additions;
let n=0;for(const c of cases){assert(c.finding&&c.trap&&c.report);assert(routes.some(r=>r.url==='adenomyosis.html?caseAdeno='+c.id));for(const p of c.panels){assert(fs.existsSync(path.join(root,p.src)));assert(p.label&&p.box.length===4&&p.focus.length===3);assert(p.box.every(Number.isFinite));assert(p.focus.every(x=>x>0&&x<=1));assert(p.box[0]>=0&&p.box[1]>=0&&p.box[2]>0&&p.box[3]>0);n++;}}
assert.equal(n,32);const a=JSON.parse(fs.readFileSync(path.join(root,'adeno-stage6/ATTRIBUTION.json')));assert.equal(a.files.length,13);for(const f of a.files)assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'adeno-stage6',f.file))).digest('hex'),f.sha256);
console.log('PASS',cases.length,n,a.files.length);
