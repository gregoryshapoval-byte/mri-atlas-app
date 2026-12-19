// Run from the repository root after prepare_runtime.py.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const load=async file=>import('data:text/javascript;base64,'+(await readFile(new URL('../build/runtime-assets/'+file+'.js',import.meta.url))).toString('base64'));
const {track}=await load('glenoid239-math');
const {classifyKinetics}=await load('breast232-math');
const {kinetics}=await load('breast-station-ge-math');
const {classify,mobility}=await load('pelvic233-math');
const {classifyFistula}=await load('perianal-stage8-rules');
assert.equal(track(25,3,17.75).kind,'borderline');
assert.equal(track(25,3,18).kind,'off-track');
assert.equal(track(25,3,17).kind,'on-track');
assert.equal(track(0,0,1),null);
assert.equal(track(20,25,1),null);
for(const [late,expected] of [[179,'washout'],[180,'plateau'],[220,'plateau'],[221,'persistent']])
 assert.equal(classifyKinetics(100,200,late).delayed,expected);
assert.equal(classifyKinetics(0,200,90).valid,false);
let k=kinetics([100,200,150],[0,20,60],1,2);
assert.equal(k.SER,2);
assert.equal(k.MSI,5);
assert.equal(k.PEI,4000);
assert.equal(kinetics([100,200,100],[0,20,60],1,2).SER,null);
assert.equal(kinetics([100,200,150],[0,20,20],1,2).MSI,null);
assert.equal(mobility(-2,3),5);
assert.equal(classify(3,2).significant,false);
assert.equal(classify(3.1,2).significant,true);
assert.equal(classify(3,-1).valid,false);
assert.equal(classifyFistula().james,'Не установлен');
for(const [type,extent,james] of [['inter','none','1'],['inter','inter','2'],['trans','none','3'],['trans','ischio','4'],['extra','through','5']])
 assert.equal(classifyFistula({type,extent,complex:extent==='none'?'simple':'complex'}).james,james);
console.log('PASS 5 calculation modules, 25 checks');
