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

// These are alternatives to inspect, not simultaneous diagnoses.
const urlsFor=raw=>matchFindings(raw).rows.map(r=>r.url);
for(const [raw,targets] of [
 ['ACL + нарушение целостности',['cruciate-acl-partial','cruciate-acl-complete']],
 ['ПЗ + рестрикция',['assessment','focal-prostatitis']],
 ['ахилл + разрыв волокон',['achilles-partial','g10']],
 ['отёк ключицы + АКС',['case=osteo','case=oa']],
 ['зрительный нерв + усиление оболочки',['perineuritis','sheath-meningioma']],
 ['Яичник + T1↑',['ovcase=endo','guide419=score']],
 ['Глиома + после лучевой терапии + нарастание контрастирования',['followup-context','case306=pseudo']],
 ['Печень + APHE',['li-rads','fnh-adenoma']],
 ['утолщение + экстраокулярные мышцы',['topic=ted','topic=myositis']],
 ['BPE + асимметрия',['breast-bpe']],
 ['TFCC + фовеальное прикрепление',['#fovea']]
]){
 const rows=matchFindings(raw).rows;
 for(const t of targets)assert.ok(rows.some(x=>x.url.includes(t)),raw+' '+t);
 assert.ok(rows.every(x=>x.cue?.length>20));
}
for(const raw of ['ПКС без нарушения непрерывности','Глиома + нарастание усиления','После ЛТ + фиброз',
 'Печень + APHE + неизвестно','ПЗ + раннее усиление + после РПЭ','Ахилл + после ЛТ',
 'Глиома + нет нарастания усиления','После ЛТ + раннее усиление','Зрительный нерв + усиление оболочек + усиление нерва']){
 assert.deepEqual(urlsFor(raw),[],raw);
}
for(const raw of ['ПКС без нарушения непрерывности','ПКС + нарушение непрерывности не выявлено','нет усиления нерва + зрительный нерв','ПКС нарушение непрерывности не выявлено']){
 const result=matchFindings(raw);
 assert.ok(result.explicit&&!result.rows.length,raw);
}
for(const [area,url,title,signs,cue] of combinations){
 assert.ok(cue?.length>20,title);
 const hits=matchFindings(signs.join(' + '),area).rows;
 assert.ok(hits.some(h=>h.title===title&&h.cue===cue),title);
}
console.log('Distinct sign sets',new Set(combinations.map(r=>r[3].slice().sort().join('|'))).size,
 'topics',new Set(combinations.map(r=>r[1])).size);

// A neutral extraocular tendon qualifier may coexist with a positive muscle
// finding. Do not ignore other negative signs or generate unrelated matches.
for(const raw of ['не увеличены брюшки мышц орбиты сухожилия сохранены',
 'сухожилия сохранены утолщение наружных мышц глаза отсутствует',
 'утолщение сухожилий не выявлено сухожилия сохранены',
 'расхождение концов ахилла сухожилия сохранены','нет расхождения концов ахилла',
 'нет выхода в параметральную клетчатку при опухоли шейки матки',
 'немассовое усиление без групп мелких колец',
 'сегментарное немассовое усиление clumped и мелкими кольцами']){
 assert.deepEqual(matchFindings(raw).rows,[],raw);
}
const muscle=matchFindings('увеличение брюшек мышц орбиты, сухожилия сохранены').rows;
assert.ok(muscle.length&&muscle.every(r=>r.url.startsWith('orbit-muscles.html?')));
assert.equal(matchFindings('бицепс у бугристости лучевой кости').rows[0].url,'biceps-elbow.html');
