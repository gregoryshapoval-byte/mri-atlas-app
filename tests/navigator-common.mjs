import assert from 'node:assert/strict';
import {compareObservations} from '../build/runtime-assets/navigator-common.js';
// Exhaustive truth table, including contradictory evidence and contradictory request.
for(const y of [false,true])for(const a of [false,true])for(const p of [false,true])for(const n of [false,true]){
 const v=compareObservations(p?['x']:[],n?['x']:[],y?['x']:[],a?['x']:[]);
 assert.equal(v.matched.length,Number(y!==a&&p!==n&&y===p));
 assert.equal(v.different.length,Number(y!==a&&p!==n&&y!==p&&p!==n));
 assert.equal(v.unknown.length,Number((y||a)&&(y===a||p===n)));
}
assert.deepEqual(compareObservations(['a'],['b'],['a'],['b','c']),{matched:['a','b'],different:[],unknown:['c'],rank:1});
assert.deepEqual(compareObservations([],[],[],[]),{matched:[],different:[],unknown:[],rank:0});
for(const sex of ['male','female']){
 const d=await import('../build/runtime-assets/'+sex+'-pelvis-navigator-data.js');
 let count=0;
 for(const c of d.cases)for(const id of new Set([...c.positive,...c.negative])){
  const sel=d.filters.map(()=>[]),p=c.positive.includes(id),n=c.negative.includes(id),g=d.filters.findIndex(g=>g[1].some(x=>x[0]===id));if(g<2)continue;sel[g]=[id];
  const yes=d.classify(c,sel),no=d.classify(c,d.filters.map(()=>[]),[id]);
  assert.equal(yes.matched.includes(id),p&&!n);
  assert.equal(no.matched.includes(id),n&&!p);
  assert.equal(no.different.includes(id),p&&!n);count++;
 }
 console.log(sex,d.cases.length,'cases',count,'indexed evidence checks');
}
console.log('Navigator common observation tests passed');
