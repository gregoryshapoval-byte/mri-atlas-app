import assert from 'node:assert/strict';
import {presets,presetSelection,makePelvisIndex,scopeMatches} from '../build/runtime-assets/pelvis-navigator-console.js';
for(const sex of ['male','female']){
 const {cases,filters,classify,normalLinks}=await import('../build/runtime-assets/'+sex+'-pelvis-navigator-data.js');
 const index=makePelvisIndex(cases,filters);assert.equal(presets[sex].length,12);
 assert.equal(index.count([],[]),cases.length);assert.equal(index.query('',[],[]).length,cases.length);
 for(const entry of presets[sex]){const s=presetSelection(filters,entry);assert.deepEqual(s[0],entry[2]);assert.deepEqual(s[1],entry[3]);assert.ok(s.slice(2).every(g=>!g.length));const found=index.query('',s[0],s[1]);assert.equal(found.length,index.count(s[0],s[1]));assert.ok(found.every(c=>scopeMatches(c,s[0],s[1])&&classify(c,s,[])!==null));}
 const mr=index.query('',[],[],true);assert.equal(mr.length,cases.filter(c=>c.frames.some(f=>f.method==='МРТ')).length);
 for(const c of cases){assert.ok(normalLinks(c).length===3);assert.ok(c.dest(0));}
 console.log(sex,cases.length,'materials,',presets[sex].length,'valid catalog presets,',mr.length,'with MR panels');
}
