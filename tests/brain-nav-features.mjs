import {externalBrainCases} from '../runtime-overrides/380/brain-nav-external-data.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog} from '../runtime-overrides/380/brain-nav-anatomy-data.js';
import {featureDefinitions,caseEvidence} from '../runtime-overrides/380/brain-nav-features-data.js';
import {parseFeatures,encodeFeatures,sourceKey,matchCase,rankEntries,chooseEntries,readSelection,anatomyURL} from '../runtime-overrides/380/brain-nav-anatomy.js';
const read=p=>readFileSync(p,'utf8');
const source=read('runtime-overrides/380/neuro306-data.js');
const modules=JSON.parse(source.slice(source.indexOf('{'),source.indexOf('\n};')+2));
for(const [page,entries] of Object.entries(externalBrainCases)){assert.ok(modules[page]);modules[page].cases.push(...entries);}
assert.equal(featureDefinitions.length,7);
let tags=0;
const all=catalog.regions.flatMap(r=>r.blocks.flatMap(b=>b.entries));
for(const [key,fields] of Object.entries(caseEvidence)){
 const ix=key.indexOf('/'),page=key.slice(0,ix),id=key.slice(ix+1);
 const row=modules[page]?.cases.find(c=>c.id===id);assert.ok(row,key);
 assert.ok(all.some(e=>sourceKey(e)===key),key+' has no indexed case');
 const observed=[row.title,row.note,...row.panels.flatMap(p=>[p.label,p.note])].filter(Boolean).join('\n');
 for(const [field,records] of Object.entries(fields))for(const record of records){
  assert.ok(featureDefinitions.find(f=>f.id===field)?.options.some(o=>o[0]===record.value),field);
  assert.ok(observed.includes(record.quote),key+': '+record.quote);tags++;
 }
}
const find=(region,id)=>chooseEntries(catalog.regions.find(r=>r.id===region),new Set()).find(e=>sourceKey(e)?.endsWith('/'+id));
const meth=find('basal','PMC4433303-f04');
assert.equal(matchCase(meth,{side:'symmetric',diffusion:'restricted',age:'adult'}).group,'all');
assert.equal(matchCase(meth,{side:'symmetric',swan:'none'}).group,'partial');
assert.equal(matchCase(meth,{diffusion:'notrestricted'}).group,'different');
const mvnt=find('cortex','exp34-mvnt');assert.equal(matchCase(mvnt,{enhancement:'none',count:'multiple'}).group,'all');
const dnet=find('cortex','dnet');assert.equal(matchCase(dnet,{diffusion:'notrestricted'}).group,'unknown','DWI alone is not ADC');
const tel=find('pons','tel-00');assert.equal(matchCase(tel,{enhancement:'present',swan:'susceptibility'}).group,'all');
assert.equal(matchCase(tel,{swan:'blood'}).group,'unknown','susceptibility is not proof of blood');
const cmp=chooseEntries(catalog.regions.find(r=>r.id==='pons'),new Set()).find(e=>e.type==='compare');
assert.equal(matchCase(cmp,{enhancement:'present'}).group,'unknown','comparison must not inherit a patient profile');
for(const region of catalog.regions){
 const rows=chooseEntries(region,new Set());const keys=rows.map(r=>sourceKey(r)||r.url);
 assert.equal(keys.length,new Set(keys).size,'Duplicate case in '+region.id);
}
const groups=rankEntries(chooseEntries(catalog.regions.find(r=>r.id==='pons'),new Set()),{enhancement:'present',swan:'susceptibility'});
assert.ok(groups.all.some(r=>sourceKey(r)==='vascular-malformations/tel-00'));
const state=readSelection(new URLSearchParams('region=basal&features=side:symmetric,diffusion:restricted,bad:bad'));
assert.deepEqual(state.features,{side:'symmetric',diffusion:'restricted'});assert.equal(encodeFeatures(state.features),'side:symmetric,diffusion:restricted');
assert.deepEqual(parseFeatures('age:bad,notafield:value'),{});
assert.ok(anatomyURL(state.region,state.active,state.features).includes('navFeatures=side%3Asymmetric%2Cdiffusion%3Arestricted'));
const manifest=JSON.parse(read('release-inputs/current.json'));assert.ok(manifest.additions.includes('brain-nav-features-data.js'));
assert.ok(read('runtime-overrides/380/brain.js').includes("q.set('features',navFeatures)"));
console.log('PASS: '+Object.keys(caseEvidence).length+' individual source cases, '+tags+' exact source quotations, 7 feature fields, matching/unknown/different, no comparison inheritance, URL state.');

