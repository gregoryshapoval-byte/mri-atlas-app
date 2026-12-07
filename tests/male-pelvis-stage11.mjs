import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href;
const {cases,filters,classify,normalLinks}=await import(u('male-pelvis-navigator-data.js'));
const {searchEntries}=await import(u('search252-data.js'));
const anatomy=JSON.parse(fs.readFileSync(path.join(root,'male-pelvis-mri-data.json')));
const ids=new Set(filters.flatMap(g=>g[1].map(x=>x[0])));
assert.equal(ids.size,filters.flatMap(g=>g[1]).length);assert.equal(cases.length,new Set(cases.map(c=>c.id)).size);
assert.ok(cases.length>=80);let frames=0;
for(const c of cases){
 assert.ok(c.title&&c.description&&c.source,c.id);assert.ok([c.context,...c.location,...c.positive,...c.negative].every(x=>ids.has(x)),c.id);assert.ok(c.positive.every(x=>!c.negative.includes(x)),c.id);
 for(const [i,f] of c.frames.entries()){
  assert.ok(fs.existsSync(path.join(root,f.file)),f.file);assert.ok(f.label&&f.method);frames++;
  if(f.crop){const [w,h,x,y,cw,ch]=f.crop;assert.ok(x>=0&&y>=0&&cw>0&&ch>0&&x+cw<=w+1&&y+ch<=h+1,c.id+' '+f.label);}
  const url=new URL(c.dest(f.index??i),'https://atlas.invalid');assert.equal(url.searchParams.get('fromNavigator11'),'1');assert.equal(url.searchParams.get('pelvisOrigin'),'male');assert.equal(url.searchParams.get('frame'),String(f.index??i));assert.ok(fs.existsSync(path.join(root,url.pathname.slice(1))));
 }
 for(const href of normalLinks(c)){const {searchParams:q}=new URL(href,'https://atlas.invalid');assert.equal(q.get('returnNavigator11'),'1');assert.ok(anatomy.series.find(s=>s.id===q.get('series')).frames.some(f=>f.sourceFrame===Number(q.get('frame'))),href);}
}
assert.ok(searchEntries.some(row=>row.url==='male-pelvis-navigator.html'));
const get=id=>cases.find(c=>c.id===id),sel=(ctx=[],loc=[],t2=[],dwi=[],dce=[],morph=[])=>[ctx,loc,t2,dwi,dce,morph];
assert.equal(classify(get('p-esur-pz2'),sel(['primary'],['pz'],[],['restriction'],['no-enhance'])).rank,0);
assert.equal(classify(get('p-esur-pz2'),sel(['primary'],['pz'],[],[],['enhance'])).rank,3);
assert.equal(classify(get('p-PZ-1'),sel(['primary'],['pz'],[],['restriction'])).rank,2);
assert.equal(classify(get('p-esur-pz2'),sel(['primary'],['pz'],[],['restriction'],[],['mass'])).rank,1);
assert.equal(classify(get('p-esur-pz2'),sel(['rp'],['pz'])),null);
assert.equal(classify(get('p-esur-pz2'),sel(['primary'],['bladder'])),null);
assert.equal(classify(get('p-esur-pz2'),sel(['rp','primary'],['bladder','pz'])).rank,0);
assert.ok(get('u-trauma').frames.every(f=>f.method!=='МРТ'));
assert.ok(get('pp-lymphocele').frames.length===4&&get('pp-lymphocele').frames.every(f=>f.method==='МРТ'));
assert.ok(get('p-bph').frames.some(f=>f.method!=='МРТ'));
console.log('PASS:',cases.length,'cases;',frames,'frames; all destinations, crop bounds, normal frames, methods and match classes verified');
