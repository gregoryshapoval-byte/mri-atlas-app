import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {tumorConsoleEnabled,anatomyTargets,anatomyFor,normalURL,reportExamples} from '../runtime-overrides/380/tumor-console.js';
import {followupReports} from '../runtime-overrides/380/followup-console.js';
import {buildTumorCaseGroups,tumorCaseGroups} from '../runtime-overrides/380/tumor-case-groups.js';
const runtime=resolve(process.env.ATLAS_RUNTIME||'build/runtime-assets');
const {modules306}=await import(pathToFileURL(resolve(runtime,'neuro306-data.js')));
const {diffusionCases}=await import(pathToFileURL(resolve(runtime,'nav327-diffusion.js')));
const data=JSON.parse(readFileSync(resolve(runtime,'brain-data.json')));
const labels=JSON.parse(readFileSync(resolve(runtime,'brain-labels.json')));
for(const [name,plane,index,point] of Object.values(anatomyTargets)){
 const frame=data.series.find(s=>s.id===plane&&s.group==='multiplanar').frames[index];
 assert.ok(labels.slices[frame.annotation].points.some(p=>p.structure===point),name);
 const u=new URL(normalURL([name,plane,index,point],'glioblastoma.html?case306=gbm&panel306=1#neuro306'),'https://example.test/');
 assert.equal(u.searchParams.get('frame'),String(index+1));assert.equal(u.searchParams.get('point'),String(point));
 assert.equal(u.searchParams.get('returnCase'),'glioblastoma.html?case306=gbm&panel306=1#neuro306');
}
assert.equal(anatomyFor('glioblastoma',modules306.glioblastoma.cases.find(c=>c.id==='gbm-genu'))[3],6641);
assert.equal(anatomyFor('glioblastoma',modules306.glioblastoma.cases.find(c=>c.id==='gbm-splenium'))[3],6643);
const pages=Object.entries(modules306).filter(([page])=>tumorConsoleEnabled(page)&&!['glioma-followup','brain-metastases-followup'].includes(page));
assert.equal(pages.length,17);assert.equal(tumorConsoleEnabled('glioma-followup'),true);assert.equal(tumorConsoleEnabled('stroke'),false);
let cases=0,panels=0,norms=0;
for(const [page,config] of pages){
 for(const c of config.cases){
  cases++;assert.ok(c.panels.length, page+':'+c.id);
  for(const p of c.panels){panels++;assert.ok(existsSync(resolve(runtime,p.file)),p.file);}
  if(anatomyFor(page,c))norms++;
 }
}
const groups=buildTumorCaseGroups(modules306['brain-metastases'].cases);
assert.equal(groups.length,3);assert.deepEqual(groups.map(g=>g.panels.length),[3,6,4]);
for(const g of tumorCaseGroups)assert.ok(g.ids.every(id=>modules306['brain-metastases'].cases.some(c=>c.id===id)));
for(const id of ['gbm-henriksen-fig10',...modules306.glioblastoma.cases.map(c=>c.id)])assert.equal(reportExamples[id].length,2);
for(const id of ['met-1-series','met-2-series','met-3-series'])assert.equal(reportExamples[id].length,2);
assert.ok(diffusionCases.some(c=>c.example.id==='gbm-henriksen-fig10'));
const manifest=JSON.parse(readFileSync('release-inputs/current.json'));
for(const name of ['tumor-console.js','tumor-console.css','tumor-case-groups.js','tumor-schemes/gbm-multiple.svg','tumor-schemes/gbm-cerebellum.svg','tumor-schemes/met-ventricle.svg','tumor-schemes/met-posterior.svg'])assert.ok(manifest.additions.includes(name)&&existsSync('runtime-overrides/380/'+name),name);
for(const name of ['brain.js','neuro-viewer.js','glioblastoma-viewer.js','brain-case-viewer.js','brain-tumors.html','brain-metastases-module.html','brain-mimics331.html','glioblastoma.html'])assert.ok(manifest.overrides.includes(name),name);
console.log(JSON.stringify({pages:pages.length,cases,panels,norms,targets:Object.keys(anatomyTargets).length,groupedCases:groups.length,groupedPanels:groups.reduce((n,g)=>n+g.panels.length,0),explicitReports:Object.keys(reportExamples).filter(id=>!Object.hasOwn(followupReports,id)).length}));
