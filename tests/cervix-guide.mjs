// node tests/cervix-guide.mjs
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=name=>readFileSync(new URL('../runtime-overrides/380/'+name+'.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/export /g,'');
const f=Function(read('cervical-stage9')+'\nreturn cervicalEstimate')();
const groups=Function('location',read('pelvis-quick')+'\nreturn femaleFindings()')({href:'https://local/region.html'});
const c=groups.find(g=>g.key==='cervix');
assert.deepEqual(c.topics.map(t=>t.title),['Нормальная анатомия','Доброкачественные изменения','Как различить?','Строма и параметрий','Свод и влагалище','Соседние органы','После лечения','Лимфоузлы']);
assert.ok(c.action.url.includes('stageGuide=1'));
const urls=c.topics.flatMap(t=>t.rows||[]);
for(const r of [...c.normal,...c.items])assert.ok(urls.includes(r.url),r.url);
let z={p:'0',v:'0',w:'0',h:'0',b:'0',r:'0',x:'0',n:'0',a:'0',m:'0',mm:'32'};
 const checks=[[{},'IB2'],[{mm:20},'IB1'],[{mm:40},'IB2'],[{mm:40.1},'IB3'],[{v:1,mm:40},'IIA1'],[{v:1,mm:41},'IIA2'],[{p:1},'IIB'],[{p:1,v:2},'IIIA'],[{h:1},'IIIB'],[{w:1},'IIIB'],[{p:1,n:1},'IIIC1r'],[{w:1,a:1},'IIIC2r'],[{r:2,n:1},'IVA'],[{x:1},'IVA'],[{m:1,b:2},'IVB'],[{b:1},'не определена'],[{n:'?'},'не определена'],[{a:''},'не определена'],[{p:'?',v:1},'не определена'],[{mm:''},'IB']];

for(const [args,want] of checks){
 const r=f({...z,...args});
 assert.equal(r.result.split('FIGO ')[1].split(' ')[0],want.split(' ')[0],JSON.stringify(args));
}
assert.ok(f({...z,p:1,n:1}).local.includes('mrT2b'));
assert.equal(f({}).pending.length,10);
console.log('Cervix guide OK');
