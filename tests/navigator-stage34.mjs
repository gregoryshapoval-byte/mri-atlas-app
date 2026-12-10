import assert from 'node:assert/strict';
import {rankQuestions,binaryEvidence,evidenceGroup,limitResultGroups,rankTopicTags,resultGroups,questionPanel,evidencePanel,guidancePanel} from '../build/runtime-assets/navigator-common.js';
import {catalog} from '../build/runtime-assets/brain-nav-anatomy-data.js';
import {featureDefinitions} from '../build/runtime-assets/brain-nav-features-data.js';
import {chooseEntries,matchCase,rankEntries} from '../build/runtime-assets/brain-nav-anatomy.js';
const rows=[{positive:['a','b','conflict'],negative:['conflict']},{positive:['a'],negative:['b']},{positive:['b'],negative:['a']},{positive:[],negative:['a']},{positive:[],negative:[]}];
const defs=['a','b','conflict','unknown'].map(id=>({id,label:id}));
const ranked=rankQuestions(rows,defs,{status:binaryEvidence});
assert.deepEqual(ranked.map(x=>x.id),['a','b']);assert.equal(ranked[0].pairs,4);assert.equal(ranked[0].unknown,1);
assert.deepEqual(rankQuestions(rows,defs,{status:binaryEvidence,answered:['a','b']}),[]);
assert.deepEqual(rankQuestions(rows.slice(0,1),defs,{status:binaryEvidence}),[]);
const fallback=rankQuestions(rows.slice(0,1),defs,{status:binaryEvidence,allowLimited:true});assert.deepEqual(fallback.map(q=>q.id),['a','b']);assert.ok(fallback.every(q=>q.limited&&q.absent===0&&q.pairs===0));
assert.deepEqual(rankQuestions([{}],defs,{status:binaryEvidence,allowLimited:true}),[]);
assert.equal(binaryEvidence(rows[0],'conflict'),'unknown');
assert.equal(evidenceGroup({matched:['x'],different:[],unknown:[]}),'all');
assert.equal(evidenceGroup({matched:['x'],different:[],unknown:['y']}),'partial');
assert.equal(evidenceGroup({matched:[],different:[],unknown:['y']}),'unknown');
assert.equal(evidenceGroup({matched:['x'],different:['y'],unknown:[]}),'different');
const groups={all:Array.from({length:20},(_,i)=>'a'+i),partial:['p'],unknown:['u'],different:['d']};
const limited=limitResultGroups(groups,12);assert.equal(Object.values(limited).flat().length,12);
for(const [id] of resultGroups)assert.equal(limited[id][0],groups[id][0]);assert.deepEqual(limitResultGroups(groups,Infinity),groups);assert.equal(groups.all.length,20);
assert.deepEqual(rankTopicTags([{tags:['a','a','b']},{tags:['a']}],defs,{used:['a']}).map(x=>[x.id,x.count]),[['b',1]]);
let regions=0,materials=0,questions=0,limitedQuestions=0,emptyRegions=0;
for(const region of catalog.regions){
 const rs=chooseEntries(region,new Set());regions++;materials+=rs.length;
 const qs=featureDefinitions.map(f=>({id:f.id,label:f.label,options:f.options.map(x=>x[0])}));
 const status=(r,id,v)=>matchCase(r,{[id]:v}).details[0]?.status;
 const next=rankQuestions(rs,qs,{status});questions+=next.length;
 const offered=rankQuestions(rs,qs,{status,allowLimited:true});limitedQuestions+=offered.filter(q=>q.limited).length;if(!offered.length)emptyRegions++;
 for(const q of offered){assert.equal(q.present+q.absent+q.unknown,rs.length);if(q.limited)assert.equal(q.pairs,0);}
 for(const q of next){
  assert.ok(q.present>0&&q.absent>0);assert.equal(q.present+q.absent+q.unknown,rs.length);
  assert.equal(q.present,rs.filter(r=>status(r,q.id,q.option)==='match').length);
  assert.equal(q.absent,rs.filter(r=>status(r,q.id,q.option)==='different').length);
  const grouped=rankEntries(rs,{[q.id]:q.option});assert.equal(Object.values(grouped).flat().length,rs.length);
  const cut=limitResultGroups(grouped,12);assert.equal(Object.values(cut).flat().length,Math.min(12,rs.length));
  for(const [id] of resultGroups)if(grouped[id].length)assert.ok(cut[id].length);
 }
}
assert.ok(regions>=20);assert.ok(questions>0);
console.log('Brain:',regions,'regions,',materials,'materials,',questions,'prioritized questions,',limitedQuestions,'limited-evidence questions,',emptyRegions,'regions without questions');
// Minimal DOM contract; does not substitute for screenshot or Android tests.
class Node {
 constructor(tag){this.tagName=tag;this.children=[];this.textContent='';this.className='';this.classList={add:value=>this.className+=' '+value};}
 append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=[...nodes]}
}
globalThis.document={createElement:t=>new Node(t)};
const flatten=n=>[n,...n.children.flatMap(flatten)];
const host=new Node('section'),answers=[];
questionPanel(host,{questions:ranked,onAnswer:(id,value)=>answers.push([id,value])});
const buttons=flatten(host).filter(n=>n.tagName==='button');assert.equal(buttons.length,6);buttons[0].onclick();buttons[2].onclick();assert.deepEqual(answers,[['a','present'],['a','unknown']]);
questionPanel(host,{questions:fallback,onAnswer:(id,value)=>answers.push([id,value])});assert.ok(flatten(host).some(n=>n.textContent.includes('Разметка односторонняя')));
const ev=evidencePanel({matched:['a'],different:['b'],unknown:['x']});assert.equal(flatten(ev).filter(n=>n.tagName==='strong').length,3);
const guide=guidancePanel({urgent:'test',trap:'trap',scope:'scope'});assert.ok(flatten(guide).some(n=>n.className.includes('navigator-urgent')));
const plain=guidancePanel({scope:'scope'});assert.ok(flatten(plain).some(n=>n.textContent.includes('не исключает срочное состояние')));
console.log('Stage 3–4 core, actual brain corpus and component contract passed');
