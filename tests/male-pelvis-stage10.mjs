import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href,read=n=>fs.readFileSync(path.join(root,n),'utf8');
const {reports,scrotalTopics,presacralTopics,normalLevels,normalLink,spaceMap}=await import(u('pelvis-stage10-data.js'));
const {spaces,levels}=await import(u('peritoneum262-data.js'));
const {searchEntries}=await import(u('search252-data.js'));
const {layouts}=await import(u('rectal-post-layouts338.js'));
const {boneCases}=await import(u('bone282-data.js'));
const anat=JSON.parse(read('male-pelvis-mri-data.json')),labels=JSON.parse(read('male-pelvis-mri-labels.json'));
const testis=read('testis-benign.html'),pr=read('presacral-gallery.js'),routes=read('male-pelvis-mri.js');
const cases=[...testis.matchAll(/<div class="case305" id="case305-([^"]+)">([\s\S]*?)(?=<div class="case305"|<\/section>)/g)];
assert.equal(cases.length,6);assert.equal(Object.keys(reports.presacral).length,7);
let frames=0;
for(const [,id,html] of cases){
 assert.ok(reports.testis[id]?.every(Boolean));
 for(const [,file] of html.matchAll(/data-src="([^"]+)"/g)){assert.ok(fs.existsSync(path.join(root,file)));frames++;}
 assert.ok(searchEntries.some(e=>e.url==='testis-benign.html?testisCase='+id+'#case305-'+id));
}
assert.equal(frames,17);
assert.equal(scrotalTopics.length,12);assert.equal(presacralTopics.length,7);
for(const [items,page,hash] of [[scrotalTopics,'testis-benign.html','stage10Topics'],[presacralTopics,'presacral-masses.html','stage10PresacralTopics']]){
 assert.equal(new Set(items.map(x=>x[0])).size,items.length);
 for(const row of items){assert.equal(row.length,6);assert.ok(row.every(Boolean));assert.ok(searchEntries.some(e=>e.url===page+'?topic10='+row[0]+'#'+hash));}
}
for(const [family,val] of Object.entries(normalLevels))for(const [i,[ser,frame,structure]] of val.frames.entries()){
 const f=anat.series.find(s=>s.id===ser).frames.find(f=>f.sourceFrame===frame);assert.ok(f);assert.ok(labels.slices[f.annotation].points.some(p=>p.structure===structure),family+' '+i);
 const q=new URL(normalLink(family,'testis','epidermoid',2,i),'https://atlas.invalid').searchParams;assert.equal(q.get('return10Frame'),'2');assert.equal(q.get('return10Case'),'epidermoid');
 assert.equal(q.get('profile'),val.profile);
}
for(const [level,space,title,why,family] of spaceMap){
 assert.ok(levels.find(l=>l.id===level).spaces.includes(space),level+space);assert.ok(spaces.some(s=>s.id===space));assert.ok(normalLevels[family]);assert.ok(title&&why);
 assert.ok(searchEntries.some(e=>e.url==='peritoneum-spaces.html?level262='+level+'&space262='+space+'&sex262=male#atlas'));
}
for(const id of ['comp-04','comp-05','rec-07'])assert.ok(layouts['rectal-post-images/'+id+'.png']);
for(const p of boneCases.find(c=>c.id==='red-marrow').panels)assert.ok(fs.existsSync(path.join(root,p.src)));
assert.ok(pr.includes("if(id==='comp-04')layout.panels[1].label='B · МРТ T1 после контраста"));
assert.ok(routes.includes("case10.startsWith('topic-')"));assert.ok(routes.includes('return10Frame'));
assert.ok(testis.includes('pelvis-stage10.js')&&testis.includes('stage10Topics'));
assert.ok(read('presacral-masses.html').includes('stage10PresacralTopics'));assert.ok(read('peritoneum-spaces.html').includes('stage10Spaces'));
const p10src=read('pelvis-stage10.js');assert.ok(p10src.includes('Подтверждённый патологический МР-кадр отсутствует'));
assert.ok(read('pelvis-stage10.css').includes('object-fit:contain'));
console.log('PASS stage 10 · 13 clinical groups / 43 positions (17 scrotal, 26 presacral/bone); 19 educational topics, 7 spatial maps, '+Object.keys(normalLevels).length*3+' verified normal points and deep links');
