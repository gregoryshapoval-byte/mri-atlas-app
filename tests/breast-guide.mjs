import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=n=>readFileSync(new URL('../runtime-overrides/380/'+n,import.meta.url),'utf8');
const {groups,search}=Function(read('breast-quick.js').replace(/^import .*$/gm,'').replace(/export /g,'')+'\nreturn {groups:findings(),search:breastHits}')();
assert.equal(groups.length,13);
const paths=new Set();
for(const g of groups){
 assert.ok(g.action.url.startsWith('breast-'));
 const entries=g.topics.flatMap(t=>t.rows);
 assert.deepEqual(new Set(entries),new Set(g.items.map(r=>r.url)));
 entries.forEach(u=>paths.add(u));
}
assert.equal(paths.size,75);
for(const q of ['уц','УЦ МЖ','учебный центр','уроки GE'])assert.equal(search(q)[0].url,'breast-station.html#geLearn');
const html=read('breast-staging.html');
const estimate=html.slice(html.indexOf('function estimate(){'),html.indexOf('form.oninput=estimate'));
const run=Function('form','FormData','msg','out',estimate+'\nestimate();return out.textContent');
const elements=Object.fromEntries(['wall','skin','infl'].map(k=>[k,{parentElement:{firstChild:{textContent:k}},selectedOptions:[{textContent:k}]}]));
function test(overrides,match){
 const state={size:'21',span:'',nodes:'Не оценены',wall:'no',skin:'no',infl:'no',...overrides};
 const value=run({elements,checkValidity:()=>true},function(){return Object.entries(state)},{},{});
 assert.ok(value.includes(match),value);
}
for(const [size,label] of [[1,'не определена'],[5,'cT1a'],[6,'cT1b'],[10,'cT1b'],[11,'cT1c'],[20,'cT1c'],[21,'cT2'],[50,'cT2'],[51,'cT3']])test({size:String(size)},label);
test({wall:'muscle'},'cT2');
test({wall:'yes'},'cT4a');
test({skin:'yes'},'cT4b');
test({wall:'yes',skin:'yes'},'cT4c');
test({infl:'yes'},'cT4d');
test({infl:'?'},'не определена');
test({skin:''},'не определена');
test({span:'12'},'Проверьте');
test({span:'90'},'cT2');
console.log('Breast guide OK');

for(const term of ['часы','циферблат','по часам','локализация'])assert.equal(search(term)[0].url,'breast-mri.html#breastClock');
assert.match(read('breast-mri.html'),/id="breastClock"><h3>Часы и сторона пациента<\/h3><div id="clockFigure"/);
const code=read('breast232.js');
const route=code.slice(code.indexOf('function openReferenceTab()'),code.indexOf("tab('patterns');\nopenReferenceTab();"));
const go=Function('location','tabs','tab','$','requestAnimationFrame','document','data','selectCategory',route+'\nreturn openReferenceTab') ;
const visited=[];
for(const hash of ['#breastClock','#lexicon','#birads']){
 go({hash},['lexicon','birads'].map(tab=>({dataset:{tab}})),id=>visited.push(id),id=>({hidden:false,scrollIntoView:()=>visited.push(id)}),fn=>fn(),{readyState:'complete'},{categories:[['4']]},()=>assert.fail('Empty category'))();
}
assert.deepEqual(visited,['lexicon','#breastClock','lexicon','birads']);
const selected=[];
go({hash:'#birads',search:'?birads=4'},[{dataset:{tab:'birads'}}],id=>selected.push(id),()=>null,fn=>fn(),{readyState:'complete'},{categories:[['3'],['4']]},row=>selected.push(row[0]))();
assert.deepEqual(selected,['birads','4']);
