import assert from 'node:assert/strict';
import {forms,pageExamples} from '../runtime-overrides/380/report-forms18.js';
import {examples} from '../runtime-overrides/380/casebook421.js';
import {reportGroups} from '../runtime-overrides/380/console-work.js';
import {media} from '../runtime-overrides/380/console-media.js';
import {kneeExamples} from '../runtime-overrides/380/knee-examples421.js';
import {unresolved} from '../runtime-overrides/380/report251-core.js';
import {viRadsPattern} from '../runtime-overrides/380/urinary-stage9-rules.js';
import {classifyFistula} from '../runtime-overrides/380/perianal-stage8-rules.js';
import {t3Substage,report} from '../runtime-overrides/380/rectal-cancer-data.js';
import {emviStatus} from '../runtime-overrides/380/rectal-stage6-rules.js';
import '../runtime-overrides/380/prostate-rules.js';

import {examplePages} from '../runtime-overrides/380/examples-entry421.js';
import {readdirSync} from 'node:fs';
const pages=readdirSync(new URL('../build/runtime-assets/',import.meta.url))
 .filter(n=>n.endsWith('.html')).map(n=>n.slice(0,-5))
 .filter(p=>!['hip-soft','hip-findings'].includes(p)&&pageExamples(p).length);
assert.deepEqual(new Set(pages),examplePages);
const rows=[...forms,...examples],ids=new Set(rows.map(f=>f.id));
assert.equal(ids.size,rows.length);
for(const f of rows){
 assert.ok(f.pages.length&&f.title,f.id);
 for(const key of ['description','conclusion'])assert.ok(f[key]?.trim()&&!unresolved(f[key]),f.id+' '+key);
 for(const page of f.pages)assert.ok(pageExamples(page).includes(f),page);
}
assert.deepEqual(Object.keys(reportGroups).sort(),Object.keys(media).sort());
for(const [k,list] of Object.entries(reportGroups))assert.ok(list.length&&list.every(id=>ids.has(id)),k);
for(const [key,pair] of Object.entries(kneeExamples)){
 assert.equal(pair.length,2);
 for(const v of pair)assert.ok(v.trim()&&!unresolved(v),key);
}
for(const v of ['___','__','—','[размер]','...','…'])assert.ok(unresolved(v));
console.log(rows.length,'examples,',Object.keys(reportGroups).length,'regional groups,',Object.keys(kneeExamples).length,'revised knee examples');

const scores=[1,2,3,4,5];
const tz=[[1,1,1,1,1],[2,2,2,3,3],[3,3,3,3,4],[4,4,4,4,4],[5,5,5,5,5]];
for(const zone of ['PZ','TZ'])for(const t2 of scores)for(const dwi of [...scores,'X'])for(const dce of ['+','-','X']){
 const pz=[1,2,dce==='+'?4:3,4,5];
 const missing=dce==='X'?null:[1,2,dce==='+'?4:3,4,5][t2-1];
 const expected=dwi==='X'?missing:zone==='TZ'?tz[t2-1][dwi-1]:pz[dwi-1];
 assert.equal(globalThis.ProstateRules.assess({zone,t2,dwi,dce}).score,expected);
}
for(const sc of scores)for(const dw of scores)for(const ce of scores){
 const input={sc,dw,ce,context:'primary',adequate:true,sameLesion:true};
 for(const invalid of [{adequate:false},{sameLesion:false},{context:'treated'}])
  assert.equal(viRadsPattern({...input,...invalid}).category,null);
 if(sc===dw&&dw===ce)assert.equal(viRadsPattern(input).category,sc);
}
for(const [x,expected] of [['',null],['0',null],['0,9','T3a'],['1','T3b'],['5','T3b'],['5.1','T3c'],['15','T3c'],['15.1','T3d']])assert.equal(t3Substage(x),expected);
for(const ct of ['cT2','cT3a','cT3b','cT3d'])assert.equal(report({ct,depth:'7'}),null);
assert.match(report({ct:'cT3c',depth:'7'}),/cT3c/);
for(const [n,e] of [['',null],[0,'EMVI−'],[2,'EMVI−'],[3,'EMVI+'],[4,'EMVI+']])assert.equal(emviStatus(n),e);
for(const [type,extent,complex,james] of [['inter','none','simple','1'],['inter','inter','complex','2'],['trans','none','simple','3'],['trans','ischio','complex','4'],['supra','supra','complex','5']])
 assert.equal(classifyFistula({type,extent,complex}).james,james);
for(const [extent,complex] of [['inter','simple'],['ischio','simple'],['none','complex']]){
 const result=classifyFistula({type:'trans',extent,complex});
 assert.ok(result.reason);
 for(const key of ['james','garg'])assert.equal(result[key],'Не установлен');
}
console.log('PI-RADS, VI-RADS, cT3, EMVI, St James and Garg checks passed');
