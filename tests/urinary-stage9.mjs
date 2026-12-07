import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href;
const {bladderCases,urethraCases,mimics,urethraTopics,normalLevels,normalLink}=await import(u('urinary-stage9-data.js'));
const {viRadsPattern}=await import(u('urinary-stage9-rules.js'));
const {searchEntries}=await import(u('search252-data.js'));
const anat=JSON.parse(fs.readFileSync(path.join(root,'male-pelvis-mri-data.json')));
const labels=JSON.parse(fs.readFileSync(path.join(root,'male-pelvis-mri-labels.json')));
assert.equal(bladderCases.length,7);assert.equal(urethraCases.length,5);assert.equal(mimics.length,7);assert.equal(urethraTopics.length,2);
assert.equal(bladderCases.reduce((s,c)=>s+c.panels.length,0),20);
assert.equal(urethraCases.reduce((s,c)=>s+c.panels.length,0),17);
for(const [page,cases] of [['bladder',[...bladderCases,...mimics]],['urethra',[...urethraCases,...urethraTopics]]]){
 assert.equal(new Set(cases.map(c=>c.id)).size,cases.length);
 for(const c of cases){
  assert.ok(c.report.every(Boolean));assert.ok(c.why&&c.limit);
  const target=(page==='bladder'?'virads.html':'male-urethra.html')+'?urinaryCase='+c.id;
  assert.ok(searchEntries.some(e=>e.url===target),target);
  if(c.panels){assert.ok(c.citation.url&&c.citation.license&&c.original);assert.ok(fs.existsSync(path.join(root,c.original)));for(const p of c.panels){assert.ok(p.method&&p.sequence&&p.caption);assert.ok(fs.existsSync(path.join(root,p.file)),p.file)}}
  for(const plane of ['ax','sag','cor']){const p=new URL(normalLink(page,c.id,2,plane,page), 'https://atlas.invalid').searchParams;const s=anat.series.find(s=>s.id===p.get('series'));assert.ok(s.frames.some(f=>f.sourceFrame===+p.get('frame')));assert.equal(p.get('returnUC'),c.id);assert.equal(p.get('returnUF'),'2')}
 }
}
for(const [key,levels] of Object.entries(normalLevels))for(const [plane,[series,n]] of Object.entries(levels)){
 const f=anat.series.find(s=>s.id===series).frames.find(f=>f.sourceFrame===n);assert.ok(f);assert.ok(labels.slices[f.annotation].points.some(p=>[576,577].includes(p.filter)),key+plane)
}
const a=JSON.parse(fs.readFileSync(path.join(root,'urinary-stage9/ATTRIBUTION.json')));assert.equal(a.length,16);
for(const p of a){const [x,y,x1,y1]=p.box;const [w,h]=p.source_size;assert.ok(x>=0&&y>=0&&x1<=w&&y1<=h&&x1>x&&y1>y);assert.equal(p.license,'CC BY 4.0');assert.ok(fs.existsSync(path.join(root,p.file)))}
const base={context:'primary',adequate:true,sameLesion:true};
const expected=(s,d,c)=>viRadsPattern({...base,sc:s,dw:d,ce:c}).category;
for(const [s,d,c,out] of [[1,1,1,1],[2,2,2,2],[3,2,2,2],[3,3,2,3],[3,2,3,3],[3,3,3,3],[3,4,3,4],[4,3,4,4],[5,4,3,4],[5,5,4,5],[5,4,5,5],[5,5,5,5],[5,2,2,null],[2,5,2,null],[3,0,3,null]])assert.equal(expected(s,d,c),out);
let combinations=0;
for(let s=1;s<=5;s++)for(let d=1;d<=5;d++)for(let c=1;c<=5;c++){
 const data={...base,sc:s,dw:d,ce:c};const result=viRadsPattern(data);assert.ok(result.category===null||[1,2,3,4,5].includes(result.category));assert.ok(result.reason);assert.equal(viRadsPattern({...data,adequate:false}).category,null);assert.equal(viRadsPattern({...data,sameLesion:false}).category,null);assert.equal(viRadsPattern({...data,context:'post'}).category,null);combinations++
}
console.log('PASS urinary stage 9 · 12 clinical cards, 37 image positions, 9 teaching topics, 16 crops, '+combinations+' scoring combinations, normal frames and search');
