import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {buildFollowupCases,followupGroups,histologyCases,timelines,followupReports,outcomeGroups,makeFollowupTimeline,makeOutcomeComparison,isFollowupPage} from '../runtime-overrides/380/followup-console.js';
import {tumorConsoleEnabled,reportExamples} from '../runtime-overrides/380/tumor-console.js';
const runtime=resolve(process.env.ATLAS_RUNTIME||'build/runtime-assets');
const {modules306}=await import(pathToFileURL(resolve(runtime,'neuro306-data.js')));
const pages=['glioma-followup','brain-metastases-followup'];
const all={};
let newPanels=0,oldCount=0,originalPanels=0;
for(const page of pages){
 assert.equal(isFollowupPage(page),true);assert.equal(tumorConsoleEnabled(page),true);
 const original=modules306[page].cases;oldCount+=original.length;originalPanels+=original.reduce((n,c)=>n+c.panels.length,0);
 const cases=all[page]=buildFollowupCases(page,original);
 assert.equal(new Set(cases.map(c=>c.id)).size,cases.length);
 for(const old of original){const found=cases.find(c=>c.id===old.id);assert.ok(found);assert.deepEqual(found.panels,old.panels);}
 for(const e of cases){
  assert.ok(modules306[page].conditions.some(c=>c.id===e.condition),e.id);
  for(const p of e.panels)assert.ok(existsSync(resolve(runtime,p.file)),p.file);
 }
 for(const c of histologyCases[page])newPanels+=c.panels.length;
}
assert.equal(oldCount,22);assert.equal(newPanels,16);
const grouped=all[pages[1]].filter(c=>followupGroups.some(g=>g.id===c.id));
assert.deepEqual(grouped.map(c=>c.panels.length),[4,4,3,3]);
for(const g of followupGroups){
 const c=grouped.find(x=>x.id===g.id);
 assert.deepEqual(c.panels.map(p=>p.file),g.ids.flatMap(id=>modules306[pages[1]].cases.find(x=>x.id===id).panels.map(p=>p.file)));
 for(const [i,id] of g.ids.entries()){
  const legacy=all[pages[1]].find(c=>c.id===id);
  assert.ok(legacy.title.startsWith('Отдельный кадр'));
  assert.ok(legacy.canonicalLink.includes('panel306='+(i+1)+'#neuro306'));
 }
}
const entries=Object.values(all).flat();
for(const [id,t] of Object.entries(timelines)){
 const c=entries.find(x=>x.id===id);assert.ok(c,id);
 for(const p of t.pairs)for(const item of p.items){assert.ok(c.panels[item.index],id);assert.ok(item.label);}
 for(const step of t.stages)assert.ok(c.panels[step.index],id);
}
assert.equal(Object.keys(timelines).length,9);
assert.equal(Object.keys(followupReports).length,16);
for(const [id,report] of Object.entries(followupReports)){
 assert.ok(entries.find(c=>c.id===id),id);assert.equal(report.length,2);assert.ok(report.every(t=>t.length>20));assert.deepEqual(reportExamples[id],report);
}
for(const page of pages)for(const group of outcomeGroups[page]){
 const a=all[page].find(c=>c.id===group.ids[0]),b=all[page].find(c=>c.id===group.ids[1]);assert.ok(a&&b);assert.notEqual(a.id,b.id);
 for(const [label,x,y] of group.choices){assert.ok(label&&a.panels[x]&&b.panels[y]);}
}
// Exercise the actual lazy UI render with a small in-memory DOM double, not a browser.
class Elem {
 constructor(tag){this.tagName=tag;this.children=[];this.events={};this.value='0';}
 append(...x){this.children.push(...x);}
 replaceChildren(...x){this.children=x;}
 setAttribute(k,v){this[k]=v;}
 addEventListener(k,fn){this.events[k]=fn;}
 get childElementCount(){return this.children.length;}
 query(tag){return this.children.filter(c=>c?.tagName===tag);}
}
globalThis.document={createElement:t=>new Elem(t)};
const fig=p=>{const el=new Elem('figure');el.panel=p;return el;};
let toIndex;
const pseudo=all[pages[0]].find(c=>c.id==='pseudo'),tl=makeFollowupTimeline(pseudo,fig,i=>toIndex=i);
tl.open=true;tl.events.toggle();
const grid=tl.query('div').find(e=>e.className==='followupPair');
assert.equal(grid.children.length,2);
assert.equal(grid.children[0].query('figure')[0].panel.file,pseudo.panels[1].file);
assert.equal(grid.children[1].query('figure')[0].panel.file,pseudo.panels[5].file);
tl.query('div').find(e=>e.className==='tumorShortcuts').query('button')[2].onclick();
assert.equal(toIndex,5);
const mixed=makeFollowupTimeline(all[pages[0]].find(c=>c.id==='completion-mixed'),fig,()=>{});
assert.match(mixed.children[0].textContent,/Разные участки/);
let selected,selectedPanel;
const comparison=makeOutcomeComparison(pages[1],all[pages[1]],fig,(c,i)=>{selected=c.id;selectedPanel=i;});
comparison.open=true;comparison.events.toggle();
const cgrid=comparison.query('div').find(e=>e.className==='followupPair');
assert.equal(cgrid.children.length,2);
assert.equal(cgrid.children[0].query('figure')[0].panel.file,'neuro353/radnec-1.webp');
const selector=comparison.query('select')[0];selector.value='1';selector.onchange();
assert.equal(cgrid.children[0].query('figure')[0].panel.file,'neuro290/asl-10.png');
const seq=comparison.query('div').find(e=>e!==cgrid).query('select')[0];seq.value='2';seq.onchange();
assert.equal(cgrid.children[0].query('figure')[0].panel.file,'neuro290/asl-13.png');
cgrid.children[1].query('button')[0].onclick();assert.equal(selected,'asl-tumor-series');assert.equal(selectedPanel,3);
comparison.selectCase('cbv-treatment-series');assert.equal(selector.value,'2');assert.equal(cgrid.children[0].query('figure')[0].panel.file,'neuro290/cbv-10.png');
const routes=JSON.parse(readFileSync('release-inputs/search-routes.json','utf8')).additions;
for(const page of pages){
 assert.ok(routes.some(r=>r.url===page+'.html#followup-outcomes'));assert.ok(routes.some(r=>r.url===page+'.html#followup-context'));
 for(const c of all[page].filter(e=>e.id.startsWith('hist-')||followupGroups.some(g=>g.id===e.id)))assert.ok(routes.some(r=>r.url===page+'.html?case306='+c.id+'#neuro306'));
}
console.log(JSON.stringify({originalRecords:oldCount,originalPanels,newGroupedRecords:grouped.length,groupedPanels:grouped.reduce((n,g)=>n+g.panels.length,0),histologyCases:4,histologyPanels:newPanels,comparisonGroups:Object.values(outcomeGroups).flat().length,timelines:Object.keys(timelines).length,reports:Object.keys(followupReports).length}));
