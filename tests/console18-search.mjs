import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const core=read('../runtime-overrides/380/search252-core.js');
const {directCases}=await import('data:text/javascript;base64,'+Buffer.from(core).toString('base64'));
const rows=read('console18-queries.tsv').trim().split('\n').map(l=>l.split('\t'));
const queries=new Set();
for(const [area,query,url] of rows){
 queries.add(query.toLowerCase());
 for(const region of [area,undefined,...(area==='pelvis'?['male-pelvis','female-pelvis']:[])]){
  const matches=directCases(query,region);
  assert.ok(matches.some(r=>r.url===url),query+' '+url);
  assert.equal(new Set(matches.map(r=>r.url)).size,matches.length);
 }
}
assert.ok(queries.size>=500);
assert.deepEqual(directCases('Бакстер','knee'),[]);
assert.deepEqual(directCases('нерв Бакстера','knee'),[]);
assert.equal(directCases('разрыв ахилла','foot').length,2);
for(const q of ['Hepple VI','Hepple 0','нет разрыва ПТМС','без разрыва ахилла'])assert.deepEqual(directCases(q),[]);
for(const bad of ['нет разрыва ПКС','без признаков РПЖ','BI-RADS 7','PI-RR 6','О-RADS 9','PI-RADS 40','PI-RADS 4 после РПЭ'])assert.deepEqual(directCases(bad),[]);
assert.equal(directCases('PI-RADS 4','female-pelvis').length,0);
assert.equal(directCases('Разрыв ПКС','knee').length,2);
assert.equal(directCases('PI-RADS 4','male-pelvis').length,2);
assert.ok(directCases('O-RADS MRI 4')[0].url.includes('cat252=4'));
console.log(queries.size,'distinct queries',rows.length,'matches');
