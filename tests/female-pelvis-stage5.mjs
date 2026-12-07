import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),imp=n=>import(pathToFileURL(path.join(root,n)).href);
const {esurCases,legacyPanels}=await imp('endo-stage5-data.js'),{cases}=await imp('endometriosis-cases-data.js'),{data}=await imp('endometriosis-data.js'),{layouts}=await imp('case-panel-layouts.js');
assert.equal(cases.length,12);assert.equal(esurCases.length,22);assert.equal(new Set([...cases,...esurCases].map(c=>c.id)).size,34);assert.equal(data.reports.length,11);
for(const c of cases){const lp=legacyPanels[c.id];assert.equal(lp.length,layouts[lp[0].src].panels.length);lp.forEach((p,i)=>assert.deepEqual(p.box,layouts[p.src].panels[i].box));}
let n=0;for(const c of [...cases.map(c=>({...c,panels:legacyPanels[c.id]})),...esurCases]){assert(c.finding&&c.check&&c.trap);assert(data.features.some(f=>f.id===c.feature));for(const p of c.panels){assert(fs.existsSync(path.join(root,p.src)));assert(p.label);assert(p.box.every(Number.isFinite));assert(p.box[0]>=0&&p.box[1]>=0&&p.box[2]>0&&p.box[3]>0);assert(p.focus.every(x=>x>0&&x<=1));n++;}}
assert.equal(n,86);assert(!esurCases.some(c=>c.panels.some(p=>/фото|осмотр/.test(p.label))));
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json')).additions;for(const c of esurCases)assert(routes.some(r=>r.url.endsWith('endocase='+c.id)));
console.log({legacy:cases.length,new:esurCases.length,panels:n,reports:data.reports.length,source:'ESUR 2025 CC BY 4.0'});
