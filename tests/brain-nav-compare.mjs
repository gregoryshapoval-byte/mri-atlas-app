import {externalBrainCases} from '../runtime-overrides/380/brain-nav-external-data.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog} from '../runtime-overrides/380/brain-nav-anatomy-data.js';
import {compareCases,sequenceLabels} from '../runtime-overrides/380/brain-nav-compare-data.js';
import {availableKeys,readCompare,sequenceChoices,planeChoices,panelsFor,caseKey,panelURL,preferredSequenceOrder} from '../runtime-overrides/380/brain-nav-compare.js';
import {anatomyURL} from '../runtime-overrides/380/brain-nav-anatomy.js';
const read=p=>readFileSync(p,'utf8'),src=read('runtime-overrides/380/neuro306-data.js');
const modules=JSON.parse(src.slice(src.indexOf('{'),src.indexOf('\n};')+2));
for(const [page,entries] of Object.entries(externalBrainCases)){assert.ok(modules[page]);modules[page].cases.push(...entries);}
const stage8=read('runtime-overrides/380/brain-stage8-console.js');
let n=0;
const all=catalog.regions.flatMap(r=>r.blocks.flatMap(b=>b.entries));
for(const [key,c] of Object.entries(compareCases)){
 if(c.derivedSource){assert.equal(key,'nvc310/stage8-viii');assert.ok(all.some(e=>caseKey(e)===key));for(const p of c.panels){assert.ok(stage8.includes(p.file)&&stage8.includes(p.label)&&stage8.includes(p.note));n++;}assert.ok(stage8.includes(c.source)&&stage8.includes(c.license));continue;}
 const source=modules[c.page]?.cases.find(e=>e.id===c.id);assert.ok(source,key);assert.equal(c.title,source.title);
 assert.equal(c.source,source.source||'');assert.equal(c.license,source.license||'');
 assert.ok(all.some(e=>caseKey(e)===key));assert.ok(c.panels.length);
 for(const p of c.panels){const raw=source.panels[p.index];assert.equal(p.file,raw.file);assert.equal(p.label,raw.label);assert.equal(p.note,raw.note||'');assert.ok(!raw.modality||raw.modality==='MRI');assert.ok(!(raw.frameCount>1||raw.box||raw.crop));assert.ok(sequenceLabels[p.seq]);assert.ok(['ax','cor','sag','unknown'].includes(p.plane));n++;}
}
assert.equal(Object.keys(compareCases).length,151);assert.equal(n,388);
for(const k of ['ependymal/subependymoma','vestibular/koos','epilepsy/hippocampal-inversion311','epilepsy/cortical-tubers311'])assert.ok(!compareCases[k]);
const pa=compareCases['pilocytic/pa-cerebellum'],hb=compareCases['hemangioblastoma/hb'];
assert.ok(sequenceChoices([pa,hb]).some(x=>x.seq==='adc'&&x.count===2));
assert.equal(panelsFor(pa,'adc').length,1);assert.equal(panelsFor(pa,'adc','ax').length,0); // ADC plane not stated
assert.ok(planeChoices([pa,hb],'t2').some(x=>x.plane==='ax'&&x.count===2));
const dnet=compareCases['glioneuronal/dnet'];assert.equal(panelsFor(dnet,'adc').length,0);assert.equal(panelsFor(dnet,'dwi').length,1);
assert.equal(panelsFor(dnet,'t1pre').length,0);assert.equal(panelsFor(dnet,'t1unknown').length,1);
const meningitis=compareCases['brain-infections/completion-meningitis'];assert.equal(panelsFor(meningitis,'flairpre').length,1);assert.equal(panelsFor(meningitis,'flairpost').length,1);assert.equal(panelsFor(meningitis,'flair').length,0);
assert.equal(panelsFor(compareCases['brain-infections/completion-empyema'],'t1postfs').length,1);
assert.equal(sequenceChoices([pa,hb],preferredSequenceOrder(new Set(['diff'])))[0].seq,'adc');
assert.ok(!compareCases['sellar/completion-apoplexy-acute'].panels.some(p=>[0,3].includes(p.index)));
assert.equal(compareCases['toxic-hypoxic/dphl'].panels.find(p=>p.seq==='flair').index,4);
const region=catalog.regions.find(r=>r.id==='cerebellum');
const keys=readCompare('pilocytic/pa-cerebellum,hemangioblastoma/hb,pilocytic/pa-cerebellum,brain-metastases/met-2-01,unknown/not',region);
assert.equal(keys.length,3);assert.equal(new Set(keys).size,3);assert.ok(keys.every(k=>availableKeys(region).has(k)));
const row=region.blocks.flatMap(b=>b.entries).find(e=>caseKey(e)===keys[0]);assert.equal(new URL(panelURL(row,pa.panels[2]),'https://atlas.invalid/').searchParams.get('panel306'),String(pa.panels[2].index+1));
assert.ok(anatomyURL(region,new Set(),{},keys.join(',')).includes('navCompare='));
assert.ok(read('runtime-overrides/380/brain.js').includes("q.set('compare',navCompare)"));
const manifest=JSON.parse(read('release-inputs/current.json'));for(const f of ['brain-nav-compare.js','brain-nav-compare-data.js'])assert.ok(manifest.additions.includes(f));
console.log('PASS: 151 cases, 388 exact source panels, strict sequence/contrast labels, plane selection, no substitute for missing sequence, case identity, max 3 and return state.');
