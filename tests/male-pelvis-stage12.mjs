import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href;
const {cases,leadingFrame}=await import(u('male-pelvis-navigator-data.js'));
const {rectalCases,media}=await import(u('rectal-stage6-data.js'));
const {searchEntries}=await import(u('search252-data.js'));
const {prepare,search}=await import(u('search252-core.js'));
const index=prepare(searchEntries);
assert.ok(search(index,'T4a').some(e=>e.url.includes('case252=t4a-peritoneum')));
assert.ok(search(index,'диагностический навигатор').some(e=>e.url==='male-pelvis-navigator.html'));
const get=id=>cases.find(c=>c.id===id);
assert.equal(cases.length,98);
assert.equal(cases.flatMap(c=>c.frames).length,326);
assert.equal(cases.flatMap(c=>c.frames).filter(f=>f.method==='МРТ').length,303);
assert.equal(cases.filter(c=>c.frames.some(f=>f.method==='МРТ')).length,94);
for(const c of cases){
 const i=leadingFrame(c);
 if(c.frames.some(f=>f.method==='МРТ')) assert.equal(c.frames[i].method,'МРТ',c.id);
 assert.ok(c.source,c.id);
 for(const [j,f] of c.frames.entries()){
  if(f.virtualPanel){assert.ok(Number.isInteger(f.index),c.id);assert.equal(new URL(c.dest(f.index),'https://atlas.invalid').searchParams.get('frame'),String(f.index))}
  assert.ok(fs.existsSync(path.join(root,f.file)),f.file);
 }
}
assert.equal(get('p-pz-cancer').frames.length,5);
assert.equal(get('p-pz-cancer').frames[4].method,'Гистология');
assert.match(get('p-pz-cancer').source,/CC BY-NC/);
assert.equal(get('p-svi-hemorrhage').frames[0].label,'A · T1 AX');
assert.match(get('rr-comp-04').frames[1].label,/T1 SAG после контраста/);
assert.match(get('u-anastomosis').frames[2].label,/МР-уретрографическая панель/);
assert.equal(get('u-trauma').frames.length,1);
assert.match(get('u-trauma').source,/CC BY-NC-ND/);
assert.equal(get('sac-epidermoid').frames.length,6);
assert.equal(cases.filter(c=>c.id.startsWith('s-')).flatMap(c=>c.frames).length,17);
for(const c of cases.filter(c=>!c.frames.length))assert.match(c.source,/без подтверждённого клинического кадра/);
const t4a=rectalCases.find(c=>c.id==='t4a-peritoneum');
assert.deepEqual(media(t4a).panels.map(p=>p.sourceIndex),[0,1,2,3]);
assert.match(t4a.trap,/не доказанный по данным морфологии pT4a/);
assert.ok(searchEntries.some(e=>e.url==='rectal-cancer.html?case252=t4a-peritoneum&tab252=cases'));
assert.equal(get('r-t4a-peritoneum').frames.length,4);
assert.match(get('r-t4a-peritoneum').source,/10.1186\/s13244-024-01842-1/);
const css=fs.readFileSync(path.join(root,'male-pelvis-navigator.css'),'utf8');
assert.match(css,/grid-template-columns:85px minmax\(0,1fr\)/);
assert.match(css,/max-width:100%;min-width:0;white-space:normal;overflow-wrap:anywhere/);
console.log('PASS Stage 12: 98 cases, 326 positions, 303 MR, representative frames, separated modalities, attribution, published mrT4a, all original destinations and scrotal/presacral panel coverage; narrow CSS contract.');
