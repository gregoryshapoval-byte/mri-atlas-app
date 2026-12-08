import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';
const root=path.resolve('build/runtime-assets'),{cases,leadingFrame}=await import(path.join(root,'female-pelvis-navigator-data.js'));
const {ovarianCases}=await import(path.join(root,'ovary280-data.js')),{stage4Cases}=await import(path.join(root,'ovary-stage4-data.js'));
const byId=new Map(cases.map(c=>[c.id,c]));
for(const c of [...ovarianCases,...stage4Cases])for(const [i,p] of c.panels.entries()){
 if(!p.focus||p.focus.length!==4)continue;
 const f=byId.get('ov-'+c.id).frames[i], [w,h,x,y,cw,ch]=f.fullCrop,[a,b,sx,sy]=p.focus;
 assert.deepEqual(f.crop,[w,h,(x/w+a*cw/w)*w,(y/h+b*ch/h)*h,cw/w*sx*w,ch/h*sy*h].map((v,j)=>Math.abs(v-f.crop[j])<1e-6?f.crop[j]:v),c.id+' '+i);
}
assert.equal(leadingFrame(byId.get('ov-inclusion')),2);
assert.equal(leadingFrame(byId.get('stage-ec-nodes')),4);
for(const id of ['anomaly-cervical-agenesis','anomaly-distal']){const c=byId.get(id);assert.equal(c.frames.length,1);assert.equal(c.frames[0].method,'МРТ');assert.equal(c.frames[0].licenseUrl,'https://creativecommons.org/licenses/by/4.0/');}
const obstruction=byId.get('vag-obstruction');assert.equal(obstruction.frames.length,4);assert.equal(new Set(obstruction.frames.slice(0,3).map(f=>f.fullCrop.join(','))).size,3);
for(const c of cases.filter(c=>c.id.startsWith('myoma-figo-')))assert(c.frames.some(f=>f.file==='myoma-stage7/umd-fig5.png'&&f.licenseUrl==='https://creativecommons.org/licenses/by/4.0/'),c.id);
const frames=cases.flatMap(c=>c.frames);assert.equal(frames.length,624);
assert.equal(frames.filter(f=>f.method==='МРТ').length,576);
assert.equal(frames.filter(f=>f.source).length,606);assert.equal(frames.filter(f=>f.licenseUrl).length,587);
assert(frames.filter(f=>!f.source).every(f=>f.file.startsWith('female-pelvis-mri-images/')));
assert(frames.filter(f=>!f.licenseUrl).every(f=>/^(ovary280|female-pelvis-mri-images)\//.test(f.file)));
execFileSync(process.execPath,['tools/female_pelvis_stage15_inventory.mjs','--check'],{stdio:'inherit'});
console.log('PASS stage15 focused rectangles, provenance, individual MRI panels and inventory');
