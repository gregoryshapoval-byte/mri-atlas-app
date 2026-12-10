import assert from 'node:assert/strict';
import {branches} from '../build/runtime-assets/orbit-navigator.js';
import {material} from '../build/runtime-assets/orbit-navigator-materials.js';
import {guides as g250} from '../build/runtime-assets/navigator250-data.js';
import {guides as g252} from '../build/runtime-assets/navigator252-data.js';
assert.equal(branches.length,7);let routes=0,frames=0,empty=0;
for(const [id,name,rows] of branches)for(const row of rows)for(const [label,url]of row[3]){
 const m=material(url,label);assert.ok(m,url);routes++;if(!m.frames.length)empty++;frames+=m.frames.length;
 for(const [i,f] of m.frames.entries()){assert.equal(new URL(f.route,'https://local.invalid').searchParams.get('frame'),String(i+1));assert.ok(f.file&&f.label&&f.method);for(const crop of [f.crop,f.fullCrop]){assert.equal(crop.length,6);assert.ok(crop.every(Number.isFinite));const [w,h,x,y,cw,ch]=crop;assert.ok(w>0&&h>0&&x>=0&&y>=0&&cw>0&&ch>0&&x+cw<=w+.1&&y+ch<=h+.1,url);}}
}
let branches250=0,branches252=0;for(const g of Object.values(g250))for(const p of g.patterns)for(const b of p.branches){assert.ok(b.lead&&b.check&&b.trap&&b.feature);branches250++;}
for(const g of Object.values(g252))for(const p of g.patterns)for(const b of p.branches){assert.ok(b.lead&&b.check&&b.trap&&b.target);branches252++;}
let modules=0,scenarios=0;
for(const name of ['clinical254','clinical255','head-neck251','pelvic261']){const d=await import('../build/runtime-assets/'+name+'-data.js');for(const m of Object.values(d.modules)){modules++;for(const [title,focus,ids]of m.scenarios){assert.ok(title&&focus&&ids.length);assert.ok(ids.every(id=>m.features.some(f=>f.id===id)));scenarios++;}}}
console.log('Orbit',routes,'routes',frames,'frame occurrences',empty,'without separate frame; embedded 250',branches250,'252',branches252,'scenario modules',modules,'scenarios',scenarios);
