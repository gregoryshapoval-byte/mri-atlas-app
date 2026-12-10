import assert from 'node:assert/strict';
import {catalog} from '../build/runtime-assets/brain-nav-anatomy-data.js';
import {caseEvidence,featureDefinitions} from '../build/runtime-assets/brain-nav-features-data.js';
import {compareCases} from '../build/runtime-assets/brain-nav-compare-data.js';
import {consoleFeatures,evidenceFor,supplementalAnnotations,validateAnnotation,locationGroups} from '../build/runtime-assets/brain-nav-console-data.js';
import {chooseEntries,sourceKey,locationMatches,matchCase,rankEntries,observationStatus,filterMaterials,encodeFeatures,readSelection,anatomyURL} from '../build/runtime-assets/brain-nav-anatomy.js';
import {rankQuestions,limitResultGroups} from '../build/runtime-assets/navigator-common.js';
const ids=locationGroups.flatMap(g=>g[1]);assert.equal(ids.length,20);assert.equal(new Set(ids).size,20);assert.deepEqual(new Set(ids),new Set(catalog.regions.map(r=>r.id)));
assert.ok(locationMatches(catalog.regions.find(r=>r.id==='callosal'),'валик'));assert.ok(locationMatches(catalog.regions.find(r=>r.id==='sellar'),'турецкое седло'));assert.ok(locationMatches(catalog.regions.find(r=>r.id==='basal'),'скорлупа'));
assert.equal(supplementalAnnotations.every(validateAnnotation),true);
let extra=0;for(const [key,field,value,quote]of supplementalAnnotations)if(evidenceFor(key)[field]?.some(r=>r.value===value&&r.quote===quote)&&!caseEvidence[key]?.[field]?.some(r=>r.value===value&&r.quote===quote))extra++;
assert.equal(consoleFeatures.length,featureDefinitions.length+3);
for(const [id,old]of Object.entries(caseEvidence))for(const [field,records]of Object.entries(old))for(const r of records)assert.ok(evidenceFor(id)[field].some(x=>x.value===r.value&&x.quote===r.quote),id+' '+field);
let links=0,materials=0,allQuestions=0,opposed=0,limited=0,addedCells=0;
for(const region of catalog.regions){
 const rows=chooseEntries(region,new Set());materials+=rows.length;
 const actual=new Set(rows.flatMap(r=>r.routes.map(x=>x.url)));
 for(const b of region.blocks)for(const e of b.entries){links++;assert.ok(actual.has(e.url),e.url);}
 for(const b of region.blocks){const scoped=chooseEntries(region,new Set([b.pattern]));for(const entry of b.entries)assert.ok(scoped.some(r=>r.routes.some(x=>x.url===entry.url)),entry.url);}
 const defs=consoleFeatures.map(f=>({id:f.id,label:f.label,options:f.options.map(x=>x[0])}));
 const qs=rankQuestions(rows,defs,{status:(r,id,v)=>observationStatus(r,id,v).status,allowLimited:true});allQuestions+=qs.length;
 for(const q of qs){if(q.limited)limited++;else opposed++;assert.equal(q.present+q.absent+q.unknown,rows.length);}
 assert.equal(chooseEntries(region,new Set()),rows);
 const groups=rankEntries(rows,{hydro:'none'}),cut=limitResultGroups(groups,12);assert.equal(Object.values(groups).flat().length,rows.length);assert.equal(Object.values(cut).flat().length,Math.min(rows.length,12));
 for(const r of rows){const key=sourceKey(r),evidence=evidenceFor(key);for(const f of ['massEffect','hydro','nerveDeform'])if(evidence[f]?.length){addedCells++;assert.equal(matchCase(r,{[f]:'none'}).details[0].status,'different');}else assert.equal(observationStatus(r,f,'none').status,'unknown');}
 const state={hydro:'present',massEffect:'none'};const url=anatomyURL(region,new Set(),state,'');assert.ok(new URL(url,'https://local.test').searchParams.get('navFeatures')===encodeFeatures(state));assert.deepEqual(readSelection(new URLSearchParams({region:region.id,features:encodeFeatures(state)})).features,state);
}
const cases=chooseEntries(catalog.regions.find(r=>r.id==='ventricles'),new Set());assert.ok(filterMaterials(cases,'гидроцефал').length);
console.log('Brain: locations',ids.length,'original links',links,'deduplicated materials',materials,'new source records',extra,'question options',allQuestions,'opposed',opposed,'limited',limited,'new feature location occurrences',addedCells);
assert.equal(links,312);assert.equal(materials,299);assert.ok(extra>=20);assert.ok(allQuestions>0);
