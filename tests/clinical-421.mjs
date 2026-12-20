import assert from 'node:assert/strict';
import {assessOvary} from '../runtime-overrides/380/ovary280-score.js';
import {mrfAssessment} from '../runtime-overrides/380/rectal-cancer-data.js';
import {nodeAssessment} from '../runtime-overrides/380/rectal-stage6-rules.js';
import {matchFindings,combinations,prerequisites} from '../runtime-overrides/380/finding-search.js';
import '../runtime-overrides/380/prostate-rules.js';

for(const [url,required] of prerequisites){
 const profiles=combinations.filter(r=>r[1]===url);
 assert.ok(profiles.length,url);
 for(const [area,,,all] of profiles)for(const sign of required){
  assert.ok(all.includes(sign),sign);
  const partial=all.filter(s=>s!==sign).join(' + ');
  for(const scope of ['',area]){
   const result=matchFindings(partial,scope);
   assert.ok(!result.rows.some(r=>r.url===url),partial);
   assert.ok(result.rows.length||result.prompt.includes(sign),partial);
  }
 }
}
for(const q of ['T1↑ + T2↓','после операции + ограничение диффузии','жировое образование + перегородки','T1↑ T2↓']){
 const result=matchFindings(q);
 assert.equal(result.rows.length,0,q);
 assert.ok(result.explicit&&result.prompt,q);
}
assert.deepEqual(matchFindings('простата + ограничение диффузии').rows.map(x=>x.title),['PI-RADS · оценка очага']);
assert.ok(matchFindings('отёк + подостная мышца').rows.every(x=>!x.url.includes('case=distal')));
const base={context:'routine',adequate:'yes',origin:'adnexal',implants:'no',pattern:'hem'};
const check=(data,score)=>assert.equal(assessOvary({...base,...data}).score,score,JSON.stringify(data));
for(const [wall,score] of [['smooth',3],['none',2],['unknown',0],['',null]]){
 check({menopause:'pre',size:'le3',wall},1);
 check({menopause:'pre',size:'gt3',wall},score);
 check({menopause:'post',wall},score);
 check({menopause:'unknown',size:'le3',wall},null);
}
check({menopause:'pre',size:'le3',implants:'yes'},null);
check({menopause:'post',implants:'yes'},5);
check({pattern:'endo'},2);
check({pattern:'endoMulti'},3);
check({pattern:'endoMulti',context:'acute'},null);
check({pattern:'endoMulti',implants:'yes'},5);
check({pattern:'endoMulti',adequate:'no'},0);
check({pattern:'endoMulti',origin:'other'},null);
for(const [t2,dwi,expected] of [[2,3,2],[2,4,3],[2,5,3],[3,4,3],[3,5,4]]){
 for(const dce of ['+','-','X'])assert.equal(globalThis.ProstateRules.assess({zone:'TZ',t2,dwi,dce}).score,expected);
}
for(const source of ['Опухоль','EMVI','Неровный депозит / узел с выходом за капсулу']){
 assert.equal(mrfAssessment('1',source).status,'MRF+');
 assert.equal(mrfAssessment('1.1',source).status,'MRF−');
}
assert.equal(mrfAssessment('0','Гладкий лимфоузел').status,'не оценена');
for(const station of ['internal','obturator']){
 for(const [raw,hilum,status] of [['4.9',true,'not-threshold'],['5',true,'morphology'],['6.9',false,'not-threshold'],['7',false,'suspicious']])
  assert.equal(nodeAssessment({station,raw,hilum}).status,status);
}
console.log('Clinical checks passed',prerequisites.size,'context rules');
