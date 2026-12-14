import assert from 'node:assert/strict';
import {kinetics} from '../runtime-overrides/380/breast-station-ge-math.js';
const samples=[100,185,230,218,206,191,180,170];
const regular=samples.map((_,i)=>i*55);
const a=kinetics(samples,regular,2,7);
assert.equal(a.SER,130/70);
assert.equal(a.MSI,85/55);
assert.equal(a.segment,1);
assert.equal(a.PEI,55*(85+130+118+106+91+80+35));
assert.equal(kinetics(samples,regular,3,7).SER,118/70);
const uneven=kinetics(samples,[0,65,95,160,225,270,330,385],2,7);
assert.equal(uneven.segment,2);
assert.equal(uneven.MSI,1.5);
assert.equal(uneven.SER,a.SER);
assert.equal(kinetics([10,14,12],[0,2,7],1,2).PEI,19);
assert.equal(kinetics([10,8,12],[0,2,6],1,2).PEI,2);
assert.equal(kinetics([10,12,8],[0,2,6],1,2).PEI,4);
const flat=kinetics([10,10,10],[0,2,7],1,2);
assert.equal(flat.SER,null);
assert.equal(flat.MSI,0);
assert.equal(flat.PEI,0);
for(const [s,t] of [[[1,null,3],[0,2,7]],[[1,2,3],[0,2,2]],[[1,2,3],[0,2]],[[1,NaN,3],[0,2,7]]]){
 const m=kinetics(s,t,1,2);
 assert.ok(m.issue);
 for(const key of ['MSI','PEI','SER'])assert.equal(m[key],null);
}
console.log('GE metrics OK');
