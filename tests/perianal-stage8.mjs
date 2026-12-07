import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),url=n=>pathToFileURL(path.join(root,n)).href;
globalThis.location={search:''};
const {cases,sources,perianalLayout}=await import(url('perianal-case-gallery.js'));
const {stage8ModelByCase,stage8NormalLink,lessonCases}=await import(url('perianal-stage8-data.js'));
const {fistulaMenu}=await import(url('perianal-lesson.js'));
const {reportExample}=await import(url('perianal-report-examples.js'));
const {classifyFistula,followupNote}=await import(url('perianal-stage8-rules.js'));
const {cases:pil}=await import(url('pilonidal270-data.js'));
const {searchEntries}=await import(url('search252-data.js'));
const anatomy=JSON.parse(fs.readFileSync(path.join(root,'male-pelvis-mri-data.json')));
assert.equal(cases.length,24);assert.equal(new Set(cases.map(x=>x.id)).size,24);assert.equal(lessonCases.length,6);
let panels=0;
for(const c of cases){
 const l=perianalLayout(c);assert.ok(l?.panels.length,c.id);assert.ok(sources[c.source]?.url,c.id);
 assert.ok(fs.existsSync(path.join(root,'perianal-cases',c.file)),c.file);
 for(const p of l.panels){const [x,y,w,h]=p.box;assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=l.width&&y+h<=l.height,c.id)}panels+=l.panels.length;
 const sample=reportExample(c.id);assert.ok(sample.description&&sample.impression,c.id);
 for(const plane of ['ax','sag','cor']){
 const q=new URL(stage8NormalLink(c.id,1,plane,'male'),'https://atlas.test');
 const s=anatomy.series.find(x=>x.id===q.searchParams.get('series'));assert.ok(s.frames.some(f=>f.sourceFrame===+q.searchParams.get('frame')),plane);assert.equal(q.searchParams.get('returnPerianal'),c.id);assert.equal(q.searchParams.get('returnFrame'),'1');
 }
}
assert.equal(perianalLayout(cases.find(c=>c.id==='pham-1')).panels.length,1);
for(const [id,model] of Object.entries(stage8ModelByCase)){assert.ok(cases.some(c=>c.id===id));assert.ok(fistulaMenu.flatMap(g=>g.choices).some(c=>c[0]===model&&c[1]===id),id)}
assert.equal(Object.keys(stage8ModelByCase).length,18);
const base={type:'trans',extent:'none',complex:'simple',risk:'no'};
assert.equal(classifyFistula({...base,height:'low'}).garg,'I');
assert.equal(classifyFistula({...base,height:'high'}).garg,'IIIA');
assert.equal(classifyFistula(base).garg,'Не установлен');
assert.equal(classifyFistula({...base,height:'low',risk:''}).garg,'Не установлен');
assert.equal(classifyFistula({...base,height:'low',risk:'yes'}).garg,'IIIB');
assert.equal(classifyFistula({...base,height:'high',extent:'ischio',complex:'complex'}).garg,'IV');
assert.equal(classifyFistula({...base,extent:'rifil'}).garg,'V');
assert.notEqual(classifyFistula({...base,extent:'rifil'}).james,'5');
assert.match(classifyFistula({...base,extent:'inter'}).james,/^3/);
assert.equal(classifyFistula({type:'sinus',extent:'supra'}).garg,'Не установлен');
assert.match(followupNote(1,'urgent'),/не откладывать/);
assert.match(followupNote(1,'routine'),/4 недель/);
assert.match(followupNote(12,'routine'),/12 недель/);
assert.equal(pil.length,8);assert.equal(pil.reduce((n,c)=>n+c.frames.length,0),19);
for(const c of pil)for(const f of c.frames)assert.ok(fs.existsSync(path.join(root,f.file)),f.file);
for(const c of lessonCases)assert.ok(searchEntries.some(e=>e.url==='perianal-cases.html?case252='+c.id+'#cases'),c.id);
console.log('Stage 8: '+cases.length+' clinical cards / '+panels+' panel positions; '+Object.keys(stage8ModelByCase).length+' models; '+pil.length+' pilonidal cards / 19 frames; routes, reports, classifications and timing checked');
