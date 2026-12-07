import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),imp=n=>import(pathToFileURL(path.join(root,n)).href),json=n=>JSON.parse(fs.readFileSync(path.join(root,n)));
const {femaleNodalProfiles,nodalCoverage}=await imp('pelvic-nodes.js');
const series=json('female-pelvis-mri-data.json').series, labels=json('female-pelvis-mri-labels.json').slices, data=json('pelvic-nodes.json')['female-pelvis-mri'];
let refs=0,fields=0;
for(const [id,entries] of Object.entries(data)){
 for(const [g,side,keys,kind,structure] of entries){
  if(kind!=='reference'){fields++;continue}
  const s=series.find(s=>s.id===id),f=s.frames.find(f=>f.sourceFrame===keys[0][0]);assert(f);const ring=keys[0][1][0];const x=ring.reduce((n,p)=>n+p[0],0)/ring.length,y=ring.reduce((n,p)=>n+p[1],0)/ring.length;
  assert(labels[f.annotation].points.some(p=>p.structure===structure&&Math.abs(p.x-x)<.11&&Math.abs(p.y-y)<.11));assert.equal(keys.length,1);if(id.startsWith('630'))assert.equal(side,'M');refs++;
 }
}
assert.equal(refs,375);assert.equal(fields,49);assert.equal(Object.keys(femaleNodalProfiles).length,6);
const coverage=nodalCoverage(data,series);assert.deepEqual(coverage.map(x=>x.frames.length),[22,22,21,21,20]);
assert(nodalCoverage(data,series,new Set(['obturator']), 'both','landmark').some(x=>x.id==='630-contraste_'&&x.frames.length));
const {assessOvary}=await imp('ovary280-score.js');const b={context:'routine',adequate:'yes',origin:'adnexal',implants:'no'};
const tests=[['normal',1],['phys',null],['noWall',2],['simple',2],['endo',2],['complex',3],['multi',3],['fat',2],['fatSolid',4],['dark',2],['tube',2],['tube3',3],['para',2]];
for(const [pattern,score] of tests)assert.equal(assessOvary({...b,pattern}).score,score);
for(const [kinetics,score] of [['low',3],['intermediate',4],['high',5],['earlyLow',4],['earlyHigh',5],['noUterus',null],['late',0],['noContrast',0]])assert.equal(assessOvary({...b,pattern:'solid',kinetics}).score,score);
assert.equal(assessOvary({...b,pattern:'phys',menopause:'pre',size:'le3'}).score,1);
assert.equal(assessOvary({...b,pattern:'phys',menopause:'post',size:'le3'}).score,null);
assert.equal(assessOvary({...b,pattern:'phys',menopause:'pre',size:'gt3'}).score,null);
assert.equal(assessOvary({...b,pattern:'solid',context:'acute'}).score,null);
assert.equal(assessOvary({...b,pattern:'solid',origin:'other'}).score,null);
assert.equal(assessOvary({...b,pattern:'solid',adequate:'no'}).score,0);
assert.equal(assessOvary({...b,pattern:'solid',implants:'yes'}).score,5);
const {stage4Cases}=await imp('ovary-stage4-data.js');const {categoryCases}=await imp('orads-cases.js');
let panels=0;
for(const c of stage4Cases){assert(fs.existsSync(path.join(root,c.original)));if(c.criterion)assert(categoryCases[c.criterion[0]].cases.some(x=>x[0]===c.criterion[1]),c.id);else assert.equal(c.id,'pyosalpinx');for(const p of c.panels){assert(fs.existsSync(path.join(root,p.src)));if(p.crop){const [x,y,w,h]=p.crop;assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=1.00001&&y+h<=1.00001);assert(p.aspect>0)}panels++;}}
assert.equal(stage4Cases.length,11);assert.equal(panels,51);
console.log({refs,fields,coverage:coverage.map(x=>x.frames.length),profiles:6,newGalleryCases:11,newPanels:51});
