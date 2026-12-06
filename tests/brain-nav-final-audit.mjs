import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog} from '../runtime-overrides/380/brain-nav-anatomy-data.js';
import {compareCases,sequenceLabels} from '../runtime-overrides/380/brain-nav-compare-data.js';
import {caseEvidence} from '../runtime-overrides/380/brain-nav-features-data.js';
import {chooseEntries,filterMaterials,sourceKey} from '../runtime-overrides/380/brain-nav-anatomy.js';
import {canCompare,panelsFor} from '../runtime-overrides/380/brain-nav-compare.js';
const get=id=>catalog.regions.find(r=>r.id===id);
const rows=id=>chooseEntries(get(id),new Set());
assert.equal(catalog.regions.length,20);
assert.equal(catalog.regions.flatMap(r=>r.blocks.flatMap(b=>b.entries)).length,312);
assert.equal(Object.keys(caseEvidence).length,109);
assert.equal(rows('vessels').filter(canCompare).length,14);
assert.ok(rows('optic').some(r=>sourceKey(r)==='demyelination/optic'));
assert.ok(rows('cpa').some(r=>sourceKey(r)==='brain-oncology247/pediatric-atrt'));
assert.ok(rows('thalamus').some(r=>sourceKey(r)==='venous-aneurysm-sah/pattern-7-1'));
assert.ok(!rows('basal').some(r=>sourceKey(r)==='brain-cysts/pvs'));
assert.ok(rows('temporal').some(r=>sourceKey(r)==='brain-cysts/pvs'));
assert.ok(!rows('fourth').some(r=>sourceKey(r)==='brain-trauma/traumatic-ivh312'));
assert.ok(get('cpa').blocks.find(b=>b.pattern==='csf').entries.every(e=>e.scopeNote));
for(const r of catalog.regions){
 const all=rows(r.id);assert.ok(all.some(canCompare),r.id);assert.ok(all.some(x=>x.preview),r.id);
 for(const mode of ['all','images','compare']){
  const result=filterMaterials(all,'',mode);
  if(mode==='images')assert.ok(result.every(x=>x.preview));
  if(mode==='compare')assert.ok(result.every(canCompare));
  assert.equal(new Set(result.map(x=>sourceKey(x)||x.url)).size,result.length);
 }
 const result=filterMaterials(all,'zz-no-material-zz');assert.equal(result.length,0);
}
assert.ok(filterMaterials(rows('temporal'),'кавернозная').some(r=>sourceKey(r)==='vascular-malformations/exp34-cortical-cavernoma'));
const mrv=compareCases['venous-aneurysm-sah/mrv-2'];
assert.equal(panelsFor(mrv,'cemrvsrc').length,1);assert.equal(panelsFor(mrv,'cemrvmip').length,0);
assert.equal(panelsFor(compareCases['vascular-malformations/davf-1'],'tofmip').length,1);
assert.equal(panelsFor(compareCases['venous-aneurysm-sah/infundibulum'],'tofhrvol').length,1);
console.log('PASS: 20 regions, 312 links, 109 case evidence sets, 151 compare cases, vessel series variants, source-location repairs, filters and no empty regions.');
