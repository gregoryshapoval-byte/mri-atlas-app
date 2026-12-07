import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const base=process.argv[2]||'build/runtime-assets';
const read=p=>fs.readFileSync(path.join(base,p),'utf8');
const source=read('shoulder-focus.js');
const data=JSON.parse(source.match(/const focusData = ([^\n]+);/)[1]);
const mod=p=>import(pathToFileURL(path.resolve(base,p)));
let positions=0;const paths=new Set();
for(const name of ['biceps-stage6','cuff-stage3','labrum267','shoulder-stage7','shoulder-stage8','shoulder-stage9','shoulder-instability-stage5']){
 const {cases}=await mod(name+(name==='shoulder-instability-stage5'?'':'-data')+'.js');
 for(const c of cases)for(const f of c.frames){positions++;const p=path.posix.normalize(f.src||'labrum267/'+f.file);paths.add(p);assert(data.paths[p],p);assert(fs.existsSync(path.join(base,p)),p)}
}
for(const [p,r] of Object.entries(data.paths)){assert(fs.existsSync(path.join(base,p)),p);assert(r.length===3&&r.every(Number.isFinite)&&r[0]>=0&&r[0]<=1&&r[1]>=0&&r[1]<=1&&r[2]>=1&&r[2]<=2.5,p)}
const {cases}=await mod('biceps-stage6-data.js');
const normal=cases.find(c=>c.id==='normal');
const labels=JSON.parse(read('shoulder-mri-labels.json')).slices;
const anatomy=JSON.parse(read('shoulder-mri-data.json')).series;
for(const f of normal.frames.slice(0,4)){
 const original=anatomy.find(s=>s.id===f.series).frames.find(x=>x.src===f.src);
 const point=labels[original.annotation].points.find(x=>x.structure===9344);
 const [x,y,z]=data.paths[f.src];
 assert(Math.abs(x-point.x/original.width)<.001&&Math.abs(y-point.y/original.height)<.001);
 assert(z>=2.4);
}
for(const p of ['biceps-tendon','cuff','shoulder-labrum','shoulder-instability','shoulder-stage7','shoulder-stage8','shoulder-stage9','shoulder-hill-sachs','shoulder-labrum-model'])assert(read(p+'.html').includes('src="shoulder-focus.js"'));
assert.equal(positions,300);assert.equal(paths.size,251);
console.log('PASS',positions,'positions,',paths.size,'unique originals,', [...paths].filter(p=>data.paths[p][2]>1).length,'focused, exact original biceps coordinates, all routes');
