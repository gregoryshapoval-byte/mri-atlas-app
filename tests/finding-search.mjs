import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {regions} from '../runtime-overrides/380/anatomy-regions.js';
import {combinations,matchFindings,prerequisites} from '../runtime-overrides/380/finding-search.js';
import {directCases} from '../runtime-overrides/380/search252-core.js';

const names=new Map(regions.map(r=>[r.id,r.name]));
assert.deepEqual(new Set(combinations.map(x=>x[0])),new Set(names.keys()));
let pairs=0;
for(const [area,url,title,signs] of combinations){
 assert.ok(directCases(title,area).some(h=>h.url===url),title+' '+url);
 for(let i=0;i<signs.length;i++)for(let j=i+1;j<signs.length;j++){
  const q=signs[i]+' + '+signs[j];
  for(const [text,scope] of [[q,area],[names.get(area)+' · '+q,''],[[signs[j],signs[i]].join(', '),area]]){
   const {rows}=matchFindings(text,scope);
   const target=url==='hip-soft.html#sci'&&[signs[i],signs[j]].includes('Эндометриоз')?'hip-soft.html?case421=sci#sci':url;
   const eligible=(prerequisites.get(url)||[]).every(s=>[signs[i],signs[j]].includes(s));
   assert.equal(rows.some(x=>x.url===target),eligible,text+' '+area);
   assert.equal(new Set(rows.map(r=>r.url)).size,rows.length);
  }
  for(const prefix of ['без ','не выявлено ','нет ','неизвестно '])assert.equal(matchFindings(prefix+q,area).rows.length,0);
  pairs++;
 }
 const full=url==='hip-soft.html#sci'?'hip-soft.html?case421=sci#sci':url;
 const raw=signs.join(' + ');
 assert.ok(matchFindings(raw,area).rows.some(x=>x.url===full));
 assert.equal(matchFindings(raw+' + другой признак',area).rows.length,0);
}
for(const [query,target] of [
 ['ТБС · эндометриоз + седалищный нерв','hip-soft.html?case421=sci#sci'],
 ['Т1ВИ↑ + яичник + T2 shading','ovcase=endo'],
 ['колено ОКМ + субхондральная линия','knee-sif.html'],
 ['ПЗ + DWI↑ + ADC↓','assessment'],
 ['высокий DWI + низкий ИКД','brain'],
 ['после БЦЖ + ограничение диффузии','bcg-gp'],
 ['МЖ · немассовое усиление + clustered ring','texture419'],
 ['отёк подостной мышцы','sign=infra']
])assert.ok(matchFindings(query).rows.some(h=>(h.area+' '+h.url).includes(target)),query);
for(const query of ['DWI↑ + ADC↑','субхондральная линия + без отека костного мозга',
 'яичник + T1↑ + T2↓ + после ЛТ','нет ограничения диффузии + после БЦЖ','T1↑ + T1↑','Т1+С','DCE+',
 'NME + clumped + clustered-ring','простата + ПЗ + ТЗ','эндометриоз + седалищный нерв + 3 мм']){
 assert.equal(matchFindings(query).rows.length,0,query);
}
assert.equal(matchFindings('яичник + T1↑','male-pelvis').rows.length,0);
assert.equal(matchFindings('седалищный нерв + эндометриоз','knee').rows.length,0);
const previous=readFileSync(new URL('console18-queries.tsv',import.meta.url),'utf8').trim().split('\n');
for(const row of previous){
 const [area,query,url]=row.split('\t');
 const {explicit,rows}=matchFindings(query,area);
 assert.ok(directCases(query,area).some(h=>h.url.replace(/[?&]guide419=[^#]+/,'')===url),query);
 if(explicit||rows.length)assert.ok(rows.some(h=>h.url===url),query+' hides '+url);
}
console.log({profiles:combinations.length,areas:names.size,pairs,legacy:previous.length});
